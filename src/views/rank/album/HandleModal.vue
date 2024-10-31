<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
      v-for="item in tabList"
      :key="item.key"
    >
      <component :is="component[activeKey]" />
    </Card>
  </BasicModal>
</template>
<script setup lang="tsx">
  import { ref } from 'vue';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { Card } from 'ant-design-vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { rankAlbumUpdate } from '@/api/rank/album';
  import { schemas } from './data';
  import Heat7days from './Heat7days.vue';
  import Heat24hours from './Heat24hours.vue';

  const emit = defineEmits(['success']);
  const rowId = ref(0);
  const title = ref('');
  const activeKey = ref('24hours');
  const component = {
    '24hours': Heat24hours,
    '7days': Heat7days,
  };
  const tabList = [
    {
      tab: '24小时',
      key: '24hours',
    },
    {
      tab: '7日',
      key: '7days',
    },
  ];
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    const { record: { album_id, album_name } = {}, record } = e ?? {};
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

  const handleTabChange = (e) => {
    activeKey.value = e;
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
