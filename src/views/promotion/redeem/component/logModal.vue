<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="记录" :footer="false" width="40%">
    <Description
      :collapseOptions="{ canExpand: true, helpMessage: '兑换记录' }"
      :column="3"
      :data="values"
      :schema="schema"
    />
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { useModalInner } from '@/components/Modal';
  import { ref } from 'vue';
  import { getRedeemRecord } from '@/api/promotion/redeem';
  import { DescItem } from '@/components/Description/src/typing';
  import Description from '@/components/Description/src/Description.vue';

  const values = ref<any>({});

  const schema: DescItem[] = [
    {
      field: 'user_id',
      label: '用户ID',
    },
    {
      field: 'nickname',
      label: '用户名',
    },
    {
      field: 'ip',
      label: 'IP',
    },
    {
      field: 'created_at',
      label: '兑换时间',
    },
    {
      field: 'name',
      label: '手机号',
    },
  ];

  const [registerModal] = useModalInner(async (e) => {
    const res = await getRedeemRecord(e.record.id);
    if (res) {
      values.value = { ...res, ...res?.user?.info };
    }
  });
</script>
