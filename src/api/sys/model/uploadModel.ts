export interface UploadApiResult {
  message?: string;
  code?: number;
  url: string;
  storage_mode: string;
  suffix?: string;
}
