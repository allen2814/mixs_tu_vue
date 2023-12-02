<template>
  <BasicDrawer
    width="60%"
    title="章节管理"
    @register="registerDrawer"
    v-bind="$attrs"
    :isDetail="false"
    :showFooter="false"
    :loading="loading"
    :loadingText="loadingText"
    :maskClosable="false"
  >
    <BasicTable @register="registerTable" @fetchSuccess="fetchSuccess">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['novel:chapter:save']"
          >添加章节</a-button
        >
      </template>
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑书单信息',
                onClick: handleEdit.bind(null, record),
                auth: ['novel:chapter:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此书单',
                auth: ['novel:chapter:delete'],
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
  </BasicDrawer>
  <ChapterHandelModal @register="registerModal" @success="handelSuccess" />
</template>

<script setup lang="ts">
  import { BasicDrawer, useDrawerInner } from '@/components/Drawer';
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { reactive, ref, watch } from 'vue';
  import { chapterColumns } from '@/views/audio/novel/data';
  import { chapterList, deleteChapter } from '@/api/audio/chapter';
  import ChapterHandelModal from '@/views/audio/novel/components/ChapterHandelModal.vue';
  import { useModal } from '@/components/Modal';

  const loading = ref<boolean>(false);
  const loadingText = '加载中..';
  const articleId = ref<number>(1);
  const chatpers = ref(0);
  const searchInfo = reactive({
    articleid: 0,
  });

  watch(articleId, () => {
    reload();
  });
  const [registerModal, { openModal }] = useModal();
  const [registerDrawer] = useDrawerInner((data) => {
    articleId.value = data.record.articleid;
    searchInfo.articleid = data.record.articleid;
  });
  const [registerTable, { reload, updateTableDataRecord, deleteTableDataRecord }] = useTable({
    title: '章节列表',
    rowKey: 'chapterid',
    api: chapterList,
    columns: chapterColumns,
    fetchSetting: { totalField: 'pageInfo.total' },
    immediate: false,
    defSort: {
      orderBy: 'chapterid',
      orderType: 'asc',
    },
    searchInfo,
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      record: { articleid: articleId.value, chapters: chatpers.value },
    });
  }

  function handelSuccess({ isUpdate, values }) {
    if (isUpdate) {
      updateTableDataRecord(values.id, values);
    } else {
      reload();
    }
  }

  function fetchSuccess({ total }) {
    chatpers.value = total;
  }

  function handleEdit(record) {
    openModal(true, {
      isUpdate: true,
      record,
    });
  }

  function handleDelete(record) {
    deleteChapter(record.chapterid).then(() => {
      deleteTableDataRecord(record.chapterid);
    });
  }
</script>
