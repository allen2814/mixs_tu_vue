<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button
        type="primary"
        @click="handleCreate"
        v-auth="['album:album:save']"
        v-if="platformType === '1'"
        >新增</a-button
      >
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.dataIndex === 'name'">
        <div class="text-center">
          <div>
            <span class="whitespace-pre-wrap">
              {{ record.info.name }}{{ record.info.series_name }}
            </span>
            <Icon icon="quill:vip" color="#ea5506" size="25" v-show="record.info.is_vip" />
          </div>
        </div>
      </template>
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
              label: '审核',
              icon: 'ant-design:meh-outlined',
              onClick: handleReview.bind(null, record),
              auth: ['album:album:review', 'album:album:update'],
              color: 'warning',
              ifShow: platformType === '2',
              disabled: record.review !== 3,
            },
            {
              label: '编辑',
              icon: 'ant-design:edit-outlined',
              onClick: handleEdit.bind(null, record),
              auth: ['album:album:update'],
            },
            {
              label: '删除',
              icon: 'ant-design:delete-outlined',
              color: 'error',
              auth: ['album:album:delete'],
              popConfirm: {
                title: '是否确认删除',
                placement: 'left',
                confirm: handleDelete.bind(null, record),
              },
            },
          ]"
          :dropDownActions="[
            {
              label: 'CV管理',
              icon: 'academicons:cv-square',
              auth: ['album:cv:index'],
              onClick: handleCv.bind(null, record),
              color: 'warning',
            },
            // {
            //   label: '创作者分配',
            //   icon: 'fluent:calendar-play-28-filled',
            //   auth: ['album:creator:update'],
            //   onClick: handleCreator.bind(null, record),
            //   color: 'warning',
            // },
            {
              label: '制作组管理',
              icon: 'mdi:steam',
              auth: ['album:team:index', 'album:team:bind'],
              onClick: handleTeam.bind(null, record),
            },
            {
              label: '角色组管理',
              icon: 'oui:app-users-roles',
              auth: ['album:role:index'],
              onClick: handleRole.bind(null, record),
            },
            // {
            //   label: '版权时间',
            //   icon: 'icon-park-outline:copyright',
            //   auth: ['album:copyight:info'],
            //   onClick: handleCopyRight.bind(null, record),
            // },
          ]"
        />
      </template>
    </template>
  </BasicTable>

  <AlbumModal @register="registerModal" @ok="handleSubmit" />
  <ReviewModal @register="registerReviewModal" @ok="handleSubmit" />
  <AudioDrawer @register="registerDrawer" />
  <CvModal @register="registerCvModal" />
  <!-- <CreatorModal @register="registerCreatorModal" /> -->
  <TeamModal @register="registerTeamModal" />
  <RoleDrawer @register="registerRoleDrawer" />
  <!-- <CopyRightModal @register="registerCopyRightModal" @ok="handleSubmit" /> -->
</template>
<script setup lang="ts">
  import { BasicTable, TableAction, TableImg, useTable } from '@/components/Table';
  import { columns, searchSchemas } from '@/views/album/album/data';
  import { deleteAlbum, pageAlbums } from '@/api/album/album';
  import { Tag } from 'ant-design-vue';
  import Icon from '@/components/Icon/Icon.vue';
  import { useModal } from '@/components/Modal';
  import AlbumModal from '@/views/album/album/component/AlbumModal.vue';
  import ReviewModal from '@/views/album/album/component/ReviewModal.vue';
  import AudioDrawer from '@/views/album/album/component/audio/AudioDrawer.vue';
  import { useDrawer } from '@/components/Drawer';
  import CvModal from '@/views/album/album/component/CvModal.vue';
  import CreatorModal from '@/views/album/album/component/CreatorModal.vue';
  import TeamModal from '@/views/album/album/component/TeamModal.vue';
  import RoleDrawer from '@/views/album/album/component/RoleDrawer.vue';
  import CopyRightModal from '@/views/album/album/component/CopyRightModal.vue';

  const { platformType } = defineProps<{
    platformType: string;
  }>();

  const [registerTable, { reload }] = useTable({
    title: '剧集列表',
    columns: columns(platformType).filter((it) =>
      platformType === '2' ? it : it.key !== 'review',
    ),
    api: pageAlbums,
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
      width: platformType === '2' ? 340 : 300,
    },
    searchInfo: {
      platformType,
    },
    useSearchForm: true,
    formConfig: {
      labelWidth: 80,
      baseColProps: {
        span: 4,
      },
      schemas: searchSchemas,
      autoSubmitOnEnter: true,
    },
  });

  const [registerModal, { openModal }] = useModal();
  const [registerReviewModal, { openModal: openReviewModal }] = useModal();
  const [registerDrawer, { openDrawer }] = useDrawer();
  const [registerCvModal, { openModal: openCvModal }] = useModal();
  // const [registerCreatorModal, { openModal: openCreatorModal }] = useModal();
  const [registerTeamModal, { openModal: openTeamModal }] = useModal();
  const [registerRoleDrawer, { openDrawer: openRoleDrawer }] = useDrawer();
  // const [registerCopyRightModal, { openModal: openCopyRightModal }] = useModal();

  function handleEdit(record: Recordable) {
    openModal(true, { isUpdate: true, record });
  }

  function handleReview(record: Recordable) {
    openReviewModal(true, { isUpdate: true, record });
  }

  function handleDelete(record: Recordable) {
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

  function handleAudio(record: Recordable) {
    openDrawer(true, { album_id: record.album_id });
  }

  function handleCv(record: Recordable) {
    openCvModal(true, { album_id: record.album_id });
  }

  // function handleCreator(record: Recordable) {
  //   openCreatorModal(true, { album_id: record.album_id });
  // }
  function handleTeam(record: Recordable) {
    openTeamModal(true, { album_id: record.album_id });
  }
  function handleRole(record: Recordable) {
    openRoleDrawer(true, { album_id: record.album_id });
  }

  // function handleCopyRight(record: Recordable) {
  //   openCopyRightModal(true, {
  //     album_id: record.album_id,
  //     start_time: record.info.start_time,
  //     end_time: record.info.end_time,
  //   });
  // }
</script>
