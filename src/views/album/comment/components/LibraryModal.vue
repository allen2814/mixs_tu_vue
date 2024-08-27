<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="新增评论" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { librarySearchSchemas } from '@/views/album/comment/data';
  import { librarySave } from '@/api/album/comment';

  const emit = defineEmits(['success']);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(() => {
    resetFields();
  });

  const [registerForm, { validate, resetFields }] = useForm({
    schemas: librarySearchSchemas,
    showActionButtonGroup: false,
    labelWidth: 80,
    baseColProps: { span: 24 },
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      await librarySave(value);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
