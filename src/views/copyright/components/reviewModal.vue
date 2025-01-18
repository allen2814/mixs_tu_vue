<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { ref } from 'vue';
  import Iframe from '@/views/sys/iframe/index.vue';

  const frameSrc = ref<string>('');
  const [registerModal] = useModalInner((e) => {
    frameSrc.value = e.record.copyright_file;
  });
</script>

<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    title="预览"
    :maskClosable="false"
    :width="1200"
    :height="620"
  >
    <Iframe :frameSrc="frameSrc" :height="620" />
  </BasicModal>
</template>
