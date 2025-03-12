<template>
  <BasicModal v-bind="$attrs" @register="registerModal" @ok="handleSubmit" :title="title">
    <BasicForm @register="registerForm">
      <template #singer_names>
        <template v-for="(tag, index) in state.tags" :key="index">
          <Tooltip v-if="tag.length > 20" :title="tag">
            <Tag color="#2db7f5" class="!mr-2 mt-1">
              {{ tag.slice(0, 20) + '...' }}
            </Tag>
          </Tooltip>
          <Tag v-else color="#2db7f5" class="!mr-2 mt-1">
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
          @keyup.enter="handleInputConfirm"
        />
        <Tag v-else class="site-tag-plus" @click="showInput">
          <plus-outlined />
          添加歌手
        </Tag>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, nextTick, reactive, ref, unref } from 'vue';
  import { message, Tooltip, Tag, Input } from 'ant-design-vue';
  import { PlusOutlined } from '@ant-design/icons-vue';
  import { schemas } from '../data';
  import { createMusicAudio, editMusicAudio } from '@/api/music/audio';
  import { isObject } from 'lodash-es';
  import { postMusicSinger } from '@/api/music/singer';

  const data = reactive<any>({});
  const emit = defineEmits(['success']);
  const title = computed(() => (data.isUpdate ? '编辑' : '新增'));
  const inputRef = ref();
  const state = reactive({
    inputVisible: false,
    tags: [] as string[],
    inputValue: '',
  });

  const [registerModal, { closeModal, changeOkLoading }] = useModalInner((e) => {
    resetFields();
    Object.assign(data, {
      ...e,
    });
    state.tags = [];
    if (e.isUpdate) {
      setFieldsValue({ ...e.record, singer_ids: e.record.singers_id });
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
      const params = {
        ...value,
        img: isObject(value.img) ? value?.img?.[0] : value.img,
        url: isObject(value.url) ? (value.url[0]?.url ?? value.url[0]) : value.url,
        lyric: isObject(value.lyric) ? value.lyric?.[0] : value.lyric,
        singer_ids: Array.isArray(value.singer_ids) ? value.singer_ids?.join(',') : undefined,
      };

      if (unref(data.isUpdate)) {
        const id = data.record.id;
        await editMusicAudio(id, params);
      } else {
        await createMusicAudio(params);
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

  async function handleInputConfirm(e) {
    const inputValue = state.inputValue;
    const res = await postMusicSinger({ name: e?.target?.value });
    if (res) {
      message.success('新增成功');
    }
    if (!Array.isArray(state.tags)) {
      state.tags = [];
    }
    let tags = state.tags;
    if (inputValue && tags.indexOf(inputValue) === -1) {
      tags = [...tags, inputValue];
    }
    Object.assign(state, { tags, inputValue: '', inputVisible: false });
  }

  function showInput() {
    Object.assign(state, { inputVisible: true });
    nextTick(() => {
      const input = unref(inputRef);
      input.focus();
    });
  }
</script>
