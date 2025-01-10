<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user_info'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record?.user_id }}</span>
              <span class="ml-2" v-show="record.user_is_vip?.is_vip">
                <Tag color="#f50" v-if="record.user_is_vip?.text === '充'">{{
                  record.user_is_vip?.text
                }}</Tag>
                <Tag color="#87d068" v-else-if="record.user_is_vip?.text === '赠'">{{
                  record.user_is_vip?.text
                }}</Tag>
                <Tag color="#c0c6c9" v-else>{{ record.user_is_vip?.text }}</Tag>
              </span>
            </div>
            <div>
              <span class="text-gray-400">手机号: </span>
              <span class="whitespace-pre-wrap">{{ record.user?.name }} </span>
            </div>
            <div>
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.user?.info?.nickname }} </span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'total_play_count'">
          <div class="text-center" @click="handlePlayDrawer(record)">
            <a>{{ record['total_play_count'] }}</a>
          </div>
        </template>
        <template v-else-if="column.key === 'total_follow_count'">
          <div class="text-center" @click="handleSubDrawer(record['user_id'])">
            <a>{{ record['total_follow_count'] }}</a>
          </div>
        </template>
      </template>
    </BasicTable>
    <AlbumListDrawer @register="registerPlayDrawer" />
    <SubListDrawer @register="registerSubDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { userColumns, userSearchSchemas } from '@/views/user/history/data';
  import { listUsers } from '@/api/user/history';
  import { useDrawer } from '@/components/Drawer';
  import SubListDrawer from '@/views/user/history/component/SubListDrawer.vue';
  import AlbumListDrawer from '@/views/user/history/component/AlbumListDrawer.vue';
  import { Tag } from 'ant-design-vue';

  const props = defineProps({
    series: {
      type: String,
      default: '1,3',
    },
  });
  const [registerTable] = useTable({
    columns: userColumns,
    api: listUsers,
    defSort: {
      groupUser: true,
    },
    sortFn: (sortInfo) => {
      return {
        doOrder: sortInfo.field,
      };
    },
    searchInfo: {
      series: props.series,
    },
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: userSearchSchemas,
    },
  });

  const [registerPlayDrawer, { openDrawer: openPlayDrawer }] = useDrawer();
  const [registerSubDrawer, { openDrawer: openSubDrawer }] = useDrawer();

  function handlePlayDrawer(record) {
    openPlayDrawer(true, {
      user: {
        user_id: record.user_id,
        user_is_vip: record.user_is_vip?.is_vip,
        user_name: record.user.name,
        nickname: record.user.info.nickname,
      },
    });
  }
  function handleSubDrawer(userId) {
    openSubDrawer(true, { user_id: userId });
  }
</script>
