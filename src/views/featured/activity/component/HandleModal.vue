<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    @ok="handleSubmit"
    :title="title"
    :maskClosable="false"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { schemas } from '@/views/featured/activity/component/componentData';
  import { bannerAdd, bannerEdit } from '@/api/featured/banner';
  import dayjs from 'dayjs';

  const isUpdate = ref(false);
  const rowId = ref(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      const date = [dayjs(e.record.start_time), dayjs(e.record.end_time)];
      rowId.value = e.record.id;
      setFieldsValue({ ...e.record, time: date });
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 80,
    schemas,
    baseColProps: {
      span: 12,
    },
    fieldMapToTime: [['time', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss']],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await bannerEdit(rowId.value, value);
      } else {
        await bannerAdd(value);
      }
      closeModal();
      emit('success');
    } finally {
      changeOkLoading(false);
    }
  }
</script>
