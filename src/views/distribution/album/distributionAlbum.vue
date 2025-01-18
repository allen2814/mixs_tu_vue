<script setup lang="ts">
  import TableItem from '../components/tableItem.vue';
  import { Card } from 'ant-design-vue';
  import { distributionAlbumList } from '@/api/distribution/album';

  const auth = {
    create: ['distribution:album:save'],
    update: ['distribution:album:update'],
    delete: ['distribution:album:delete'],
  };
</script>

<template>
  <div class="p-2">
    <Card>
      <component :is="TableItem" :api="distributionAlbumList" :auth="auth" :spreadType="1" />
    </Card>
  </div>
</template>
