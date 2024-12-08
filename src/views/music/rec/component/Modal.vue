<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, h, reactive, Ref, unref } from 'vue';
  import { message } from 'ant-design-vue';
  import { createMusicRec, editMusicRec } from '@/api/music/rec';
  import { getMusicAudioList } from '@/api/music/audio';
  import { debounce, isObject } from 'lodash-es';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    Object.assign(data, {
      ...e,
    });
    if (e.isUpdate) {
      setFieldsValue({ ...e.record, category: e.activeKey });
    } else {
      setFieldsValue({
        category: data.activeKey,
      });
    }
  });

  const whSize = computed(() => data.whMap);
  const extra = computed(() => h('span', `宽X高：${whSize.value?.width}X${whSize.value?.height}`));

  const options: any = computed(() => {
    return data?.categoryList?.map((item) => {
      return {
        label: item.tab,
        value: item.key,
      };
    });
  });

  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas: [
      {
        field: 'music_id',
        label: '关联音乐',
        component: 'ApiSelect',
        required: true,
        componentProps: () => {
          const searchAdver = reactive({
            keyword: '',
          });
          return {
            api: getMusicAudioList,
            resultField: 'items',
            labelField: 'audio_name',
            valueField: 'id',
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
        label: '分类',
        field: 'category',
        component: 'Select',
        required: true,
        componentProps: {
          disabled: true,
          options: options,
        },
      },
      {
        field: 'thumb_url',
        label: '封面',
        component: 'ImageUpload',
        required: true,
        itemProps: {
          extra: extra,
        },
        componentProps: {
          uploadParams: {
            storage_mode: 2,
          },
          path: '/music/rec/cover/',
          direct: true,
          whSize: whSize,
          accept: ['jpg', 'png', 'webp'],
          name: 'thumb_url',
          maxSize: 5,
          maxNumber: 1,
          multiple: false,
        },
      },
      {
        field: 'sort_order',
        label: '排序',
        component: 'InputNumber',
        defaultValue: 1,
        componentProps: {
          min: 1,
        },
        required: true,
      },
      {
        label: '状态',
        field: 'status',
        component: 'Select',
        required: true,
        componentProps: {
          options: [
            {
              label: '正常',
              value: 1,
            },
            {
              label: '隐藏',
              value: 0,
            },
          ],
        },
      },
      {
        field: 'start_time',
        label: '生效日期',
        component: 'DatePicker',
        componentProps: {
          valueFormat: 'YYYY-MM-DD HH:mm:ss',
          showTime: true,
        },
        required: true,
      },
      {
        field: 'end_time',
        label: '到期日期',
        component: 'DatePicker',
        componentProps: {
          valueFormat: 'YYYY-MM-DD HH:mm:ss',
          showTime: true,
        },
        required: true,
      },
    ],
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      const params = {
        ...value,
        thumb_url: isObject(value.thumb_url) ? value?.thumb_url?.[0] : value.thumb_url,
      };
      if (unref(data.isUpdate)) {
        const id = data.record.id;
        await editMusicRec(id, params);
      } else {
        await createMusicRec(params);
      }
      closeModal();
      emit('success', value);
      message.success('操作成功');
    } catch (error) {
      console.log(error);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
