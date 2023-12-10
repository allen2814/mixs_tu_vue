<template>
  <BasicDrawer
    @register="registerDrawer"
    title="分成设置"
    v-bind="$attrs"
    :isDetail="false"
    :showFooter="true"
    :maskClosable="false"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { BasicForm, useForm } from '@/components/Form';
  import { protionSchemas } from '@/views/audio/novel/data';
  import { promotion } from '@/api/audio/novel';

  const $emit = defineEmits(['success']);

  const [registerDrawer, { changeOkLoading, closeDrawer }] = useDrawerInner((e) => {
    resetFields();
    setFieldsValue({ articleid: e.articleid });
    if (e.promotion) {
      setFieldsValue({ ...e.promotion });
    }
  });

  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
    schemas: protionSchemas,
  });
  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      await promotion(values);
      $emit('success');
      closeDrawer();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
