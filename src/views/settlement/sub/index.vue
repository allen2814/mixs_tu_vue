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
  import { isNumber } from '@/utils/is';

  const searchInfo = ref<Object>({});
  const articleId = ref();
  const route = useRoute();
  const id = route.params?.id;
  const { setTitle } = useTabs();

  onMounted(() => {
    setTitle('订阅管理');
    searchInfo.value['showUser'] = true;
    searchInfo.value['showNovel'] = true;
    searchInfo.value['showChapter'] = true;
    searchInfo.value['selltype'] = '1,2';

    if (Number(id) > 0) {
      articleId.value = id;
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
