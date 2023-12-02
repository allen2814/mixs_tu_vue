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
        <Button v-if="Number(field) === 0" @click="add" color="success">+</Button>
        <Button v-if="field > 0" @click="del(field)" color="error">-</Button>
      </template>
    </BasicForm>
  </BasicModal>
</template>

<script setup lang="tsx">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm, ApiSelect, FormSchema } from '/@/components/Form/index';
  import { computed, unref, ref } from 'vue';
  import { authorList } from '@/api/audio/author';
  import { useDebounceFn } from '@vueuse/core';
  import { audioSave, typeList, update } from '@/api/audio/novel';
  import { uploadImgApi } from '@/api/sys/upload';
  import { FormItem, FormItemRest, Input, Select, Button } from 'ant-design-vue';
  import { UploadFile } from 'ant-design-vue/es/upload/interface';
  import { usePermission } from '@/hooks/web/usePermission';

  const isUpdate = ref(true);
  const rowId = ref();
  const getTitle = computed(() => (!unref(isUpdate) ? '新增有声' : '编辑有声'));
  const emit = defineEmits(['success']);
  const n = ref(1);
  const f = ref(1);

  const keyword = ref<string>('');
  const searchParams = computed(() => {
    return { keyword: unref(keyword) };
  });

  const onSearch = useDebounceFn(handelSearch, 400);
  const { hasPermission } = usePermission();

  const Schemas: FormSchema[] = [
    {
      field: 'booktype',
      label: '类型',
      component: 'Input',
      defaultValue: 3,
      show: false,
    },
    {
      field: 'cover',
      label: '封面',
      component: 'ImageUpload',
      required: true,
      colProps: {
        span: 24,
      },
      componentProps: {
        api: uploadImgApi,
        name: 'image',
        maxSize: 5,
        maxNumber: 1,
        multiple: false,
        accept: ['image/*'],
      },
    },
    {
      field: 'articlename',
      label: '书名',
      component: 'Input',
      required: true,
    },
    {
      field: 'bookname',
      label: '原书名',
      component: 'Input',
    },
    {
      field: 'fullflag',
      label: '状态',
      component: 'RadioGroup',
      required: true,
      defaultValue: 2,
      componentProps: {
        options: [
          {
            label: '连载',
            value: 1,
          },
          {
            label: '完结',
            value: 2,
          },
        ],
      },
    },
    {
      field: 'sortid',
      label: '分类',
      required: true,
      component: 'ApiSelect',
      colProps: {
        span: 10,
      },
      componentProps: {
        api: typeList,
        params: { pid: 19 },
        dataField: 'data',
        labelField: 'name',
        valueField: 'typeid',
      },
    },
    {
      field: 'is_single_chapter',
      label: '章节类型',
      component: 'RadioGroup',
      defaultValue: 0,
      required: true,
      componentProps: {
        options: [
          {
            label: '单章节',
            value: 1,
          },
          {
            label: '多章节',
            value: 0,
          },
        ],
      },
    },
    {
      field: 'free_duration',
      label: '免费时长',
      component: 'InputNumber',
      defaultValue: 10,
      required: true,
      colProps: {
        span: 6,
      },
      componentProps: {
        addonAfter: '秒',
      },
      ifShow: ({ values }) => {
        return values.is_single_chapter === 1;
      },
    },
    {
      field: 'free_chapter_num',
      label: '免费章节',
      component: 'InputNumber',
      defaultValue: 1,
      required: true,
      componentProps: {
        addonAfter: '章',
      },
      colProps: {
        span: 6,
      },
      ifShow: ({ values }) => {
        return values.is_single_chapter === 0;
      },
    },
    {
      field: 'is_sale',
      label: '销售状态',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '上架',
            value: 1,
          },
          {
            label: '下架',
            value: 0,
          },
          {
            label: '暂停销售',
            value: 2,
          },
        ],
      },
      ifShow: () => {
        return hasPermission(['audio:novel:field']);
      },
    },
    {
      field: 'publish_status',
      label: '专辑类型',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '免费专辑',
            value: 1,
          },
          {
            label: '会员专辑',
            value: 3,
          },
          {
            label: '付费专辑',
            value: 2,
          },
        ],
      },
      ifShow: () => {
        return hasPermission(['audio:novel:field']);
      },
    },
    {
      field: 'album_type',
      label: '独家类型',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '非独家',
            value: 0,
          },
          {
            label: '独家',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'album_variety',
      label: '有声类型',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '短播剧',
            value: 1,
          },
          {
            label: '广播剧',
            value: 2,
          },
        ],
      },
    },
    {
      field: 'theater_type',
      label: '剧场类型',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '无剧场',
            value: 1,
          },
          {
            label: '悬疑剧场',
            value: 2,
          },
          {
            label: '甜宠剧场',
            value: 3,
          },
        ],
      },
    },
    {
      field: 'copyright_type',
      label: '版权来源',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '自制',
            value: 1,
          },
          {
            label: '第三方',
            value: 2,
          },
        ],
      },
      ifShow: () => {
        return hasPermission(['audio:novel:field']);
      },
    },
    {
      field: 'senselevel',
      label: '敏感度',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      componentProps: {
        options: [
          {
            label: '清水',
            value: 1,
          },
          {
            label: '擦边',
            value: 2,
          },
          {
            label: '严重',
            value: 3,
          },
        ],
      },
      ifShow: () => {
        return hasPermission(['audio:novel:field']);
      },
    },
    {
      field: 'bookegold',
      label: '售价',
      component: 'InputNumber',
      defaultValue: 0,
      required: true,
      componentProps: {
        addonAfter: 'FM点',
      },
      colProps: {
        span: 6,
      },
    },
    {
      field: 'tags',
      component: 'InputTextArea',
      label: '标签',
      colProps: {
        span: 20,
      },
    },
    {
      field: 'intro',
      label: '简介',
      component: 'InputTextArea',
      colProps: {
        span: 20,
      },
      componentProps: {
        rows: 5,
      },
    },
    {
      field: 'userid_0',
      fields: ['role_0'],
      component: 'Input',
      renderColContent({ model, field }, { disabled }) {
        return (
          <FormItem name="typeKey" label="创作团队" class="ml-9">
            <Input.Group compact>
              <Select
                allowClear
                disabled={disabled}
                style="width: 200px"
                v-model:value={model[field]}
              >
                <Select.Option value="公司名称">公司名称</Select.Option>
                <Select.Option value="产品名称">产品名称</Select.Option>
              </Select>
              <FormItemRest>
                <Input
                  style="width: calc(100% - 260px); margin-left: -1px;"
                  placeholder="请输入角色"
                  v-model:value={model['typeValue']}
                  disabled={disabled}
                />
              </FormItemRest>
            </Input.Group>
          </FormItem>
        );
      },
      colProps: {
        span: 16,
      },
      dynamicDisabled: ({ values }) => {
        return !!values.field_disabled;
      },
    },
    {
      field: '0',
      component: 'Input',
      label: ' ',
      slot: 'add',
      colProps: {
        span: 6,
      },
    },
  ];

  const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
    resetFields();
    isUpdate.value = data?.isUpdate;

    if (unref(isUpdate)) {
      rowId.value = data.record.articleid;
      let audio = data.record.audio;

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

  const [
    registerForm,
    { validate, resetFields, setFieldsValue, removeSchemaByField, appendSchemaByField },
  ] = useForm({
    labelWidth: 100,
    schemas: Schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 12 },
  });

  async function submit() {
    try {
      const values = await validate();
      values.cover = values.cover.map(function (item: UploadFile) {
        if (item.response) {
          return item.response.url;
        }
        return item;
      });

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

  function add() {
    if (f.value > 4) {
      return;
    }
    appendSchemaByField(
      [
        {
          field: `userid_${n.value}`,
          fields: [`role_${n.value}`],
          component: 'Input',
          renderColContent({ model, field }, { disabled }) {
            return (
              <FormItem name="typeKey" label="" class="ml-25">
                <Input.Group compact>
                  <Select
                    allowClear
                    disabled={disabled}
                    style="width: 200px"
                    v-model:value={model[field]}
                  >
                    <Select.Option value="1">团队1</Select.Option>
                    <Select.Option value="2">团队2</Select.Option>
                  </Select>
                  <FormItemRest>
                    <Input
                      style="width: calc(100% - 260px); margin-left: -1px;"
                      placeholder="请输入角色"
                      v-model:value={model['typeValue']}
                      disabled={disabled}
                    />
                  </FormItemRest>
                </Input.Group>
              </FormItem>
            );
          },
          colProps: {
            span: 16,
          },
          dynamicDisabled: ({ values }) => {
            return !!values.field_disabled;
          },
        },
        {
          field: `${n.value}`,
          component: 'Input',
          label: ' ',
          slot: 'add',
          colProps: {
            span: 6,
          },
        },
      ],
      `${n.value - 1}`,
    );

    n.value++;
    f.value++;
  }

  function del(field) {
    removeSchemaByField([`userid_${field}`, `${field}`]);
    f.value--;
    if (f.value === 1) {
      n.value = 1;
    }
  }
</script>
