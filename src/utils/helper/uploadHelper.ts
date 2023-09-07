import { StorageEnum } from '/@/enums/uploadEnum';

export function attachUrl(path: string, defaultStorage = 'LOCAL') {
  return StorageEnum[defaultStorage] + path;
}
