<template>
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
      <template v-else-if="column.key === 'rule_description'">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.rule_id }}</span>
          </div>
          <div>
            <span class="text-gray-400">描述: </span>
            <span class="whitespace-pre-wrap">{{ record.rule.description }} </span>
          </div>
        </div>
      </template>
    </template>
  </BasicTable>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from '@/views/order/recharge/component/data';
  import { rechargeList } from '@/api/order/recharge';
  import { nextTick, onMounted, reactive } from 'vue';

  const props = defineProps({
    userId: {
      type: Number,
      default: 0,
      required: true,
    },
  });
  const searchParams = reactive({
    user_id: 0,
    status: 1,
  });
  onMounted(() => {
    searchParams.user_id = props.userId;
    nextTick(() => {
      reload();
    });
  });

  const [registerTable, { reload }] = useTable({
    columns,
    api: rechargeList,
    immediate: false,
    showTableSetting: true,
    searchInfo: searchParams,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
  });
</script>
