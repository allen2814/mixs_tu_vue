<template>
  <BasicModal @register="registerModal" v-bind="$attrs" :title="getTitle" width="40%" @ok="submit">
    <div class="p-2">
      <BasicForm @register="registerForm" />
    </div>
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicModal, useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { computed, unref, ref } from 'vue';
  import { chapterSchemas } from '@/views/audio/novel/data';
  import { addChapter, updateChapter } from '@/api/audio/chapter';

  const isUpdate = ref<boolean>(false);
  const rowId = ref(0);
  const articleId = ref();
  const ossPath = ref<string>();
  const chapters = ref(0);
  const getTitle = computed(() => (unref(isUpdate) ? '编辑章节' : '新增章节'));
  const emits = defineEmits(['success']);

  const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
    resetFields();

    isUpdate.value = data.isUpdate;
    const aid = data.record.articleid;
    articleId.value = aid;
    ossPath.value = Math.floor(aid / 1000) + '/' + aid;
    chapters.value = data.record.chapters;

    setFieldsValue({
      articleid: aid,
    });
    updateSchema([
      {
        field: 'audio_url',
        componentProps: {
          filename: ossPath.value + '/mp3/',
        },
      },
    ]);
    if (unref(isUpdate)) {
      rowId.value = data.record.chapterid;

      setFieldsValue({
        ...data.record,
        audio_url: [data.record.audio.audio_url],
        lrc_url: data.record.audio.lrc_url ? [data.record.audio.lrc_url] : '',
      });
    } else {
      setFieldsValue({
        chapterorder: chapters.value + 1,
      });
    }
  });
  const [registerForm, { resetFields, validate, setFieldsValue, updateSchema }] = useForm({
    showActionButtonGroup: false,
    schemas: chapterSchemas,
    baseColProps: { span: 18 },
    labelWidth: 100,
  });

  async function submit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      if (!unref(isUpdate)) {
        await addChapter(values);
      } else {
        await updateChapter(rowId.value, values);
      }
      closeModal();
      emits('success', { isUpdate: unref(isUpdate), values: { ...values, id: rowId.value } });
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
