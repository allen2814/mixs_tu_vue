<script setup lang="ts">
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import TableItem from './component/TableItem.vue';
</script>

<template>
  <div>
    <PageWrapper :contentFullHeight="true" title="飙升榜">
      <TableItem />
    </PageWrapper>
  </div>
</template>
