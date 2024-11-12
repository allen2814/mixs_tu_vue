<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    @ok="handleSubmit"
    title="CV信息"
    width="50%"
  >
    <BasicForm @register="registerForm">
      <template #add="{ field }">
        <a-button v-if="Number(field) === 0" @click="add" color="success">+</a-button>
        <a-button v-if="field > 0" @click="del(field)" color="error">-</a-button>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { reactive, ref } from 'vue';
  import { createCv, cvList } from '@/api/album/album';
  import { getInfoList } from '@/api/album/cv';
  import { debounce } from 'lodash-es';
  import { albumRoleList, roleList } from '@/api/album/role';

  const n = ref(0);
  const f = ref(1);
  const row: Recordable = {};

  const albumId = ref(0);

  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    albumId.value = e.album_id;
    for (let h = 0; h < n.value; h++) {
      del(h);
    }
    cvList(e.album_id).then((e) => {
      if (e.length === 0) {
        add();
      } else {
        for (var m = 0; m < e.length; m++) {
          add();
          row[`cv_${m}`] = e[m].cv_id;
          row[`actor_${m}`] = e[m].actor;
          row[`role_${m}`] = e[m].role_id;
          row[`type_${m}`] = e[m].type_id;
          row[`sort_${m}`] = e[m].sort_order;
        }
        setFieldsValue(row);
      }
    });
  });
  const [registerForm, { removeSchemaByField, setFieldsValue, appendSchemaByField, validate }] =
    useForm({
      showActionButtonGroup: false,
      labelWidth: 40,
    });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      await createCv(albumId.value, value);
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
  function add() {
    if (f.value > 100) {
      return;
    }
    appendSchemaByField(
      [
        {
          field: `cv_${n.value}`,
          component: 'ApiSelect',
          label: 'CV',
          required: true,
          colProps: {
            span: 5,
          },
          componentProps: () => {
            const searchAdver = reactive({
              search_key: '',
              pageSize: '200',
            });
            return {
              placeholder: '请选择创作者',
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
          field: `actor_${n.value}`,
          component: 'Input',
          label: '角色',
          colProps: {
            span: 5,
          },
          componentProps: {
            placeholder: '请输入角色',
          },
        },
        {
          field: `role_${n.value}`,
          component: 'ApiSelect',
          label: '角色',
          colProps: {
            span: 5,
          },
          componentProps: () => {
            const searchAdver = reactive({
              search_key: '',
              album_id: albumId.value,
            });
            return {
              placeholder: '请选择角色',
              api: albumRoleList,
              showSearch: true,
              params: searchAdver,
              labelField: 'role.name',
              valueField: 'role_id',
              filterOption: false,
              onSearch: debounce((e) => {
                searchAdver.search_key = e;
              }, 500),
            };
          },
        },
        {
          field: `type_${n.value}`,
          component: 'Select',
          label: '类型',
          required: true,
          colProps: {
            span: 3,
          },
          defaultValue: 1,
          componentProps: {
            options: [
              {
                label: '主役',
                value: 1,
              },
              {
                label: '协役',
                value: 2,
              },
              {
                label: '工作人员',
                value: 3,
              },
            ],
          },
        },
        {
          field: `sort_${n.value}`,
          component: 'InputNumber',
          label: '排序',
          required: true,
          helpMessage: '数值越小排序越靠前',
          colProps: {
            span: 3,
          },
          componentProps: {
            controls: false,
          },
          defaultValue: n.value + 1,
        },
        {
          field: `${n.value}`,
          component: 'Input',
          label: ' ',
          slot: 'add',
          colProps: {
            span: 2,
          },
        },
      ],
      `${n.value - 1}`,
    );

    n.value++;
    f.value++;
  }

  function del(field) {
    removeSchemaByField([
      `cv_${field}`,
      `actor_${field}`,
      `role_${field}`,
      `type_${field}`,
      `${field}`,
      `sort_${field}`,
    ]);
    f.value--;
    if (f.value === 1) {
      n.value = 0;
    }
  }
</script>
