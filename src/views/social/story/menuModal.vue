<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { menuSchema } from '@/views/social/story/data';
  import { storyMenuCreate, storyMenuUpdate } from '@/api/social/story';
  import { message } from 'ant-design-vue';

  const data = ref<any>({});
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    data.value = e;
    if (e.isUpdate) {
      setFieldsValue(e);
    }
  });

  const [registerForm, { setFieldsValue, resetFields, validate }] = useForm({
    baseColProps: {
      md: 24,
      lg: 24,
    },
    labelWidth: 70,
    showActionButtonGroup: false,
    schemas: menuSchema,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      value.story_id = data.value.story_id;
      if (data.value.isUpdate) {
        await storyMenuUpdate(data.value.id, value);
      } else {
        await storyMenuCreate(value);
      }
      changeOkLoading(true);
      data.value.runInit();
      message.success('操作成功');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
  const title = computed(() => {
    return data.value.isUpdate ? '编辑' : '添加';
  });
</script>
