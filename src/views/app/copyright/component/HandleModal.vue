<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { schemas } from '@/views/app/copyright/component/componentData';
  import { save, update, version } from '@/api/app/copyright';

  const isUpdate = ref(false);
  const rowKey = ref(0);
  const title = computed(() => {
    return isUpdate.value ? '编辑' : '新增';
  });
  const emit = defineEmits(['success']);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    //获取最新的版本号
    const versionData = await version();
    const lastVersion = versionData.version;

    if (unref(isUpdate)) {
      rowKey.value = e.record.build_number;
      await updateSchema([
        {
          field: 'version',
          componentProps: {
            disabled: true,
          },
          rules: [
            {
              required: true,
            },
          ],
        },
      ]);
      setFieldsValue({ ...e.record });
    } else {
      //构建下一个版本号值
      const parts = lastVersion.split('.').map(Number);
      // 取出最后一部分并加1
      parts[parts.length - 1] += 1;
      // 将数组转换回版本号字符串
      const nestVersion = parts.join('.');
      await updateSchema({
        field: 'version',
        defaultValue: nestVersion,
        component: 'Input',
        label: '版本号',
        componentProps: {
          disabled: false,
        },
        rules: [
          {
            required: true,
            validator: async (_, value) => {
              if (!value) {
                return Promise.reject('请输入版本号');
              }
              // 校验版本号
              if (!/^(\d+\.){2}\d+$/.test(value)) {
                return Promise.reject('版本号格式不正确');
              }
              //效验版本号不能低于最新版本
              if (value.split('.').map(Number).join('') < parts.join('')) {
                return Promise.reject('版本号不能低于' + lastVersion);
              }
              return Promise.resolve();
            },
          },
        ],
      });
    }
  });

  const [registerForm, { resetFields, updateSchema, validate, setFieldsValue }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 100,
    baseColProps: {
      span: 24,
    },
    schemas,
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      if (unref(isUpdate)) {
        await update(rowKey.value, value);
      } else {
        await save(value);
      }
      emit('success');
      closeModal();
      changeOkLoading(true);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
