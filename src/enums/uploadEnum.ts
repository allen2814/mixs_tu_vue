import { useGlobSetting } from '@/hooks/setting';

const { storageLocal = '', storageOss = '', storageCos = '', storageQin = '' } = useGlobSetting();
export enum StorageEnum {
  // @ts-ignore
  LOCAL = storageLocal,
  // @ts-ignore
  OSS = storageOss,
  // @ts-ignore
  COS = storageCos,
  // @ts-ignore
  QIN = storageQin,
}

export enum storageModeEnum {
  '1s' = 'LOCAL',
  '2s' = 'OSS',
  '3s' = 'QIN',
  '4s' = 'COS',
}
