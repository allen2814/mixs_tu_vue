import { UploadApiResult } from './model/uploadModel';
import { defHttp } from '@/utils/http/axios';
import { UploadFileParams } from '#/axios';
import { useGlobSetting } from '@/hooks/setting';
import { AxiosProgressEvent } from 'axios';

const { uploadUrl = '', uploadImage = '' } = useGlobSetting();

/**
 * @description: Upload interface
 */
export function uploadApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: AxiosProgressEvent) => void,
) {
  return defHttp.uploadFile<UploadApiResult>(
    {
      url: uploadUrl,
      onUploadProgress,
    },
    params,
  );
}

export function uploadImgApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: AxiosProgressEvent) => void,
) {
  return defHttp.uploadFile<UploadApiResult>(
    {
      url: uploadImage,
      onUploadProgress,
    },
    params,
  );
}

export function storageConfig() {
  return defHttp.get({ url: '/system/stsToken' });
}
export function download(url) {
  return defHttp.get({ url, responseType: 'blob' }, { isTransformResponse: false });
}
export function getFileInfoByHash(hash: any) {
  return defHttp.get({
    url: '/system/getFileInfoByHash',
    params: {
      hash,
    },
  });
}
export function addNetworkFile(params = {}) {
  return defHttp.post(
    {
      url: '/system/addNetworkFile',
      params,
    },
    { errorMessageMode: 'none', successMessageMode: 'none' },
  );
}
