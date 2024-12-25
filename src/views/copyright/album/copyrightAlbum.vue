<script setup lang="ts">
  import { BasicTable, useTable, TableAction, FormSchema } from '@/components/Table';
  import { columns, searchSchemas } from './data';
  import Modal from '../conponent/Modal.vue';
  import { useModal } from '@/components/Modal';
  import { copyrightAlbumGet } from '@/api/copyright/album';
  import { reactive } from 'vue';
  import { debounce } from 'lodash-es';
  import { getGroupList } from '@/api/album/group';

  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };

  const [registerTable, { reload }] = useTable({
    columns,
    api: copyrightAlbumGet,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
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

  const schema: FormSchema[] = [
    {
      field: 'source_id',
      label: '剧集来源',
      component: 'ApiSelect',
      required: true,
      componentProps: () => {
        const searchAdver = reactive({
          keyword: '',
        });
        return {
          api: getGroupList,
          resultField: 'items',
          labelField: 'name',
          valueField: 'id',
          immediate: true,
          showSearch: true,
          params: searchAdver,
          filterOption: false,
          onSearch: debounce((e) => {
            searchAdver.keyword = e;
          }, 500),
        };
      },
    },
  ];

  const [registerModal, { openModal }] = useModal();
</script>

<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                auth: 'copyright:album:update',
                onClick: handleEdit.bind(null, record),
                icon: 'clarity:note-edit-line',
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <Modal
      @register="registerModal"
      @success="reload"
      type="album_id"
      path="/album/album/copyright"
      :schema="schema"
    />
  </div>
</template>
