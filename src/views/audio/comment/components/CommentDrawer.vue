<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="registerModel"
    :title="getTitle"
    @ok="handleSubmit"
    :showFooter="true"
    width="30%"
  >
    <div class="text-gray-400 pl-15 pr-10 pt-4">
      请勿上传<span class="text-red-500">低质量、重复、涉黄涉政</span
      >的评论，情节严重者将关闭您的虚拟评论功能
    </div>
    <div class="pt-4">
      <BasicForm @register="registerForm" />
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
  import { computed, ref, unref } from 'vue';
  import { store, update } from '@/api/audio/comment';

  const emit = defineEmits(['success']);
  const isUpdate = ref<Boolean>(false);
  const rowId = ref(0);
  const getTitle = computed(() => {
    return unref(isUpdate) ? '更新评论' : '新增评论';
  });
  const chapterName = ref('');
  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 120,
    schemas: Schemas,
    baseColProps: { span: 22 },
  });

  const [registerModel, { setDrawerProps, closeDrawer }] = useDrawerInner(async (data: any) => {
    resetFields();
    setFieldsValue({ article_id: data.article_id });
    isUpdate.value = data?.isUpdate;
    const loadData = await chapterList({ articleid: data.article_id });

    updateSchema({
      field: 'chapter_id',
      componentProps: {
        options: loadData.items,
        fieldNames: { label: 'name', value: 'chapterid' },
        displayRender: handleRenderDisplay,
      },
    });

    if (unref(isUpdate)) {
      rowId.value = data.record.article_comment_id;
      chapterName.value = data.record.chapter?.name;

      updateSchema({
        field: 'date_type',
        show: false,
      });

      setFieldsValue({ ...data.record });
    }
  });

  function handleRenderDisplay() {
    return chapterName.value;
  }

  async function handleSubmit() {
    try {
      const values = await validate();
      if (values.chapter_id.constructor === Array) {
        values.chapter_id = values.chapter_id[0];
      }

      setDrawerProps({ confirmLoading: true });
      if (unref(isUpdate)) {
        await update(rowId.value, values);
      } else {
        await store(values);
      }
      closeDrawer();
      emit('success');
    } finally {
      setDrawerProps({ confirmLoading: false });
    }
  }
</script>

<style scoped lang="less"></style>
