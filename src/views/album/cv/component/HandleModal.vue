<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="title"
    @ok="handleSubmit"
    width="40%"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { computed, ref, unref } from 'vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/album/cv/data';
  import { createcv, updatecv } from '@/api/album/cv';

  const isUpdate = ref(false);
  const rowId = ref(0);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const emit = defineEmits(['success']);

  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.cv_id;
      setFieldsValue({
        ...e.record,
      });
    }
  });
  const [registerForm, { validate, resetFields, setFieldsValue }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    schemas,
    baseColProps: {
      span: 12,
    },
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      //判断avatar是否存在data
      if (value.info.avatar) {
        value.info.avatar = value.info.avatar.data;
      }
      if (unref(isUpdate)) {
        //判断是否存在org_id参数，不存在则赋值0
        if (!value.org_id) {
          value.org_id = 0;
        }
        await updatecv(rowId.value, value);
      } else {
        await createcv(value);
      }
      changeOkLoading(true);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
