<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '../album/data';
  import { computed } from 'vue';
  import { useDrawer } from '@/components/Drawer';
  import Drawer from './drawer.vue';

  interface Auth {
    create: string[];
    update: string[];
    delete: string[];
  }

  const { api, spreadType, auth } = defineProps<{
    api: (params: any) => Promise<any>;
    spreadType: number;
    auth: Auth;
  }>();

  const columnComputed = computed(() => {
    return columns;
  });

  const [registerDrawer, { openDrawer }] = useDrawer();

  const [registerTable, { reload }] = useTable({
    columns: columnComputed,
    api: api,
    showTableSetting: true,
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
  });

  const handleDrawer = (record: any, is_use?: number) => {
    openDrawer(true, {
      record,
      reload,
      spread_type: spreadType,
      is_use,
      auth,
    });
  };
</script>

<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'spread_count'">
        <a class="text-lg" @click="handleDrawer(record)">{{ record.spread_count }}</a>
      </template>
      <template v-if="column.key === 'spread_unUse_count'">
        <a class="text-lg" @click="handleDrawer(record, 2)">{{
          record.spread_count - record.spread_use_count
        }}</a>
      </template>
      <template v-if="column.key === 'spread_use_count'">
        <a class="text-lg" @click="handleDrawer(record, 1)">{{ record.spread_use_count }}</a>
      </template>
    </template>
  </BasicTable>
  <Drawer @register="registerDrawer" />
</template>
