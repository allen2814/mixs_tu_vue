<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { schemas } from '@/views/album/group/data';
  import { createGroup, updateGroup } from '@/api/album/group';

  const isUpdate = ref(false);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const rowId = ref(0);
  const emit = defineEmits(['success']);
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.org_id;
      setFieldsValue(e.record);
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas,
    baseColProps: { span: 24 },
    labelWidth: 80,
    showActionButtonGroup: false,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await updateGroup(rowId.value, value);
      } else {
        await createGroup(value);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
