<template>
  <BasicModal @register="registerModal" :title="title" :maskClosable="false" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from './data';
  import { getStorySortList, storySortSave, storySortUpdate } from '@/api/social/story_sort';

  const emit = defineEmits(['success']);
  const rowId = ref(0);
  const isUpdate = ref(false);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      await setFieldsValue({ ...e.record });
    }
    const treeData = await getStorySortList();
    await updateSchema({
      field: 'parent_id',
      componentProps: { treeData: treeData?.items },
    });
  });

  const [registerForm, { updateSchema, setFieldsValue, resetFields, validate }] = useForm({
    schemas: schemas,
    labelWidth: 80,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
  });
  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await storySortUpdate(rowId.value, values);
      } else {
        await storySortSave(values);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
