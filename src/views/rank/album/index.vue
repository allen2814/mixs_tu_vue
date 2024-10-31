<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey.is_commercial"
      @tab-change="handleTabChange"
    >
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
      <HandleModal @register="registerModal" @success="handleSuccess" />
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { computed, reactive } from 'vue';
  import { Popover, Card } from 'ant-design-vue';
  import { BasicTable, useTable } from '@/components/Table';
  import { rankAlbumList } from '@/api/rank/album';
  import { columns, searchSchemas } from '@/views/rank/album/data';
  import { useModal } from '@/components/Modal';
  import HandleModal from './HandleModal.vue';

  const activeKey = reactive({
    is_commercial: '1',
  });

  const tabList = [
    {
      tab: '商剧',
      key: '1',
    },
    {
      tab: '免费剧',
      key: '0',
    },
  ];

  const title = computed(() => {
    const key = tabList.filter((item) => item.key === activeKey.is_commercial)[0].tab;
    return `${key}播放数据`;
  });

  const [registerTable, { reload }] = useTable({
    title,
    api: rankAlbumList,
    columns,
    sortFn: (sortInfo) => {
      return {
        orderBy: sortInfo.field,
        orderType: sortInfo.order,
      };
    },
    defSort: {
      orderBy: 'heat_value',
      orderType: 'descend',
    },
    searchInfo: activeKey,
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
  const handleTabChange = (key) => {
    activeKey.is_commercial = key;
    {
      reload({
        searchInfo: activeKey,
      });
    }
  };
  const handleSuccess = () => {
    {
      reload({
        searchInfo: activeKey,
      });
    }
  };
</script>
