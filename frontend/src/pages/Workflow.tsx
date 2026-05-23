import { Card, List, Tag, Button, Empty } from 'antd'
import { AppstoreOutlined, PlusOutlined } from '@ant-design/icons'

const demoFlows = [
  { name: '口播视频标准流程', desc: '文案生成 → TTS → 数字人渲染 → 发布', steps: 4 },
  { name: '快速短视频', desc: '文案生成 → TTS → 视频合成', steps: 3 },
]

export default function Workflow() {
  return (
    <Card title={<><AppstoreOutlined /> 工作流编排</>}
      extra={<Button type="primary" icon={<PlusOutlined />}>新建工作流</Button>}>
      <List dataSource={demoFlows} renderItem={(item: any) => (
        <List.Item extra={<Tag color="blue">{item.steps}步</Tag>}>
          <List.Item.Meta title={item.name} description={item.desc} />
        </List.Item>
      )} />
    </Card>
  )
}
