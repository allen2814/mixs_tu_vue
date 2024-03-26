<template>
  <BasicDrawer
    @register="registerDrawer"
    title="音频列表"
    :maskClosable="false"
    width="70%"
    :loading="loading"
  >
    <BasicTable @register="registerTable" @edit-end="handleCol">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info-cover'">
          <TableImg :imgList="[record.info.cover]" />
        </template>
        <template v-else-if="column.key === 'info-url'">
          <audio :src="record.info.url" controls class="w-full"></audio>
        </template>
        <template v-else-if="column.key === 'action'">
          <TableAction
            :actions="[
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
          />
        </template>
      </template>
    </BasicTable>
  </BasicDrawer>
  <AudioHandleModal @register="registerModal" @success="handleSuccess" />
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, TableImg, useTable } from '@/components/Table';
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { nextTick, ref } from 'vue';
  import { changeSort, deleteAudio, getAudioList } from '@/api/album/audio';
  import { columns } from '@/views/album/album/component/audio/data';
  import AudioHandleModal from '@/views/album/album/component/audio/AudioHandleModal.vue';
  import { useModal } from '@/components/Modal';

  const loading = ref(true);
  const albumId = ref(0);
  const [registerDrawer] = useDrawerInner((e) => {
    albumId.value = e.album_id;
    nextTick(() => {
      reload({ searchInfo: { album_id: e.album_id } }).then(() => {
        loading.value = false;
      });
    });
  });
  const [registerTable, { reload }] = useTable({
    immediate: false,
    api: getAudioList,
    columns,
    defSort: {
      orderBy: ['sort_order', 'album_sound_id'],
    },
    actionColumn: {
      fixed: 'right',
      title: '操作',
      dataIndex: 'action',
    },
  });
  const [registerModal, { openModal }] = useModal();

  function handleEdit(record) {
    openModal(true, { record, isUpdate: true });
  }

  function handleDelete(record) {
    deleteAudio(record.album_sound_id).then(() =>
      reload({ searchInfo: { album_id: albumId.value } }),
    );
  }
  function handleCol({ record, key, value }) {
    changeSort(record.album_sound_id, value).then(() =>
      reload({ searchInfo: { album_id: albumId.value } }),
    );
  }
</script>
