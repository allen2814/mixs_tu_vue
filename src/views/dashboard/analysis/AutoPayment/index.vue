<script setup lang="ts">
  import { Card } from 'ant-design-vue';
  import PaymentDrawer from './PaymentDrawer.vue';
  import { useDrawer } from '@/components/Drawer';
  import { onMounted, ref } from 'vue';
  import { autoPayment } from '@/api/dashboard/autopayment';

  const { Grid } = Card;

  const [registerDrawer, { openDrawer }] = useDrawer();

  const handleDrawer = (e) => {
    openDrawer(e);
  };

  const data = ref([]) as any;
  onMounted(async () => {
    data.value = await autoPayment();
  });
  console.log(data, 'data');
</script>

<template>
  <Card @click="handleDrawer" hoverable>
    <template #title>
      <div class="titleContent">SVIP： <span class="SVIPColor"></span></div>
      <div class="titleContent">VIP： <span class="VIPColor"></span></div>
      <div class="titleContent">当日有取消：<span class="changeColor"></span></div>
    </template>
    <Grid class="payMentGrid" v-for="(all, allindex) in data" :key="allindex">
      <Card :class="{ backgroundColor: !!all?.is_change }">
        <template #title
          ><span style="color: #9ca3af" class="payMentGridTitle"
            >包月金额：{{ (all?.actual_money / 100).toFixed(2) }}</span
          ></template
        >
        <template #extra>
          <span class="payMentGridTitle">{{ allindex + 1 }}</span>
        </template>
        <Grid :hoverable="false" :class="['svip', 'itemConten']">
          <span :class="['itemComment', 'payMentGridTitle']">增</span>
          <span class="payMentGridTitle">{{ all?.svip_total }}</span>
        </Grid>
        <Grid :hoverable="false" :class="['svip', 'itemConten']">
          <span :class="['itemComment', 'payMentGridTitle']">失</span>
          <span class="payMentGridTitle">{{ all?.svip_cancel }}</span>
        </Grid>
        <Grid :hoverable="false" :class="['svip', 'itemConten']">
          <span :class="['itemComment', 'payMentGridTitle']">存</span>
          <span class="payMentGridTitle">{{ all?.svip_retention }}</span>
        </Grid>
        <Grid :hoverable="false" :class="['vip', 'itemConten']">
          <span :class="['itemComment', 'payMentGridTitle']">增</span>
          <span class="payMentGridTitle">{{ all?.vip_total }}</span>
        </Grid>
        <Grid :hoverable="false" :class="['vip', 'itemConten']">
          <span :class="['itemComment', 'payMentGridTitle']">失</span>
          <span class="payMentGridTitle">{{ all?.vip_cancel }}</span>
        </Grid>
        <Grid :hoverable="false" :class="['vip', 'itemConten']">
          <span :class="['itemComment', 'payMentGridTitle']">存</span>
          <span class="payMentGridTitle">{{ all?.vip_retention }}</span>
        </Grid>
      </Card>
    </Grid>
  </Card>
  <PaymentDrawer @register="registerDrawer" />
</template>

<style lang="less" scoped>
  // 定义变量
  @svipCol: #e7d794;
  @vipCol: #fdefb8;
  @titleCol: #6d737c;
  @changeCol: rgba(199, 53, 27, 0.199);
  @width: 35px;
  @height: 15px;

  .changeColor {
    width: @width;
    height: @height;
    background-color: @changeCol;
  }

  .backgroundColor {
    background-color: @changeCol;
  }

  .titleContent {
    display: flex;
    align-items: center;
  }

  .itemConten {
    position: relative;
    width: 33.3333%;
    text-align: center;

    &.svip {
      background-color: @svipCol;
    }

    &.vip {
      background-color: @vipCol;
    }

    .itemComment {
      position: absolute;
      top: 1px;
      right: 1px;
      border-radius: 0;
      color: @titleCol;
    }
  }

  .SVIPColor {
    width: @width;
    height: @height;
    background-color: @svipCol;
  }

  .VIPColor {
    width: @width;
    height: @height;
    background-color: @vipCol;
  }

  .payMentGrid {
    width: 19%;
    margin: 5px;
    border-radius: 15px;
    text-align: center;
  }

  .payMentGridTitle {
    color: @titleCol;
  }
</style>
