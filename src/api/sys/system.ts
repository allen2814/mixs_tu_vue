import { defHttp } from '/@/utils/http/axios';

enum Api {
  AccountList = '/system/user/index',
  AccountDetail = 'system/user/read',
  IsAccountExist = '/system/accountExist',
  DepTree = '/system/dept/tree',
  DeptList = '/system/dept/index',
  setRoleStatus = '/system/role/changeStatus',
  MenuList = '/system/menu/index',
  MenuTree = '/system/menu/tree',
  RolePageList = '/system/role/index',
  GetAllRoleList = '/system/role/list',
  PostList = '/system/post/list',
  AccountUpdate = '/system/user/update',
  AccountAdd = '/system/user/save',
  AccountDel = '/system/user/delete',
  AccountCache = 'system/user/clearCache',
  AccountPassword = '/system/user/initUserPassword',
  RoleUpdate = '/system/role/update',
  RoleAdd = '/system/role/save',
  UserRole = '/system/role/getMenuByRole',
  UserMenuUpdate = '/system/role/menuPermission',
  DepAdd = '/system/dept/save',
  DepUpdate = '/system/dept/update',
  GetDeptByRole = '/system/role/getDeptByRole',
  UserPermissionUpdate = '/system/role/dataPermission',
}

export const getAccountList = (params) => defHttp.get({ url: Api.AccountList, params });

export const getDeptList = (params?) => defHttp.get({ url: Api.DeptList, params });

export const getMenuList = (params?) => defHttp.get({ url: Api.MenuList, params });

export const getRoleListByPage = (params) => defHttp.get({ url: Api.RolePageList, params });

export const getAllRoleList = (params?) => defHttp.get({ url: Api.GetAllRoleList, params });

export const setRoleStatus = (id: number, status: string | number | boolean) =>
  defHttp.put({ url: Api.setRoleStatus, params: { id, status } });

export const isAccountExist = (account: string) =>
  defHttp.post({ url: Api.IsAccountExist, params: { account } }, { errorMessageMode: 'none' });

export function setAccountStatus(id: number, status: string | number) {
  return defHttp.put(
    { url: '/system/user/changeStatus', params: { id, status } },
    { errorMessageMode: 'modal' },
  );
}

export const getDepTree = (params?) => defHttp.get({ url: Api.DepTree, params });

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

export function roleUpdate(id, params = {}) {
  return defHttp.put({ url: Api.RoleUpdate + `/${id}`, params });
}
export function roleAdd(params) {
  return defHttp.post({ url: Api.RoleAdd, params });
}

export function MenuTree(params = {}) {
  return defHttp.get({ url: Api.MenuTree, params });
}

export function getUserRole(id) {
  return defHttp.get({ url: Api.UserRole + `/${id}` });
}

export function updateMenuPermission(id, params = {}) {
  return defHttp.put({ url: Api.UserMenuUpdate + `/${id}`, params });
}

export function menuAdd(params: any) {
  return defHttp.post({ url: '/system/menu/save', params });
}

export function menuUpdate(id: number, params: any) {
  return defHttp.put({ url: `/system/menu/update/${id}`, params });
}

export function menuDelete(params) {
  return defHttp.delete({ url: '/system/menu/delete', params });
}

export function depAdd(params) {
  return defHttp.post({ url: Api.DepAdd, params });
}

export function depUpdate(id, params) {
  return defHttp.put({ url: Api.DepUpdate + `/${id}`, params });
}

export function postList(params: any) {
  return defHttp.get({ url: '/system/post/index', params });
}

export function postAdd(params) {
  return defHttp.post({ url: '/system/post/save', params });
}

export function postUpdate(id: number, params: {}) {
  return defHttp.put({ url: `/system/post/update/${id}`, params });
}

export function postDel(params) {
  return defHttp.delete({ url: '/system/post/delete', params });
}

export function depDel(params) {
  return defHttp.delete({ url: '/system/dept/delete', params });
}

export function getDeptByRole(id: number) {
  return defHttp.get({ url: Api.GetDeptByRole + `/${id}` });
}

export function UserPermissionUpdate(id: number, params) {
  return defHttp.put({ url: Api.UserPermissionUpdate + `/${id}`, params });
}
