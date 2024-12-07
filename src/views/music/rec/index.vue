<template>
  <div class="p-2">
    <Card :tab-list="categoryList" :active-tab-key="key" @tab-change="onTabChange">
      <component
        :is="TableItem"
        :key="key"
        :activeKey="key"
        :whMap="whMap[key]"
        :categoryList="categoryList"
      />
    </Card>
  </div>
</template>

<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import TableItem from './component/TableItem.vue';
  import { tabList } from './data';
  import { onMounted, ref } from 'vue';
  import { getMusiCategoryList } from '@/api/music/rec';

  const key = ref('1');
  const categoryList = ref<tabList[]>([]);
  const whMap = ref<any>({});
  onMounted(async () => {
    const res = await getMusiCategoryList();
    if (Array.isArray(res)) {
      categoryList.value = res.map((it) => {
        whMap.value[it.id] = { width: it.width, height: it.height };
        return {
          key: it.id,
          tab: it.name,
          width: it.width,
          height: it.height,
        };
      });
    }
  });
  const onTabChange = (value: string) => {
    key.value = value;
  };
</script>
