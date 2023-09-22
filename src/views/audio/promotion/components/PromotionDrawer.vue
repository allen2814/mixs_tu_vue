<template>
  <BasicDrawer
    @register="register"
    v-bind="$attrs"
    :title="title"
    width="25%"
    :showFooter="true"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { computed, ref, unref } from 'vue';
  import BasicForm from '@/components/Form/src/BasicForm.vue';
  import { useForm } from '@/components/Form';
  import { Schemas } from '@/views/audio/promotion/data';
  import { save, update } from '@/api/audio/promotion';

  const isUpdate = ref<Boolean>(false);
  const rowId = ref<Number>();
  const title = computed(() => (unref(isUpdate) ? '编辑' : '新增'));
  const emit = defineEmits(['success']);

  const [register, { closeDrawer, setDrawerProps }] = useDrawerInner(async (data: any) => {
    await resetFields();
    isUpdate.value = data.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = data.record.novel_audio_promotion_keyword_id;

      await setFieldsValue({
        ...data.record,
      });
      await updateSchema({
        field: 'article_id',
        componentProps: {
          displayRenderArray: [data.record.novel.articlename],
        },
      });
      await updateSchema({
        field: 'promotion_user_id',
        componentProps: {
          displayRenderArray: [data.record.user.nickname],
        },
      });
    }
  });
  const [registerForm, { resetFields, validate, setFieldsValue, updateSchema }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: Schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      if (values.article_id.constructor === Array) {
        values.article_id = values.article_id[0];
      }
      if (values.promotion_user_id.constructor === Array) {
        values.promotion_user_id = values.promotion_user_id[0];
      }
      setDrawerProps({ confirmLoading: true });

      if (unref(isUpdate)) {
        await update(rowId.value, values);
      } else {
        await save(values);
      }
      closeDrawer();
      emit('success');
    } finally {
      setDrawerProps({ confirmLoading: false });
    }
  }
</script>
