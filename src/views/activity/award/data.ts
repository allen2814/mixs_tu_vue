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
    dataIndex: 'name',
  },
  {
    title: '奖品类型',
    dataIndex: 'type',
    customRender: ({ value }) => {
      const textMap = {
        1: '虚拟奖品',
        2: '实物奖品',
        3: '感谢参与',
      };
      const colorMap = {
        1: 'processing',
        2: '#1e1e1e',
        3: 'success',
      };
      return renderTag(value, textMap, colorMap);
    },
  },
  {
    title: '虚拟奖品类型',
    dataIndex: 'prize_type',
    customRender: ({ value }) => {
      const textMap = {
        1: '会员',
        2: '胡萝卜',
      };
      const colorMap = {
        1: '#68be8d',
        2: '#c89932',
      };
      return renderTag(value, textMap, colorMap);
    },
  },
  {
    title: '虚拟奖品数量',
    dataIndex: 'type_num',
  },
  {
    title: '中奖人数',
    dataIndex: 'prize_num',
  },
  {
    title: '奖品已使用数量',
    dataIndex: 'prize_num_used',
  },
  {
    title: '奖品中奖概率',
    dataIndex: 'prize_rate',
    customRender: ({ value }) => value + '%',
  },
  {
    title: '奖品开始时间',
    dataIndex: 'begin_date',
  },
  {
    title: '奖品结束时间',
    dataIndex: 'end_date',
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
    title: '奖品备注',
    dataIndex: 'remark',
  },
];

export const searchSchemas: FormSchema[] = [
  {
    field: 'name',
    label: '奖品名称',
    component: 'Input',
  },
];
