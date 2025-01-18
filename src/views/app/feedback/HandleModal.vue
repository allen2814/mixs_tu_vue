<template>
  <BasicModal width="50%" v-bind="$attrs" @register="registerModal" @ok="handleSubmit" title="编辑">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="tsx">
  import { ref } from 'vue';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { feedbackReply } from '@/api/app/feedback';
  import { schemas } from './data';

  const emit = defineEmits(['success']);
  const id = ref(0);

  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    const { record: { system_user_feedback_id } = {} } = e ?? {};
    id.value = system_user_feedback_id;
    resetFields();
  });
  const [registerForm, { resetFields, validate }] = useForm({
    labelWidth: 80,
    schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      await feedbackReply({ system_user_feedback_id: id.value, ...value });
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
