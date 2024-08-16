<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ record, column }">
      <template v-if="column.key === 'user_info'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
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
    </template>
  </BasicTable>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { playSchemas } from '@/views/user/history/component/componentData';
  import { albumHistory } from '@/api/user/history';

  const [registerTable] = useTable({
    columns: playSchemas,
    api: albumHistory,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
  });
</script>

<style scoped lang="less"></style>
