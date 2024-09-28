<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" @ok="handleOk">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { computed, ref, unref } from 'vue';
  import { schemas } from '@/views/album/album/component/roleData';
  import { roleSave, roleUpdate } from '@/api/album/role';

  const albumId = ref<number>(0);
  const rowKey = ref<number>(0);
  const isUpdate = ref<boolean>(false);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑角色' : '新增角色'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    console.log(e);
    isUpdate.value = e.isUpdate;
    resetFields();
    if (unref(isUpdate)) {
      rowKey.value = e.record.role_id;
      setFieldsValue({ ...e.record });
    } else {
      albumId.value = e.albumId;
    }
  });
  const [registerForm, { validate, resetFields, setFieldsValue }] = useForm({
    showActionButtonGroup: false,
    schemas,
    labelWidth: 100,
    baseColProps: { span: 24 },
  });

  async function handleOk() {
    try {
      const value = await validate();
      if (value.role.avatar) {
        value.role.avatar = value.role.avatar.data;
      }
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await roleUpdate(rowKey.value, value);
      } else {
        await roleSave({ album_id: albumId.value, ...value });
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
