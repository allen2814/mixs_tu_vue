import { defHttp } from '@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({ url: '/setting/module/index', params });
}

export function save(params) {
  return defHttp.put({ url: '/setting/module/save', params });
}

export function destroy(name: string) {
  return defHttp.delete({ url: '/setting/module/delete', params: { name } });
}

export function changeStatus(params = {}) {
  return defHttp.post({ url: '/setting/module/modifyStatus', params });
}

export function install(name: string) {
  return defHttp.put(
    { url: '/setting/module/install', params: { name } },
    { successMessageMode: 'message' },
  );
}
