import { FormSchema } from '@/components/Form';
import { reactive } from 'vue';
import { listAlbums } from '@/api/album/album';
import { debounce } from 'lodash-es';
import { getAudioList, getDuration } from '@/api/album/audio';
import { uploadApi } from '@/api/sys/upload';
import { FormItem, Row, Col, InputNumber } from 'ant-design-vue';

// @ts-ignore
export const BatchSchemas: FormSchema[] = [
  {
    field: 'nums',
    label: '弹幕数量',
    component: 'InputNumber',
    required: true,
    defaultValue: 10,
    componentProps: {
      min: 1,
      max: 200,
    },
  },
  {
    field: 'album_id',
    label: '剧集',
    required: true,
    component: 'ApiSelect',
    componentProps: ({ formModel }) => {
      const searchAdver = reactive({
        keyword: '',
      });
      return {
        api: listAlbums,
        resultField: 'items',
        labelField: 'info.name',
        valueField: 'album_id',
        params: searchAdver,
        showSearch: true,
        filterOption: false,
        onChange: () => {
          formModel.album_sound_id = [];
        },
        onSearch: debounce((e) => {
          searchAdver.keyword = e;
        }, 500),
      };
    },
  },
  {
    field: 'album_sound_id',
    label: '弹幕章节',
    component: 'ApiSelect',
    required: true,
    componentProps: ({ formModel }) => {
      if (!formModel.album_id) {
        return {
          options: [],
        };
      }
      return {
        immediate: false,
        api: getAudioList,
        params: { album_id: formModel.album_id },
        resultField: 'items',
        labelField: 'info.full_name',
        valueField: 'album_sound_id',
        onChange: (e) => {
          getDuration(e).then((d) => {
            formModel.position_max = d.seconds;
          });
        },
      };
    },
  },
  {
    label: '弹幕位置/秒',
    field: 'position_mini',
    component: 'Input',
    required: true,
    fields: ['position_max'],
    defaultValue: 1,
    render({ model }) {
      return (
        <Row>
          <Col span="10">
            <FormItem name="position_mini" rules={[{ required: true, message: '请输入秒数' }]}>
              <InputNumber v-model:value={model['position_mini']} />
            </FormItem>
          </Col>
          <Col span="2" class="text-center">
            <div>至</div>
          </Col>
          <Col span="10">
            <FormItem name="position_max" rules={[{ required: true, message: '请输入秒数' }]}>
              <InputNumber v-model:value={model['position_max']} />
            </FormItem>
          </Col>
        </Row>
      );
    },
  },
  {
    label: '评论内容',
    field: 'content',
    component: 'Upload',
    required: true,
    componentProps: {
      accept: ['.xlsx'],
      api: uploadApi,
      uploadParams: {
        storage_mode: '1',
      },
    },
  },
];
