<template>
  <BasicModal @register="registerModal" @ok="handleSubmit" :title="title" :maskClosable="false">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/featured/cv/component/component_data';
  import { saveRecCv } from '@/api/featured/rec';

  const emit = defineEmits(['success']);
  const isUpdate = ref<boolean>(false);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    isUpdate.value = e.isUpdate;
  });
  const [registerForm, { validate }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
    schemas,
    fieldMapToTime: [['between_time', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss']],
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      console.log(value);
      if (!unref(isUpdate)) {
        await saveRecCv(value);
      }
      changeOkLoading(true);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
