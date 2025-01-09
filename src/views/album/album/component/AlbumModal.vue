<template>
  <BasicModal
    @register="registerModal"
    :title="title"
    @ok="handleSubmit"
    :maskClosable="false"
    v-bind="$attrs"
    width="40%"
  >
    <BasicForm @register="registerForm">
      <template #tags>
        <template v-for="(tag, index) in state.tags" :key="index">
          <Tooltip v-if="tag.length > 20" :title="tag">
            <Tag color="#2db7f5" class="!mr-2 mt-1" :closable="true" @close="handleClose(tag)">
              {{ tag.slice(0, 20) + '...' }}
            </Tag>
          </Tooltip>
          <Tag v-else color="#2db7f5" class="!mr-2 mt-1" :closable="true" @close="handleClose(tag)">
            {{ tag }}
          </Tag>
        </template>
        <Input
          v-model:value="state.inputValue"
          v-if="state.inputVisible"
          ref="inputRef"
          type="text"
          size="small"
          :style="{ width: '78px' }"
          @blur="handleInputConfirm"
          @keyup.enter="handleInputConfirm"
        />
        <Tag v-else class="site-tag-plus" @click="showInput">
          <plus-outlined />
          新增
        </Tag>
      </template>
      <template #cron_rule="{ model, field }">
        <FormItem :name="field" label="更新时间" :rules="[{ required: true }]">
          <inputGroup compact>
            <Select allowClear v-model:value="model[field]" placeholder="更新周期" class="w-1/2">
              <Select.Option :key="item.value" :value="item.value" v-for="item in weekOption">
                {{ item.label }}
              </Select.Option>
            </Select>
            <FormItemRest>
              <TimePicker
                v-model:value="model['cron_rule_time']"
                class="w-1/2"
                format="HH:mm"
                valueFormat="HH:mm"
              />
            </FormItemRest>
          </inputGroup>
        </FormItem>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="tsx">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, nextTick, onMounted, reactive, ref, unref } from 'vue';
  import { BasicForm, FormSchema, useForm } from '@/components/Form';
  import {
    Tooltip,
    Tag,
    Input,
    FormItem,
    Select,
    FormItemRest,
    InputGroup,
    TimePicker,
  } from 'ant-design-vue';
  import { PlusOutlined } from '@ant-design/icons-vue';
  import { createAlbum, seriesList, updateAlbum } from '@/api/album/album';
  import { listSort } from '@/api/album/sort';
  import { uploadImgApi } from '@/api/sys/upload';
  import dayjs from 'dayjs';

  const inputRef = ref();
  const state = reactive({
    inputVisible: false,
    tags: [],
    inputValue: '',
  });
  const series = ref();
  const weekOption = [
    { label: '每周一', value: '1' },
    { label: '每周二', value: '2' },
    { label: '每周三', value: '3' },
    { label: '每周四', value: '4' },
    { label: '每周五', value: '5' },
    { label: '每周六', value: '6' },
    { label: '每周日', value: '7' },
  ];
  onMounted(async () => {
    series.value = await seriesList();
  });
  const isUpdate = ref(false);
  const rowId = ref(0);
  const emit = defineEmits(['ok']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const showPublishAt = computed(() => isUpdate.value);
  const custom_typeKey2typeValueRules = (model) => {
    return [
      {
        required: true,
        validator: async () => {
          if (!model.series_alias) return Promise.reject('请输入季数');
          Promise.resolve();
        },
      },
    ];
  };
  //@ts-ignore
  const schemas: FormSchema[] = [
    {
      field: 'album.status',
      label: '上架状态',
      component: 'Switch',
      defaultValue: 0,
      show: false,
      componentProps: {
        checkedChildren: '上架',
        unCheckedChildren: '下架',
        checkedValue: 1,
        unCheckedValue: 0,
      },
    },
    {
      field: 'info.name',
      label: '剧集名',
      component: 'Input',
      required: true,
    },
    {
      field: 'info.alias',
      label: '别名',
      component: 'Input',
    },
    {
      field: 'info.cover',
      label: '封面',
      component: 'ImageUpload',
      required: true,
      componentProps: {
        api: uploadImgApi,
        uploadParams: {
          storage_mode: 2,
        },
        name: 'image',
        maxSize: 5,
        maxNumber: 1,
        multiple: false,
      },
    },
    {
      field: 'info.album_sort_id',
      label: '上级分类',
      component: 'TreeSelect',
      componentProps: {
        fieldNames: {
          label: 'name',
          value: 'id',
        },
      },
      colProps: { span: 12 },
    },
    {
      field: 'info.author',
      label: '原著作者',
      component: 'Input',
      colProps: { span: 12 },
    },
    {
      field: 'publish_at',
      label: '发布时间',
      component: 'DatePicker',
      ifShow: () => unref(showPublishAt),
      componentProps: {
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        showTime: true,
      },
      colProps: { span: 12 },
    },
    {
      field: 'info.tags',
      label: '标签',
      slot: 'tags',
    },
    {
      field: 'info.intro',
      label: '简介',
      component: 'InputTextArea',
      componentProps: {
        autoSize: { minRows: 4, maxRows: 7 },
      },
    },
    {
      field: 'info.status',
      label: '剧集状态',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      colProps: { span: 12 },
      componentProps: {
        options: [
          { label: '连载中', value: 2 },
          { label: '已完结', value: 1 },
        ],
      },
    },
    {
      field: 'info.series_type',
      label: '系列类型',
      required: true,
      component: 'RadioGroup',
      colProps: { span: 12 },
      defaultValue: 1,
      componentProps: {
        options: [
          {
            label: '全一季',
            value: 1,
          },
          {
            label: '全一期',
            value: 2,
          },
          {
            label: '多季',
            value: 3,
          },
        ],
      },
    },
    {
      label: '更新时间',
      field: 'cron_rule_date',
      fields: ['cron_rule_time'],
      component: 'Input',
      required: true,
      colSlot: 'cron_rule',
      colProps: { span: 12 },
      ifShow: ({ values }) => {
        return values['info.status'] === 2 && values['info.series_type'] !== 2;
      },
    },
    {
      label: '更新时间',
      field: 'cron_date',
      component: 'DatePicker',
      colProps: { span: 12 },
      ifShow: ({ values }) => {
        return values['info.status'] === 2 && values['info.series_type'] === 2;
      },
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm');
        return {
          valueFormat: 'YYYY-MM-DD HH:mm',
          showNow: false,
          showTime: {
            format: 'HH:mm',
            defaultValue: dayjs(currentValue, 'HH:mm'),
          },
          disabledDate: (current) => {
            return current && current < dayjs().startOf('day');
          },
        };
      },
      //添加规则,选择的时间必须大于当前时间
      rules: [
        {
          validator: (_, value) => {
            if (value && dayjs(value).isBefore(dayjs())) {
              return Promise.reject('更新时间必须大于当前时间');
            }
            return Promise.resolve();
          },
        },
      ],
    },
    {
      field: 'info.origin',
      label: '创作类型',
      component: 'RadioGroup',
      defaultValue: 1,
      required: true,
      colProps: { span: 12 },
      componentProps: {
        options: [
          { label: '原创', value: 1 },
          { label: '转载', value: 2 },
        ],
      },
    },
    {
      ifShow: ({ values }) => {
        return values['info.series_type'] === 3;
      },
      field: 'series_parent',
      fields: ['series_alias'],
      defaultValueObj: { series_alias: '第一季' },
      component: 'Input',
      renderColContent({ model, field }, { disabled }) {
        return (
          <FormItem
            name="series_parent"
            label="关联剧集"
            rules={custom_typeKey2typeValueRules(model)}
          >
            <Input.Group compact>
              <Select
                allowClear
                disabled={disabled}
                style="width: calc(100% - 100px)"
                v-model:value={model[field]}
                placeholder="关联剧集"
              >
                {series.value.map((item) => {
                  return (
                    <Select.Option key={item.value} value={item.value}>
                      {item.label}
                    </Select.Option>
                  );
                })}
              </Select>
              <FormItemRest>
                <Input
                  style="width: 100px; margin-left: -1px;"
                  placeholder="请输入"
                  v-model:value={model['series_alias']}
                  disabled={disabled}
                />
              </FormItemRest>
            </Input.Group>
          </FormItem>
        );
      },
      colProps: {
        span: 12,
      },
      dynamicDisabled: ({ values }) => {
        return !!values.field_disabled;
      },
    },
    {
      field: 'info.is_vip',
      label: 'VIP专享',
      required: true,
      colProps: { span: 12 },
      component: 'RadioGroup',
      defaultValue: 0,
      componentProps: {
        options: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'info.is_new',
      label: '是否新品',
      required: true,
      colProps: { span: 12 },
      component: 'RadioGroup',
      defaultValue: 1,
      componentProps: {
        options: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'info.is_exclusive',
      label: '是否独播',
      required: true,
      colProps: { span: 12 },
      component: 'RadioGroup',
      defaultValue: 1,
      componentProps: {
        options: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'info.sensitivity',
      label: '敏感度',
      required: true,
      colProps: { span: 12 },
      component: 'RadioGroup',
      defaultValue: 1,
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
    },
    {
      field: 'info.is_commercial',
      label: '是否商用',
      required: true,
      colProps: { span: 12 },
      component: 'RadioGroup',
      defaultValue: 1,
      componentProps: {
        options: [
          {
            label: '否',
            value: 0,
          },
          {
            label: '是',
            value: 1,
          },
        ],
      },
    },
  ];
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    state.tags = [];
    if (unref(isUpdate)) {
      rowId.value = e.record.album_id;
      await setFieldsValue({
        ...e.record,
        series_parent: e.record.series?.parent_album_id,
        series_alias: e.record.series?.alias,
      });
      state.tags = e.record.info.tags?.split(',');
    }
    const treeData = await listSort();
    await updateSchema({
      field: 'info.album_sort_id',
      componentProps: { treeData },
    });
  });
  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await updateAlbum(rowId.value, { ...values });
      } else {
        await createAlbum(values);
      }
      emit('ok');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }

  function handleInputConfirm() {
    const inputValue = state.inputValue;
    // 确保 state.tags 是一个数组
    if (!Array.isArray(state.tags)) {
      state.tags = [];
    }
    let tags = state.tags;

    if (inputValue && tags.indexOf(inputValue) === -1) {
      tags = [...tags, inputValue];
    }
    Object.assign(state, { tags, inputValue: '', inputVisible: false });
    setFieldsValue({ 'info.tags': tags.join(',') });
  }

  function showInput() {
    Object.assign(state, { inputVisible: true });
    nextTick(() => {
      const input = unref(inputRef);
      input.focus();
    });
  }

  function handleClose(removeTag) {
    state.tags = state.tags.filter((tag) => tag !== removeTag);
    setFieldsValue({ 'info.tags': state.tags.join(',') });
  }
</script>
