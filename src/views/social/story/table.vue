<template>
  <BasicTable @register="registerTable" @edit-end="handleEditEnd">
    <template #toolbar>
      <a-button type="success" @click="noticeCreate({}, false)" v-if="platformType === '2'">
        多用户发送
      </a-button>
      <a-button
        type="primary"
        @click="handleCreate"
        v-auth="['social:story:save']"
        v-if="platformType === '1'"
        >新增</a-button
      >
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'cover_image'">
        <TableImage :imgList="[record.cover_image]" :simpleShow="true" v-if="record.cover_image" />
      </template>
      <template v-else-if="column.key === 'keywords'">
        <div v-if="record.keywords" class="whitespace-pre-wrap">
          <Tag
            v-for="(name, index) in record.keywords.split(',')"
            :key="index"
            color="#2db7f5"
            class="!mr-2 mt-1"
          >
            {{ name }}
          </Tag>
        </div>
      </template>
      <template v-else-if="column.key === 'action'">
        <TableAction
          :actions="[
            {
              label: '发送消息',
              onClick: noticeCreate.bind(null, record, true),
              auth: ['social:story:update'],
              color: 'success',
              ifShow: platformType === '2',
            },
            {
              label: '审核',
              icon: 'ant-design:meh-outlined',
              onClick: handleReview.bind(null, record),
              auth: ['social:story:review', 'social:story:update'],
              color: 'warning',
              ifShow: platformType === '2',
              disabled: record.review !== 3,
            },
            {
              label: '内容',
              icon: 'streamline:interface-content-book-page-pages-content-books-book-open',
              onClick: handleContent.bind(null, record),
              auth: ['social:story:update'],
              color: 'warning',
            },
            {
              label: '编辑',
              icon: 'ant-design:edit-outlined',
              onClick: handleEdit.bind(null, record),
              auth: ['social:story:update'],
            },
            {
              label: '删除',
              icon: 'ant-design:delete-outlined',
              color: 'error',
              auth: ['social:story:delete'],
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
  <HandleModal @register="registerModal" @success="reload" />
  <NoticeModal @register="noticeModal" @success="reload" />
  <HandleContentModal @register="registerContentModal" @success="reload" />
  <ReviewModal @register="registerReviewModal" @success="reload" />
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, TableImg as TableImage, useTable } from '@/components/Table';
  import { columns, searchFormSchema } from '@/views/social/story/data';
  import HandleModal from '@/views/social/story/component/HandleBaseModal.vue';
  import { useModal } from '@/components/Modal';
  import { getStoryList, storyDelete, storyUpdate } from '@/api/social/story';
  import HandleContentModal from '@/views/social/story/component/HandleContentModal.vue';
  import { Tag } from 'ant-design-vue';
  import NoticeModal from '@/views/social/story/component/NoticeModal.vue';
  import ReviewModal from '@/views/social/story/component/ReviewModal.vue';

  const { platformType } = defineProps<{
    platformType: string;
  }>();

  const [noticeModal, { openModal: noticeOpenModal }] = useModal();
  const [registerReviewModal, { openModal: openReviewModal }] = useModal();

  function noticeCreate(record = {}, isUpdate: boolean) {
    noticeOpenModal(true, { isUpdate, ...record });
  }
  function handleReview(record: Recordable) {
    openReviewModal(true, { isUpdate: true, record });
  }

  const [registerTable, { reload }] = useTable({
    columns: columns(platformType).filter((it) =>
      platformType === '2' ? it : it.key !== 'review',
    ),
    showTableSetting: true,
    api: getStoryList,
    rowKey: 'user_story_id',
    defSort: {
      orderBy: ['sort_order', 'user_story_id'],
      orderType: ['asc', 'desc'],
    },
    actionColumn: {
      title: '操作',
      width: platformType === '1' ? 260 : 360,
      dataIndex: 'action',
    },
    searchInfo: {
      platformType,
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 50,
      schemas: searchFormSchema,
      baseColProps: {
        span: 4,
      },
    },
  });

  const [registerModal, { openModal }] = useModal();
  const [registerContentModal, { openModal: openContentModal }] = useModal();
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

  function handleContent(record: Recordable) {
    openContentModal(true, {
      isUpdate: true,
      record,
    });
  }
  function handleDelete(record: Recordable) {
    storyDelete(record.user_story_id);
    reload();
  }

  async function handleEditEnd(e) {
    const story_id = e.record.user_story_id;
    await storyUpdate(story_id, { sort_order: e.value });
    await reload();
  }
</script>
