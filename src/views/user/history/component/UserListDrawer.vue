<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="剧集播放用户" width="50%">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'user_info'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
              <span class="ml-2" v-show="record.user_is_vip.is_vip">
                <Tag color="#f50" v-if="record.user_is_vip.text === '充'">{{
                  record.user_is_vip.text
                }}</Tag>
                <Tag color="#87d068" v-else-if="record.user_is_vip.text === '赠'">{{
                  record.user_is_vip.text
                }}</Tag>
                <Tag color="#c0c6c9" v-else>{{ record.user_is_vip.text }}</Tag>
              </span>
            </div>
            <div v-if="record.user">
              <div>
                <span class="text-gray-400">手机号: </span>
                <span class="whitespace-pre-wrap">{{ record.user.name }} </span>
              </div>
              <div>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record.user.info.nickname }} </span>
              </div>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'album_name'">
          <div class="text-center">
            <span class="whitespace-pre-wrap">{{ albumName }}</span>
            <Icon icon="quill:vip" color="#ea5506" size="25" v-show="isVip" />
          </div>
        </template>
        <template v-if="column.key === 'sound_count'">
          <div class="text-center" @click="handleUserDrawer(record)">
            <a>{{ record['sound_count'] }}</a>
          </div>
        </template>
      </template>
    </BasicTable>
  </BasicDrawer>
  <PlayListDrawer @register="registerPlayDrawer" />
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { BasicTable, useTable } from '@/components/Table';
  import { useDrawer, useDrawerInner } from '@/components/Drawer';
  import { userSchemas } from '@/views/user/history/component/componentData';
  import { albumUsers } from '@/api/user/history';
  import { nextTick, reactive, ref } from 'vue';
  import Icon from '@/components/Icon/Icon.vue';
  import PlayListDrawer from '@/views/user/history/component/PlayListDrawer.vue';
  import { Tag } from 'ant-design-vue';

  const searchInfo = reactive({
    album_id: 0,
    user_id: 0,
    groupUserDistinct: true,
    groupUserMonth: false,
  });
  const albumName = ref<string>('');
  const isVip = ref<boolean>(false);
  const [registerDrawer] = useDrawerInner((e) => {
    albumName.value = e.album_name;
    isVip.value = e.is_vip;
    if (e.album_id) {
      searchInfo.album_id = e.album_id;
    }
    if (e.user_id) {
      searchInfo.user_id = e.user_id;
    }
    searchInfo.groupUserMonth = e.vip;
    nextTick(() => {
      reload();
    });
  });
  const [registerTable, { reload }] = useTable({
    columns: userSchemas,
    api: albumUsers,
    immediate: false,
    showTableSetting: true,
    searchInfo,
  });

  const [registerPlayDrawer, { openDrawer }] = useDrawer();

  function handleUserDrawer(record: any) {
    openDrawer(true, {
      album_id: searchInfo.album_id,
      user_id: record.user_id,
    });
  }
</script>

<style scoped lang="less"></style>
