<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #userInfoRender="{ record = {} }">
        <div class="text-center">
          <div>
            <span class="text-gray-400">ID: </span>
            <span class="whitespace-pre-wrap">{{ record.user_id }}</span>
          </div>
          <div>
            <span class="text-gray-400">手机号: </span>
            <span class="whitespace-pre-wrap">{{ record.name }} </span>
          </div>
          <div>
            <span class="text-gray-400">昵称: </span>
            <span class="whitespace-pre-wrap">{{ record.nickname }} </span>
          </div>
        </div>
      </template>
      <template #replyRender="{ record = {} }">
        <span v-if="record.reply">{{ record.reply }}</span>
        <Button v-else @click="handleModel(record)">回复</Button>
      </template>
      <template #imgUrlRender="{ record = {} }">
        <div class="my-6" v-if="record.img_url">
          <TableImage :imgList="record.img_url.split(',')" :simpleShow="true" />
        </div>
      </template>
    </BasicTable>
    <HandleModal @register="registerModal" @success="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
  import { BasicTable, TableImg as TableImage, useTable } from '@/components/Table';
  import { Button } from 'ant-design-vue';
  import { columns } from '@/views/app/feedback/data';
  import { getFeedbackList } from '@/api/app/feedback';
  import { useModal } from '@/components/Modal';
  import HandleModal from './HandleModal.vue';

  const [registerTable, { reload }] = useTable({
    title: '用户反馈列表',
    columns,
    api: getFeedbackList,
    defSort: {
      orderBy: 'system_user_feedback_id',
      orderType: 'desc',
    },
  });
  const [registerModal, { openModal }] = useModal();
  const handleModel = (record) => {
    openModal(true, { isUpdate: true, record });
  };
  const handleSuccess = () => {
    reload();
  };
</script>

<style scoped lang="less"></style>
