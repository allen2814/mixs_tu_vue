<template>
  <BasicModal
    @register="registerModal"
    :title="title"
    @ok="handleSubmit"
    :maskClosable="false"
    v-bind="$attrs"
    width="40%"
  >
    <BasicForm @register="registerForm">
      <template #tags>
        <template v-for="(tag, index) in state.tags" :key="index">
          <Tooltip v-if="tag.length > 20" :title="tag">
            <Tag color="#2db7f5" class="!mr-2 mt-1" :closable="true" @close="handleClose(tag)">
              {{ tag.slice(0, 20) + '...' }}
            </Tag>
          </Tooltip>
          <Tag v-else color="#2db7f5" class="!mr-2 mt-1" :closable="true" @close="handleClose(tag)">
            {{ tag }}
          </Tag>
        </template>
        <Input
          v-model:value="state.inputValue"
          v-if="state.inputVisible"
          ref="inputRef"
          type="text"
          size="small"
          :style="{ width: '78px' }"
          @blur="handleInputConfirm"
          @keyup.enter="handleInputConfirm"
        />
        <Tag v-else class="site-tag-plus" @click="showInput">
          <plus-outlined />
          新增
        </Tag>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="tsx">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, nextTick, reactive, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/album/album/data';
  import { Tooltip, Tag, Input } from 'ant-design-vue';
  import { PlusOutlined } from '@ant-design/icons-vue';
  import { createAlbum, updateAlbum } from '@/api/album/album';
  import { listSort } from '@/api/album/sort';

  const inputRef = ref();
  const state = reactive({
    inputVisible: false,
    tags: [],
    inputValue: '',
  });
  const isUpdate = ref(false);
  const rowId = ref(0);
  const emit = defineEmits(['ok']);
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner(async (e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.album_id;
      setFieldsValue({ ...e.record });
      state.tags = e.record.info.tags.split(',');
    }
    const treeData = await listSort();
    await updateSchema({
      field: 'info.album_sort_id',
      componentProps: { treeData },
    });
  });
  const [registerForm, { resetFields, setFieldsValue, validate, updateSchema }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 24 },
    showActionButtonGroup: false,
    schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      changeOkLoading(true);
      if (unref(isUpdate)) {
        await updateAlbum(rowId.value, { ...values });
      } else {
        await createAlbum(values);
      }
      emit('ok');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }

  function handleInputConfirm() {
    const inputValue = state.inputValue;
    let tags = state.tags;
    if (inputValue && tags.indexOf(inputValue) === -1) {
      tags = [...tags, inputValue];
    }
    Object.assign(state, { tags, inputValue: '', inputVisible: false });
    setFieldsValue({ 'info.tags': tags.join(',') });
  }

  function showInput() {
    Object.assign(state, { inputVisible: true });
    nextTick(() => {
      const input = unref(inputRef);
      input.focus();
    });
  }

  function handleClose(removeTag) {
    state.tags = state.tags.filter((tag) => tag !== removeTag);
    setFieldsValue({ 'info.tags': state.tags.join(',') });
  }
</script>
