<script setup lang="ts">
  import { Tag, Card, Space, Input, Button, message } from 'ant-design-vue';
  import { PlusOutlined } from '@ant-design/icons-vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { nextTick, onMounted, reactive, ref } from 'vue';
  import { addSensitive, deleteSensitive, sensitiveList } from '@/api/app/sensitive';

  const inputRef = ref();
  const loading = ref(true);
  const state = reactive({
    tags: [{ sensitive_words_id: 0, name: '' }],
    inputVisible: false,
    inputValue: '',
  });
  const fetch = async (params?: { name?: string }) => {
    const data = await sensitiveList(params);
    if (data?.items) {
      loading.value = false;
      state.tags = data?.items;
    }
  };
  onMounted(async () => {
    fetch();
  });
  const handleClose = async (removedTag: { sensitive_words_id: number; name: string }) => {
    const deleteTag = await deleteSensitive(removedTag.sensitive_words_id);
    if (deleteTag) {
      const tags = state.tags.filter(
        (tag) => tag.sensitive_words_id !== removedTag?.sensitive_words_id,
      );
      state.tags = tags;
      message.success('删除成功');
      return;
    }
    message.warning('删除失败');
  };

  const showInput = () => {
    state.inputVisible = true;
    nextTick(() => {
      inputRef.value.focus();
    });
  };
  const handleInputConfirm = async () => {
    const inputValue = state.inputValue;
    let tags = state.tags;
    if (inputValue) {
      const addTag = await addSensitive({
        name: inputValue,
      });
      if (addTag) {
        tags = [addTag, ...tags];
        Object.assign(state, {
          tags,
          inputVisible: false,
          inputValue: '',
        });
        message.success('新增成功');
        return;
      }
      message.warning('新增失败');
    }
  };
  const handleSubmit = async () => {
    const data = await validate();
    fetch(data);
  };
  const [registerForm, { validate }] = useForm({
    schemas: [
      {
        field: 'name',
        label: '敏感词搜索',
        colProps: {
          span: 6,
        },
        component: 'Input',
      },
    ],
    submitFunc: handleSubmit,
  });
</script>

<template>
  <div class="p-2">
    <Card :title="`敏感词管理（${state.tags?.length}）`" :loading="loading">
      <BasicForm @register="registerForm" />
      <div style="margin-bottom: 10px" v-auth="['album:role:save']">
        <Input
          v-if="state.inputVisible"
          ref="inputRef"
          v-model:value="state.inputValue"
          type="text"
          :style="{ maxWidth: '200px' }"
          @blur="handleInputConfirm"
          @keyup.enter="handleInputConfirm"
        />
        <Button v-else type="primary" ghost style="font-size: 14px" @click="showInput">
          <PlusOutlined />
          新增敏感词
        </Button>
      </div>
      <Space :size="[8, 16]" wrap>
        <template v-for="item in state.tags" :key="item.sensitive_words_id">
          <Tag closable class="tagStyle" @close.prevent="handleClose(item)">
            {{ item.name }}
          </Tag>
        </template>
      </Space>
    </Card>
  </div>
</template>

<style lang="less" scoped>
  .tagStyle {
    color: #cd201f;
  }
</style>
