import React, { useState, useEffect } from 'react'
import { Card, Descriptions, Tag, Space, Typography, Statistic, Row, Col, 
         Divider, Alert, Button, message, Spin } from 'antd'
import { 
  ApiOutlined, DatabaseOutlined, SoundOutlined, VideoCameraOutlined, 
  ThunderboltOutlined, ReloadOutlined, CheckCircleOutlined, 
  CloseCircleOutlined, CloudServerOutlined
} from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography

interface HealthStatus {
  module: string
  status: string
  llm_configured?: boolean
}

interface StatCounts {
  tasks: number
  ip_profiles: number
  scripts: number
  videos: number
  completed: number
  failed: number
}

const Settings: React.FC = () => {
  const [health, setHealth] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<StatCounts>({ tasks: 0, ip_profiles: 0, scripts: 0, videos: 0, completed: 0, failed: 0 })

  const fetchStatus = async () => {
    setLoading(true)
    try {
      // Fetch all health endpoints
      const modules = ['task', 'script', 'tts', 'video']
      const healthMap: Record<string, string> = {}
      
      for (const mod of modules) {
        try {
          const resp = await fetch(`/api/v1/${mod}s/health`)
          const data = await resp.json()
          healthMap[mod] = data.llm_configured !== undefined 
            ? `${data.status} (LLM: ${data.llm_configured ? 'ON' : 'OFF'})`
            : data.status
        } catch {
          healthMap[mod] = 'DOWN'
        }
      }

      // Try workflow and digital-human
      try { 
        const r = await fetch('/api/v1/workflows/health')
        healthMap['workflow'] = (await r.json()).status
      } catch { healthMap['workflow'] = 'N/A' }
      try {
        const r = await fetch('/api/v1/digital-human/health')
        healthMap['digital-human'] = (await r.json()).status
      } catch { healthMap['digital-human'] = 'N/A' }

      setHealth(healthMap)

      // Fetch stats
      try {
        const [tasks, profiles, scripts] = await Promise.all([
          fetch('/api/v1/tasks/').then(r => r.json()),
          fetch('/api/v1/ip-profiles/').then(r => r.json()),
          fetch('/api/v1/scripts-history/').then(r => r.json()),
        ])
        const taskArr = Array.isArray(tasks) ? tasks : []
        const videoFiles = taskArr.filter((t: any) => t.status === 'COMPLETED' || t.status === 'completed').length
        setStats({
          tasks: taskArr.length,
          ip_profiles: Array.isArray(profiles) ? profiles.length : 0,
          scripts: Array.isArray(scripts) ? scripts.length : 0,
          videos: videoFiles,
          completed: videoFiles,
          failed: taskArr.filter((t: any) => t.status === 'FAILED' || t.status === 'failed').length,
        })
      } catch {}

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchStatus() }, [])

  const statusTag = (s: string) => {
    if (s === 'DOWN' || s.includes('OFF')) return <Tag color="error">{s}</Tag>
    if (s === 'ok' || s.includes('ON')) return <Tag color="success">{s}</Tag>
    if (s === 'N/A') return <Tag color="default">N/A</Tag>
    return <Tag color="processing">{s}</Tag>
  }

  return (
    <div>
      <Title level={4}><CloudServerOutlined /> 系统设置</Title>

      {/* Statistics Cards */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={4}><Card><Statistic title="视频任务" value={stats.tasks} prefix={<VideoCameraOutlined />} /></Card></Col>
        <Col span={4}><Card><Statistic title="IP人设" value={stats.ip_profiles} prefix={<ApiOutlined />} /></Card></Col>
        <Col span={4}><Card><Statistic title="文案历史" value={stats.scripts} prefix={<ThunderboltOutlined />} /></Card></Col>
        <Col span={4}><Card><Statistic title="已完成视频" value={stats.completed} prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />} /></Card></Col>
        <Col span={4}><Card><Statistic title="失败任务" value={stats.failed} prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />} /></Card></Col>
        <Col span={4}>
          <Card>
            <Button type="primary" icon={<ReloadOutlined />} onClick={fetchStatus} loading={loading} block>
              刷新状态
            </Button>
          </Card>
        </Col>
      </Row>

      {/* Service Health */}
      <Card title={<><CheckCircleOutlined /> 服务状态</>} style={{ marginBottom: 16 }}>
        {loading ? <Spin /> : (
          <Descriptions column={3} size="small" bordered>
            <Descriptions.Item label={<><ThunderboltOutlined /> 文案引擎</>} children={statusTag(health['script'] || '?')} />
            <Descriptions.Item label={<><SoundOutlined /> TTS语音</>} children={statusTag(health['tts'] || '?')} />
            <Descriptions.Item label={<><VideoCameraOutlined /> 视频合成</>} children={statusTag(health['video'] || '?')} />
            <Descriptions.Item label={<><ApiOutlined /> 任务调度</>} children={statusTag(health['task'] || '?')} />
            <Descriptions.Item label="工作流引擎" children={statusTag(health['workflow'] || '?')} />
            <Descriptions.Item label="数字人服务" children={statusTag(health['digital-human'] || '?')} />
          </Descriptions>
        )}
      </Card>

      {/* System Info */}
      <Row gutter={16}>
        <Col span={12}>
          <Card title={<><DatabaseOutlined /> 数据库</>}>
            <Descriptions size="small" column={1}>
              <Descriptions.Item label="类型">SQLite</Descriptions.Item>
              <Descriptions.Item label="路径">backend/video_agent.db</Descriptions.Item>
              <Descriptions.Item label="状态"><Tag color="success">正常</Tag></Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
        <Col span={12}>
          <Card title={<><CloudServerOutlined /> AI引擎</>}>
            <Descriptions size="small" column={1}>
              <Descriptions.Item label="大语言模型">DeepSeek Chat</Descriptions.Item>
              <Descriptions.Item label="语音合成">Microsoft Edge TTS (免费)</Descriptions.Item>
              <Descriptions.Item label="视频处理">FFmpeg (本地)</Descriptions.Item>
              <Descriptions.Item label="数字人">HeyGen (境外需代理)</Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>

      <Divider />
      
      <Card title="流水线说明" size="small">
        <Alert
          type="info"
          showIcon
          message="AI视频自动生产线"
          description={
            <Paragraph style={{ marginBottom: 0 }}>
              <strong>标准流程：</strong> 
              IP人设管理 → 文案生成(DeepSeek) → 语音合成(Edge TTS) → 视频合成(FFmpeg) → 下载发布
              <br />
              <strong>一键流程：</strong> 在「文案生成」页面填写主题 → 生成文案 → 点击「创建视频任务」→ 自动完成全流程
            </Paragraph>
          }
        />
      </Card>
    </div>
  )
}

export default Settings
