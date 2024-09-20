<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'user_info'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_id }} </span>
          </div>
          <div>
            <span class="text-gray-400">昵称: </span>
            <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
          </div>
        </div>
      </template>
    </template>
  </BasicTable>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { userColumns } from '@/views/order/consume/component/data';
  import { consume } from '@/api/order/consume';

  const [registerTable] = useTable({
    title: '用户消费记录',
    columns: userColumns,
    api: consume,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    showTableSetting: true,
    useSearchForm: false,
  });
</script>
