<template>
  <BasicDrawer
    @register="registerDrawer"
    :maskClosable="false"
    :isDetail="false"
    v-bind="$attrs"
    @ok="handleSubmit"
    :showFooter="true"
    :title="title"
  >
    <BasicForm @register="registerForm" />
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/settlement/channel/data';
  import { save, update } from '@/api/settlement/channel';

  const isUpdate = ref<Boolean>(false);
  const title = computed(() => {
    return unref(isUpdate) ? '编辑' : '新增';
  });
  const rowId = ref<Number>(0);
  const emit = defineEmits(['success']);
  const [registerDrawer, { changeOkLoading, closeDrawer }] = useDrawerInner(async (e) => {
    await resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.novel_audio_promotion_channel_id;

      await setFieldsValue({
        ...e.record,
        promotion_cost_ratio: e.record.promotion_cost_ratio * 100,
        promotion_cost_money: e.record.promotion_cost_money / 100,
        promotion_fee_ratio: e.record.promotion_fee_ratio * 100,
      });
    }
  });
  const [registerForm, { resetFields, validate, setFieldsValue }] = useForm({
    labelWidth: 80,
    schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 24 },
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await update(rowId.value, values);
      } else {
        await save(values);
      }
      emit('success', { isUpdate: unref(isUpdate), values: { ...values, id: rowId.value } });
      closeDrawer();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
