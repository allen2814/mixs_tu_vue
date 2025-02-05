import { FormSchema } from '@/components/Form';
import { uploadApi } from '@/api/sys/upload';
import { computeFileMD5 } from '@/utils/helper/uploadHelper';

export const schemas: FormSchema[] = [
  {
    field: 'build_number',
    label: '构建号',
    component: 'InputNumber',
    required: true,
  },
  {
    field: 'version',
    label: '版本号',
    component: 'Input',
    itemProps: {
      extra: '版本号格式为x.x.x,且只能为数字',
    },
  },
  {
    field: 'update_log',
    label: '更新日志',
    component: 'InputTextArea',
    required: true,
    componentProps: {
      showCount: true,
      maxlength: 100,
      autoSize: { minRows: 3, maxRows: 5 },
    },
  },
  {
    field: 'app_type',
    label: '应用类型',
    component: 'RadioGroup',
    defaultValue: 1,
    required: true,
    componentProps: {
      options: [
        {
          label: 'Android',
          value: 1,
        },
        {
          label: 'Ios',
          value: 2,
          disabled: true,
        },
      ],
    },
  },
  {
    field: 'url',
    label: '版本文件',
    component: 'Upload',
    required: true,
    helpMessage: '上传版本文件前须填写构建号和版本号',
    componentProps: ({ formModel }) => {
      const { version, build_number } = formModel;
      const isDisabled = !build_number || !version;
      return {
        api: uploadApi,
        disabled: isDisabled,
        maxSize: 500,
        maxNumber: 1,
        multiple: false,
        accept: ['apk'],
        direct: true,
        path: 'app/apk/',
        changeName: true,
        customName: `bunnyu_V${version}_${build_number}.apk`,
        onUpload: async (fileList: any) => {
          formModel.salt = await computeFileMD5(fileList[0].file);
        },
      };
    },
  },
  {
    field: 'salt',
    label: '文件MD5值',
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
];
