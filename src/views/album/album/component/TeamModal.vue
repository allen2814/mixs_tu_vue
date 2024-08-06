<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleOk" title="制作组绑定">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { getTeamBind, teamBind, teamList } from '@/api/album/team';
  import { reactive, ref } from 'vue';
  import { debounce } from 'lodash-es';

  const albumId = ref(0);
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner(async (e) => {
    await resetFields();
    albumId.value = e.album_id;
    const teamId = await getTeamBind(e.album_id);
    await setFieldsValue({ user_product_team_id: teamId.team_id });
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 80,
    baseColProps: {
      span: 24,
    },
    showActionButtonGroup: false,
    schemas: [
      {
        field: 'user_product_team_id',
        label: '制作组',
        required: true,
        component: 'ApiSelect',
        componentProps: () => {
          const searchAdver = reactive({
            keyword: '',
          });
          return {
            api: teamList,
            labelField: 'nickname',
            valueField: 'user_product_team_id',
            resultField: 'items',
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
    ],
  });

  async function handleOk() {
    try {
      const values = await validate();
      changeOkLoading(true);
      await teamBind({ ...values, album_id: albumId.value });
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
