<script setup lang="ts">
  import { BasicTable, useTable, TableAction, FormSchema } from '@/components/Table';
  import { columns } from './data';
  import Modal from '../conponent/Modal.vue';
  import { useModal } from '@/components/Modal';
  import { copyrightStoryGet, copyrightStoryOriginGet } from '@/api/copyright/story';
  import { debounce } from 'lodash-es';
  import { reactive } from 'vue';

  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      record,
    });
  };

  const schema: FormSchema[] = [
    {
      field: 'source_id',
      label: '小说来源',
      component: 'ApiSelect',
      required: true,
      componentProps: () => {
        const searchAdver = reactive({
          keyword: '',
        });
        return {
          api: copyrightStoryOriginGet,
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

  const [registerTable, { reload }] = useTable({
    columns,
    api: copyrightStoryGet,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
    showTableSetting: true,
  });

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
                auth: 'copyright:story:update',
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
      path="/copyright/story/update"
      type="user_story_id"
      :schema="schema"
    />
  </div>
</template>
