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
  import { cvAdd, cvEdit } from '@/api/album/rank';
  import { getInfoList } from '@/api/album/cv';

  const isUpdate = ref<boolean>(false);
  const rowId = ref<number>(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? 'CV编辑' : 'CV新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.cv_search_hot_id;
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
        field: 'cv_id',
        label: 'CV',
        component: 'ApiSelect',
        required: true,
        componentProps: () => {
          const searchAdver = reactive({
            pageSize: '200',
            search_key: '',
          });
          return {
            api: getInfoList,
            showSearch: true,
            params: searchAdver,
            resultField: 'items',
            labelField: 'nickname',
            valueField: 'cv_id',
            filterOption: false,
            onSearch: debounce((e) => {
              searchAdver.search_key = e;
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
        await cvEdit(rowId.value, value);
      } else {
        await cvAdd(value);
      }
      closeModal();
      emit('success', value);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
