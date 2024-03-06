<template>
  <BasicModal @register="registerModal" :title="title" width="30%" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/setting/crontab/data';
  import { edit, save } from '@/api/setting/crontab';

  const isUpdate = ref<boolean>(false);
  const rowId = ref<number>(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑任务' : '新增任务'));
  const [registerModal, { setModalProps, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    showActionButtonGroup: false,
    baseColProps: {
      span: 20,
    },
    labelWidth: 100,
    schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      if (unref(isUpdate)) {
        await edit(rowId.value, values);
      } else {
        await save(values);
      }
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
