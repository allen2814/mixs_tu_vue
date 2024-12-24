<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="title"
    width="35%"
    @ok="handleSubmit"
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

<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { computed, nextTick, reactive, ref, unref } from 'vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { schemas } from '@/views/social/story/component/component_date';
  import { isArray } from '@/utils/is';
  import { storySave, storyUpdate } from '@/api/social/story';
  import { Input, Tag, Tooltip } from 'ant-design-vue';
  import { PlusOutlined } from '@ant-design/icons-vue';

  const inputRef = ref();
  const state = reactive({
    inputVisible: false,
    tags: [],
    inputValue: '',
  });
  const title = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const isUpdate = ref<boolean>(false);
  const emit = defineEmits(['success']);
  const rowKey = ref<number>(0);
  const [registerModal, { changeOkLoading, closeModal }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    state.tags = [];
    if (unref(isUpdate)) {
      rowKey.value = e.record.user_story_id;
      setFieldsValue(e.record);
      state.tags = e.record.keywords?.split(',');
    }
  });

  const schema = computed(() =>
    schemas.filter((it) => (isUpdate.value ? it : it.field !== 'user_id')),
  );

  const [registerForm, { setFieldsValue, resetFields, validate }] = useForm({
    baseColProps: {
      md: 24,
      lg: 12,
    },
    labelWidth: 70,
    showActionButtonGroup: false,
    schemas: schema,
  });

  async function handleSubmit() {
    try {
      const value = await validate();
      if (isArray(value.cover_image)) {
        value.cover_image = value.cover_image[0];
      }
      if (unref(isUpdate)) {
        await storyUpdate(rowKey.value, value);
      } else {
        await storySave(value);
      }
      changeOkLoading(true);
      emit('success');
      closeModal();
    } finally {
      changeOkLoading(false);
    }
  }

  function handleInputConfirm() {
    const inputValue = state.inputValue;
    // 确保 state.tags 是一个数组
    if (!Array.isArray(state.tags)) {
      state.tags = [];
    }
    let tags = state.tags;

    if (inputValue && tags.indexOf(inputValue) === -1) {
      tags = [...tags, inputValue];
    }
    Object.assign(state, { tags, inputValue: '', inputVisible: false });
    setFieldsValue({ keywords: tags.join(',') });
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
    setFieldsValue({ keywords: state.tags.join(',') });
  }
</script>
