import { message } from 'ant-design-vue';

export const useBeforeUpload = (
  file: Blob,
  { height, width }: { height: number; width: number },
) => {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  return new Promise<boolean>((resolve) => {
    img.addEventListener('load', () => {
      const { height: hei, width: wid } = img;
      if (hei !== height && wid !== width) {
        message.error(`封面图片尺寸宽X高为：${width}x${height}!`);
        return;
      }
      resolve(true);
    });
  });
};
