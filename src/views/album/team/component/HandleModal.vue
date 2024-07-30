<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { schemas } from '@/views/album/team/component/componentData';
  import { teamCreate, teamUpdate } from '@/api/album/team';

  const isUpdate = ref<boolean>(false);
  const rowkey = ref<number>(0);
  const emit = defineEmits(['success']);
  const getTitle = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowkey.value = e.record.id;
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { validate, resetFields, setFieldsValue }] = useForm({
    labelWidth: 100,
    baseColProps: {
      span: 24,
    },
    showActionButtonGroup: false,
    schemas,
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      if (value.avatar) {
        value.avatar = value.avatar.data;
      }
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await teamUpdate(rowkey.value, value);
      } else {
        await teamCreate(value);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
