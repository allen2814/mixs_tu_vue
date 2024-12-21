<template>
  <BasicModal @register="registerModal" :title="title" @ok="handleSubmit" width="50%">
    <BasicForm @register="registerForm">
      <template #content="{ model, field }">
        <Tinymce v-model="model[field]" />
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/system/notice/data';
  import Tinymce from '@/components/Tinymce/src/Editor.vue';
  import { save, update } from '@/api/sys/notice';
  import { message } from 'ant-design-vue';

  const isUpdate = ref(false);
  const rowId = ref(null);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑公告' : '添加公告'));
  const schemasComp = computed(() =>
    schemas?.filter((item) =>
      unref(isUpdate) ? !['platform_type', 'all_user'].includes(item.field) : item,
    ),
  );
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      setFieldsValue(e.recode);
      rowId.value = e.recode.id;
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 120,
    baseColProps: { span: 24 },
    schemas: schemasComp,
    showActionButtonGroup: false,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      const params = {
        ...values,
        users: !values.all_user ? [] : values.users,
      };
      if (unref(isUpdate)) {
        await update(rowId.value, params);
      } else {
        await save(params);
      }
      emit('success');
      message.success('操作成功');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
