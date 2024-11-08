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
  import { schemas, customSchemas } from '@/views/setting/crontab/data';
  import { edit, save } from '@/api/setting/crontab';
  import { message } from 'ant-design-vue';

  const isUpdate = ref<boolean>(false);
  const isSystem = ref<boolean>(true);
  const rowId = ref<number>(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑任务' : '新增任务'));
  const [registerModal, { setModalProps, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    isSystem.value = e.isSystem;

    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      const json = JSON.parse(e.record.parameter ?? '{}');
      const val = isUpdate.value
        ? {
            min: json['-i'],
            max: json['-m'],
          }
        : {};
      setFieldsValue({ ...e.record, ...val });
    }
  });
  const dynamicSchemas = computed(() => (isSystem.value ? customSchemas : schemas));
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    showActionButtonGroup: false,
    baseColProps: {
      span: 20,
    },
    labelWidth: 100,
    schemas: dynamicSchemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      const res = { crontab_type: isSystem.value ? 'custom' : 'system', ...values };
      if (unref(isUpdate)) {
        await edit(rowId.value, { ...res });
        message.success('修改成功');
      } else {
        message.success('添加成功');
        await save({ ...res });
      }
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
