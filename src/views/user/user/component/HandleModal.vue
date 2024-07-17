<template>
  <BasicModal
    @register="registerModal"
    v-bind="$attrs"
    @ok="handleSubmit"
    width="40%"
    title="用户编辑"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import { useModalInner } from '@/components/Modal';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/user/user/component/data';
  import { ref } from 'vue';
  import { updateUser } from '@/api/user/user';

  const rowId = ref(0);
  const emit = defineEmits(['update']);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    rowId.value = e.user_id;
    setFieldsValue({
      'info.avatar': e.info.avatar,
      'info.sex': e.info.sex,
    });
  });
  const [registerForm, { validate, resetFields, setFieldsValue }] = useForm({
    labelWidth: 80,
    schemas,
    baseColProps: {
      span: 24,
    },
    showActionButtonGroup: false,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      if (value.info.avatar) {
        value.info.avatar = value.info.avatar.data;
      }
      await updateUser(rowId.value, value);
      emit('update');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
