<script setup lang="ts">
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { columns } from '../album/data';
  import Modal from './Modal.vue';
  import reModal from './reviewModal.vue';
  import { useModal } from '@/components/Modal';
  import { computed, reactive } from 'vue';
  import { copyrightAlbumSource } from '@/api/copyright/album';
  import { debounce } from 'lodash-es';

  const { activeKey, api } = defineProps<{
    activeKey: string;
    path: string;
    api: (params: any) => Promise<any>;
    type: number;
    auth: string[];
  }>();

  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };

  const handleReview = (record: Recordable) => {
    reOpen(true, {
      record,
    });
  };

  const columnComputed = computed(() => {
    // 后续加故事时使用
    return columns;
  });

  const [registerTable, { reload }] = useTable({
    columns: columnComputed,
    api: api,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    showTableSetting: true,
    useSearchForm: true,
    searchInfo: {
      show_type: activeKey,
    },
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 6,
      },
      schemas: [
        {
          field: 'keyword',
          label: '剧集名',
          component: 'Input',
        },
        {
          field: 'copyright_source',
          label: '版权来源',
          component: 'ApiSelect',
          ifShow: activeKey !== '1',
          componentProps: () => {
            const searchAdver = reactive({
              keyword: undefined,
              field: 'copyright_source',
            });
            return {
              api: copyrightAlbumSource,
              afterFetch: (data) => {
                if (!data || !Array.isArray(data)) return [];
                const newData = data.map((item) => ({ value: item, label: item }));
                return newData;
              },
              placeholder: '请输入版权来源',
              mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
              immediate: false,
              showSearch: true,
              params: searchAdver,
              defaultActiveFirstOption: false,
              filterOption: false,
              onSearch: debounce((e) => {
                searchAdver.keyword = e;
              }, 500),
            };
          },
        },
      ],
      autoSubmitOnEnter: true,
    },
  });
  const [registerModal, { openModal }] = useModal();
  const [reviewModal, { openModal: reOpen }] = useModal();
</script>

<template>
  <BasicTable @register="registerTable">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '查看文件',
              auth: auth,
              onClick: handleReview.bind(null, record),
              icon: 'clarity:eye-show-line',
              color: 'warning',
              disabled: !record.copyright_file,
            },
            {
              label: '编辑',
              auth: auth,
              onClick: handleEdit.bind(null, record),
              icon: 'clarity:note-edit-line',
            },
          ]"
        />
      </template>
    </template>
  </BasicTable>
  <Modal @register="registerModal" @success="reload" :path="path" :type="type" />
  <reModal @register="reviewModal" />
</template>
