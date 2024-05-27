<template>
  <div class="p-2">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:album:save']">新增</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info-cover'">
          <TableImg :imgList="[record.info.cover]" />
        </template>
        <template v-else-if="column.key === 'info-tags'">
          <div v-if="record.info.tags" class="whitespace-pre-wrap">
            <Tag
              v-for="(name, index) in record.info.tags.split(',')"
              :key="index"
              color="#2db7f5"
              class="!mr-2 mt-1"
            >
              {{ name }}
            </Tag>
          </div>
        </template>
        <template v-else-if="column.key === 'cv_info'">
          <div v-if="record.cv_info" class="whitespace-pre-wrap">
            <Tag
              v-for="(name, index) in record.cv_info"
              :key="index"
              color="#3eb370"
              class="!mr-2 mt-1"
            >
              {{ name }}
            </Tag>
          </div>
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '音频管理',
                icon: 'ant-design:audio-outlined',
                auth: ['album:audio:index'],
                onClick: handleAudio.bind(null, record),
                color: 'success',
              },

              {
                label: '编辑',
                icon: 'ant-design:edit-outlined',
                onClick: handleEdit.bind(null, record),
                auth: ['system:attachment:update'],
              },
              {
                label: '删除',
                icon: 'ant-design:delete-outlined',
                color: 'error',
                auth: ['system:attachment:delete'],
                popConfirm: {
                  title: '是否确认删除',
                  placement: 'left',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
            :dropDownActions="[
              {
                label: '定时发布',
                icon: 'material-symbols:alarm-outline',
                auth: ['album:album:crontab'],
                onClick: handleCrontab.bind(null, record),
                color: 'warning',
              },
              {
                label: 'CV管理',
                icon: 'academicons:cv-square',
                auth: ['album:cv:index'],
                onClick: handleCv.bind(null, record),
                color: 'warning',
              },
            ]"
          />
        </template>
      </template>
    </BasicTable>

    <AlbumModal @register="registerModal" @ok="handleSubmit" />
    <AudioDrawer @register="registerDrawer" />
    <CvModal @register="registerCvModal" />
    <CrontabModal @register="registerCrontabModal" />
  </div>
</template>
<script setup lang="tsx">
  import { BasicTable, TableAction, TableImg, useTable } from '@/components/Table';
  import { columns } from '@/views/album/album/data';
  import { deleteAlbum, listAlbums } from '@/api/album/album';
  import { Tag } from 'ant-design-vue';
  import { useModal } from '@/components/Modal';
  import AlbumModal from '@/views/album/album/component/AlbumModal.vue';
  import AudioDrawer from '@/views/album/album/component/audio/AudioDrawer.vue';
  import { useDrawer } from '@/components/Drawer';
  import CvModal from '@/views/album/album/component/CvModal.vue';
  import CrontabModal from '@/views/album/album/component/CrontabModal.vue';

  const [registerTable, { reload }] = useTable({
    title: '剧集列表',
    columns,
    api: listAlbums,
    showTableSetting: true,
    rowKey: 'album_id',
    defSort: {
      orderBy: ['album_id'],
      orderType: ['desc'],
    },
    actionColumn: {
      dataIndex: 'action',
      title: '操作',
      fixed: 'right',
      width: 280,
    },
  });

  const [registerModal, { openModal }] = useModal();
  const [registerDrawer, { openDrawer }] = useDrawer();
  const [registerCvModal, { openModal: openCvModal }] = useModal();
  const [registerCrontabModal, { openModal: openCrontabModal }] = useModal();

  function handleEdit(record) {
    openModal(true, { isUpdate: true, record });
  }

  function handleDelete(record) {
    deleteAlbum(record.album_id).then(() => {
      reload();
    });
  }

  function handleSubmit() {
    reload();
  }

  function handleCreate() {
    openModal(true, { isUpdate: false });
  }

  function handleAudio(record) {
    openDrawer(true, { album_id: record.album_id });
  }

  function handleCv(record) {
    openCvModal(true, { album_id: record.album_id });
  }

  function handleCrontab(record) {
    openCrontabModal(true, {
      album_id: record.id,
    });
  }
</script>
