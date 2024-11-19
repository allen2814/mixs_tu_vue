<template>
  <BasicModal @register="registerModal" @ok="handleSubmit" :title="title" :maskClosable="false">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/featured/cv/component/component_data';
  import { saveRecCv, updateCv } from '@/api/featured/rec';
  import dayjs from 'dayjs';

  const emit = defineEmits(['success']);
  const isUpdate = ref<boolean>(false);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const rowId = ref<number>(0);
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    isUpdate.value = e.isUpdate;
    resetFields();
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      setFieldsValue({
        ...e.record,
        album_ids: e.record.album_id,
        between_time: [dayjs(e.record.start_time), dayjs(e.record.end_time)],
      });
    }
  });
  const [registerForm, { validate, resetFields, setFieldsValue }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
    schemas,
    fieldMapToTime: [['between_time', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss']],
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      if (!unref(isUpdate)) {
        await saveRecCv(value);
      } else {
        await updateCv(rowId.value, value);
      }
      changeOkLoading(true);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
