<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="getTitle"
    width="50%"
    maskClosable="false"
  >
    <BasicForm @register="registerForm"> </BasicForm>
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { computed, unref } from 'vue';
  import { ref } from 'vue';
  import { Schemas } from '@/views/audio/novel/data';

  const isUpdate = ref(true);
  const getTitle = computed(() => (!unref(isUpdate) ? '新增有声' : '编辑有声'));
  const [registerModal] = useModalInner((data) => {});
  const [registerForm] = useForm({
    labelWidth: 100,
    schemas: Schemas,
    showActionButtonGroup: false,
    baseColProps: { span: 12 },
  });
</script>
