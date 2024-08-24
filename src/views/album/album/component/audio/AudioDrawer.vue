<template>
  <BasicDrawer
    @register="registerDrawer"
    title="音频列表"
    :maskClosable="false"
    width="70%"
    :loading="loading"
  >
    <BasicTable @register="registerTable" @edit-end="handleCol">
      <template #toolbar>
        <a-button type="primary" @click="handleCreate" v-auth="['album:album:save']">新增</a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'info-cover'">
          <TableImg :imgList="[record.info.cover]" />
        </template>
        <template v-else-if="column.key === 'info-url'">
          <audio
            :src="record.info.url"
            controls="true"
            class="w-full"
            v-if="record.sound_type == 1"
          ></audio>
          <video :src="record.info.url" controls="true" class="w-full h-20" v-else></video>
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
  import { nextTick, reactive, ref } from 'vue';
  import { changeSort, deleteAudio, getAudioList } from '@/api/album/audio';
  import { columns } from '@/views/album/album/component/audio/data';
  import AudioHandleModal from '@/views/album/album/component/audio/AudioHandleModal.vue';
  import { useModal } from '@/components/Modal';

  const loading = ref(true);
  const albumId = ref(0);
  const searchInfo = reactive({
    album_id: 0,
  });
  //const audioData = ref([]);
  const [registerDrawer] = useDrawerInner(async (e) => {
    albumId.value = e.album_id;
    searchInfo.album_id = e.album_id;
    //audioData.value = await getAudioList(searchInfo);
    await nextTick(() => {
      reload().then(() => {
        loading.value = false;
      });
    });
  });
  const [registerTable, { reload }] = useTable({
    //dataSource: audioData.value,
    api: getAudioList,
    searchInfo: searchInfo,
    immediate: false,
    columns,
    defSort: {
      orderBy: ['sort_order', 'album_sound_id'],
    },
    actionColumn: {
      fixed: 'right',
      title: '操作',
      dataIndex: 'action',
    },
    showTableSetting: true,
    // customRow: (record, index) => {
    //   return tableRowDragSort(record, index, audioData.value, () => {});
    // },
  });
  const [registerModal, { openModal }] = useModal();

  function handleCreate() {
    openModal(true, { isUpdate: false, record: { album_id: albumId.value } });
  }
  function handleEdit(record) {
    openModal(true, { record, isUpdate: true });
  }

  function handleDelete(record) {
    deleteAudio(record.album_sound_id).then(() => reload());
  }
  function handleCol({ record, value }) {
    changeSort(record.album_sound_id, value).then(() => reload());
  }

  function handleSuccess() {
    reload();
  }

  const sourceObj = ref({});
  const targetObj = ref({});
  let sourceIndex;
  let targetIndex;
  function tableRowDragSort(record, index, tableList, callback) {
    const style = {
      cursor: 'pointer',
    };
    // 鼠标移入
    const onMouseenter = (event) => {
      // 兼容IE
      const ev = event || window.event;
      if ('target' in ev) {
        ev.target.draggable = true;
      }
    };
    // 开始拖拽
    const onDragstart = (event) => {
      const ev = event || window.event;
      if ('stopPropagation' in ev) {
        ev.stopPropagation();
      }
      // 得到源目标数据
      sourceObj.value = record;
      sourceIndex = index;
    };
    // 拖动元素经过的元素
    const onDragover = (event) => {
      const ev = event || window.event;
      ev.preventDefault();
      ev.dataTransfer.dropEffect = 'move';
      ev.dataTransfer.effectAllowed = 'move';
      targetIndex = index;
    };
    // 拖动到达目标元素
    const onDragenter = (event) => {
      const ev = event || window.event;
      ev.preventDefault();
      const list = document.getElementsByClassName('ant-table-row');
      const node = document.getElementsByClassName('target');
      if (node.length) {
        node[0].classList.remove('target');
      }
      list[index].classList.add('target');
    };
    // 鼠标松开
    const onDrop = (event) => {
      const ev = event || window.event;
      ev.stopPropagation();
      // 得到目标数据
      targetObj.value = record;
      targetIndex = index;
      const node = document.getElementsByClassName('target');
      if (node.length) {
        node[0].classList.remove('target');
      }
      if (targetIndex === sourceIndex) return;
      tableList.splice(sourceIndex, 1);
      tableList.splice(targetIndex, 0, sourceObj.value);
      callback();
    };
    return {
      style,
      onMouseenter,
      onDragstart,
      onDragover,
      onDrop,
      onDragenter,
    };
  }
</script>
