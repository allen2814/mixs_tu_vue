<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="registerDrawer"
    showFooter
    title="数据权限"
    width="500px"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm">
      <template #menu="{ model, field }">
        <BasicTree
          v-if="model['data_scope'] === 2"
          v-model:value="model[field]"
          :treeData="treeData"
          :fieldNames="{ title: 'label', key: 'id' }"
          checkable
          toolbar
          :checkedKeys="selectKeys"
          title="选择部门"
        />
      </template>
    </BasicForm>
  </BasicDrawer>
</template>
<script lang="ts" setup>
  import { ref, unref } from 'vue';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { permissionSchema } from './role.data';
  import { BasicDrawer, useDrawerInner } from '/@/components/Drawer';
  import { BasicTree, TreeItem } from '/@/components/Tree';

  import { getDeptByRole, getDepTree, UserPermissionUpdate } from '/@/api/sys/system';

  const emit = defineEmits(['success', 'register']);
  const treeData = ref<TreeItem[]>([]);
  const rowId = ref<number>();
  const selectKeys = ref([]);
  const show = ref<boolean>(false);

  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 90,
    baseColProps: { span: 24 },
    schemas: permissionSchema,
    showActionButtonGroup: false,
  });

  const [registerDrawer, { setDrawerProps, closeDrawer }] = useDrawerInner(async (data) => {
    await resetFields();
    setDrawerProps({ confirmLoading: false });
    rowId.value = data.record.id;

    treeData.value = (await getDepTree()) as any as TreeItem[];
    const keys = await getDeptByRole(data.record.id);
    selectKeys.value = keys[0].depts.map((item: any) => item.id);
    show.value = true;
    await setFieldsValue({
      ...data.record,
      dept_ids: selectKeys.value,
    });
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      setDrawerProps({ confirmLoading: true });
      // TODO custom api
      await UserPermissionUpdate(rowId.value, values);
      closeDrawer();
      emit('success');
    } finally {
      setDrawerProps({ confirmLoading: false });
    }
  }
</script>
