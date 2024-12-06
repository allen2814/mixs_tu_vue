<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, reactive, unref } from 'vue';
  import { message } from 'ant-design-vue';
  import { schemas } from '../data';
  import { isObject } from 'lodash-es';
  import { createMusicAlbum, editMusicAlbum } from '@/api/music/album';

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
      changeOkLoading(true);
      console.log(value, 'value');
      const params = {
        ...value,
        img: isObject(value.img) ? value?.img?.[0] : value.img,
      };

      if (unref(data.isUpdate)) {
        const id = data.record.id;
        await editMusicAlbum(id, params);
      } else {
        await createMusicAlbum(params);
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
