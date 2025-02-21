<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="registerDrawer"
    width="70%"
    :maskClosable="false"
    :loading="loading"
  >
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['featured:rec:save']"
          >新增</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'date'">
          <div class="text-center">
            <div>
              <span class="text-gray-400">生效时间: </span>
              <span class="whitespace-pre-wrap">{{ record.start_time }}</span>
            </div>
            <div>
              <span class="text-gray-400">失效时间: </span>
              <span class="whitespace-pre-wrap">{{ record.end_time }}</span>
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
                auth: ['featured:rec:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['featured:rec:delete'],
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
  </BasicDrawer>
  <AlbumModal @register="registerModal" @success="handleSuccess" />
</template>
<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/featured/category/component/data';
  import { deleteRecommend, getRecommendList } from '@/api/featured/rec';
  import { computed, nextTick, reactive, ref } from 'vue';
  import AlbumModal from '@/views/featured/category/component/AlbumModal.vue';
  import { useModal } from '@/components/Modal';

  const searchInfo = reactive({
    category_id: 0,
  });
  const size = ref({});
  const type = ref();
  const loading = ref<Boolean>(true);
  const [registerDrawer] = useDrawerInner((e) => {
    searchInfo.category_id = e.id;
    size.value = e.size;
    type.value = e.type;
    nextTick(() => {
      reload().then(() => {
        loading.value = false;
      });
    });
  });
  const columnComputed = computed(() => {
    return columns(type.value);
  });
  const [registerTable, { reload }] = useTable({
    title: '推荐位内容',
    columns: columnComputed,
    api: getRecommendList,
    searchInfo,
    immediate: false,
    showTableSetting: true,
    defSort: {
      orderBy: 'sort_order',
      orderType: 'asc',
    },
    actionColumn: {
      width: 150,
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });
  const [registerModal, { openModal }] = useModal();

  function handleEdit(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      record,
      size: size.value,
      type: type.value,
    });
  }
  async function handleDelete(record: Recordable) {
    await deleteRecommend(record.id);
    reload();
  }
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      category_id: searchInfo.category_id,
      size: size.value,
      type: type.value,
    });
  }
  function handleSuccess() {
    reload();
  }
</script>
