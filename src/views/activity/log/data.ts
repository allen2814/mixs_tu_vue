import { BasicColumn, FormSchema } from '@/components/Table';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

const renderTag = (
  value: number,
  textMap: { [key: string]: string },
  colorMap: { [key: string]: string },
) => {
  const valueStr = String(value) as keyof typeof textMap;
  return h(Tag, { color: colorMap[valueStr] }, () => textMap[valueStr]);
};

export const columns: BasicColumn[] = [
  {
    title: '奖品名称',
    dataIndex: 'award_name',
    customRender: ({ record }) => {
      if (!record.award) return '';
      return record.award.name;
    },
  },
  {
    title: '奖品ID',
    dataIndex: 'award_id',
  },
  {
    title: '用户ID',
    dataIndex: 'user_info',
  },
  {
    title: '奖品状态',
    dataIndex: 'status',
    customRender: ({ value }) => {
      const textMap = {
        1: '正常',
        2: '禁用',
      };
      const colorMap = {
        1: 'success',
        2: 'error',
      };
      return renderTag(value, textMap, colorMap);
    },
  },
  {
    title: '创建时间',
    dataIndex: 'created_at',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'user_name',
    label: '用户名称',
    component: 'Input',
  },
];
