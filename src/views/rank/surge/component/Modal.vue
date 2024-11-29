<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, FormSchema, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, unref } from 'vue';
  import { createApi, editApi } from '@/api/rank/surge';
  import { message } from 'ant-design-vue';
  import { albumSchemas } from '@/views/album/rank/data';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));
  const schemas = computed(() => [
    ...albumSchemas,
    {
      field: 'value',
      label: '飙升值',
      component: 'InputNumber',
      required: true,
      defaultValue: 1,
      componentProps: {
        min: 1,
        max: 99,
      },
    },
    {
      field: 'sort',
      label: '排序',
      component: 'InputNumber',
      required: true,
      defaultValue: 1,
      componentProps: {
        min: 1,
        max: 30,
      },
    },
  ]);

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
    schemas: schemas.value as FormSchema[],
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(data.isUpdate)) {
        const id = data.record.id;
        await editApi(id, value);
      } else {
        await createApi(value);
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
