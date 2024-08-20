<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ record, column }">
      <template v-if="column.key === 'user_info'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            <Tag v-show="record.user_is_vip.is_vip" color="green">{{
              record.user_is_vip.text
            }}</Tag>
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
      <template v-else-if="column.key === 'album_name'">
        <div class="text-center">
          <div>
            <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
            <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.album_is_vip" />
          </div>
        </div>
      </template>
      <!--      <template v-else-if="column.key === 'position'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">总播放: </span>
            <span class="whitespace-pre-wrap">{{ formatSecondsToHMS(record.position) }} </span>
          </div>
          <div v-show="record.sound_is_vip">
            <span class="text-gray-400">VIP播放: </span>
            <span class="whitespace-pre-wrap">{{ formatSecondsToHMS(record.vip_time) }} </span>
          </div>
        </div>
      </template>-->
    </template>
  </BasicTable>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { formatSecondsToHMS, playSchemas } from '@/views/user/history/component/componentData';
  import { albumHistory } from '@/api/user/history';
  import Icon from '@/components/Icon/Icon.vue';
  import { listSearchSchemas } from '@/views/user/history/data';
  import { Tag } from 'ant-design-vue';

  const [registerTable] = useTable({
    columns: playSchemas,
    api: albumHistory,
    showTableSetting: true,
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
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: listSearchSchemas,
    },
  });
</script>

<style scoped lang="less"></style>
