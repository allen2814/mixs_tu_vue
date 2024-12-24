<template>
  <BasicModal
    @register="registerModal"
    title="审核"
    @ok="handleSubmit"
    :maskClosable="false"
    v-bind="$attrs"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="tsx">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { ref } from 'vue';
  import { BasicForm, FormSchema, useForm } from '@/components/Form';
  import { message } from 'ant-design-vue';
  import { storyReview } from '@/api/social/story';

  const rowId = ref(0);
  const emit = defineEmits(['success']);
  const schemas: FormSchema[] = [
    {
      field: 'review',
      label: '审核状态',
      component: 'RadioGroup',
      defaultValue: 3,
      required: true,
      componentProps: {
        options: [
          { label: '通过', value: 1 },
          { label: '不通过', value: 2 },
          { label: '审核中', value: 3 },
        ],
      },
    },
    {
      field: 'remark',
      label: '备注',
      component: 'InputTextArea',
      componentProps: {
        autoSize: { minRows: 4, maxRows: 7 },
        placeholder: '不通过时需记录原因',
      },
      required: ({ values }) => values.review === 2,
    },
  ];
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
    rowId.value = e.record.user_story_id;
    await setFieldsValue({
      ...e.record,
    });
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      await storyReview(rowId.value, { ...values });
      emit('success');
      message.success('操作成功');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
