<template>
  <div v-if="getShow">
    <LoginFormTitle class="enter-x" />
    <div class="enter-x min-w-64 min-h-64">
      <QRCode
        :value="qrCode"
        class="enter-x flex justify-center xl:justify-start"
        :size="280"
        :status="qrStatus"
        @refresh="getCode"
      />
      <Divider class="enter-x">{{ t('sys.login.scanSign') }}</Divider>
      <Button size="large" block class="mt-4 enter-x" @click="handleBackLogin">
        {{ t('sys.login.backSignIn') }}
      </Button>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { computed, onUnmounted, ref, unref } from 'vue';
  import LoginFormTitle from './LoginFormTitle.vue';
  import { Button, Divider, QRCode } from 'ant-design-vue';
  //import { QrCode } from '@/components/Qrcode';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { useLoginState, LoginStateEnum } from './useLogin';
  import { qrcodeLogin, qrcodeStatus } from '@/api/sys/user';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { useUserStore } from '@/store/modules/user';

  const qrCode = ref();
  const { t } = useI18n();
  const { handleBackLogin, getLoginState } = useLoginState();
  const msg = ref();
  const timer = ref();
  const qrStatus = ref('active');

  const userStore = useUserStore();
  const { notification } = useMessage();

  // const getShow = computed(() => unref(getLoginState) === LoginStateEnum.QR_CODE);

  const getShow = computed(() => {
    if (unref(getLoginState) === LoginStateEnum.QR_CODE) {
      getCode();
      return true;
    }
    clearInterval(timer.value);
    return false;
  });

  function getCode() {
    //clearInterval(timer.value);
    qrcodeLogin().then((e) => {
      qrCode.value = e.code;
      timer.value = setInterval(getCodeStatus, 2000);
      qrStatus.value = 'active';
    });
  }

  function getCodeStatus() {
    qrcodeStatus(qrCode.value).then(async (e) => {
      let status = e.status;
      switch (status) {
        case 1:
          msg.value = '已扫码';
          qrStatus.value = 'loading';
          break;
        case 2:
          msg.value = '确认登录';
          clearInterval(timer.value);

          const userInfo = await userStore.qrcode(e.token);
          if (userInfo) {
            notification.success({
              message: t('sys.login.loginSuccessTitle'),
              description: `${t('sys.login.loginSuccessDesc')}: ${userInfo.nickname}`,
              duration: 3,
            });
          }
          break;
        case 10:
          msg.value = '已过期';
          qrStatus.value = 'expired';
          clearInterval(timer.value);
          break;
      }
    });
  }
  onUnmounted(() => {
    clearInterval(timer.value);
  });
</script>
