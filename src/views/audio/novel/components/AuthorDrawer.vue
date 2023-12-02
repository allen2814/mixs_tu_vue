<template>
  <BasicDrawer
    width="20%"
    title="更改创作者"
    @register="registerDrawer"
    v-bind="$attrs"
    :isDetail="false"
    :showFooter="true"
    :loading="loading"
    :loadingText="loadingText"
    :maskClosable="false"
    @ok="submit"
  >
    <div class="text-gray-400 text-center pt-2">
      <span class="text-red-500">此操作会修改当前有声内容的所属账户,谨慎操作!</span>
    </div>
    <div class="mt-4">
      <BasicForm @register="registerForm"></BasicForm>
    </div>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { ref } from 'vue';
  import { useDrawerInner } from '@/components/Drawer';
  import { useForm } from '@/components/Form';
  import BasicForm from '@/components/Form/src/BasicForm.vue';
  import { Schemas } from '@/views/audio/novel/data';
  import { change, update } from '@/api/audio/novel';

  const loading = ref<boolean>(false);
  const loadingText = '加载中..';
  const rowId = ref();

  const [registerDrawer, { changeOkLoading, closeDrawer }] = useDrawerInner((data) => {
    resetFields();
    rowId.value = data.record.articleid;
    setFieldsValue({
      created_name: data.record?.creatname.nickname,
    });
  });

  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 80,
    showActionButtonGroup: false,
    schemas: Schemas,
    baseColProps: { span: 24 },
  });

  async function submit() {
    try {
      const value = await validate();
      changeOkLoading(true);
      await change(rowId.value, value);
      closeDrawer();
    } finally {
      changeOkLoading(false);
    }
  }
</script>
