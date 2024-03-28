<template>
  <BasicModal @register="registerModal" @ok="handleSubmit" width="30%">
    <BasicForm @register="registerForm">
      <template #info_url="{ model, field }">
        <BasicUpload
          :api="uploadApi"
          :maxSize="300"
          :maxNumber="1"
          :multiple="false"
          :accept="['audio/*']"
          :direct="true"
          :path="path + '/mp3/'"
          @upload="handleUpload"
          v-model:value="model[field]"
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
  import { ref, unref } from 'vue';
  import BasicUpload from '@/components/Upload/src/BasicUpload.vue';
  import { uploadApi } from '@/api/sys/upload';
  import { audioDuration, counts } from '@/api/album/audio';

  const rowId = ref(0);
  const isUpdate = ref(false);
  const path = ref('');
  const albumId = ref(0);
  const [registerModal] = useModalInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    const album_id = e.record.album_id;
    albumId.value = album_id;
    path.value = 'audio/' + Math.floor(album_id / 1000) + '/' + album_id;
    setFieldsValue({ album_id: album_id });

    updateSchema([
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
      info.url = info.url ? [info.url] : '';
      info.lrc_url = info.lrc_url ? [info.lrc_url] : '';
      setFieldsValue({ ...e.record });
    } else {
      const order = await counts(album_id);
      setFieldsValue({ sort_order: order });
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas,
  });

  async function handleSubmit() {
    const values = await validate();
    console.log(values);
    console.log('submit');
  }

  function handleUpload(e) {
    const data = e[0];
    audioDuration({ file: data.file }).then((d) => {
      const duration = d.data.data.seconds;
      setFieldsValue({ 'info.duration': duration });
    });
  }
</script>
