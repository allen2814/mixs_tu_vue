<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { listAlbums } from '@/api/album/album';
  import { getAudioList } from '@/api/album/audio';

  const isUpdate = ref(false);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    updateSchema([
      {
        field: 'thumb_url',
        itemProps: {
          extra: '文件最大10MB，支持jpg、png、gif格式,宽高' + e.size.width + '*' + e.size.height,
        },
      },
    ]);
  });
  const [registerForm, { updateSchema }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: [
      {
        field: 'album_id',
        label: '关联剧集',
        component: 'ApiSelect',
        required: true,
        componentProps: ({ formModel }) => {
          return {
            api: listAlbums,
            resultField: 'items',
            labelField: 'info.name',
            valueField: 'album_id',
            onChange: () => {
              formModel.sound_id = [];
            },
          };
        },
      },
      {
        field: 'sound_id',
        label: '关联音频',
        component: 'ApiSelect',
        componentProps: ({ formModel }) => {
          return {
            api: getAudioList,
            params: { album_id: formModel.album_id },
            immediate: false,
            resultField: 'items',
            labelField: 'info.full_name',
            valueField: 'album_sound_id',
          };
        },
      },
      {
        field: 'thumb_url',
        label: '图片',
        component: 'ImageUpload',
        required: true,
        componentProps: {
          maxSize: 10,
        },
      },
      {
        field: 'sort_order',
        label: '排序',
        defaultValue: 1,
        component: 'InputNumber',
        required: true,
      },
      {
        field: 'status',
        label: '状态',
        component: 'RadioGroup',
        required: true,
        defaultValue: 1,
        componentProps: {
          options: [
            { label: '启用', value: 1 },
            { label: '禁用', value: 0 },
          ],
        },
      },
      {
        field: 'description',
        label: '描述',
        component: 'InputTextArea',
        required: true,
      },
    ],
    showActionButtonGroup: false,
  });
</script>
