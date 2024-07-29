<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['setting:app:save']">新增</a-button>
      </template>
      <template #bodyCell="{ record, column }">
        <template v-if="column.key === 'url'">
          <div class="text-left">
            <div>
              <span class="whitespace-pre-wrap" @click="download(record.url[0])">
                {{ record.url[0] }}
                <Icon
                  icon="material-symbols:sim-card-download-sharp"
                  class="text-blue-500 pl-2"
                  size="25"
                />
              </span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['setting:app:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['setting:app:delete'],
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
    <HandleModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { list, remove } from '@/api/app/copyright';
  import { columns } from '@/views/app/copyright/data';
  import Icon from '@/components/Icon/Icon.vue';
  import { downloadByUrl } from '@/utils/file/download';
  import HandleModal from '@/views/app/copyright/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';

  const [registerTable, { reload }] = useTable({
    title: '版本列表',
    api: list,
    columns: columns,
    rowKey: 'build_number',
    defSort: {
      orderBy: 'build_number',
      orderType: 'desc',
    },
    actionColumn: {
      dataIndex: 'action',
      title: '操作',
      fixed: 'right',
      width: 180,
    },
  });

  const [registerModal, { openModal }] = useModal();
  function download(url) {
    console.log(url);
    downloadByUrl({
      url: url,
      target: '_self',
    });
  }
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }

  function handleSuccess() {
    reload();
  }

  function handleEdit(record) {
    openModal(true, {
      isUpdate: true,
      record,
    });
  }
  async function handleDelete(record) {
    await remove(record.build_number);
    reload();
  }
</script>
