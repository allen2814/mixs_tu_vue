<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'user'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
          </div>
          <div>
            <span class="text-gray-400">昵称: </span>
            <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
          </div>
          <div>
            <span class="text-gray-400">签约账户: </span>
            <span class="whitespace-pre-wrap">{{ record.external_logon_id }} </span>
          </div>
        </div>
      </template>
    </template>
  </BasicTable>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/user/agreement/data';
  import { list } from '@/api/user/agreement';

  const [registerTable] = useTable({
    showTableSetting: false,
    columns,
    api: list,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    searchInfo: {
      //status: ['NORMAL'],
    },
  });
</script>
