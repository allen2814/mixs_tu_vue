<script setup lang="ts">
  import {
    Menu,
    type ItemType,
    Card,
    Modal,
    Button,
    Input,
    message,
    Popconfirm,
  } from 'ant-design-vue';
  import { LeftOutlined, RedoOutlined } from '@ant-design/icons-vue';
  import { reactive, computed, ref } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { useRequest } from '@vben/hooks';
  import DetailHeader from './detailHeader.vue';
  import Banner from '@/components/Banner/index.vue';
  import {
    getStoryMenuDetail,
    getStoryMenuList,
    storyMenuUpdate,
    storyMenuDelete,
  } from '@/api/social/story';
  import { useModal } from '@/components/Modal';
  import MenuModal from './menuModal.vue';

  // 改进类型定义
  interface StoryMenuItem {
    id: number;
    title: string;
    content: string;
    url?: string;
    words?: any;
    is_free?: number;
  }

  type CustomItemType = ItemType & {
    title?: string;
    is_free?: number;
    id: number;
    key: string;
  };

  const router = useRouter();
  const route = useRoute();

  // 目录数据
  const menuState = reactive({
    selectedKeys: [] as string[],
    menuList: [] as StoryMenuItem[],
    content: '',
    title: '',
    words: 0,
    is_free: 0,
  });

  // 详情数据
  const detailState = ref();

  // 编辑状态管理
  const editState = reactive({
    isEditing: false,
    editContent: '',
  });

  // 目录计算属性
  const menuItems = computed<CustomItemType[]>(() =>
    menuState.menuList.map((item) => ({
      ...item,
      key: String(item.id) as string,
      title: item.title,
    })),
  );

  const handleBack = () => {
    router.push({ path: '/social/story' });
  };

  const { loading, run } = useRequest(getStoryMenuList, {
    defaultParams: [route.query.user_story_id as string | number],
    onSuccess: (res) => {
      if (!res || !res.length) return;
      menuState.menuList = res;
      const firstItem = res[0];
      menuState.selectedKeys = [String(firstItem.id)];
      menuState.content = firstItem.content;
      menuState.title = firstItem.title;
      menuState.words = firstItem.words;
    },
  });

  const { loading: detailLoading, run: runDetail } = useRequest(getStoryMenuDetail, {
    defaultParams: [route.query.user_story_id as string | number],
    onSuccess: (res) => {
      if (!res) return;
      detailState.value = res;
    },
  });

  const runInit = () => {
    run(route.query.user_story_id as string | number);
  };

  const runRefresh = () => {
    runInit();
    runDetail(route.query.user_story_id as string | number);
  };

  // 保存内容的方法
  const saveContent = async () => {
    const findItem = menuState.menuList.find(
      (item) => item.id === Number(menuState.selectedKeys[0]),
    );
    try {
      if (editState.editContent.length < 2000) {
        message.error('内容不能少于2000字');
        return;
      }
      await storyMenuUpdate(findItem?.id || 0, {
        content: editState.editContent,
        story_id: route.query.user_story_id,
      });
      runInit();
      // 退出编辑模式
      editState.isEditing = false;
      message.success('操作成功');
    } catch (error) {
      console.error('操作失败', error);
    }
  };

  // 取消编辑
  const cancelEdit = () => {
    Modal.confirm({
      title: '提示',
      content: '是否放弃已编辑内容？',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        editState.isEditing = false;
        editState.editContent = menuState.content;
      },
    });
  };

  // 进入编辑模式
  const startEdit = () => {
    editState.editContent = menuState.content;
    editState.isEditing = true;
  };

  // 修改类型定义
  type MenuClickEventHandler = {
    key: string;
    keyPath: string[];
    item: CustomItemType;
    domEvent: MouseEvent;
  };

  // 改进菜单点击处理
  const clickMenu = (e: MenuClickEventHandler) => {
    if (!e?.key) return;

    // 如果正在编辑，提示用户
    if (editState.isEditing) {
      Modal.confirm({
        title: '提示',
        content: '切换章节将丢失当前编辑的内容，是否继续？',
        okText: '确认',
        cancelText: '取消',
        onOk: () => {
          editState.isEditing = false;
          updateMenuContent(e.key);
        },
      });
      return;
    }

    updateMenuContent(e.key);
  };

  // 抽取更新内容的逻辑到单独的函数
  const updateMenuContent = (key: string) => {
    const selectedItem = menuState.menuList.find((item) => item.id === Number(key));
    if (!selectedItem) return;

    menuState.selectedKeys = [String(selectedItem.id)];
    menuState.content = selectedItem.content;
    menuState.title = selectedItem.title;
    menuState.words = selectedItem.words;
    menuState.is_free = selectedItem.is_free || 0;

    // 重置编辑状态
    editState.editContent = selectedItem.content;
  };

  const [menuModal, { openModal }] = useModal();

  function menuUpdate(record = {}, isUpdate = false) {
    openModal(true, { isUpdate, ...record, story_id: route.query.user_story_id, runInit });
  }

  const menuDelete = async (ids: number) => {
    await storyMenuDelete(ids);
    runInit();
    message.success('删除成功');
  };
