<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, ref, unref } from 'vue';
  import { debounce } from 'lodash-es';
  import { listAlbums } from '@/api/album/album';
  import { albumAdd, albumEdit } from '@/api/album/rank';

  const isUpdate = ref<boolean>(false);
  const rowId = ref<number>(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '剧集编辑' : '剧集新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.album_search_hot_id;
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 60,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas: [
      {
        field: 'album_id',
        label: '剧名',
        component: 'ApiSelect',
        required: true,
        componentProps: () => {
          const searchAdver = reactive({
            keyword: '',
          });
          return {
            api: listAlbums,
            resultField: 'items',
            labelField: 'info.name',
            valueField: 'album_id',
            immediate: true,
            showSearch: true,
            params: searchAdver,
            filterOption: false,
            onSearch: debounce((e) => {
              searchAdver.keyword = e;
            }, 500),
          };
        },
      },
      {
        field: 'sort_order',
        label: '排序',
        component: 'InputNumber',
        required: true,
        defaultValue: 1,
        componentProps: {
          min: 1,
          max: 50,
        },
      },
    ],
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await albumEdit(rowId.value, value);
      } else {
        await albumAdd(value);
      }
      closeModal();
      emit('success', value);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
