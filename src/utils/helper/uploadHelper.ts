import { StorageEnum } from '@/enums/uploadEnum';

export function attachUrl(path: string, defaultStorage = 'LOCAL') {
  //验证path开头有没有'/',没有则添加
  if (path.indexOf('/') !== 0) {
    path = '/' + path;
  }
  return StorageEnum[defaultStorage] + path;
}
