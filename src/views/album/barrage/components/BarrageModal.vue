<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModel"
    :title="getTitle"
    @ok="handleSubmit"
    :showFooter="true"
    width="30%"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicForm, useForm } from '@/components/Form';
  import { getAudioList } from '@/api/album/audio';
  import { computed, ref, unref } from 'vue';
  import { saveComment, updateComment } from '@/api/album/comment';
  import { useModalInner } from '@/components/Modal';
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { schema } from '@/views/album/barrage/data';
  import { saveBarrage, updateBarrage } from '@/api/album/barrage';

  const emit = defineEmits(['success']);
  const isUpdate = ref<Boolean>(false);
  const rowId = ref(0);
  const getTitle = computed(() => {
    return unref(isUpdate) ? '更新弹幕' : '新增弹幕';
  });
  const chapterName = ref('');
  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 120,
    schemas: schema,
    baseColProps: { span: 22 },
  });

  const [registerModel, { setModalProps, closeModal }] = useModalInner(async (data: any) => {
    await resetFields();
    setFieldsValue({ album_id: data.album_id });
    isUpdate.value = data?.isUpdate;
    const loadData = await getAudioList({ album_id: data.album_id });
    //循环loadData中的每项info.name赋值为name
    loadData.forEach((item: any) => {
      item.name = item.info.name;
    });
    updateSchema([
      {
        field: 'album_sound_id',
        componentProps: {
          options: loadData,
          fieldNames: { label: 'name', value: 'album_sound_id' },
        },
      },
    ]);

    if (unref(isUpdate)) {
      rowId.value = data.record.article_comment_id;
      setFieldsValue({ ...data.record });
    }
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      if (values.album_sound_id.constructor === Array) {
        values.album_sound_id = values.album_sound_id[0];
      }
      setModalProps({ confirmLoading: true });
      if (unref(isUpdate)) {
        await updateBarrage(values);
      } else {
        await saveBarrage(values);
      }
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
