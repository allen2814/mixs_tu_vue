<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'info-avatar'">
        <Avatar :src="record.info.avatar" :size="30" />
      </template>
    </template>
  </BasicTable>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/user/user/data';
  import { listUser } from '@/api/user/user';
  import { Avatar } from 'ant-design-vue';

  const [registerTable] = useTable({
    title: '用户列表',
    showTableSettings: true,
    columns,
    api: listUser,
    searchInfo: {
      // 是否显示用户月票
      showYp: true,
    },
  });
</script>
