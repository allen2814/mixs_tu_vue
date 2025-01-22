<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm">
      <template #product_id>
        <span>{{ data.name }}</span>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, unref } from 'vue';
  import { message } from 'ant-design-vue';
  import { schemas } from './data';
  import { Award, awardCreate, putAward } from '@/api/activity/award';
  import dayjs from 'dayjs';
  import { isObject } from 'lodash-es';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    Object.assign(data, {
      ...e,
    });
    if (e.isUpdate) {
      setFieldsValue({
        ...e.record,
        date: [dayjs(e.record.begin_date), dayjs(e.record.end_date)],
      });
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 140,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas,
    fieldMapToTime: [['date', ['begin_date', 'end_date'], 'YYYY-MM-DD HH:mm:ss']],
  });
  async function handleSubmit() {
    try {
      const value = (await validate()) as Award;
      changeOkLoading(true);
      const params = {
        ...value,
        image: isObject(value.image) ? value?.image?.[0] : value.image,
      };
      if (unref(data.isUpdate)) {
        await putAward(data.record?.id, params);
      } else {
        await awardCreate(params);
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
