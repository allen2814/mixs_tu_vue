<template>
  <BasicDrawer @register="registerDrawer" width="50%" title="用户扣费记录">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user_info'">
          <div class="text-center" @click="handleDrawer(record)">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">手机号: </span>
              <span class="whitespace-pre-wrap">{{ record.name }} </span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record.nickname }} </span>
              </a>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </BasicDrawer>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { columns } from '@/views/order/recharge/component/data';
  import { rechargeList } from '@/api/order/recharge';
  import { nextTick, ref } from 'vue';

  const searchParams = ref({
    user_id: '',
    status: 1,
    charge_type: 2,
  });
  const [registerDrawer] = useDrawerInner((e) => {
    searchParams.value.user_id = e.user_id;
    nextTick(() => {
      reload();
    });
  });
  const [registerTable, { reload }] = useTable({
    columns,
    api: rechargeList,
    immediate: false,
    searchInfo: searchParams,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
  });
</script>
