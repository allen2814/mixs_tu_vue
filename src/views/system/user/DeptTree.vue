<template>
  <div class="m-4 mr-0 overflow-hidden bg-white">
    <BasicTree
      title="部门列表"
      toolbar
      search
      treeWrapperClassName="h-[calc(100%-35px)] overflow-auto"
      :clickRowToExpand="false"
      :treeData="treeData"
      :fieldNames="{ key: 'id', title: 'label' }"
      @select="handleSelect"
      :selectedKeys="['']"
    />
  </div>
</template>
<script lang="ts" setup>
  import { onMounted, ref } from 'vue';

  import { BasicTree, TreeItem } from '/@/components/Tree';
  import { getDeptList } from '/@/api/demo/system';

  const treeData = ref<TreeItem[]>([]);
  const emit = defineEmits(['select']);
  async function fetch() {
    treeData.value = (await getDeptList()) as unknown as TreeItem[];
    treeData.value.unshift({ label: '所有部门', id: '' });
  }

  function handleSelect(keys) {
    emit('select', keys[0]);
  }

  onMounted(() => {
    fetch();
  });
</script>
