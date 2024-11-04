import { BasicColumn } from '@/components/Table';

export const playSchemas: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
    slots: {
      customRender: 'albumNameRender',
    },
  },
  {
    title: '用户',
    dataIndex: 'user_info',
    slots: {
      customRender: 'userInfoRender',
    },
  },
  {
    title: '音频',
    dataIndex: 'sound',
    slots: {
      customRender: 'soundRender',
    },
  },
  {
    title: '播放时长',
    dataIndex: 'position',
    sorter: true,
    width: 160,
    customRender: ({ value }) => {
      //将秒数转为时分秒显示
      return formatSecondsToHMS(value);
    },
  },
  {
    title: '首次播放时间',
    dataIndex: 'created_at',
  },
  {
    title: '最后播放时间',
    dataIndex: 'updated_at',
  },
];

export const subSchemas: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
    ellipsis: false,
  },
  {
    title: '用户',
    dataIndex: 'user_info',
  },

  {
    title: '添加时间',
    dataIndex: 'created_at',
  },
];

export function formatSecondsToHMS(seconds) {
  // 计算小时、分钟和秒
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  // 根据条件返回不同的格式
  if (hours === 0 && minutes === 0) {
    return `${secs}秒`; // 只显示秒数
  } else if (hours === 0) {
    return `${minutes}分${secs}秒`; // 显示分钟和秒数
  } else {
    return `${hours}时${minutes}分${secs}秒`; // 显示小时、分钟和秒数
  }
}

export const userSchemas: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
  },
  {
    title: '用户',
    dataIndex: 'user_info',
  },
  {
    title: '收听音频',
    dataIndex: 'sound_count',
  },
  {
    title: '总播放时长',
    dataIndex: 'position_sum',
    customRender: ({ value }) => {
      //将秒数转为时分秒显示
      return formatSecondsToHMS(value);
    },
  },
];

export const storyColumn: BasicColumn[] = [
  {
    title: '故事名称',
    dataIndex: 'story_title',
  },
  {
    title: '用户',
    dataIndex: 'user_info',
    slots: {
      customRender: 'userInfoRender',
    },
  },
];

export const clickColumns: BasicColumn[] = [
  {
    title: '剧集',
    dataIndex: 'album_name',
  },
  {
    title: '音频',
    dataIndex: 'sound_name',
  },
  {
    title: '点击量',
    dataIndex: 'total_click',
    width: 150,
    sorter: {
      compare: (a, b) => a.total_click - b.total_click,
    },
  },
  {
    title: '播放量',
    dataIndex: 'sound_count',
    width: 150,
    sorter: {
      compare: (a, b) => b.sound_count - a.sound_count,
    },
  },
];
