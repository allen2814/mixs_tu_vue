<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { ref } from 'vue';
  import { updateCopyright } from '@/api/copyright/common';
  import dayjs from 'dayjs';

  const emit = defineEmits(['success']);
  const { type, path } = defineProps<{
    type: string;
    path: string;
  }>();
  const id = ref<number>(0);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    id.value = e.record[type];
    console.log();
    if (e.start_time) {
      setFieldsValue({
        copyright_date: [
          dayjs(e.start_time * 1000).format('YYYY-MM-DD'),
          dayjs(e.end_time * 1000).format('YYYY-MM-DD'),
        ],
      });
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    labelWidth: 80,
    schemas: [
      {
        field: 'copyright_date',
        label: '版权周期',
        component: 'RangePicker',
        componentProps: {
          valueFormat: 'YYYY-MM-DD',
          format: 'YYYY-MM-DD',
        },
        required: true,
      },
    ],
    fieldMapToTime: [['copyright_date', ['start_time', 'end_time'], 'YYYY-MM-DD']],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      await updateCopyright(id.value, value, path);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>

<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    title="版权周期"
    :maskClosable="false"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
