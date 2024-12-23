<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, unref } from 'vue';
  import { message } from 'ant-design-vue';
  import { schemas, updateSchemas } from '../data';
  import { createRedeem, editRedeem } from '@/api/promotion/redeem';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    Object.assign(data, {
      ...e,
    });
    if (e.isUpdate) {
      setFieldsValue({ ...e.record });
    }
  });
  const schemasFilter = computed(() => {
    return data.isUpdate
      ? [
          ...(schemas?.filter((it) => !['total', 'type'].includes(it?.field)) || []),
          ...updateSchemas,
        ]
      : schemas;
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 100,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas: schemasFilter,
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(data.isUpdate)) {
        const id = data.record.id;
        await editRedeem(id, value);
      } else {
        await createRedeem({ ...value, card_type: data.activeKey });
      }
      closeModal();
      emit('success', value);
      message.success('操作成功');
    } catch (error) {
      console.log(error);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
