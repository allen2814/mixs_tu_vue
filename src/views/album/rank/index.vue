<template>
  <div>
    <PageWrapper :contentFullHeight="true" title="热搜榜">
      <Row :gutter="[20, 20]">
        <Col :xl="12" :lg="24">
          <Card title="广播剧热搜">
            <BasicTable @register="registerAlbumTable" @edit-end="albumChange">
              <template #toolbar>
                <a-button type="primary" @click="handleAlbumCreate" v-auth="['album:rank:save']">
                  新增
                </a-button>
              </template>
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'action'">
                  <TableAction
                    :actions="[
                      {
                        label: '编辑',
                        auth: 'album:rank:update',
                        onClick: handleAlbumEdit.bind(null, record),
                        icon: 'clarity:note-edit-line',
                      },
                      {
                        label: '删除',
                        color: 'error',
                        onClick: handleAlbumDelete.bind(null, record),
                        icon: 'ant-design:delete-outlined',
                        auth: 'album:rank:delete',
                      },
                    ]"
                  />
                </template>
              </template>
            </BasicTable>
          </Card>
        </Col>
        <Col :xl="12" :lg="24">
          <Card title="CV热搜">
            <BasicTable @register="registerCvTable" @edit-end="cvChange">
              <template #toolbar>
                <a-button type="primary" @click="handleCvCreate" v-auth="['album:rank:save']">
                  新增
                </a-button>
              </template>
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'action'">
                  <TableAction
                    :actions="[
                      {
                        label: '编辑',
                        auth: 'album:rank:update',
                        onClick: handleCvEdit.bind(null, record),
                        icon: 'clarity:note-edit-line',
                      },
                      {
                        label: '删除',
                        color: 'error',
                        onClick: handleCvDelete.bind(null, record),
                        icon: 'ant-design:delete-outlined',
                        auth: 'album:rank:delete',
                      },
                    ]"
                  />
                </template>
              </template>
            </BasicTable>
          </Card>
        </Col>
      </Row>
    </PageWrapper>
    <AlbumModal @register="registerAlbumModal" @success="albumReload" />
    <CvModal @register="registerCvModal" @success="cvReload" />
  </div>
</template>
<script setup lang="ts">
  import PageWrapper from '@/components/Page/src/PageWrapper.vue';
  import { Col, Row, Card } from 'ant-design-vue';
  import { BasicTable, TableAction, useTable } from '@/components/Table';
  import { albumColumns, cvColumns } from '@/views/album/rank/data';
  import AlbumModal from '@/views/album/rank/component/AlbumModal.vue';
  import { useModal } from '@/components/Modal';
  import { albumDel, albumEdit, albumList, cvDel, cvEdit, cvList } from '@/api/album/rank';
  import CvModal from '@/views/album/rank/component/CvModal.vue';

  const [registerAlbumTable, { reload: albumReload }] = useTable({
    columns: albumColumns,
    rowKey: 'album_search_hot_id',
    showTableSetting: true,
    api: albumList,
    pagination: false,
    tableSetting: {
      redo: true,
      size: false,
    },
    defSort: {
      orderBy: 'sort_order',
      orderType: 'asc',
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
  });
  const [registerCvTable, { reload: cvReload }] = useTable({
    columns: cvColumns,
    api: cvList,
    pagination: false,
    rowKey: 'cv_search_hot_id',
    showTableSetting: true,
    defSort: {
      orderBy: 'sort_order',
      orderType: 'asc',
    },
    tableSetting: {
      redo: true,
      size: false,
    },
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
    },
  });

  const [registerAlbumModal, { openModal: openAlbumModal }] = useModal();
  const [registerCvModal, { openModal: openCvModal }] = useModal();

  function handleAlbumCreate() {
    openAlbumModal(true, {
      isUpdate: false,
    });
  }
  function handleAlbumEdit(record: Recordable) {
    openAlbumModal(true, {
      isUpdate: true,
      record,
    });
  }
  async function handleAlbumDelete(record: Recordable) {
    await albumDel(record.album_search_hot_id);
    await albumReload();
  }

  function handleCvCreate() {
    openCvModal(true, {
      isUpdate: false,
    });
  }
  function handleCvEdit(record: Recordable) {
    openCvModal(true, {
      isUpdate: true,
      record,
    });
  }
  async function handleCvDelete(record: Recordable) {
    await cvDel(record.cv_search_hot_id);
    await cvReload();
  }

  async function albumChange(e) {
    const id = e.record.album_search_hot_id;
    await albumEdit(id, { [e.key]: e.value });
    await albumReload();
  }
  async function cvChange(e) {
    const id = e.record.cv_search_hot_id;
    await cvEdit(id, { [e.key]: e.value });
    await cvReload();
  }
</script>
