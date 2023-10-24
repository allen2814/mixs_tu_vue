<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'keyword'">
          <div class="text-left">
            <div>
              <span class="text-gray-500">关键词: </span>
              <span class="text-gray-600">{{ record.search.keyword.keyword }}</span>
            </div>
            <div>
              <span class="text-gray-500">短播剧: </span>
              <span class="text-gray-600">{{ record.search.keyword.novel.articlename }}</span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'is_balance'">
          <div class="text-left">
            <div>
              <span class="text-gray-400">结算状态: </span>
              <span v-if="record.is_balance === 1" class="text-amber-300">已结算</span>
              <span v-else class="text-lime-500">未结算</span>
            </div>
            <div v-if="record.is_balance === 1">
              <span class="text-gray-400">结算时间: </span>
              <span class="text-amber-300">{{ record.balance_time }}</span>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { useTable } from '@/components/Table';
  import { list } from '@/api/promotion/settle';
  import { tableColumns } from '@/views/promotion/settle/data';

  const [registerTable] = useTable({
    api: list,
    title: '推广词搜索列表',
    showTableSetting: true,
    columns: tableColumns,
    rowKey: 'novel_novel_audio_promotion_id',
    defSort: {
      orderBy: 'novel_novel_audio_promotion_id',
      orderType: 'desc',
    },
    searchInfo: {
      showSearch: true,
      showUser: true,
      showCharge: true,
    },
    useSearchForm: false,
  });
</script>
