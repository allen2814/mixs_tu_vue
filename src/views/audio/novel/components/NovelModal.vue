<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="getTitle"
    width="50%"
    :maskClosable="false"
    @ok="submit"
  >
    <BasicForm @register="registerForm">
      <template #author="{ model, field }">
        <ApiSelect
          :api="authorList"
          :showSearch="true"
          v-model:value="model[field]"
          optionFilterProp="label"
          :filterOption="true"
          labelField="nickname"
          valueField="authorid"
          :params="searchParams"
          @search="onSearch"
        />
      </template>
      <template #add="{ field }">
        <a-button v-if="Number(field) === 0" @click="add" color="success">+</a-button>
        <a-button v-if="field > 0" @click="del(field)" color="error">-</a-button>
      </template>
    </BasicForm>
  </BasicModal>
</template>

<script setup lang="tsx">
  import { BasicModal, useModalInner } from '@/components/Modal';
  import { BasicForm, useForm, ApiSelect } from '@/components/Form/index';
  import { computed, unref, ref, reactive } from 'vue';
  import { authorList } from '@/api/audio/author';
  import { actor, audioSave, update } from '@/api/audio/novel';
  import { NovelSchemas } from '@/views/audio/novel/data';
  import { list } from '@/api/audio/follow';
  import { debounce } from 'lodash-es';

  const isUpdate = ref(true);
  const rowId = ref();
  const getTitle = computed(() => (!unref(isUpdate) ? '新增有声' : '编辑有声'));
  const emit = defineEmits(['success']);
  const n = ref(0);
  const f = ref(1);

  const keyword = ref<string>('');
  const searchParams = computed(() => {
    return { keyword: unref(keyword) };
  });
  const searchAdver = reactive({
    select: 'userid',
    search_key: '',
  });

  const onSearch = debounce(handelSearch, 400);
  const row: Recordable = {};

  const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
    resetFields();
    isUpdate.value = data?.isUpdate;
    for (let h = 0; h < n.value; h++) {
      del(h);
    }
    actor(data.record.articleid).then((e) => {
      if (e.length === 0) {
        add();
      } else {
        for (var m = 0; m < e.length; m++) {
          add();
          row[`creator_${m}`] = e[m].author_id;
          row[`role_${m}`] = e[m].role;
        }
        setFieldsValue(row);
      }
    });

    if (unref(isUpdate)) {
      rowId.value = data.record.articleid;
      let audio = data.record.audio;

      setFieldsValue({
        ...data.record,
        is_single_chapter: audio?.is_single_chapter,
        free_duration: audio?.free_duration,
        free_chapter_num: audio?.free_chapter_num,
        is_sale: audio?.is_sale,
        publish_status: audio?.publish_status,
        album_type: audio?.album_type,
        album_variety: audio?.album_variety,
        copyright_type: audio?.copyright_type,
        bookegold: data.record.sell.bookegold,
        bookname: data.record.name.bookname,
        theater_type: audio?.theater_type,
      });
    }
  });

  const [
    registerForm,
    { validate, resetFields, setFieldsValue, removeSchemaByField, appendSchemaByField },
  ] = useForm({
    labelWidth: 100,
    schemas: NovelSchemas,
    showActionButtonGroup: false,
    baseColProps: { span: 12 },
  });

  function add() {
    if (f.value > 4) {
      return;
    }
    appendSchemaByField(
      [
        {
          field: `creator_${n.value}`,
          component: 'ApiSelect',
          label: '创作者',
          required: true,
          colProps: {
            span: 8,
          },
          componentProps: () => {
            return {
              placeholder: '请选择创作者',
              api: list,
              showSearch: true,
              params: searchAdver,
              labelField: 'name',
              valueField: 'userid',
              filterOption: false,
              onSearch: debounce((e) => {
                searchAdver.search_key = e;
              }, 500),
            };
          },
        },
        {
          field: `role_${n.value}`,
          component: 'Input',
          label: '角色',
          required: true,
          colProps: {
            span: 8,
          },
          componentProps: {
            placeholder: '请输入角色',
          },
        },
        {
          field: `${n.value}`,
          component: 'Input',
          label: ' ',
          slot: 'add',
          colProps: {
            span: 8,
          },
        },
      ],
      `${n.value - 1}`,
    );

    n.value++;
    f.value++;
  }

  function del(field) {
    removeSchemaByField([`creator_${field}`, `role_${field}`, `${field}`]);
    f.value--;
    if (f.value === 1) {
      n.value = 0;
    }
  }
  async function submit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      if (unref(isUpdate)) {
        await update(rowId.value, values);
      } else {
        await audioSave(values);
      }
      closeModal();
      emit('success', { isUpdate: unref(isUpdate), values: { ...values, id: rowId.value } });
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }

  function handelSearch(value: string) {
    keyword.value = value;
  }
</script>
