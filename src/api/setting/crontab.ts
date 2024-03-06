import { defHttp } from '@/utils/http/axios';

export function index(params = {}) {
  return defHttp.get({ url: '/setting/crontab/index', params });
}
export function changeStatus(params = {}) {
  return defHttp.put({ url: '/setting/crontab/changeStatus', params });
}
export function save(params = {}) {
  return defHttp.post({ url: '/setting/crontab/save', params });
}
export function edit(id: number, params: any) {
  return defHttp.put({ url: `/setting/crontab/update/${id}`, params });
}
export function destory(params = {}) {
  return defHttp.delete({ url: '/setting/crontab/delete', params });
}
export function run(params = {}) {
  return defHttp.post({ url: '/setting/crontab/run', params }, { successMessageMode: 'message' });
}
export function logList(params = {}) {
  return defHttp.get({ url: '/setting/crontab/logPageList', params });
}
export function destoryLog(params = {}) {
  return defHttp.delete({ url: '/setting/crontab/deleteCrontabLog', params });
}
