<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user_info'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">手机号: </span>
              <span class="whitespace-pre-wrap">{{ record.name }} </span>
            </div>
            <div>
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.nickname }} </span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'img_url'">
          <div class="my-6" v-if="record.img_url">
            <TableImage :imgList="record.img_url.split(',')" :simpleShow="true" />
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, TableImg as TableImage, useTable } from '@/components/Table';
  import { columns } from '@/views/app/feedback/data';
  import { getFeedbackList } from '@/api/app/feedback';

  const [registerTable] = useTable({
    title: '用户反馈列表',
    columns,
    api: getFeedbackList,
    defSort: {
      orderBy: 'system_user_feedback_id',
      orderType: 'desc',
    },
  });
</script>

<style scoped lang="less"></style>
