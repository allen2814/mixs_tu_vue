import type { GlobConfig } from '#/config';

import { getAppEnvConfig } from '@/utils/env';

export const useGlobSetting = (): Readonly<GlobConfig> => {
  const {
    VITE_GLOB_APP_TITLE,
    VITE_GLOB_API_URL,
    VITE_GLOB_API_URL_PREFIX,
    VITE_GLOB_UPLOAD_URL,
    VITE_GLOB_IMAGE_UPLOAD_URL,
    VITE_GLOB_LOCAL_URL,
    VITE_GLOB_OSS_URL,
    VITE_GLOB_COS_URL,
    VITE_GLOB_QIN_URL,
  } = getAppEnvConfig();

  // Take global configuration
  const glob: Readonly<GlobConfig> = {
    title: VITE_GLOB_APP_TITLE,
    apiUrl: VITE_GLOB_API_URL,
    shortName: VITE_GLOB_APP_TITLE.replace(/\s/g, '_').replace(/-/g, '_'),
    urlPrefix: VITE_GLOB_API_URL_PREFIX,
    uploadUrl: VITE_GLOB_UPLOAD_URL,
    uploadImage: VITE_GLOB_IMAGE_UPLOAD_URL,
    storageLocal: VITE_GLOB_LOCAL_URL,
    storageOss: VITE_GLOB_OSS_URL,
    storageCos: VITE_GLOB_COS_URL,
    storageQin: VITE_GLOB_QIN_URL,
  };
  return glob as Readonly<GlobConfig>;
};
