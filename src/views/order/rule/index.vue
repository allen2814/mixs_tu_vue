<template>
  <div class="p-2">
    <Card :tab-list="tabList" @tab-change="handleTabChange">
      <template #customTab="item">
        <span>
          <Icon :icon="item.icon" />
          {{ item.tab }}
        </span>
      </template>
      <BasicTable @register="registerTable">
        <template #toolbar>
          <a-button type="primary" @click="handleCreate" v-auth="['recharge:rule:create']"
            >新增</a-button
          >
        </template>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'type_id'">
            <div class="text-left">
              <div v-if="record.type_id == 1">
                <div>
                  <span class="text-gray-400">类型: </span>
                  <span><Tag color="#bc64a4">充值</Tag></span>
                </div>
                <div>
                  <span class="text-gray-400">赠币: </span>
                  <span class="whitespace-pre-wrap">{{ record.egold }}</span>
                </div>
                <div>
                  <span class="text-gray-400">赠券: </span>
                  <span class="whitespace-pre-wrap">{{ record.coupon }} </span>
                </div>
              </div>
              <div v-else>
                <div>
                  <span class="text-gray-400">类型: </span>
                  <span>
                    <Tag color="#e6b422" v-if="record.type_id == 2">包月</Tag>
                    <Tag color="#c3d825" v-else-if="record.type_id == 3">连续包月</Tag>
                    <Tag color="#ec6800" v-else-if="record.type_id == 4">包年</Tag>
                    <span v-else-if="record.type_id == 5">
                      <Tag color="#ec6800" v-if="record.day_type == 1">天</Tag>
                      <Tag color="#ec6800" v-else-if="record.day_type == 2">小时</Tag>
                      <Tag color="#ec6800" v-else-if="record.day_type == 3">分钟</Tag>
                    </span>
                  </span>
                </div>
                <div>
                  <span class="text-gray-400">时长: </span>
                  <span class="whitespace-pre-wrap" v-if="record.type_id == 5">
                    {{ record.day_time }}
                    {{ record.day_type == 1 ? '天' : record.day_type == 2 ? '小时' : '分钟' }}
                  </span>
                  <span class="whitespace-pre-wrap" v-else>{{ record.month_time / 86400 }}天</span>
                </div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'action'">
            <TableAction
              :actions="[
                {
                  label: '编辑',
                  icon: 'ant-design:edit-outlined',
                  onClick: handleEdit.bind(null, record),
                  auth: ['recharge:rule:update'],
                },
                {
                  label: '删除',
                  icon: 'ant-design:delete-outlined',
                  color: 'error',
                  auth: ['recharge:rule:delete'],
                  popConfirm: {
                    title: '是否确认删除',
                    placement: 'left',
                    confirm: handleDelete.bind(null, record),
                  },
                },
              ]"
            />
          </template>
        </template>
      </BasicTable>
      <HandleModal @register="registerModal" @success="reload" />
    </Card>
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/order/rule/data';
  import { ruleDelete, ruleList } from '@/api/order/rule';
  import { Tag, Card } from 'ant-design-vue';
  import HandleModal from '@/views/order/rule/component/HandleModal.vue';
  import { useModal } from '@/components/Modal';
  import Icon from '@/components/Icon/Icon.vue';
  import { reactive } from 'vue';

  const tabList = [
    {
      tab: 'Android',
      key: 1,
      icon: 'ant-design:android-filled',
    },
    {
      tab: 'IOS',
      key: 2,
      icon: 'ant-design:apple-filled',
    },
  ];
  const searchKey = reactive({
    category_id: 1,
  });
  const [registerTable, { reload }] = useTable({
    title: '充值规则列表',
    columns,
    api: ruleList,
    showTableSetting: true,
    defSort: {
      orderBy: 'sort_order',
      orderType: 'desc',
    },
    searchInfo: searchKey,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });
  const [registerModal, { openModal }] = useModal();
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
    });
  }
  function handleEdit(record: Recordable) {
    openModal(true, {
      record,
      isUpdate: true,
    });
  }
  async function handleDelete(record: Recordable) {
    await ruleDelete(record.id);
    reload();
  }

  function handleTabChange(e) {
    searchKey.category_id = e;
    {
      reload({
        searchInfo: searchKey,
      });
    }
  }
</script>
