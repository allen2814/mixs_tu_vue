<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="tsx">
  import { ref } from 'vue';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { rankAlbumUpdate } from '@/api/rank/album';
  import { schemas } from './data';

  const emit = defineEmits(['success']);
  const rowId = ref(0);
  const title = ref('');
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    const { record: { album_id, album_name } = {}, record } = e ?? {};
    rowId.value = album_id;
    title.value = album_name;
    resetFields();
    setFieldsValue(record);
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 80,
    schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      await rankAlbumUpdate({ album_id: rowId.value, ...value });
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
