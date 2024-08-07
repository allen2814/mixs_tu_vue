import { defHttp } from '@/utils/http/axios';

export function bannerList(params = {}) {
  return defHttp.get({
    url: '/featured/banner/index',
    params,
  });
}

export function bannerAdd(params = {}) {
  return defHttp.post({
    url: '/featured/banner/save',
    params,
  });
}
export function bannerEdit(id: number, params: any) {
  return defHttp.put({
    url: '/featured/banner/update/' + id,
    params,
  });
}
export function bannerDelete(id: number) {
  return defHttp.delete({
    url: '/featured/banner/delete/' + id,
  });
}
