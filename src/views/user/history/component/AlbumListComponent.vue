<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ record, column }">
      <template v-if="column.key === 'user_info'">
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
      <template v-else-if="column.key === 'album_name'">
        <div class="text-center">
          <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
          <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.album_is_vip" />
        </div>
      </template>
      <template v-if="column.key === 'sound_count'">
        <div class="text-center" @click="handleUserDrawer(record)">
          <a>{{ record['sound_count'] }}</a>
        </div>
      </template>
    </template>
  </BasicTable>
  <PlayListDrawer @register="registerPlayDrawer" />
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import Icon from '@/components/Icon/Icon.vue';
  import PlayListDrawer from '@/views/user/history/component/PlayListDrawer.vue';
  import { userSchemas } from '@/views/user/history/component/componentData';
  import { usersAlbum } from '@/api/user/history';
  import { useDrawer } from '@/components/Drawer';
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
    groupAlbumDistinct: true,
  });

  onMounted(() => {
    searchInfo.user_id = props.userId;
    nextTick(() => {
      reload();
    });
  });

  const [registerTable, { reload }] = useTable({
    columns: userSchemas,
    api: usersAlbum,
    immediate: false,
    showTableSetting: true,
    searchInfo,
  });

  const [registerPlayDrawer, { openDrawer }] = useDrawer();

  function handleUserDrawer(record: any) {
    openDrawer(true, {
      album_id: record.album_id,
      user_id: searchInfo.user_id,
    });
  }
</script>

<style scoped lang="less"></style>
