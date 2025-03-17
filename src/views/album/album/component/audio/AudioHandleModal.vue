<template>
  <BasicModal @register="registerModal" @ok="handleSubmit" width="30%" :title="title">
    <BasicForm @register="registerForm">
      <template #info_url="{ model, field }">
        <BasicUpload
          :api="uploadApi"
          :maxSize="5000"
          :maxNumber="1"
          :multiple="false"
          :accept="['audio/*']"
          :direct="true"
          :path="path + '/mp3/'"
          @upload="handleUpload"
          v-model:value="model[field]"
        />
      </template>
      <template #video_url="{ model, field }">
        <BasicUpload
          :api="uploadApi"
          :maxSize="5000"
          :maxNumber="1"
          :multiple="false"
          :accept="['video/*']"
          :direct="true"
          :path="path + '/video/'"
          @upload="handleUpload"
          v-model:value="model[field]"
        />
      </template>
      <template #info_color="{ model, field }">
        <color-picker
          v-model:pureColor="model[field]"
          pickerType="chrome"
          format="rgb"
          :debounce="200"
          @update:pure-color="updatePureColor"
        />
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/album/album/component/audio/data';
  import { computed, ref, unref } from 'vue';
  import BasicUpload from '@/components/Upload/src/BasicUpload.vue';
  import { uploadApi } from '@/api/sys/upload';
  import { addAudio, audioDuration, counts, updateAudio } from '@/api/album/audio';
  import { extractRgbValues, formatRgbString } from '@/utils/color';

  const rowId = ref(0);
  const cover_color = ref('');
  const isUpdate = ref(false);
  const path = ref('');
  const albumId = ref(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    const album_id = e.record.album_id;
    albumId.value = album_id;
    path.value = 'audio/' + Math.floor(album_id / 1000) + '/' + album_id;
    await setFieldsValue({ album_id: album_id });
    await updateSchema([
      {
        field: 'info.lrc_url',
        componentProps: {
          path: path.value + '/lrc/',
        },
      },
    ]);

    if (unref(isUpdate)) {
      rowId.value = e.record.album_sound_id;
      const { info } = e.record;
      //判断info.url是否数组,不是数组则改为数组类型
      if (!Array.isArray(info.url)) {
        info.url = [info.url];
      }
      if (e.record.sound_type == 2) {
        info.video_url = info.url;
      }
      if (!Array.isArray(info.lrc_url)) {
        //判断是否为空或者为null,则改为数组类型
        info.lrc_url = info.lrc_url ? [info.lrc_url] : [];
      }
      const color = formatRgbString(e.record.info.cover_color);
      cover_color.value = color;
      info.duration = e.record.duration;
      await setFieldsValue({ ...e.record, 'info.cover_color': color });
    } else {
      const order = await counts(album_id);
      await setFieldsValue({ sort_order: order.count + 1 });
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      if (values.sound_type == 2) {
        values.info.url = values.info.video_url;
      }
      values.info.cover_color = extractRgbValues(values.info.cover_color);
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await updateAudio(values);
      } else {
        await addAudio(values);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }

  async function handleUpload(e) {
    const data = e[0];
    const response = await audioDuration({ file: data.file });
    const duration = response.data.data.seconds;
    await setFieldsValue({ 'info.duration': duration });
  }

  const updatePureColor = (newColor) => {
    setFieldsValue({ 'info.cover_color': newColor });
    cover_color.value = newColor;
  };
</script>
