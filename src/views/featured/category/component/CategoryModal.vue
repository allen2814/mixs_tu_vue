<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" @ok="handleSubmit">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { BasicForm, useForm } from '@/components/Form';
  import { computed, ref, unref } from 'vue';
  import { listCategory, saveCategory, updateCategory } from '@/api/featured/category';

  const title = computed(() => (isUpdate.value ? '编辑分类' : '新增分类'));
  const rowId = ref(0);
  const type = ref();
  const isUpdate = ref(false);
  const emit = defineEmits(['success']);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    type.value = e.type;
    if (unref(isUpdate)) {
      rowId.value = e.record.id;
      setFieldsValue(e.record);
    }
  });
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas: [
      {
        field: 'parent_id',
        label: '上级分类',
        component: 'ApiTreeSelect',
        componentProps: {
          api: listCategory,
          labelField: 'name',
          valueField: 'id',
          treeNodeFilterProp: 'name',
          getPopupContainer: () => document.body,
        },
      },
      {
        field: 'name',
        label: '分类名称',
        component: 'Input',
        required: true,
      },
      {
        field: 'sign',
        label: '分类标识',
        component: 'Input',
        required: true,
      },
      {
        field: 'sort_order',
        label: '排序',
        component: 'InputNumber',
        required: true,
        defaultValue: 1,
      },
    ],
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      value.type = type.value;
      changeOkLoading(true);
      if (unref(isUpdate)) {
        updateCategory(rowId.value, value);
      } else {
        saveCategory(value);
      }
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
