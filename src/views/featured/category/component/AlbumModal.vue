<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { listAlbums } from '@/api/album/album';
  import { getAudioList } from '@/api/album/audio';
  import { uploadImgApi } from '@/api/sys/upload';
  import { saveRecommend, updateRecommend } from '@/api/featured/rec';
  import { debounce } from 'lodash-es';

  const rowId = ref(0);
  const isUpdate = ref(false);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      setFieldsValue(e.record);
    } else {
      setFieldsValue({ category_id: e.category_id });
    }
    updateSchema([
      {
        field: 'thumb_url',
        itemProps: {
          extra: '文件最大10MB，支持jpg、png、gif格式,宽高' + e.size.width + '*' + e.size.height,
        },
      },
    ]);
  });
  const [registerForm, { updateSchema, validate, setFieldsValue }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: [
      {
        field: 'category_id',
        label: '分类',
        component: 'InputNumber',
        required: true,
        show: false,
      },
      {
        field: 'album_id',
        label: '关联剧集',
        component: 'ApiSelect',
        required: true,
        componentProps: ({ formModel }) => {
          const searchAdver = reactive({
            keyword: '',
          });
          return {
            api: listAlbums,
            resultField: 'items',
            labelField: 'info.name',
            valueField: 'album_id',
            params: searchAdver,
            showSearch: true,
            filterOption: false,
            onChange: () => {
              formModel.sound_id = [];
            },
            onSearch: debounce((e) => {
              searchAdver.keyword = e;
            }, 500),
          };
        },
      },
      {
        field: 'sound_id',
        label: '关联音频',
        component: 'ApiSelect',
        componentProps: ({ formModel }) => {
          if (!formModel.album_id) {
            return {
              options: [],
            };
          }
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
          api: uploadImgApi,
          uploadParams: {
            storage_mode: 2,
          },
          name: 'image',
          maxNumber: 1,
          multiple: false,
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
      },
    ],
    showActionButtonGroup: false,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await updateRecommend(rowId.value, value);
      } else {
        await saveRecommend(value);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
