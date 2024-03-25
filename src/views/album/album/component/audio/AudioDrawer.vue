<template>
  <BasicDrawer
    @register="registerDrawer"
    title="音频列表"
    :maskClosable="false"
    @ok="handleSubmit"
    width="60%"
    :loading="loading"
  >
    <BasicTable />
  </BasicDrawer>
</template>
<script setup lang="ts">
  import { BasicTable } from '@/components/Table';
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { ref } from 'vue';

  const loading = ref(false);
  const [registerDrawer] = useDrawerInner((e) => {
    console.log(e);
  });
</script>
