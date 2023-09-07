export interface UploadApiResult {
  message: string;
  code: number;
  data: {
    url: string;
    storage_mode: string;
    suffix: string;
  };
}
