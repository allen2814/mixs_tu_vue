<script setup lang="ts">
  import TableItem from './components/tableItem.vue';
  import { Card } from 'ant-design-vue';
  import { activityLogList } from '@/api/activity/log';
</script>

<template>
  <div class="p-2">
    <Card>
      <component :is="TableItem" :api="activityLogList" />
    </Card>
  </div>
</template>
