<template>
  <BasicModal @register="registerModal" title="编辑消息" @ok="handleSubmit" width="50%">
    <BasicForm @register="registerForm">
      <template #content="{ model, field }">
        <Tinymce v-model="model[field]" />
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { ref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import Tinymce from '@/components/Tinymce/src/Editor.vue';
  import { save } from '@/api/sys/notice';
  import { noticeSchemas } from './component_date';
  import { message } from 'ant-design-vue';

  const emit = defineEmits(['success']);
  const record = ref<any>({});
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    record.value = e;
  });
  const [registerForm, { resetFields, validate }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: noticeSchemas,
    showActionButtonGroup: false,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      const params = {
        ...values,
        users: [record.value.user_id],
        platform_type: 2,
      };
      changeOkLoading(true);
      await save(params);
      emit('success');
      message.success('操作成功');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
