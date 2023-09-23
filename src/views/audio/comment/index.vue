<template>
  <PageWrapper contentClass="flex" contentFullHeight fixedHeight>
    <div class="bg-white w-1/6">
      <div class="h-full flex flex-col">
        <div
          ref="scrollRef"
          class="flex-1 min-h-0 overscroll-contain overflow-y-auto relative"
          @scroll="handleScroll"
        >
          <div
            class="flex items-center p-2 border-b-1 border-gray-100 cursor-pointer relative"
            :class="[item.articleid === audioId ? 'bg-primary bg-opacity-5 active' : '']"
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
          <a-button type="primary" @click="handleCreate" v-auth="['audio:comment:save']"
            >新增评论</a-button
          >
        </template>
        <template #bodyCell="{ column, record, text }">
          <template v-if="column.key === 'user'">
            <div class="flex flex-col items-center">
              <Avatar :src="record.user.avatar" />
              <span>{{ record.user.nickname }}</span>
            </div>
          </template>
        </template>
      </BasicTable>
    </div>
  </PageWrapper>
</template>

<script setup lang="ts">
  import BasicTable from '@/components/Table/src/BasicTable.vue';
  import { TableAction, useTable } from '@/components/Table';
  import { PageWrapper } from '/@/components/Page';
  import { onMounted, ref, unref, watch, reactive } from 'vue';
  import { audioList } from '@/api/audio/novel';
  import { Image, Spin, Avatar } from 'ant-design-vue';
  import { columns } from '@/views/audio/comment/data';
  import { commentList } from '@/api/audio/comment';

  const audioId = ref();
  const audio = ref([]);
  const scrollRef = ref();
  const page = ref(1);
  const totalPage = ref(1);
  const loading = ref<boolean>(false);
  const search = reactive({});

  const [registerTable, { reload }] = useTable({
    api: commentList,
    title: '评论列表',
    columns: columns,
    searchInfo: search,
    immediate: false,
    defSort: {
      orderBy: 'article_comment_id',
      orderType: 'desc',
    },
    showIndexColumn: false,
  });

  watch(page, (page) => {
    console.log(page);
    fetch();
  });

  onMounted(() => {
    fetch();
  });

  function fetch() {
    loading.value = true;
    audioList({ bookType: 3, page: page.value, pageSize: 10 }).then((res) => {
      const items = res.items.map((item) => ({ ...item }));
      audio.value.push(...items);
      totalPage.value = res.pageInfo.totalPage;
      loading.value = false;
    });
  }

  function handleCreate() {
    console.log(
      getScroll().getScrollWrap().scrollHeight,
      getScroll().getScrollWrap().clientHeight,
      getScroll().getScrollWrap().scrollTop,
    );
  }

  function handleEdit() {}

  function handleAudio(id) {
    console.log(id);
    search.article_id = id;
    reload();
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
