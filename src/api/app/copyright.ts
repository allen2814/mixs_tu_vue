import { defHttp } from '@/utils/http/axios';

export function list(params = {}) {
  return defHttp.get({
    url: '/app/copyright/index',
    params,
  });
}

export function version(params = {}) {
  return defHttp.get({
    url: '/app/copyright/version',
    params,
  });
}
export function save(params = {}) {
  return defHttp.post({
    url: '/app/copyright/save',
    params,
  });
}
export function update(id: number, params = {}) {
  return defHttp.put({
    url: '/app/copyright/update/' + id,
    params,
  });
}
export function remove(id: number) {
  return defHttp.delete({
    url: '/app/copyright/delete/' + id,
  });
}
