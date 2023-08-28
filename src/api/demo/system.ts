import {
  AccountParams,
  DeptListItem,
  MenuParams,
  RoleParams,
  RolePageParams,
  MenuListGetResultModel,
  DeptListGetResultModel,
  AccountListGetResultModel,
  RolePageListGetResultModel,
  RoleListGetResultModel,
} from './model/systemModel';
import { defHttp } from '/@/utils/http/axios';

enum Api {
  AccountList = '/system/user/index',
  AccountDetail = 'system/user/read',
  IsAccountExist = '/system/accountExist',
  DeptList = '/system/dept/tree',
  setRoleStatus = '/system/role/changeStatus',
  MenuList = '/system/getMenuList',
  RolePageList = '/system/role/index',
  GetAllRoleList = '/system/role/list',
  PostList = '/system/post/list',
  AccountUpdate = '/system/user/update',
  AccountAdd = '/system/user/save',
  AccountDel = '/system/user/delete',
  AccountCache = 'system/user/clearCache',
  AccountPassword = '/system/user/initUserPassword',
}

export const getAccountList = (params: AccountParams) =>
  defHttp.get<AccountListGetResultModel>({ url: Api.AccountList, params });

export const getDeptList = (params?: DeptListItem) =>
  defHttp.get<DeptListGetResultModel>({ url: Api.DeptList, params });

export const getMenuList = (params?: MenuParams) =>
  defHttp.get<MenuListGetResultModel>({ url: Api.MenuList, params });

export const getRoleListByPage = (params?: RolePageParams) =>
  defHttp.get<RolePageListGetResultModel>({ url: Api.RolePageList, params });

export const getAllRoleList = (params?: RoleParams) =>
  defHttp.get<RoleListGetResultModel>({ url: Api.GetAllRoleList, params });

export const setRoleStatus = (id: number, status: string|number) =>
  defHttp.put({ url: Api.setRoleStatus, params: { id, status } });

export const isAccountExist = (account: string) =>
  defHttp.post({ url: Api.IsAccountExist, params: { account } }, { errorMessageMode: 'none' });

export function setAccountStatus(data) {
  return defHttp.put(
    { url: '/system/user/changeStatus', params: data },
    { errorMessageMode: 'modal' },
  );
}

export function AccountDetail(id) {
  return defHttp.get({ url: Api.AccountDetail + `/${id}` });
}

export function getPostList(params = {}) {
  return defHttp.get({ url: Api.PostList, params });
}

export function userUpdate(id: number | string, params: any) {
  return defHttp.put({ url: Api.AccountUpdate + `/${id}`, params });
}

export function userAdd(params = {}) {
  return defHttp.post({ url: Api.AccountAdd, params });
}

export function userDel(params) {
  return defHttp.delete({ url: Api.AccountDel, params });
}

export function userCache(params) {
  return defHttp.post({ url: Api.AccountCache, params });
}

export function resetPassword(params) {
  return defHttp.put({ url: Api.AccountPassword, params });
}
