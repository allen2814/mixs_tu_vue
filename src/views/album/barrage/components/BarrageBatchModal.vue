<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    title="批量新增弹幕"
    @ok="handleSubmit"
    width="30%"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="tsx">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { BatchSchemas } from '@/views/album/barrage/components/batch';
  import { batchAdd } from '@/api/album/barrage';

  const emit = defineEmits(['success']);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
  });

  const [registerForm, { resetFields, validate }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 120,
    schemas: BatchSchemas,
    baseColProps: { span: 22 },
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      await batchAdd(value);
      changeOkLoading(true);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
