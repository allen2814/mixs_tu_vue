<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, FormSchema, useForm } from '@/components/Form';
  import { computed, Ref, ref } from 'vue';
  import { updateCopyright } from '@/api/copyright/common';
  import dayjs from 'dayjs';
  import { message } from 'ant-design-vue';

  const emit = defineEmits(['success']);
  const {
    type,
    path,
    schema = [],
  } = defineProps<{
    type: string;
    path: string;
    schema?: FormSchema[];
  }>();
  const id = ref<number>(0);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    id.value = e.record[type];
    if (e.record.start_time) {
      setFieldsValue({
        ...e.record,
        copyright_date: [
          dayjs(e.record.start_time * 1000).format('YYYY-MM-DD'),
          dayjs(e.record.end_time * 1000).format('YYYY-MM-DD'),
        ],
      });
    }
  });
  const schemas = computed(() => [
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
    ...schema,
  ]) as Ref<FormSchema[]>;
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    baseColProps: {
      span: 18,
    },
    labelWidth: 80,
    schemas: schemas,
    fieldMapToTime: [['copyright_date', ['start_time', 'end_time'], 'YYYY-MM-DD']],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      await updateCopyright(id.value, value, path);
      emit('success');
      closeModal();
      message.success('操作成功');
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
