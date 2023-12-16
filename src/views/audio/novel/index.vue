<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['audio:novel:save']"
          >添加有声</a-button
        >
      </template>
      <template #bodyCell="{ column, record, text }">
        <template v-if="column.key === 'cover'">
          <TableImg :size="60" :simpleShow="true" :imgList="[text]" />
        </template>
        <template v-else-if="column.key === 'type'">
          <div>
            <div>
              <span class="text-gray-400">类型: </span>
              <span v-if="record.audio.is_single_chapter === 0" class="text-amber-300">多章节</span>
              <span v-else class="text-lime-500">单章节</span>
            </div>
            <div>
              <span class="text-gray-400">{{
                record.audio.is_single_chapter === 0 ? '免费章节数: ' : '免费时长: '
              }}</span>
              <span v-if="record.audio.is_single_chapter === 1"
                >{{ record.audio.free_duration }}秒</span
              >
              <span v-else>{{ record.audio.free_chapter_num }}章</span>
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'button'">
          <a-button type="primary" @click="handleChapter(record)" size="small">声音管理 </a-button>
          <a-button
            class="m-2"
            type="success"
            @click="handlStat(record)"
            size="small"
            v-auth="['audio:novel:stat']"
            >数据查看
          </a-button>
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '创作者',
                icon: 'ant-design:user-switch-outlined',
                tooltip: '更改创作者',
                onClick: handelAuth.bind(null, record),
                auth: ['audio:novel:author'],
                color: 'warning',
              },
              {
                label: '分成设置',
                icon: 'ant-design:box-plot-filled',
                tooltip: '设置分成数据',
                onClick: handelPromotion.bind(null, record),
                auth: ['novel:promotion:setting'],
                color: 'success',
              },
              {
                label: '编辑',
                icon: 'clarity:note-edit-line',
                tooltip: '编辑书单信息',
                onClick: handleEdit.bind(null, record),
                auth: ['audio:novel:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                tooltip: '删除此书单',
                auth: ['audio:novel:delete'],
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
    <NovelModal @register="registerModal" @success="handelSuccess" />
    <ChapterDrawer @register="registerDrawer" />
    <AuthorDrawer @register="registerAuthDrawer" />
    <PromotionDrawer @register="registerPromotionDrawer" @success="handelSuccess" />
  </div>
</template>

<script lang="ts" setup>
  import { BasicTable, useTable, TableAction, TableImg } from '/@/components/Table';
  import { columns, search } from '@/views/audio/novel/data';
  import { audioList, deleteNovel } from '@/api/audio/novel';
  import NovelModal from '@/views/audio/novel/components/NovelModal.vue';
  import { useModal } from '/@/components/Modal';
  import { useDrawer } from '/@/components/Drawer';
  import ChapterDrawer from '@/views/audio/novel/components/ChapterDrawer.vue';
  import { useGo } from '/@/hooks/web/usePage';
  import AuthorDrawer from '@/views/audio/novel/components/AuthorDrawer.vue';
  import PromotionDrawer from '@/views/audio/novel/components/PromotionDrawer.vue';

  const [registerModal, { openModal }] = useModal();
  const [registerDrawer, { openDrawer }] = useDrawer();
  const [registerAuthDrawer, { openDrawer: openAuthDrawer }] = useDrawer();
  const [registerPromotionDrawer, { openDrawer: openPromotionDrawer }] = useDrawer();
  const go = useGo();
  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    title: '有声列表',
    rowKey: 'articleid',
    columns,
    api: audioList,
    showTableSetting: true,
    defSort: {
      orderBy: 'articleid',
      orderType: 'desc',
    },
    searchInfo: {
      bookType: 3,
      showSort: true,
      showSell: true,
      showCreate: true,
      showPromotion: true,
    },
    useSearchForm: true,
    formConfig: {
      baseColProps: { span: 6 },
      labelWidth: 100,
      schemas: search,
    },
    actionColumn: {
      width: 300,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }

  function handleEdit(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      record,
    });
  }

  function handleDelete(record: Recordable) {
    deleteNovel(record.articleid).then(() => {
      deleteTableDataRecord(record.articleid);
    });
  }

  function handelSuccess({ isUpdate, values }) {
    // if (isUpdate) {
    //   console.log(values);
    //   updateTableDataRecord(values.id, values);
    // } else {
    reload();
    // }
  }

  function handleChapter(record: Recordable) {
    openDrawer(true, {
      record,
    });
  }

  function handlStat(record: Recordable) {
    go(`/audio/novel/stat/index/${record.articleid}`);
  }

  function handelAuth(record: Recordable) {
    openAuthDrawer(true, { record });
  }

  function handelPromotion(record: Recordable) {
    openPromotionDrawer(true, {
      promotion: record.promotion,
      articleid: record.articleid,
    });
  }
</script>
