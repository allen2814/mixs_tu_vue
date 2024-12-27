<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" title="创作者分配">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { reactive, ref } from 'vue';
  // import { createCreator } from '@/api/album/album';
  import { debounce } from 'lodash-es';
  import { listUser } from '@/api/user/user';

  const albumId = ref(0);

  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    albumId.value = e.album_id;
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    labelWidth: 100,
    schemas: [
      {
        field: 'user_id',
        label: '创作者',
        component: 'ApiSelect',
        required: true,
        ifShow: ({ model }) => {
          return model.type === 2;
        },
        componentProps: () => {
          const search = reactive({
            search_key: '',
          });
          return {
            api: listUser,
            resultField: 'items',
            labelField: 'lable',
            valueField: 'user_id',
            showSearch: true,
            params: search,
            immediate: true,
            filterOption: false,
            onSearch: debounce((e) => {
              search.search_key = e;
            }, 500),
          };
        },
      },
    ],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      // await createCreator(albumId.value, value);
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
