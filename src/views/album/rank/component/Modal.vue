<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, unref } from 'vue';
  import { createApi, editApi } from '@/api/album/rank';
  import { message } from 'ant-design-vue';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));
  const schemas = computed(() =>
    [
      ...data.schemas,
      {
        field: 'sort_order',
        label: '排序',
        component: 'InputNumber',
        required: true,
        defaultValue: 1,
        componentProps: {
          min: 1,
          max: 50,
        },
      },
    ].filter((it) => !data.omitSchemas?.includes(it.field)),
  );

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    Object.assign(data, {
      ...e,
    });
    if (e.isUpdate) {
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 60,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas,
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(data.isUpdate)) {
        const rowKey = data.rowKey;
        const id = data.record[rowKey];
        await editApi(id, value, data.editUrl);
      } else {
        await createApi(value, data.createUrl);
      }
      closeModal();
      emit('success', value);
      message.success('操作成功');
    } catch {
      message.error('操作失败');
    } finally {
      changeOkLoading(false);
    }
  }
</script>
