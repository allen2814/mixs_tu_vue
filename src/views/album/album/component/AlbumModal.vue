<template>
  <BasicModal @register="registerModal" :title="title" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';

  const isUpdate = ref(false);
  const rowId = ref(0);
  const emit = defineEmits(['ok']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.album_id;
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 100,
    labelCol: { span: 24 },
    showActionButtonGroup: false,
  });

  function handleSubmit() {
    try {
      const values = validate();
      changeOkLoading(true);
      emit('ok');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
