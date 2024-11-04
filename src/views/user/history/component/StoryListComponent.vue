<template>
  <BasicTable @register="registerTable">
    <template #userInfoRender>
      <div class="text-center">
        <div>
          <span class="text-gray-400">ID: </span>
          <span class="whitespace-pre-wrap">{{ userInfo.user_id }}</span>
        </div>
        <div>
          <span class="text-gray-400">手机号: </span>
          <span class="whitespace-pre-wrap">{{ userInfo.user_name }} </span>
        </div>
        <div>
          <span class="text-gray-400">昵称: </span>
          <span class="whitespace-pre-wrap">{{ userInfo.nickname }} </span>
        </div>
      </div>
    </template>
  </BasicTable>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { storyColumn } from '@/views/user/history/component/componentData';
  import { usersStory } from '@/api/user/history';
  import { nextTick, onMounted, reactive } from 'vue';

  const props = defineProps({
    userId: {
      type: Number,
      default: 0,
      required: true,
    },
    userInfo: {
      type: Object,
      default: () => ({}),
      required: true,
    },
  });
  const searchInfo = reactive({
    user_id: 0,
  });

  onMounted(() => {
    searchInfo.user_id = props.userId;
    nextTick(() => {
      reload();
    });
  });

  const [registerTable, { reload }] = useTable({
    columns: storyColumn,
    api: usersStory,
    immediate: false,
    showTableSetting: true,
    searchInfo,
  });
</script>
