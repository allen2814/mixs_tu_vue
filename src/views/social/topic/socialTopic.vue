<script setup lang="ts">
  import { BasicTable, useTable, TableImg, TableAction } from '@/components/Table';
  import { deleteTopic, getTopicList } from '@/api/social/topic';
  import { Tag } from 'ant-design-vue';
  import { columns } from './data';

  const [registerTable, { reload }] = useTable({
    title: '话题列表',
    rowKey: 'social_topic_id',
    columns,
    api: getTopicList,
    canResize: false,
    showTableSetting: true,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: 120,
      fixed: 'right',
    },
  });
  async function handleDelete(record) {
    await deleteTopic(record.social_topic_id);
    reload();
  }
</script>

<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.dataIndex === 'tags'">
          <Tag v-for="name in record.tags?.split?.(',')" :key="name">
            {{ name }}
          </Tag>
        </template>
        <template v-if="column.dataIndex === 'photo'">
          <div class="my-6">
            <TableImg :imgList="record.photo" :simpleShow="true" />
          </div>
        </template>
        <<<<<<< HEAD =======
        <template v-if="column.dataIndex === 'user_info'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">昵称: </span>
              <span class="whitespace-pre-wrap">{{ record.nickname }} </span>
            </div>
          </div>
        </template>
        >>>>>>> main
        <template v-else-if="column.dataIndex === 'action'">
          <TableAction
            :actions="[
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此评论',
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
  </div>
</template>
