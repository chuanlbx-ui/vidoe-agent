import { Card, Form, Input, Select, Button, Row, Col, Table, Tag } from 'antd'
import { PlayCircleOutlined } from '@ant-design/icons'

const { TextArea } = Input

export default function VideoTask() {
  return (
    <div>
      <Row gutter={16}>
        <Col span={12}>
          <Card title="创建视频任务">
            <Form layout="vertical">
              <Form.Item label="选择IP人设" name="ip_profile">
                <Select placeholder="请选择人设">
                  <Select.Option value="1">人设1</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item label="视频主题" name="topic">
                <Input placeholder="请输入视频主题" />
              </Form.Item>
              <Form.Item label="视频风格" name="style">
                <Select placeholder="请选择风格">
                  <Select.Option value="professional">专业正式</Select.Option>
                  <Select.Option value="casual">轻松随意</Select.Option>
                  <Select.Option value="humorous">幽默风趣</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item label="额外描述" name="description">
                <TextArea rows={3} placeholder="可选：补充更多细节" />
              </Form.Item>
              <Button type="primary" icon={<PlayCircleOutlined />} block>
                生成视频
              </Button>
            </Form>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="视频预览">
            <p style={{ textAlign: 'center', color: '#999' }}>暂无视频</p>
          </Card>
        </Col>
      </Row>
      <Card title="任务列表" style={{ marginTop: 16 }}>
        <Table
          columns={[
            { title: '任务ID', dataIndex: 'task_id', key: 'task_id' },
            { title: '人设', dataIndex: 'ip_name', key: 'ip_name' },
            { title: '主题', dataIndex: 'topic', key: 'topic' },
            { 
              title: '状态', 
              dataIndex: 'status', 
              key: 'status',
              render: (status: string) => (
                <Tag color={status === 'completed' ? 'green' : 'blue'}>{status}</Tag>
              )
            },
            { title: '创建时间', dataIndex: 'created_at', key: 'created_at' },
            {
              title: '操作',
              key: 'action',
              render: () => (
                <Button size="small">查看</Button>
              ),
            },
          ]}
          dataSource={[]}
          rowKey="task_id"
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  )
}
