<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
    <Card :tab-list="tabList" :active-tab-key="num" @tab-change="handleTabChange">
      <component :is="component[num]" :title="titleProp" :echartData="echartData" />
    </Card>
  </BasicModal>
</template>
<script setup lang="tsx">
  import { computed, ref } from 'vue';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { Card } from 'ant-design-vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { rankAlbumChart, rankAlbumUpdate } from '@/api/rank/album';
  import { schemas } from './data';
  import HeatEcharts from './HeatEcharts.vue';

  const emit = defineEmits(['success']);
  const rowId = ref(0);
  const title = ref('');
  const echartData = ref({});
  const num = ref('7');
  const component = {
    ['7']: HeatEcharts,
    ['30']: HeatEcharts,
    ['90']: HeatEcharts,
  };
  const tabList = [
    {
      tab: '7日',
      key: '7',
    },
    {
      tab: '30日',
      key: '30',
    },
    {
      tab: '全部',
      key: '90',
    },
  ];

  const titleProp = computed(() => (num.value === '90' ? '全部' : `${num.value}日`));

  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    const { record: { album_id, album_name, series_type } = {}, record } = e ?? {};
    echartData.value = await rankAlbumChart({
      album_id,
      num: num.value,
    });
    rowId.value = album_id;
    title.value = album_name;
    resetFields();
    setFieldsValue(record);
    setFieldsValue({
      max_value: series_type === 2 ? 2.5 : 2,
      min_value: series_type === 2 ? 1.5 : 1,
    });
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 100,
    schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
  });

  const handleTabChange = async (e) => {
    echartData.value = await rankAlbumChart({ album_id: rowId.value, num: e });
    num.value = e;
  };

  async function handleSubmit() {
    try {
      num.value = '7';
      const value = await validate();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { min_value, max_value, ...res } = value;
      await rankAlbumUpdate({ album_id: rowId.value, ...res });
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
