<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="title"
    width="35%"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/social/story/component/component_date';
  import { isArray } from '@/utils/is';
  import { storySave, storyUpdate } from '@/api/social/story';

  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const isUpdate = ref<boolean>(false);
  const emit = defineEmits(['success']);
  const rowKey = ref<number>(0);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowKey.value = e.record.user_story_id;
      setFieldsValue(e.record);
    }
  });

  const [registerForm, { setFieldsValue, resetFields, validate }] = useForm({
    baseColProps: {
      md: 24,
      lg: 12,
    },
    labelWidth: 70,
    showActionButtonGroup: false,
    schemas,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      if (isArray(value.cover_image)) {
        value.cover_image = value.cover_image[0];
      }
      if (unref(isUpdate)) {
        await storyUpdate(rowKey.value, value);
      } else {
        await storySave(value);
      }
      changeOkLoading(true);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
