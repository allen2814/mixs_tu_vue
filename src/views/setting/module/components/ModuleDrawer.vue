<template>
  <BasicDrawer
    @register="registerDrawer"
    v-bind="$attrs"
    title="添加模块"
    width="25%"
    :showFooter="true"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm"></BasicForm>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import BasicDrawer from '@/components/Drawer/src/BasicDrawer.vue';
  import { useDrawerInner } from '@/components/Drawer';
  import BasicForm from '@/components/Form/src/BasicForm.vue';
  import { useForm } from '@/components/Form';
  import { schemas } from '@/views/setting/module/data';
  import { save } from '@/api/setting/module';

  const emit = defineEmits(['success']);
  const [registerDrawer, { setDrawerProps, closeDrawer }] = useDrawerInner((data: any) => {
    resetFields();
  });

  const [registerForm, { validate, resetFields }] = useForm({
    showActionButtonGroup: false,
    labelWidth: 100,
    baseColProps: { span: 24 },
    schemas: schemas,
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      setDrawerProps({ confirmLoading: true });
      await save(values);
      closeDrawer();
      emit('success');
    } finally {
      setDrawerProps({ confirmLoading: false });
    }
  }
</script>

<style scoped lang="less"></style>
