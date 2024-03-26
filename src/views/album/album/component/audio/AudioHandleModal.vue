<template>
  <BasicModal @register="registerModal" @ok="handleSubmit" width="30%">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/album/album/component/audio/data';
  import { ref, unref } from 'vue';

  const rowId = ref(0);
  const isUpdate = ref(false);
  const [registerModal] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.album_sound_id;
      const { info } = e.record;
      info.url = info.url ? [info.url] : '';
      info.lrc_url = info.lrc_url ? [info.lrc_url] : '';
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { resetFields, setFieldsValue }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas,
  });

  function handleSubmit() {
    console.log('submit');
  }
</script>
