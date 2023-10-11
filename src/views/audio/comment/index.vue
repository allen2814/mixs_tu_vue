<template>
  <PageWrapper contentClass="flex" contentFullHeight fixedHeight>
    <div class="bg-white w-1/6">
      <div class="h-full flex flex-col">
        <div class="p-2 shadow-sm flex-shrink-0">
          <InputSearch enter-button placeholder="短播剧关键词搜素" @search="handleSearch" />
        </div>
        <div
          ref="scrollRef"
          class="flex-1 min-h-0 overscroll-contain overflow-y-auto relative"
          @scroll="handleScroll"
        >
          <div
            class="flex items-center p-2 border-b-1 border-gray-100 cursor-pointer relative"
            :class="[item.articleid === audioId ? 'bg-blue-700 bg-opacity-5 active' : '']"
            v-for="(item, key) in audio"
            :key="key"
            @click="handleAudio(item.articleid)"
          >
            <div class="flex-shrink-0">
              <Image :src="item.cover" height="75px" width="100px" :preview="false" />
            </div>
            <div class="flex-1 pl-2">{{ item.articlename }}</div>
          </div>
        </div>
        <div class="text-center">
          <Spin :spinning="loading" :absolute="true" tip="加载中..." size="small" :delay="300" />
        </div>
      </div>
    </div>
    <div class="bg-white min-w-0 flex-1 relative overscroll-auto ml-3">
      <BasicTable @register="registerTable">
        <template #toolbar>
          <a-button
            type="primary"
            @click="handleCreate"
            v-auth="['audio:comment:save']"
            v-if="audioId"
            >新增评论</a-button
          >
        </template>
        <template #bodyCell="{ column, record, text }">
          <template v-if="column.key === 'user'">
            <div class="flex flex-col items-center">
              <Avatar :src="record.user?.avatar || 'avatar.png'" />
              <span>{{ record.user?.nickname }}</span>
            </div>
          </template>

          <template v-else-if="column.key === 'action'">
            <TableAction
              :actions="[
                {
                  label: '编辑',
                  icon: 'clarity:note-edit-line',
                  tooltip: '编辑评论信息',
                  onClick: handleEdit.bind(null, record),
                  auth: ['audio:comment:update'],
                },
                {
                  label: '删除',
                  icon: 'ant-design:delete-outlined',
                  color: 'error',
                  tooltip: '删除此评论',
                  auth: ['audio:comment:delete'],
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
      <!--      <Empty description="请选择需要查看的课程" v-show="!audioId" />-->
    </div>
    <CommentDrawer @register="registerDrawer" @success="handleSuccess" />
  </PageWrapper>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { TableAction, useTable } from '@/components/Table';
  import { PageWrapper } from '/@/components/Page';
  import { onMounted, ref, unref, watch, reactive } from 'vue';
  import { audioList } from '@/api/audio/novel';
  import { Image, Spin, Avatar, Empty, Input } from 'ant-design-vue';
  import { columns } from '@/views/audio/comment/data';
  import { commentList, destory } from '@/api/audio/comment';
  import CommentDrawer from '@/views/audio/comment/components/CommentDrawer.vue';
  import { useDrawer } from '@/components/Drawer';

  const audioId = ref();
  const audio = ref([]);
  const scrollRef = ref();
  const page = ref(1);
  const totalPage = ref(1);
  const loading = ref<boolean>(false);
  const search = reactive({});
  const InputSearch = Input.Search;
  const searchValue = ref('');

  const [registerDrawer, { openDrawer }] = useDrawer();

  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    api: commentList,
    title: '评论列表',
    rowKey: 'article_comment_id',
    columns: columns,
    searchInfo: search,
    //immediate: false,
    //canResize: true,
    resizeHeightOffset: 18,
    defSort: {
      orderBy: 'article_comment_id',
      orderType: 'desc',
    },
    showTableSetting: true,
    showIndexColumn: false,
    fetchSetting: { totalField: 'pageInfo.total' },
    actionColumn: {
      width: 180,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  watch([page, searchValue], () => {
    fetch();
  });

  onMounted(() => {
    fetch();
  });

  function fetch() {
    loading.value = true;
    const audioSearch = {
      bookType: 3,
      page: page.value,
      pageSize: 10,
      articlename: searchValue.value,
    };
    audioList(audioSearch).then((res) => {
      const items = res.items.map((item) => ({ ...item }));
      audio.value.push(...items);
      totalPage.value = res.pageInfo.totalPage;
      loading.value = false;
    });
  }

  function handleCreate() {
    openDrawer(true, { isUpdate: false, article_id: audioId.value });
  }

  function handleEdit(record) {
    openDrawer(true, {
      isUpdate: true,
      record,
      article_id: audioId.value,
    });
  }

  function handleDelete(record) {
    destory(record.article_comment_id).then(() => {
      deleteTableDataRecord(record.article_comment_id);
    });
  }

  function handleAudio(id) {
    search.article_id = id;
    audioId.value = id;
    reload();
  }

  function handleSuccess() {
    reload();
  }

  function handleSearch(e) {
    audio.value = [];
    searchValue.value = e;
    page.value = 1;
  }

  function handleScroll() {
    if (totalPage.value <= page.value) {
      return;
    }
    const scrollHeight = getScroll().scrollHeight;
    const clientHeight = getScroll().clientHeight;
    const scrollTop = getScroll().scrollTop;
    if (clientHeight + scrollTop >= scrollHeight) {
      page.value++;
    }
  }
  function getScroll() {
    const scroll = unref(scrollRef);
    if (!scroll) {
      throw new Error('scroll is Null');
    }
    return scroll;
  }
</script>

<style lang="less">
  .active:after {
    --tw-bg-opacity: 1;
    background-color: rgba(64, 128, 255, var(--tw-bg-opacity));
    display: block;
    height: 100%;
    position: absolute;
    right: 0px;
    top: 0px;
    width: 3px;
    content: '';
  }
</style>
