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
  import { distributionCreate, putDistribution } from '@/api/distribution/album';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    Object.assign(data, {
      ...e,
    });
    if (e.isUpdate) {
      setFieldsValue({ ...e.record });
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
    schemas,
  });
  async function handleSubmit() {
    try {
      const value = await validate();
      const params = {
        ...value,
        product_id: data.product_id,
      };
      changeOkLoading(true);
      if (unref(data.isUpdate)) {
        await putDistribution(data.record?.id, params);
      } else {
        await distributionCreate(params);
      }
      closeModal();
      emit('success', params);
      message.success('操作成功');
    } catch (error) {
      console.log(error);
    } finally {
      changeOkLoading(false);
    }
  }
</script>
