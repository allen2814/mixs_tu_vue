<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="getTitle"
    @ok="handleSubmit"
    width="50%"
    :maskClosable="false"
  >
    <BasicForm @register="registerForm">
      <template #avatar="{ model, field }">
        <CropperAvatar
          :uploadApi="uploadImgApi"
          name="image"
          v-model:value="model[field]"
          width="130"
        />
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref, onMounted } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { accountFormSchema } from './data';
  import { AccountDetail, getAllRoleList, userAdd, userUpdate } from '/src/api/sys/system';
  import { CropperAvatar } from '@/components/Cropper';
  import { uploadImgApi } from '@/api/sys/upload';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const rowId = ref('');
  const role = ref();

  onMounted(async () => {
    role.value = await getAllRoleList();
  });

  const [registerForm, { setFieldsValue, updateSchema, resetFields, validate }] = useForm({
    labelWidth: 100,
    baseColProps: { span: 12 },
    schemas: accountFormSchema,
    showActionButtonGroup: false,
    actionColOptions: {
      span: 23,
    },
  });

  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    resetFields();
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;

    if (unref(isUpdate)) {
      rowId.value = data.record.id;
      let detail = await AccountDetail(data.record.id);
      const { deptList, roleList, postList, ...datas } = detail;

      const dept_ids = deptList.map((item) => item.id);
      const role_ids = roleList.map((item) => item.id);
      const post_ids = postList.map((item) => item.id);

      setFieldsValue({
        ...datas,
        dept_ids,
        role_ids,
        post_ids,
      });
    }

    updateSchema([
      {
        field: 'password',
        ifShow: !unref(isUpdate),
      },
      {
        field: 'username',
        componentProps: {
          disabled: unref(isUpdate),
        },
      },
    ]);
  });

  const getTitle = computed(() => (!unref(isUpdate) ? '新增账号' : '编辑账号'));

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      // TODO custom api
      if (unref(isUpdate)) {
        await userUpdate(rowId.value, values);
      } else {
        await userAdd(values);
      }
      closeModal();
      emit('success', { isUpdate: unref(isUpdate), values: { ...values, id: rowId.value } });
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>
