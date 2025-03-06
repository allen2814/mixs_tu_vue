<script setup lang="ts">
  import { exportApi } from '@/api/setting/config';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import { message, Modal } from 'ant-design-vue';
  import { h } from 'vue';
  import { useRouter } from 'vue-router';

  const [modal, contextHolder] = Modal.useModal();
  const { push } = useRouter();

  const { name, page, auth, params } = defineProps<{
    name: string;
    page: string;
    auth: string[];
    params: Record<string, any>;
  }>();

  const handleExport = async () => {
    try {
      await exportApi({ name, page, params });
      modal.confirm({
        title: '正在导出中，是否前往下载？',
        icon: h(ExclamationCircleOutlined),
        onOk() {
          push('/system');
        },
        onCancel() {},
        class: 'test',
      });
    } catch {
      message.error('操作失败');
    }
  };
</script>

<template>
  <a-button type="success" :v-auth="auth" @click="handleExport">导出</a-button>
  <contextHolder />
</template>
