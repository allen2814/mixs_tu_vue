<template>
  <BasicModal @register="registerModal" @ok="handleSubmit" width="40%" title="文章内容">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { contentSchema } from '@/views/social/story/component/component_date';
  import { ref } from 'vue';
  import { storyUpdate } from '@/api/social/story';

  const rowKey = ref<number>(0);
  const emit = defineEmits(['success']);
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    rowKey.value = e.record.user_story_id;
    setFieldsValue({
      content: e.record.content,
    });
  });
  const [registerForm, { setFieldsValue, resetFields, validate }] = useForm({
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas: contentSchema,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      await storyUpdate(rowKey.value, value);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