</script>

<template>
  <div class="p-2">
    <Card :loading="detailLoading">
      <template #title>
        <span class="text-xl font-semibold">
          <a class="mr-2 flex items-center cursor-pointer" @click="handleBack">
            <LeftOutlined />
            {{ detailState.title }}
          </a>
        </span>
      </template>
      <template #extra>
        <Button @click="runRefresh()"><RedoOutlined />刷新</Button>
      </template>
      <div class="flex h-[calc(100vh-200px)]">
        <div class="border-slate-200 border rounded-lg min-w-[400px]">
          <DetailHeader :item="detailState" :menu-list="menuState.menuList" />
          <Banner :style="{ margin: '0', marginTop: '10px' }" is-circle title="目录">
            <template #extra>
              <Button type="text" class="mr-2 text-[#0891b2]" @click="menuUpdate({}, false)">
                添加
              </Button>
            </template>
          </Banner>
          <MenuModal @register="menuModal" />
          <Menu
            style="max-height: 52%; margin-right: 20px; overflow-y: auto"
            :loading="loading"
            v-model:selected-keys="menuState.selectedKeys"
            mode="inline"
            @click="clickMenu"
          >
            <Menu.Item v-for="it in menuItems" :key="it.key">
              <div class="menu-item-container">
                <span class="text-base font-semibold">
                  {{ it?.title }}
                  <span class="text-sm" style="color: #ea5506" v-if="it?.is_free === 2">
                    收费
                  </span>
                </span>
                <div class="flex items-center gap-2">
                  <Button
                    class="edit-button"
                    :class="{ 'selected-item-button': menuState.selectedKeys.includes(it.key) }"
                    type="link"
                    size="small"
                    @click="menuUpdate(it, true)"
                  >
                    编辑
                  </Button>
                  <Popconfirm title="确定删除该章节吗？" @confirm="menuDelete(it.id)">
                    <Button
                      class="edit-button"
                      :class="{ 'selected-item-button': menuState.selectedKeys.includes(it.key) }"
                      type="link"
                      size="small"
                      danger
                    >
                      删除
                    </Button>
                  </Popconfirm>
                </div>
              </div>
            </Menu.Item>
          </Menu>
        </div>
        <Card
          class="ml-2 w-full content-card"
          style="max-height: 100%; margin-right: 20px; overflow-y: auto"
        >
          <template #title v-if="menuState.title">
            <div class="text-lg font-medium">
              {{ menuState.title }}
              <span class="text-sm text-gray-500" v-if="menuState.words">
                {{ menuState.words }}字
              </span>
            </div>
          </template>
          <template #extra>
            <div>
              <template v-if="!editState.isEditing">
                <Button type="primary" @click="startEdit">修改</Button>
              </template>
              <template v-else>
                <Button type="primary" class="mr-2" @click="saveContent">确认</Button>
                <Button @click="cancelEdit">取消</Button>
              </template>
            </div>
          </template>
          <div
            v-if="!editState.isEditing"
            class="flex justify-center whitespace-pre-wrap text-base content-area"
          >
            {{ menuState.content }}
          </div>
          <div v-else class="flex justify-center w-full content-area">
            <Input.TextArea
              v-model:value="editState.editContent"
              :auto-size="{ minRows: 10, maxRows: 30, minLength: 2000 }"
              show-count
              class="w-full"
            />
          </div>
        </Card>
      </div>
    </Card>
  </div>
</template>

<style scoped>
  .menu-item-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .edit-button {
    visibility: hidden;
  }

  .menu-item-container:hover .edit-button {
    visibility: visible;
  }

  .selected-item-button {
    visibility: visible;
  }

  .content-card {
    display: flex;
    flex-direction: column;
  }

  .content-card :deep(.ant-card-head) {
    position: sticky;
    z-index: 10;
    top: 0;
    background-color: white;
  }

  .content-card :deep(.ant-card-body) {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 24px;
  }

  .content-area {
    flex: 1;
    width: 100%;
  }

  /* 非编辑状态下允许滚动 */
  .content-area:not(:has(.ant-input-textarea)) {
    overflow-y: auto;
  }

  /* 编辑状态下的样式 */
  .content-area :deep(.ant-input-textarea) {
    height: 100%;
  }

  .content-area :deep(.ant-input) {
    height: 100% !important;
    resize: none;
  }
</style>
