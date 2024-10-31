<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
    <Card :tab-list="tabList" :active-tab-key="type" @tab-change="handleTabChange">
      <component :is="component[type]" :echartData="echartData" :title="titleProp" />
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
  const echartData = ref(null);
  const type = ref('hour');
  const num = ref(24);
  const component = {
    hour: HeatEcharts,
    day: HeatEcharts,
  };
  const tabList = [
    {
      tab: '24小时',
      key: 'hour',
    },
    {
      tab: '7日',
      key: 'day',
    },
  ];

  const titleProp = computed(() => (type.value === 'hour' ? `${num.value}小时` : `${num.value}日`));

  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    const { record: { album_id, album_name } = {}, record } = e ?? {};
    echartData.value = await rankAlbumChart({
      album_id,
      type: type.value,
      num: num.value,
    });
    rowId.value = album_id;
    title.value = album_name;
    resetFields();
    setFieldsValue(record);
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 80,
    schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
  });

  const handleTabChange = async (e) => {
    if (e === 'hour') {
      num.value = 24;
      updateChartData(e, 24);
    } else {
      num.value = 7;
      updateChartData(e, 7);
    }
    type.value = e;
  };

  const updateChartData = async (type, num) => {
    echartData.value = await rankAlbumChart({ album_id: rowId.value, type, num });
  };

  async function handleSubmit() {
    try {
      const value = await validate();
      await rankAlbumUpdate({ album_id: rowId.value, ...value });
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
