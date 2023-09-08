<template>
  <BasicDrawer
    width="60%"
    title="章节管理"
    @register="registerDrawer"
    v-bind="$attrs"
    :isDetail="true"
    :showFooter="false"
    :loading="loading"
    :loadingText="loadingText"
    :maskClosable="false"
  >
    <BasicTable @register="registerTable" @fetchSuccess="fetchSuccess">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate">添加章节</a-button>
      </template>
    </BasicTable>
  </BasicDrawer>
  <ChapterHandelModal @register="registerModal" @success="handelSuccess" />
</template>

<script setup lang="ts">
  import { BasicDrawer, useDrawerInner } from '@/components/Drawer';
  import { BasicTable, useTable, TableAction } from '@/components/Table';
  import { ref, watch } from 'vue';
  import { chapterColumns } from '@/views/audio/novel/data';
  import { chapterList } from '@/api/audio/chapter';
  import ChapterHandelModal from '@/views/audio/novel/components/ChapterHandelModal.vue';
  import { useModal } from '@/components/Modal';

  const loading = ref<boolean>(false);
  const loadingText = '加载中..';
  const articleId = ref<number>(1);
  const chatpers = ref(0);

  watch(articleId, () => {
    reload({
      searchInfo: {
        articleid: articleId.value,
      },
    });
  });
  const [registerModal, { openModal }] = useModal();
  const [registerDrawer] = useDrawerInner((data) => {
    articleId.value = data.record.articleid;
  });
  const [registerTable, { reload, updateTableDataRecord }] = useTable({
    title: '章节列表',
    api: chapterList,
    columns: chapterColumns,
    fetchSetting: { totalField: 'pageInfo.total' },
    immediate: false,
    defSort: {
      orderBy: 'chapterid',
      orderType: 'asc',
    },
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
</script>
