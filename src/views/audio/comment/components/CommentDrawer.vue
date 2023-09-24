<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="registerModel"
    title="新增评论"
    @ok="handleSubmit"
    width="30%"
  >
    <div class="text-gray-400 pl-15 pr-10 pt-4">
      请勿上传<span class="text-red-500">低质量、重复、涉黄涉政</span
      >的评论，情节严重者将关闭您的虚拟评论功能
    </div>
    <div class="pt-4">
      <BasicForm @register="registerForm">
        <template #chapter="{ model }">
          <ApiSelect
            :api="chapterList"
            :params="{ articleid: model['article_id'] }"
            resultField="items"
            labelField="name"
            valueField="chapterid"
          />
        </template>
      </BasicForm>
    </div>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import { BasicForm, useForm } from '/@/components/Form';
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { Schemas } from '@/views/audio/comment/data';
  import ApiSelect from '@/components/Form/src/components/ApiSelect.vue';
  import { chapterList } from '@/api/audio/chapter';

  const emit = defineEmits(['success']);
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 120,
    schemas: Schemas,
    baseColProps: { span: 22 },
  });

  const [registerModel, { setModalProps, closeModal }] = useDrawerInner(async (data: any) => {
    await resetFields();
    await setFieldsValue({ article_id: data.article_id });
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      await store(values);
      setModalProps({ confirmLoading: true });
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

<style scoped lang="less"></style>
