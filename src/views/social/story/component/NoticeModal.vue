<template>
  <BasicModal @register="registerModal" title="编辑消息" @ok="handleSubmit" width="50%">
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
  import { ref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import Tinymce from '@/components/Tinymce/src/Editor.vue';
  import { message } from 'ant-design-vue';
  import { storyNoticeSave } from '@/api/social/story';
  import { platformUserList } from '@/api/sys/notice';

  const emit = defineEmits(['success']);
  const record = ref<any>({});
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    record.value = e;
  });
  const [registerForm, { resetFields, validate }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: [
      {
        field: 'type',
        label: '类型',
        component: 'RadioGroup',
        required: true,
        defaultValue: 1,
        componentProps: {
          options: [
            {
              label: '通知',
              value: 1,
            },
          ],
        },
      },
      {
        field: 'title',
        label: '标题',
        component: 'Input',
        required: true,
      },
      {
        field: 'users',
        label: '接收者',
        component: 'ApiSelect',
        componentProps: {
          immediate: true,
          api: platformUserList,
          labelField: 'name',
          valueField: 'id',
          params: { platform_type: 2 },
          mode: 'multiple',
        },
        required: true,
        ifShow: () => !record.value.isUpdate,
      },
      {
        field: 'content',
        label: '内容',
        required: true,
        slot: 'content',
      },
      {
        field: 'remark',
        label: '备注',
        component: 'InputTextArea',
      },
    ],
    showActionButtonGroup: false,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      const { isUpdate, user_id } = record.value;
      const params = {
        ...values,
        users: isUpdate ? [user_id] : values.users,
        platform_type: 2,
      };
      changeOkLoading(true);
      await storyNoticeSave(params);
      emit('success');
      message.success('操作成功');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
