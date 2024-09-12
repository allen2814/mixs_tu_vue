import { defHttp } from '@/utils/http/axios';
import { UploadFileParams } from '#/axios';

export function codeImport(params: UploadFileParams) {
  return defHttp.uploadFile(
    {
      url: '/basic-api/promotion/code/import',
    },
    params,
  );
}
export function codeList(params: any) {
  return defHttp.get({
    url: '/promotion/code/index',
    params,
  });
}
