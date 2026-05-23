import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Table, Tag, Button, Spin, Typography } from 'antd'
import { 
  VideoCameraOutlined, UserOutlined, CheckCircleOutlined, 
  CloseCircleOutlined, ThunderboltOutlined, RightOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Text } = Typography

const statusColors: Record<string, string> = {
  pending: 'default', script_generated: 'processing', tts_processing: 'processing',
  tts_done: 'processing', video_generating: 'processing', video_done: 'processing',
  completed: 'success', failed: 'error',
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ tasks: 0, profiles: 0, completed: 0, failed: 0, scripts: 0 })
  const [recentTasks, setRecentTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [taskRes, profileRes, scriptRes] = await Promise.all([
          fetch('/api/v1/tasks/').then(r => r.json()),
          fetch('/api/v1/ip-profiles/').then(r => r.json()),
          fetch('/api/v1/scripts-history/').then(r => r.json()),
        ])
        const tasks = Array.isArray(taskRes) ? taskRes : []
        setRecentTasks(tasks.slice(0, 5))
        setStats({
          tasks: tasks.length,
          profiles: Array.isArray(profileRes) ? profileRes.length : 0,
          scripts: Array.isArray(scriptRes) ? scriptRes.length : 0,
          completed: tasks.filter((t: any) => t.status === 'completed').length,
          failed: tasks.filter((t: any) => t.status === 'failed').length,
        })
      } catch (e) {
        console.error('Dashboard fetch error:', e)
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  const columns = [
    { title: '主题', dataIndex: 'params', key: 'topic', ellipsis: true,
      render: (p: any) => p?.topic || '-' },
    { title: 'IP', dataIndex: 'ip_profile_id', key: 'ip', width: 80 },
    { title: '状态', dataIndex: 'status', key: 'status', width: 100,
      render: (s: string) => <Tag color={statusColors[s] || 'default'}>{s}</Tag> },
    { title: '时间', dataIndex: 'created_at', key: 'time', width: 160,
      render: (t: string) => t ? new Date(t).toLocaleString('zh-CN') : '-' },
    { title: '操作', key: 'action', width: 80,
      render: (_: any, r: any) => (
        <Button size="small" type="link" onClick={() => navigate('/tasks')}>详情</Button>
      )},
  ]

  return (
    <div>
      <Title level={4}><ThunderboltOutlined /> 工作台</Title>

      {/* Quick Actions */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={4}>
          <Card hoverable onClick={() => navigate('/ip-profiles')} style={{ textAlign: 'center', cursor: 'pointer' }}>
            <UserOutlined style={{ fontSize: 32, color: '#2563EB' }} />
            <div style={{ marginTop: 8, fontWeight: 600 }}>管理IP人设</div>
          </Card>
        </Col>
        <Col span={4}>
          <Card hoverable onClick={() => navigate('/scripts')} style={{ textAlign: 'center', cursor: 'pointer' }}>
            <ThunderboltOutlined style={{ fontSize: 32, color: '#f59e0b' }} />
            <div style={{ marginTop: 8, fontWeight: 600 }}>生成文案</div>
          </Card>
        </Col>
        <Col span={4}>
          <Card hoverable onClick={() => navigate('/tasks')} style={{ textAlign: 'center', cursor: 'pointer' }}>
            <VideoCameraOutlined style={{ fontSize: 32, color: '#10b981' }} />
            <div style={{ marginTop: 8, fontWeight: 600 }}>视频生产</div>
          </Card>
        </Col>
        <Col span={4}>
          <Card hoverable onClick={() => navigate('/settings')} style={{ textAlign: 'center', cursor: 'pointer' }}>
            <CheckCircleOutlined style={{ fontSize: 32, color: '#8b5cf6' }} />
            <div style={{ marginTop: 8, fontWeight: 600 }}>系统状态</div>
          </Card>
        </Col>
      </Row>

      {/* Stats */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={5}>
          <Card><Statistic title="视频任务" value={stats.tasks} prefix={<VideoCameraOutlined />} /></Card>
        </Col>
        <Col span={5}>
          <Card><Statistic title="IP人设" value={stats.profiles} prefix={<UserOutlined />} /></Card>
        </Col>
        <Col span={5}>
          <Card><Statistic title="文案库" value={stats.scripts} prefix={<ThunderboltOutlined />} /></Card>
        </Col>
        <Col span={4}>
          <Card><Statistic title="已完成" valueStyle={{ color: '#52c41a' }} value={stats.completed} prefix={<CheckCircleOutlined />} /></Card>
        </Col>
        <Col span={4}>
          <Card><Statistic title="失败" valueStyle={{ color: '#ff4d4f' }} value={stats.failed} prefix={<CloseCircleOutlined />} /></Card>
        </Col>
      </Row>

      {/* Recent Tasks */}
      <Card 
        title="最近任务" 
        extra={<Button type="link" onClick={() => navigate('/tasks')}>查看全部 <RightOutlined /></Button>}
      >
        {loading ? <Spin /> : (
          <Table 
            dataSource={recentTasks} 
            columns={columns} 
            rowKey="task_id"
            size="small"
            pagination={false}
            locale={{ emptyText: '还没有任务，去视频生成页面创建第一个吧' }}
          />
        )}
      </Card>
    </div>
  )
}
