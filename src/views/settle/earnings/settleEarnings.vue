<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <ExportButton
          name="剧集结算详情管理"
          page="/settle/earnings/detail"
          :auth="['settle:earnings:export']"
          :params="getExportParams"
        />
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record?.user_id }}</span>
              <span class="ml-2" v-show="record.user_is_vip.is_vip">
                <Tag color="#f50" v-if="record.user_is_vip.text === '充'">{{
                  record.user_is_vip.text
                }}</Tag>
                <Tag color="#87d068" v-else-if="record.user_is_vip.text === '赠'">{{
                  record.user_is_vip.text
                }}</Tag>
                <Tag color="#c0c6c9" v-else>{{ record.user_is_vip.text }}</Tag>
              </span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record?.user?.nickname }} </span>
              </a>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'total_amount'">
          <div class="text-center" @click="handleDrawer(record)">
            <a>{{ record['total_amount'] }}</a>
          </div>
        </template>
        <template v-else-if="column.key === 'album'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.album_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">名称: </span>
                <span class="whitespace-pre-wrap">
                  {{ record.album?.name }} {{ record.album?.series_name }}
                </span>
              </a>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'sound'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.sound_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">名称: </span>
                <span class="whitespace-pre-wrap">{{ record.sound?.full_name }} </span>
              </a>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
    <Drawer @register="registerDrawer" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/settle/earnings/data';
  import { incomeDetail } from '@/api/settle/album';
  import { useDrawer } from '@/components/Drawer';
  import Drawer from '@/views/settle/earnings/drawer.vue';
  import ExportButton from '@/views/setting/config/components/exportButton.vue';
  import { Tag } from 'ant-design-vue';

  import { computed } from 'vue';

  const [registerDrawer, { openDrawer }] = useDrawer();

  function handleDrawer(record) {
    openDrawer(true, {
      searchInfo: {
        user_id: record.user_id,
        date: [record.statement_date, record.statement_date],
      },
    });
  }

  const [registerTable, { getRawDataSource, getForm }] = useTable({
    title: '剧集结算详情管理',
    showTableSetting: true,
    columns,
    useSearchForm: true,
    api: incomeDetail,
    rowKey: 'statement_album_detail_id',
    defSort: {
      orderBy: 'statement_album_detail_id',
      orderType: 'desc',
    },
    beforeFetch: (params) => {
      const { field, order, ...res } = params;
      if (field && order) {
        res.orderBy = field;
        res.orderType = order === 'ascend' ? 'asc' : 'desc';
      }
      return res;
    },
    showSummary: true,
    summaryFunc: () => {
      const res = getRawDataSource();
      return [
        {
          _index: '合计',
          ...(res.sum ?? {}),
        },
      ];
    },
    formConfig: {
      labelWidth: 120,
      schemas: searchSchemas,
      baseColProps: {
        span: 6,
      },
    },
  });

  const getExportParams = computed(() => {
    const formValues = getForm().getFieldsValue();
    return formValues;
  });
</script>
