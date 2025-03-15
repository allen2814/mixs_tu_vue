<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="getTitle"
    :maskClosable="false"
    :loadingTip="loadingTip"
    width="30%"
  >
    <BasicForm @register="registerForm">
      <template #test="{ model, field }">
        <InputSearch
          v-model:value="model[field]"
          @search="handleTest"
          enter-button="发送测试"
          placeholder="最多发送5个用户,用户ID用英文逗号分隔"
          :loading="loadingTest"
        />
      </template>
    </BasicForm>
    <template #footer>
      <div class="text-right">
        <a-button @click="closeModal">取消</a-button>
        <PopConfirmButton
          color="warning"
          title="是否已进行用户测试"
          :description="okText"
          @confirm="handleSubmit"
          :open="openPopConfirm"
          @click="handleValidate"
          @cancel="openPopConfirm = false"
          >提交
        </PopConfirmButton>
      </div>
    </template>
  </BasicModal>
</template>
<script setup lang="ts">
  import BasicModal from '@/components/Modal/src/BasicModal.vue';
  import { BasicForm, useForm } from '@/components/Form';
  import { useModalInner } from '@/components/Modal';
  import { computed, ref, unref } from 'vue';
  import { schemas } from '@/views/app/notify/component/componentData';
  import { InputSearch } from 'ant-design-vue';
  import { useMessage } from '@/hooks/web/useMessage';
  import { PopConfirmButton } from '@/components/Button';
  import { messageSave, pushMessage } from '@/api/app/notify';

  const loadingTip = ref<string>('');
  const openPopConfirm = ref<boolean>(false);
  const okText = '确认内容无误,继续提交?';
  const loadingTest = ref<boolean>(false);
  const isUpdate = ref<boolean>(false);
  const rowId = ref<number>(0);
  const emit = defineEmits(['success']);
  const getTitle = computed(() => (isUpdate.value ? '编辑' : '新增'));
  const [registerModal, { closeModal, changeLoading }] = useModalInner((e) => {
    resetFields();
    isUpdate.value = e.isUpdate;
    if (unref(isUpdate)) {
      rowId.value = e.record.system_messages_id;
      setFieldsValue(e.record);
    }
  });
  const [registerForm, { validate, setFieldsValue, resetFields, validateFields, scrollToField }] =
    useForm({
      labelWidth: 80,
      baseColProps: {
        span: 24,
      },
      showActionButtonGroup: false,
      schemas,
    });

  async function handleSubmit() {
    try {
      const value = await validate();
      changeLoading(true);
      loadingTip.value = '正在效验推送信息';
      //await messageSave({ ...value, is_dev: true });
      await pushMessage({ ...value }, true);
      loadingTip.value = '效验完成,等待处理';
      await messageSave(value);
      openPopConfirm.value = false;
      closeModal();
      emit('success', value);
    } finally {
      changeLoading(false);
    }
  }

  async function handleValidate() {
    await validate();
    openPopConfirm.value = true;
  }

  async function handleTest(e) {
    try {
      const uIds = e;
      if (!uIds) {
        useMessage().createMessage.error('请输入测试用户ID');
        await scrollToField('test_uid');
        return;
      }
      const value = await validateFields([
        'title',
        'alert',
        'path',
        'work_detail_id',
        'album_id',
        'sound_id',
        'novel_id',
      ]);
      loadingTest.value = true;
      await pushMessage({ ...value, uid: uIds }, true);
      await pushMessage({ ...value, uid: uIds }, false);
      useMessage().createMessage.success('推送成功');
    } finally {
      loadingTest.value = false;
    }
  }
</script>
