<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record = {} }">
        <template v-if="column.key === 'album'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.album_id }}</span>
            </div>
            <div>
              <span class="text-gray-400">名称: </span>
              <span class="whitespace-pre-wrap">{{ record.album_name }}</span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'heat_value'">
          <Popover trigger="hover" @click="handleModel(record)">
            <template #content>
              <p>初始值：{{ record.initial_value ?? '--' }}</p>
              <p>最低值：{{ record.minimum_value ?? '--' }}</p>
              <p>衰减系数：{{ record.decay_coefficient?.toFixed?.(4) ?? '--' }}</p>
            </template>
            <a>{{ record.heat_value?.toFixed?.(2) }}w</a>
          </Popover>
        </template>
      </template>
    </BasicTable>
    <HandleModal @register="registerModal" @success="reload" />
  </div>
</template>

<script setup lang="ts">
  import { Popover } from 'ant-design-vue';
  import { BasicTable, useTable } from '@/components/Table';
  import { rankAlbumList } from '@/api/rank/album';
  import { columns, searchSchemas } from '@/views/rank/album/data';
  import { useModal } from '@/components/Modal';
  import HandleModal from './HandleModal.vue';

  const [registerTable, { reload }] = useTable({
    title: '剧集播放数据',
    api: rankAlbumList,
    columns,
    sortFn: (sortInfo) => {
      return {
        orderBy: sortInfo.field,
      };
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
    },
  });
  const [registerModal, { openModal }] = useModal();

  const handleModel = (record) => {
    openModal(true, { isUpdate: true, record });
  };
</script>
