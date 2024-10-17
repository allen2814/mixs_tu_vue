<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="编辑角色" @ok="handleOk">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { editSchemas } from '@/views/album/album/component/roleData';
  import { ref } from 'vue';
  import { roleUpdate } from '@/api/album/role';

  const albumId = ref(0);
  const roleId = ref(0);
  const emit = defineEmits(['success']);
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    albumId.value = e.album_id;
    roleId.value = e.role_id;
    resetFields();
    setFieldsValue(e);
  });

  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    schemas: editSchemas,
    labelWidth: 100,
    baseColProps: { span: 24 },
  });

  async function handleOk() {
    try {
      const value = await validate();
      if (value.role.avatar) {
        value.role.avatar = value.role.avatar.data;
      }
      value.album_id = albumId.value;
      changeOkLoading(true);
      await roleUpdate(roleId.value, value);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
