<template>
  <div :class="[prefixCls, { fullscreen }]">
    <Upload
      name="image"
      @change="handleChange"
      :customRequest="customRequest"
      :showUploadList="false"
      accept=".jpg,.jpeg,.gif,.png,.webp"
    >
      <a-button type="primary" v-bind="{ ...getButtonProps }">
        {{ t('component.upload.imgUpload') }}
      </a-button>
    </Upload>
  </div>
</template>
<script lang="ts" setup>
  import { computed } from 'vue';

  import { Upload } from 'ant-design-vue';
  import { useDesign } from '@/hooks/web/useDesign';
  import { useI18n } from '@/hooks/web/useI18n';
  import { UploadRequestOption } from 'ant-design-vue/lib/vc-upload/interface';
  import { ResultEnum } from '@/enums/httpEnum';
  import { uploadImgApi } from '@/api/sys/upload';
  import { attachUrl } from '@/utils/helper/uploadHelper';
  import { storageModeEnum } from '@/enums/uploadEnum';

  defineOptions({ name: 'TinymceImageUpload' });

  const props = defineProps({
    fullscreen: {
      type: Boolean,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  });

  const emit = defineEmits(['uploading', 'done', 'error']);

  let uploading = false;

  const { t } = useI18n();
  const { prefixCls } = useDesign('tinymce-img-upload');

  const getButtonProps = computed(() => {
    const { disabled } = props;
    return {
      disabled,
    };
  });

  function handleChange(info: Record<string, any>) {
    const file = info.file;
    const status = file?.status;
    const name = file?.name;

    if (status === 'uploading') {
      if (!uploading) {
        emit('uploading', name);
        uploading = true;
      }
    } else if (status === 'done') {
      const response = file.response;
      const url = attachUrl(response.url, storageModeEnum[response.storage_mode + 's']);
      emit('done', name, url);
      uploading = false;
    } else if (status === 'error') {
      emit('error');
      uploading = false;
    }
  }
  async function customRequest(info: UploadRequestOption<any>) {
    try {
      const { data } = await uploadImgApi({
        file: info.file,
        name: 'image',
        filename: info.file?.name,
      });
      const { data: result, code, message } = data;
      const hasSuccess = data && Reflect.has(data, 'code') && code === ResultEnum.SUCCESS;
      if (hasSuccess) {
        info.onSuccess!(result);
      } else {
        info.onError!(message);
      }
    } catch (e: any) {
      console.log(e);
      info.onError!(e);
    }
  }
</script>
<style lang="less" scoped>
  @prefix-cls: ~'@{namespace}-tinymce-img-upload';

  .@{prefix-cls} {
    position: absolute;
    z-index: 20;
    top: 4px;
    right: 10px;

    &.fullscreen {
      position: fixed;
      z-index: 10000;
    }
  }
</style>
