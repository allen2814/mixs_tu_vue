<template>
  <BasicModal @register="registerModal" title="定时发布章节配置" @ok="handleSubmit" width="50%">
    <!--    <vue3-cron v-model="expression" />-->
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  //import Vue3Cron from 'vue3-cron-antd';
  import { ref } from 'vue';

  const [registerModal] = useModalInner((e) => {
    console.log(e);
  });
  const expression = ref(' * * * * * ?');
  function handleSubmit() {
    console.log('handleSubmit');
  }
</script>
