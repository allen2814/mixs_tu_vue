<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <ExportButton
          name="剧集有效播放管理"
          page="/settle/album"
          :auth="['settle:album:export']"
          :params="getExportParams"
        />
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'user'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">ID: </span>
              <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
            </div>
            <div>
              <a>
                <span class="text-gray-400">昵称: </span>
                <span class="whitespace-pre-wrap">{{ record.user.nickname }} </span>
              </a>
            </div>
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
                <span class="whitespace-pre-wrap">{{ record.album.name }} </span>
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
                <span class="whitespace-pre-wrap">{{ record.sound.full_name }} </span>
              </a>
            </div>
          </div>
        </template>
      </template>
    </BasicTable>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/settle/album/data';
  import { playList } from '@/api/settle/album';
  import ExportButton from '@/views/setting/config/components/exportButton.vue';
  import { computed } from 'vue';

  const [registerTable, { getForm }] = useTable({
    title: '剧集有效播放管理',
    showTableSetting: true,
    columns,
    api: playList,
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      schemas: searchSchemas,
      baseColProps: {
        span: 6,
      },
    },
    rowKey: 'statement_album_history_id',
    defSort: {
      orderBy: 'statement_album_history_id',
      orderType: 'desc',
    },
  });
  const getExportParams = computed(() => {
    const formValues = getForm().getFieldsValue();
    return formValues;
  });
</script>
