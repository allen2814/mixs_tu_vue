<template>
  <BasicModal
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
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicForm, useForm } from '@/components/Form';
  import { Schemas } from '@/views/album/comment/data';
  import { getAudioList } from '@/api/album/audio';
  import { computed, ref, unref } from 'vue';
  import { saveComment, updateComment } from '@/api/album/comment';
  import { useModalInner } from '@/components/Modal';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';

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

  const [registerModel, { setModalProps, closeModal }] = useModalInner(async (data: any) => {
    await resetFields();
    setFieldsValue({ album_id: data.album_id });
    isUpdate.value = data?.isUpdate;
    const loadData = await getAudioList({ album_id: data.album_id });
    //循环loadData中的每项info.name赋值为name
    loadData.forEach((item: any) => {
      item.name = item.info.name;
    });
    updateSchema([
      {
        field: 'album_sound_id',
        componentProps: {
          options: loadData,
          fieldNames: { label: 'name', value: 'album_sound_id' },
          // displayRender: handleRenderDisplay,
        },
      },
      {
        field: 'date_type',
        show: !unref(isUpdate),
      },
    ]);

    if (unref(isUpdate)) {
      rowId.value = data.record.article_comment_id;
      chapterName.value = data.record.sound.info.name;

      setFieldsValue({ ...data.record });
    }
  });

  function handleRenderDisplay() {
    return chapterName.value;
  }

  async function handleSubmit() {
    try {
      const values = await validate();
      if (values.album_sound_id.constructor === Array) {
        values.album_sound_id = values.album_sound_id[0];
      }
      setModalProps({ confirmLoading: true });
      if (unref(isUpdate)) {
        await updateComment(values);
      } else {
        await saveComment(values);
      }
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

<style scoped lang="less"></style>
