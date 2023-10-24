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
    </BasicForm>
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm, ApiSelect } from '/@/components/Form/index';
  import { computed, unref, ref } from 'vue';
  import { Schemas } from '@/views/audio/novel/data';
  import { authorList } from '@/api/audio/author';
  import { useDebounceFn } from '@vueuse/core';
  import { audioSave, update } from '@/api/audio/novel';
  import { last } from 'lodash-es';

  const isUpdate = ref(true);
  const rowId = ref();
  const getTitle = computed(() => (!unref(isUpdate) ? '新增有声' : '编辑有声'));
  const emit = defineEmits(['success']);

  const keyword = ref<string>('');
  const searchParams = computed(() => {
    return { keyword: unref(keyword) };
  });

  const onSearch = useDebounceFn(handelSearch, 400);

  const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
    resetFields();
    isUpdate.value = data?.isUpdate;

    if (unref(isUpdate)) {
      rowId.value = data.record.articleid;
      let audio = data.record.audio;

      /*updateSchema({
        field: 'sortid',
        componentProps: {
          displayRenderArray: data.record.sortname,
        },
      });*/

      setFieldsValue({
        ...data.record,
        cover: data.record.cover ? [data.record.cover] : '',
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

  const [registerForm, { validate, resetFields, setFieldsValue, updateSchema }] = useForm({
    labelWidth: 100,
    schemas: Schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 12 },
  });

  async function submit() {
    try {
      const values = await validate();
      //values.sortid = last(values.sortid);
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
