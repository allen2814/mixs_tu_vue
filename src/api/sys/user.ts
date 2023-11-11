import { defHttp } from '/@/utils/http/axios';
import { LoginParams, LoginResultModel, GetUserInfoModel } from './model/userModel';

import { ErrorMessageMode } from '/#/axios';

enum Api {
  Login = '/system/login',
  Logout = '/system/logout',
  GetUserInfo = '/system/getUserInfo',
  GetPermCode = '/system/getPermCode',
  TestRetry = '/testRetry',
  QrcodeLogin = '/system/login/qrcode',
  QrcodeStatus = '/system/qrcode/status',
}

/**
 * @description: user login api
 */
export function loginApi(params: LoginParams, mode: ErrorMessageMode = 'modal') {
  return defHttp.post<LoginResultModel>(
    {
      url: Api.Login,
      params,
    },
    {
      errorMessageMode: mode,
    },
  );
}

/**
 * @description: getUserInfo
 */
export function getUserInfo() {
  return defHttp.get<GetUserInfoModel>({ url: Api.GetUserInfo }, { errorMessageMode: 'none' });
}

export function getPermCode() {
  return defHttp.get<string[]>({ url: Api.GetPermCode });
}

export function doLogout() {
  return defHttp.post({ url: Api.Logout });
}

export function testRetry() {
  return defHttp.get(
    { url: Api.TestRetry },
    {
      retryRequest: {
        isOpenRetry: true,
        count: 5,
        waitTime: 1000,
      },
    },
  );
}

export function qrcodeLogin() {
  return defHttp.get({ url: Api.QrcodeLogin });
}

export function qrcodeStatus(code: String) {
  return defHttp.post({ url: Api.QrcodeStatus, params: { code } });
}
