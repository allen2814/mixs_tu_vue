import { BasicColumn } from '@/components/Table';
import { h } from 'vue';
import { Badge, Switch, Tag } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage';
import { changeStatus } from '@/api/audio/comment';

export const columns: BasicColumn[] = [
  {
    dataIndex: 'user',
    title: '用户',
    width: 180,
  },
  {
    dataIndex: 'create_at',
    title: '时间',
    width: 150,
  },
  {
    dataIndex: 'content',
    title: '内容',
    ellipsis: false,
  },
  {
    dataIndex: ['chapter', 'name'],
    title: '章节',
    width: 180,
  },
  {
    dataIndex: 'is_fake',
    title: '来源',
    width: 150,
    customRender: ({ value }) => {
      const color = value === 1 ? 'red' : 'green';
      const texts = value === 1 ? '虚拟评价' : '真实评价';
      return h(Badge, { color: color, text: texts });
    },
  },
  {
    dataIndex: 'status',
    title: '状态',
    width: 100,
    customRender: ({ value }) => {
      const color = value === 1 ? 'green' : value === 0 ? '#2db7f5' : 'red';
      const texts = value === 1 ? '审核通过' : value === 0 ? '待审核' : '未通过';
      return h(Tag, { color: color }, texts);
    },
  },
  {
    dataIndex: 'is_delete',
    title: '展示',
    helpMessage: '开启后将展示给用户',
    width: 100,
    customRender: ({ record, column }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.is_delete,
        checkedValue: 0,
        unCheckedValue: 1,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.article_comment_id, checked, column.dataIndex)
            .then(() => {
              record.is_delete = checked;
              createMessage.success(`已成功修改展示状态`);
            })
            .catch(() => {
              createMessage.error('修改展示状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
  {
    dataIndex: 'is_filter_content',
    title: '过滤',
    width: 100,
    helpMessage: '开启后将过滤敏感词后展示',
    customRender: ({ record, column }) => {
      if (!Reflect.has(record, 'pendingStatus')) {
        record.pendingStatus = false;
      }
      return h(Switch, {
        checked: record.is_filter_content,
        checkedValue: 1,
        unCheckedValue: 0,
        loading: record.pendingStatus,
        onChange(checked: number) {
          record.pendingStatus = true;
          const { createMessage } = useMessage();
          changeStatus(record.article_comment_id, checked, column.dataIndex)
            .then(() => {
              record.is_filter_content = checked;
              createMessage.success(`已成功修改过滤状态`);
            })
            .catch(() => {
              createMessage.error('修改过滤状态失败');
            })
            .finally(() => {
              record.pendingStatus = false;
            });
        },
      });
    },
  },
];
