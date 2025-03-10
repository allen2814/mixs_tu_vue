<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { saveRecommend, updateRecommend } from '@/api/featured/rec';
  import { schemas } from '@/views/featured/category/component/data';
  import dayjs from 'dayjs';

  const rowId = ref(0);
  const type = ref();
  const isUpdate = ref(false);
  const emit = defineEmits(['success']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    type.value = e.type;
    if (unref(isUpdate)) {
      const { record } = e;
      if (e.type === 2) {
        record.story_id = record.album_id;
      }
      if (e.type === 3) {
        record.music_id = record.album_id;
      }
      rowId.value = record.id;
      if (record.start_time) {
        record.between_time = [dayjs(record.start_time), dayjs(record.end_time)];
      }
      setFieldsValue({
        ...record,
      });
    } else {
      setFieldsValue({ category_id: e.category_id });
    }
    updateSchema([
      {
        field: 'thumb_url',
        itemProps: {
          extra: '文件最大10MB，支持jpg、png、gif格式,宽高' + e.size.width + '*' + e.size.height,
        },
      },
    ]);
  });
  const schemasComputed = computed(() => schemas(type.value));
  const [registerForm, { updateSchema, validate, setFieldsValue, resetFields }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: schemasComputed,
    showActionButtonGroup: false,
    fieldMapToTime: [['between_time', ['start_time', 'end_time'], 'YYYY-MM-DD HH:mm:ss']],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      value.type = type.value;
      if (unref(type) === 2) {
        value.album_id = value.story_id;
        value.story_id = undefined;
      }
      if (unref(type) === 3) {
        value.album_id = value.music_id;
        value.music_id = undefined;
      }
      if (unref(isUpdate)) {
        await updateRecommend(rowId.value, value);
      } else {
        await saveRecommend(value);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
