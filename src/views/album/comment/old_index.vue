<template>
  <PageWrapper contentClass="flex" contentFullHeight fixedHeight>
    <div class="bg-white w-1/6">
      <div class="h-full flex flex-col">
        <div class="p-2 shadow-sm flex-shrink-0">
          <InputSearch enter-button placeholder="关键词搜素" @search="handleSearch" />
        </div>
        <div
          ref="scrollRef"
          class="flex-1 min-h-0 overscroll-contain overflow-y-auto relative"
          @scroll="handleScroll"
        >
          <div
            class="flex items-center p-4 border-b-1 border-gray-100 cursor-pointer relative h-1/8"
            :class="[item.album_id === albumId ? 'bg-blue-700 bg-opacity-5 active' : '']"
            v-for="(item, key) in audio"
            :key="key"
            @click="handleAudio(item.album_id)"
          >
            <div class="flex-shrink-0">
              <Image :src="item.info.cover" height="75px" width="100px" :preview="false" />
            </div>
            <div class="flex-1 pl-2">{{ item.info.name }}</div>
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
            v-auth="['album:comment:save']"
            v-if="albumId"
            >新增评论</a-button
          >
        </template>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'user'">
            <div class="flex flex-col items-center">
              <Avatar :src="record.user.info.avatar || 'avatar.png'" />
              <span>{{ record.user?.info?.nickname }}</span>
            </div>
          </template>

          <template v-else-if="column.key === 'action'">
            <TableAction
              :actions="[
                /*{
                  label: '编辑',
                  icon: 'clarity:note-edit-line',
                  tooltip: '编辑评论信息',
                  onClick: handleEdit.bind(null, record),
                  auth: ['album:comment:update'],
                },*/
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
      <!--      <Empty description="请选择需要查看的课程" v-show="!audioId" />-->
    </div>
    <CommentModal @register="registerModal" @success="handleSuccess" />
  </PageWrapper>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { TableAction, useTable } from '@/components/Table';
  import { PageWrapper } from '@/components/Page';
  import { onMounted, ref, unref, watch, reactive } from 'vue';
  import { Image, Spin, Avatar, Input } from 'ant-design-vue';
  import { columns } from '@/views/album/comment/data';
  import CommentModal from '@/views/album/comment/components/CommentModal.vue';
  import { deleteComment, getCommentList } from '@/api/album/comment';
  import { listAlbums } from '@/api/album/album';
  import { useModal } from '@/components/Modal';

  const albumId = ref();
  const audio = ref([]);
  const scrollRef = ref();
  const page = ref(1);
  const totalPage = ref(1);
  const loading = ref<boolean>(false);
  const search = reactive({
    show_user: true,
  });
  const InputSearch = Input.Search;
  const searchValue = ref('');

  const [registerModal, { openModal }] = useModal();

  const [registerTable, { reload, deleteTableDataRecord }] = useTable({
    api: getCommentList,
    title: '评论列表',
    rowKey: 'comment_id',
    columns: columns,
    searchInfo: search,
    resizeHeightOffset: 18,
    immediate: false,
    defSort: {
      orderBy: 'comment_id',
      orderType: 'desc',
    },
    showTableSetting: true,
    showIndexColumn: false,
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
      page: page.value,
      pageSize: 10,
      keyword: searchValue.value,
    };
    listAlbums(audioSearch).then((res) => {
      const items = res.items.map((item) => ({ ...item }));
      //获取items下第一个album_id的值
      albumId.value = items[0].album_id;
      search.album_id = albumId.value;
      audio.value.push(...items);
      totalPage.value = res.pageInfo.totalPage;
      loading.value = false;
      reload();
    });
  }

  function handleCreate() {
    openModal(true, { isUpdate: false, album_id: albumId.value });
  }

  function handleEdit(record) {
    openModal(true, {
      isUpdate: true,
      record,
      album_id: albumId.value,
    });
  }

  function handleDelete(record) {
    deleteComment(record.comment_id).then(() => {
      deleteTableDataRecord(record.comment_id);
    });
  }

  function handleAudio(id) {
    search.album_id = id;
    albumId.value = id;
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
