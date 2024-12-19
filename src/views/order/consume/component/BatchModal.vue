<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModel"
    title="批量新增投喂"
    @ok="handleSubmit"
    :showFooter="true"
    width="30%"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicForm, useForm } from '@/components/Form';
  import { BatchSchemas } from './data';
  import { useModalInner } from '@/components/Modal';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { batchSaveConsume } from '@/api/order/consume';
  import { message } from 'ant-design-vue';

  const emit = defineEmits(['success']);

  const [registerModel, { closeModal, changeOkLoading }] = useModalInner(() => {
    resetFields();
  });
  const [registerForm, { resetFields, validate }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 120,
    schemas: BatchSchemas,
    baseColProps: { span: 22 },
  });
  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      await batchSaveConsume(values);
      closeModal();
      resetFields();
      message.success('操作成功');
      emit('success');
    } finally {
      changeOkLoading(false);
    }
  }
</script>
