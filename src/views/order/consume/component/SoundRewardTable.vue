<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="warning" @click="openModal" v-auth="['order:consume:save']"
        >批量新增投喂</a-button
      >
    </template>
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
  <BatchModal @register="registerBatchModal" @success="reload" />
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from './data';
  import { reward } from '@/api/order/consume';
  import { useModal } from '@/components/Modal';
  import BatchModal from './BatchModal.vue';
  import { Badge } from 'ant-design-vue';
  import { h } from 'vue';

  const [registerBatchModal, { openModal }] = useModal();

  const [registerTable, { reload }] = useTable({
    title: '音频投喂记录',
    columns: [
      ...columns,
      {
        dataIndex: 'is_fake',
        title: '来源',
        customRender: ({ value }) => {
          const color = value === '1' ? 'red' : 'green';
          const texts = value === '1' ? '虚拟' : '真实';
          return h(Badge, { color: color, text: texts });
        },
      },
    ],
    api: reward,
    defSort: {
      orderBy: 'id',
      orderType: 'desc',
    },
    showTableSetting: true,
    useSearchForm: true,
    searchInfo: {
      role_id: 0,
    },
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: [
        ...searchSchemas,
        {
          field: 'is_fake',
          label: '来源',
          component: 'Select',
          componentProps: () => {
            return {
              options: [
                {
                  label: '真实',
                  value: '0',
                },
                {
                  label: '虚拟',
                  value: '1',
                },
              ],
            };
          },
        },
      ],
    },
  });
</script>
