<template>
  <div class="p-2">
    <Calendar @panel-change="handlePanelChange" @select="handleSelect" />
  </div>
</template>

<script setup lang="ts">
  import { Calendar } from 'ant-design-vue';
  import dayjs from 'dayjs';

  function handlePanelChange(value: dayjs, mode) {
    console.log('panelChange', value.year(), value.month(), mode);
  }

  function handleSelect(e, m) {
    console.log('select', e.month(), m);
  }
</script>
