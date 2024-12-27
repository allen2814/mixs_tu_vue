<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    @ok="handleSubmit"
    width="40%"
    :title="title"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="tsx">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/order/rule/component/data';
  import { computed, ref, unref } from 'vue';
  import { ruleCreate, ruleUpdate } from '@/api/order/rule';
  import dayjs from 'dayjs';

  const isUpdate = ref(false);
  const rowId = ref(0);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      const data = { ...e.record };
      data.month_time = data.month_time / 86400;
      data.money = data.money / 100;
      data.activity_money = data.activity_money / 100;
      const validity = [dayjs(data.activity_start_time), dayjs(data.activity_end_time)];
      data.validity = data.is_activity ? validity : undefined;
      setFieldsValue(data);
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 80,
    schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 12 },
    fieldMapToTime: [
      ['validity', ['activity_start_time', 'activity_end_time'], 'YYYY-MM-DD HH:mm'],
    ],
  });
  async function handleSubmit() {
    try {
      const value = await validate();

      value.money = value.money * 100;
      value.activity_money = value.activity_money * 100;
      if (value.type_id === 4) {
        value.month_time = value.year_day;
      }
      value.is_vip = value.is_svip === 1 ? 0 : 1;
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await ruleUpdate(rowId.value, value);
      } else {
        await ruleCreate(value);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
