<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { hotAdd, hotEdit } from '@/api/album/rank';

  const isUpdate = ref<boolean>(false);
  const rowId = ref<number>(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '标签编辑' : '标签新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 60,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas: [
      {
        field: 'name',
        label: '标签',
        component: 'Input',
        required: true,
      },
      {
        field: 'sort_order',
        label: '排序',
        component: 'InputNumber',
        required: true,
        defaultValue: 1,
        componentProps: {
          min: 1,
          max: 50,
        },
      },
    ],
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await hotEdit(rowId.value, value);
      } else {
        await hotAdd(value);
      }
      closeModal();
      emit('success', value);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
