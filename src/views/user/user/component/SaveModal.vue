<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" title="新增用户">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/user/user/component/save';
  import { saveUser } from '@/api/user/user';

  const emit = defineEmits(['success']);
  const [registerModal, { changeLoading, closeModal }] = useModalInner((e) => {
    console.log(e);
  });
  const [registerForm, { validate }] = useForm({
    labelWidth: 80,
    schemas: schemas,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      changeLoading(true);
      await saveUser(values);
      emit('success');
      closeModal();
    } finally {
      changeLoading(false);
    }
  }
</script>
