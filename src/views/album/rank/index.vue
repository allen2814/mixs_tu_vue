<script setup lang="ts">
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { Row } from 'ant-design-vue';
  import TableItem from './component/TableItem.vue';
  import {
    albumColumns,
    cvColumns,
    hotColumns,
    searchColumns,
    albumSchemas,
    cvSchemas,
    hotSchemas,
    searchSchemas,
  } from './data';

  const itemLists = [
    {
      id: 'album',
      title: '广播剧热搜',
      columns: albumColumns,
      schemas: albumSchemas,
      rowKey: 'album_search_hot_id',
      listUrl: '/album/rank/album/index',
      createUrl: '/album/rank/album/save',
      editUrl: '/album/rank/album/update/',
      deleteUrl: '/album/rank/album/delete/',
    },
    {
      id: 'cv',
      title: 'CV热搜',
      columns: cvColumns,
      schemas: cvSchemas,
      rowKey: 'cv_search_hot_id',
      listUrl: '/album/rank/cv/index',
      createUrl: '/album/rank/cv/save',
      editUrl: '/album/rank/cv/update/',
      deleteUrl: '/album/rank/cv/delete/',
    },
    {
      id: 'hot',
      title: '热门标签',
      columns: hotColumns,
      schemas: hotSchemas,
      rowKey: 'id',
      listUrl: '/app/tag/index',
      createUrl: '/app/tag/save',
      editUrl: '/app/tag/update/',
      deleteUrl: '/app/tag/delete/',
    },
    {
      id: 'search',
      title: '搜索框推荐',
      columns: searchColumns,
      schemas: searchSchemas,
      omitArr: ['defSort'],
      omitSchemas: ['sort_order'],
      rowKey: 'id',
      listUrl: '/album/word/index',
      createUrl: '/album/word/save',
      editUrl: '/album/word/update/',
      deleteUrl: '/album/word/delete/',
    },
  ];
</script>

<template>
  <div>
    <PageWrapper :contentFullHeight="true" title="热搜榜">
      <Row :gutter="[20, 20]">
        <TableItem v-for="item in itemLists" :key="item.id" :item="item" />
      </Row>
    </PageWrapper>
  </div>
</template>
