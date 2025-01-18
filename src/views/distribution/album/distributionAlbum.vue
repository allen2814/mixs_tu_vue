<script setup lang="ts">
  import TableItem from '../components/tableItem.vue';
  import { Card } from 'ant-design-vue';
  import { distributionAlbumList } from '@/api/distribution/album';
</script>

<template>
  <div class="p-2">
    <Card>
      <component
        :is="TableItem"
        :api="distributionAlbumList"
        :auth="['copyright:album:update']"
        :spreadType="1"
      />
    </Card>
  </div>
</template>
