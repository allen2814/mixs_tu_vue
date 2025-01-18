<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, FormSchema, useForm } from '@/components/Form';
  import { computed, reactive, Ref, ref } from 'vue';
  import { updateCopyright } from '@/api/copyright/common';
  import dayjs from 'dayjs';
  import { message } from 'ant-design-vue';
  import { debounce, isObject } from 'lodash-es';
  import { uploadApi } from '@/api/sys/upload';
  import { copyrightAlbumSource } from '@/api/copyright/album';

  const emit = defineEmits(['success']);
  const { type, path } = defineProps<{
    path: string;
    type?: number;
  }>();
  const id = ref<number>(0);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    resetFields();
    id.value = e.record?.type_id;
    if (e.record.start_time) {
      setFieldsValue({
        ...e.record,
        copyright_date: [
          dayjs(e.record.start_time).format('YYYY-MM-DD'),
          dayjs(e.record.end_time).format('YYYY-MM-DD'),
        ],
      });
    }
  });
  const schemas = computed(() => {
    return [
      {
        field: 'copyright_source',
        label: '版权来源',
        component: 'ApiSelect',
        required: true,
        componentProps: () => {
          const searchAdver = reactive({
            keyword: undefined,
            field: 'copyright_source',
          });
          return {
            api: copyrightAlbumSource,
            afterFetch: (data) => {
              if (!data || !Array.isArray(data)) return [];
              const newData = data.map((item) => ({ value: item, label: item }));
              return newData;
            },
            placeholder: '请输入版权来源',
            immediate: true,
            mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
            showSearch: true,
            params: searchAdver,
            defaultActiveFirstOption: false,
            filterOption: false,
            onSearch: debounce((e) => {
              searchAdver.keyword = e;
            }, 500),
          };
        },
      },
      {
        field: 'sign_type',
        label: '签约类型',
        component: 'ApiSelect',
        required: true,
        componentProps: () => {
          const searchAdver = reactive({
            keyword: undefined,
            field: 'sign_type',
          });
          return {
            api: copyrightAlbumSource,
            afterFetch: (data) => {
              if (!data || !Array.isArray(data)) return [];
              const newData = data.map((item) => ({ value: item, label: item }));
              return newData;
            },
            showArrow: false,
            placeholder: '请输入签约类型',
            mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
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
        field: 'copyright_date',
        label: '版权周期',
        component: 'RangePicker',
        componentProps: {
          valueFormat: 'YYYY-MM-DD',
          format: 'YYYY-MM-DD',
        },
        required: true,
      },
      {
        field: 'copyright_file',
        label: '版权文件',
        component: 'Upload',
        componentProps: {
          api: uploadApi,
          uploadParams: {
            storage_mode: 2,
          },
          path: '/copyright/file/',
          accept: ['.png', '.jpg', '.jpeg', '.pdf'],
          maxSize: 10,
          maxNumber: 1,
          direct: true,
        },
      },
      {
        label: '备注',
        field: 'remark',
        component: 'InputTextArea',
      },
    ];
  }) as Ref<FormSchema[]>;
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    showActionButtonGroup: false,
    baseColProps: {
      span: 18,
    },
    labelWidth: 80,
    schemas: schemas,
    fieldMapToTime: [['copyright_date', ['start_time', 'end_time'], 'YYYY-MM-DD']],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      value.type = type;
      changeOkLoading(true);
      const params = {
        type_id: id.value,
        ...value,
        copyright_file: isObject(value.copyright_file)
          ? (value.copyright_file[0]?.copyright_file ?? value.copyright_file[0])
          : value.copyright_file || '',
      };
      await updateCopyright(id.value, params, path);
      emit('success');
      closeModal();
      message.success('操作成功');
    } finally {
      changeOkLoading(false);
    }
  }
</script>

<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    title="版权信息填写"
    :maskClosable="false"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
