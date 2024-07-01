<template>
  <Card title="连续包月数据看板">
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="solar:wallet-money-outline" color="#f6ad49" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">今日预计扣费</div>
            <div class="text-2xl font-semibold">0</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="solar:money-bag-broken" color="blue" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">未来30天预计扣费</div>
            <div class="text-2xl font-semibold">0</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="ri:money-cny-circle-line" color="#f08300" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">昨日实际扣费</div>
            <div class="text-2xl font-semibold">0</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="icon-park:water-rate" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">较昨日新增</div>
            <div class="text-2xl font-semibold">0</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="ph:money-bold" color="#ffdb4f" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">当月累计毛利</div>
            <div class="text-2xl font-semibold">0</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="material-symbols:android" color="#aacf53" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start">
            <div class="text-sm">连续包月用户数</div>
            <div>
              <div><span class="text-xl">Android:</span>12312</div>
              <div><span class="text-xl">iOS:</span>4456</div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="material-symbols:float-landscape" color="#aacf53" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">昨日新增连续包月</div>
            <div>
              <div><span class="text-xl">Android:</span>44343</div>
              <div><span class="text-xl">iOS:</span>6555</div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="ic:twotone-sms-failed" color="#f0908d" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">昨日流失连续包月</div>
            <div>
              <div><span class="text-xl">Android:</span>44343</div>
              <div><span class="text-xl">iOS:</span>6555</div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="hugeicons:strategy" color="#e7609e" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">昨日流失率</div>
            <div class="text-2xl font-semibold">2.8%</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
  </Card>
</template>
<script setup lang="ts">
  import { Card, CardGrid, Row, Col } from 'ant-design-vue';
  import Icon from '@/components/Icon/Icon.vue';
</script>
