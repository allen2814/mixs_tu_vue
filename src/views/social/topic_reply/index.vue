<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns } from './data';
  import { getTopicReplyList, putRestoreReply } from '@/api/social/topic';
  import { message, Button } from 'ant-design-vue';

  const [registerTable, { reload }] = useTable({
    columns,
    api: getTopicReplyList,
    canResize: false,
    pagination: false,
    ellipsis: false,
    showIndexColumn: false,
    showTableSetting: true,
    tableSetting: {
      redo: true,
      size: false,
    },
  });

  const handleRestore = async (record) => {
    const res = await putRestoreReply(record.id);
    if (res) {
      message.success('恢复成功');
      reload();
    }
  };
</script>

<template>
  <div>
    <PageWrapper :contentFullHeight="true" title="飙升榜">
      <BasicTable @register="registerTable">
        <template #bodyCell="{ column, record }">
          <template v-if="column.dataIndex === 'restore'">
            <Button @click="handleRestore(record)" v-if="!!record.is_recover">恢复</Button>
          </template>
        </template>
      </BasicTable>
    </PageWrapper>
  </div>
</template>
