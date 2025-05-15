<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:comment:save']"
          >新增评论</a-button
        >
        <a-button type="warning" @click="handleBatch" v-auth="['album:comment:save']"
          >批量新增</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.dataIndex === 'name'">
          <div class="text-center">
            <div class="flex flex-col items-center">
              <span class="whitespace-pre-wrap">
                {{ record.album?.name }}{{ record.album?.series_name }}
              </span>
              <span class="vipTag" v-if="record.album?.is_commercial">
                <span>{{ record?.album?.is_commercial ? '商剧' : '免费剧' }}</span>
              </span>
            </div>
          </div>
        </template>
        <template v-if="column.key === 'user'">
          <div class="flex flex-col items-center" v-if="record.user">
            <Avatar :src="record.user.info.avatar || 'avatar.png'" />
            <span>
              {{ record.user?.info?.nickname }}
            </span>
            <span class="vipTag" v-if="record.user_type">
              <span>{{ [1, 2].includes(record.user_type) ? 'VIP' : 'SVIP' }}</span>
            </span>
          </div>
        </template>

        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '内容恢复',
                icon: 'mdi:restore',
                onClick: handleRestore.bind(null, record),
                color: 'warning',
                ifShow: record.is_recover === 1,
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此评论',
                auth: ['album:comment:delete'],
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
    <CommentModal @register="registerModal" @success="reload" />
    <BatchModal @register="registerBatchModal" @success="reload" />
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/album/comment/data';
  import { deleteComment, getCommentList, putRestore } from '@/api/album/comment';
  import { Avatar, message } from 'ant-design-vue';
  import CommentModal from '@/views/album/comment/components/CommentModal.vue';
  import { useModal } from '@/components/Modal';
  import BatchModal from '@/views/album/comment/components/BatchModal.vue';

  const [registerTable, { reload }] = useTable({
    title: '评论列表',
    rowKey: 'comment_id',
    columns,
    api: getCommentList,
    showTableSetting: true,
    defSort: {
      orderBy: 'comment_id',
      orderType: 'desc',
    },
    searchInfo: {
      show_user: true,
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 120,
      baseColProps: {
        span: 6,
      },
      schemas: searchSchemas,
    },
  });
  const [registerModal, { openModal }] = useModal();
  const [registerBatchModal, { openModal: openBatchModal }] = useModal();
  const handleRestore = async (record) => {
    const res = await putRestore(record.comment_id);
    if (res) {
      message.success('恢复成功');
      reload();
    }
  };

  function handleCreate() {
    openModal(true, { isUpdate: false });
  }
  function handleBatch() {
    openBatchModal(true);
  }
  async function handleDelete(record) {
    await deleteComment(record.comment_id);
    reload();
  }
</script>

<style lang="less" scoped>
  .vipTag {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 15px;
    padding: 3px;
    border: 2px solid #ea5506;
    border-radius: 3px;
    color: #ea5506;
    font-size: 10px;
    font-weight: 600;
  }

  .noCommercial {
    color: #000;
  }
</style>
