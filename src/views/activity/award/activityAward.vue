<script setup lang="ts">
  import TableItem from './components/tableItem.vue';
  import { Card } from 'ant-design-vue';
  import { awardList } from '@/api/activity/award';
</script>

<template>
  <div class="p-2">
    <Card>
      <component :is="TableItem" :api="awardList" />
    </Card>
  </div>
</template>
