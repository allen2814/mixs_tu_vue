<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="activeKey" @tab-change="handleTabChange">
      <BasicTable @register="registerTable" :key="activeKey">
        <template #toolbar>
          <a-button type="primary" @click="handleCreate" v-auth="['featured:category:save']"
            >新增</a-button
          >
        </template>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <TableAction
              :actions="[
                {
                  label: '推荐位管理',
                  icon: 'ic:outline-featured-play-list',
                  // auth: ['featured:rec:index'],
                  onClick: handleRec.bind(null, record),
                  color: 'success',
                  ifShow: () => {
                    //判断record是否有children参数
                    return !record.children;
                  },
                },
                {
                  label: '编辑',
                  icon: 'ant-design:edit-outlined',
                  onClick: handleEdit.bind(null, record),
                  auth: ['featured:category:update'],
                },
                {
                  label: '删除',
                  icon: 'ant-design:delete-outlined',
                  color: 'error',
                  auth: ['featured:category:delete'],
                  ifShow: () => {
                    //判断record是否有children参数
                    return record.id > 5;
                  },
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
    </Card>
    <<<<<<< HEAD
    <AlbumDrawer @register="registerDrawer" :key="activeKey" />
    <CategoryModal @register="registerModal" @success="handleSuccess" :key="activeKey" />
    =======
    <AlbumDrawer @register="registerDrawer" />
    <CategoryModal @register="registerModal" @success="handleSuccess" />
    >>>>>>> main
  </div>
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { columns } from '@/views/featured/category/data';
  import { deleteCategory, listCategory } from '@/api/featured/category';
  import AlbumDrawer from '@/views/featured/category/component/AlbumDrawer.vue';
  import { useDrawer } from '@/components/Drawer';
  import CategoryModal from '@/views/featured/category/component/CategoryModal.vue';
  import { useModal } from '@/components/Modal';
  import { Card } from 'ant-design-vue';
  import { ref } from 'vue';

  const activeKey = ref<any>(1);
  function handleTabChange(e) {
    activeKey.value = e;
  }
  const tabList = [
    {
      tab: '剧集',
      key: 1,
    },
    {
      tab: '短篇小说',
      key: 2,
    },
    // {
    //   tab: '音乐',
    //   key: 3,
    // },
  ] as any[];
  const [registerTable, { reload }] = useTable({
    title: '推荐位分类',
    columns,
    api: listCategory,
    isTreeTable: true,
    searchInfo: {
      type: activeKey,
    },
    showIndexColumn: false,
    showTableSetting: true,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      fixed: 'right',
    },
  });
  const [registerDrawer, { openDrawer }] = useDrawer();
  const [registerModal, { openModal }] = useModal();

  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      type: activeKey,
    });
  }
  function handleEdit(record: Recordable) {
    openModal(true, {
      isUpdate: true,
      record,
      type: activeKey,
    });
  }
  async function handleDelete(record: Recordable) {
    await deleteCategory(record.id);
    reload();
  }
  function handleRec(record: Recordable) {
    openDrawer(true, {
      ...record,
      type: activeKey,
    });
  }
  function handleSuccess() {
    reload();
  }
</script>
