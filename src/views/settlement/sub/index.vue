<template>
  <div class="p-2">
    <BasicTable @register="registerTable" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, useTable } from '@/components/Table';
  import { list } from '@/api/settlement/sub';
  import { columns } from '@/views/settlement/sub/data';
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { useTabs } from '@/hooks/web/useTabs';

  const searchInfo = ref<Object>({});
  const articleId = ref<String>();
  const route = useRoute();
  const id = route.params?.id;
  const { setTitle } = useTabs();

  articleId.value = id;

  onMounted(() => {
    setTitle('订阅管理');
    searchInfo.value['showUser'] = true;
    searchInfo.value['showNovel'] = true;
    searchInfo.value['showChapter'] = true;
    if (id) {
      searchInfo.value['articleid'] = id;
    }
  });

  const [registerTable] = useTable({
    title: '订阅记录',
    showTableSetting: true,
    rowKey: 'logid',
    api: list,
    columns,
    defSort: {
      orderBy: 'logid',
      orderType: 'desc',
    },
    searchInfo,
  });
</script>
