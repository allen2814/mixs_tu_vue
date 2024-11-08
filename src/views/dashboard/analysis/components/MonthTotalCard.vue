<template>
  <Card :title="`连续包月数据看板（${all}）`">
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="solar:wallet-money-outline" color="#f6ad49" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">今日预计扣费</div>
            <div class="text-2xl font-semibold mt-2">{{ data.money.estimate }}</div>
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
            <div class="text-2xl font-semibold mt-2">{{ data.money.estimate_total }}</div>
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
            <div class="text-2xl font-semibold mt-2">{{ data.money.vip_money }}</div>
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
            <div class="text-sm">昨日扣款成功率</div>
            <div class="text-2xl font-semibold mt-2">{{ data.money.rate }}%</div>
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
            <div class="text-2xl font-semibold mt-2">{{ data.money.earnings_total }}</div>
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
            <div class="text-sm"
              >连续包月用户数
              <span class="text-lg font-semibold">
                [{{ data.month_user.android + data.month_user.ios }}]
              </span>
            </div>
            <div>
              <div>
                Android: <span class="text-2xl font-semibold">{{ data.month_user.android }}</span>
              </div>
              <div>
                IOS: <span class="text-2xl font-semibold">{{ data.month_user.ios }}</span>
              </div>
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
              <div>
                Android:
                <span class="text-2xl font-semibold">{{ data.month_user.android_add }}</span>
              </div>
              <div>
                IOS:
                <span class="text-2xl font-semibold">{{ data.month_user.ios_add }}</span>
              </div>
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
              <div>
                Android:
                <span class="text-2xl font-semibold">{{ data.month_user.android_lose }}</span>
              </div>
              <div>
                IOS:
                <span class="text-2xl font-semibold">{{ data.month_user.ios_lose }}</span>
              </div>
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
            <div class="text-2xl font-semibold">{{ data.month_user.lost_rate }}%</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="material-symbols:person-add-outline" color="#f0908d" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">较上月新增</div>
            <div>
              <div>
                Android:
                <span class="text-2xl font-semibold">{{ data.month_user.android_month_add }}</span>
              </div>
              <div>
                IOS:
                <span class="text-2xl font-semibold">{{ data.month_user.ios_month_add }}</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>

    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="mingcute:vip-1-fill" color="#aacf53" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start">
            <div class="text-sm"
              >SVIP包月用户数
              <span class="text-lg font-semibold">
                [{{ data.month_user.svip_android + data.month_user.svip_ios }}]
              </span>
            </div>
            <div>
              <div>
                Android:
                <span class="text-2xl font-semibold">{{ data.month_user.svip_android }}</span>
              </div>
              <div>
                IOS: <span class="text-2xl font-semibold">{{ data.month_user.svip_ios }}</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="mingcute:vip-2-fill" color="#aacf53" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">昨日新增SVIP包月</div>
            <div>
              <div>
                Android:
                <span class="text-2xl font-semibold">{{ data.month_user.svip_android_add }}</span>
              </div>
              <div>
                IOS:
                <span class="text-2xl font-semibold">{{ data.month_user.svip_ios_add }}</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="mingcute:vip-4-line" color="#f0908d" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">昨日流失SVIP包月</div>
            <div>
              <div>
                Android:
                <span class="text-2xl font-semibold">{{ data.month_user.svip_android_lose }}</span>
              </div>
              <div>
                IOS:
                <span class="text-2xl font-semibold">{{ data.month_user.svip_ios_lose }}</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="tdesign:user-vip" color="#e7609e" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">SVIP昨日流失率</div>
            <div class="text-2xl font-semibold">{{ data.month_user.svip_lost_rate }}%</div>
          </div>
        </Col>
      </Row>
    </CardGrid>
    <CardGrid class="!w-1/5">
      <Row>
        <Col span="8">
          <Icon icon="material-symbols:person-add-outline" color="#f0908d" :size="40" />
        </Col>
        <Col span="16">
          <div class="flex flex-col items-start justify-around">
            <div class="text-sm">SVIP较上月新增</div>
            <div>
              <div>
                Android:
                <span class="text-2xl font-semibold">{{
                  data.month_user.svip_android_month_add
                }}</span>
              </div>
              <div>
                IOS:
                <span class="text-2xl font-semibold">{{ data.month_user.svip_ios_month_add }}</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </CardGrid>
  </Card>
</template>
<script setup lang="ts">
  import { Card, CardGrid, Row, Col } from 'ant-design-vue';
  import Icon from '@/components/Icon/Icon.vue';
  import { computed, onMounted, ref } from 'vue';
  import { total } from '@/api/dashboard/month';

  const all = computed(() => {
    const { value: { month_user: { android, ios, svip_android, svip_ios } = {} } = {} } = data;
    return android + ios + svip_android + svip_ios;
  });

  const data = ref([]);
  onMounted(async () => {
    data.value = await total();
  });
</script>
