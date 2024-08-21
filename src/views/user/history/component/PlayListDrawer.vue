<template>
  <BasicDrawer v-bind="$attrs" @register="registerDrawer" title="剧集播放列表" width="60%">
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
            <div>
              <span class="text-gray-400">手机号: </span>
              <span class="whitespace-pre-wrap">{{ record.user.name }} </span>
            </div>
            <div>
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.user.info.nickname }} </span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'sound'">
          <div class="text-center">
            <div>
              <span class="whitespace-pre-wrap">{{ record.sound.full_name }}</span>
              <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.sound_is_vip" />
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { BasicTable, useTable } from '@/components/Table';
  import { useDrawerInner } from '@/components/Drawer';
  import { playSchemas } from '@/views/user/history/component/componentData';
  import { albumHistory } from '@/api/user/history';
  import { nextTick, reactive } from 'vue';
  import Icon from '@/components/Icon/Icon.vue';
  import { Tag } from 'ant-design-vue';

  const searchInfo = reactive({
    album_id: 0,
    user_id: 0,
  });
  const [registerDrawer] = useDrawerInner((e) => {
    if (e.album_id) {
      searchInfo.album_id = e.album_id;
    }
    if (e.user_id) {
      searchInfo.user_id = e.user_id;
    }
    nextTick(() => {
      reload();
    });
  });
  const [registerTable, { reload }] = useTable({
    columns: playSchemas,
    api: albumHistory,
    immediate: false,
    showTableSetting: true,
    searchInfo,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    sortFn: (sortInfo) => {
      return {
        orderBy: sortInfo.field,
        orderType: sortInfo.order === 'ascend' ? 'asc' : 'desc',
      };
    },
  });
</script>

<style scoped lang="less"></style>
