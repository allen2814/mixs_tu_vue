<template>
  <BasicModal @register="registerModal" v-bind="$attrs" :title="getTitle" width="40%" @ok="submit">
    <div class="p-2">
      <BasicForm @register="registerForm">
        <template #audio_url="{ model, field }">
          <BasicUpload
            :value="model[field] ? [model[field]] : []"
            :api="uploadApi"
            maxSize="500"
            maxNumber="1"
            :multiple="false"
            :accept="accept"
            :direct="true"
            :filename="ossPath + '/mp3/'"
          />
        </template>
        <template #lrc_url="{ model, field }">
          <BasicUpload
            :value="model[field] ? [model[field]] : []"
            :api="uploadApi"
            maxSize="500"
            maxNumber="1"
            :multiple="false"
            :accept="accept"
            :direct="true"
            :filename="ossPath + '/lrc/'"
          />
        </template>
      </BasicForm>
    </div>
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicModal, useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { computed, unref, ref } from 'vue';
  import { chapterSchemas } from '@/views/audio/novel/data';
  import BasicUpload from '@/components/Upload/src/BasicUpload.vue';
  import { uploadApi } from '@/api/sys/upload';
  import { addChapter, updateChapter } from '@/api/audio/chapter';

  const accept = ['audio/*'];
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
    if (unref(isUpdate)) {
      rowId.value = data.record.chapterid;
    } else {
      setFieldsValue({
        chapterorder: chapters.value + 1,
      });
    }
  });
  const [registerForm, { resetFields, validate, setFieldsValue }] = useForm({
    showActionButtonGroup: false,
    schemas: chapterSchemas,
    baseColProps: { span: 18 },
    labelWidth: 100,
  });

  async function submit() {
    try {
      const values = await validate();
      console.log(values);
      setModalProps({ confirmLoading: true });
      if (!unref(isUpdate)) {
        await addChapter(values);
      } else {
        await updateChapter(rowId.value, values);
      }
      emits('success', { isUpdate: unref(isUpdate), values: { ...values, id: rowId.value } });
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
