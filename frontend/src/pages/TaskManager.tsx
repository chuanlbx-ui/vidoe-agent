import React, { useState, useEffect } from 'react'
import { Card, Table, Tag, Button, Space, message, Modal, Form, Select,
         Progress, Input, Tooltip, Typography, Empty, Spin, Badge } from 'antd'
import { PlusOutlined, ReloadOutlined, DeleteOutlined, DownloadOutlined,
         PlayCircleOutlined, EyeOutlined, HistoryOutlined, UserOutlined,
         FileTextOutlined } from '@ant-design/icons'
import { taskAPI, ipProfileAPI, scriptsHistoryAPI } from '../services/api'

const { Text, Paragraph } = Typography
const { TextArea } = Input

const statusConfig: Record<string, { color: string; label: string }> = {
  pending:           { color: 'default',     label: '待处理' },
  script_generated:  { color: 'processing',  label: '文案已生成' },
  tts_processing:    { color: 'processing',  label: '语音合成中...' },
  tts_done:          { color: 'processing',  label: '语音已合成' },
  video_generating:  { color: 'processing',  label: '视频生成中...' },
  video_done:        { color: 'processing',  label: '视频已生成' },
  publishing:        { color: 'processing',  label: '发布中...' },
  completed:         { color: 'success',     label: '已完成' },
  failed:            { color: 'error',       label: '失败' },
}

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [form] = Form.useForm()
  const [ipProfiles, setIpProfiles] = useState<any[]>([])
  const [scripts, setScripts] = useState<any[]>([])
  const [selectedScript, setSelectedScript] = useState<any>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 })

  // Load IP profiles & scripts history for dropdowns
  useEffect(() => {
    ipProfileAPI.list().then(res => setIpProfiles(res.data || [])).catch(() => {})
    scriptsHistoryAPI.list().then(res => setScripts(res.data || [])).catch(() => {})
  }, [])

  const loadTasks = async () => {
    setLoading(true)
    try {
      const res = await taskAPI.list()
      setTasks(res.data || [])
    } catch { setTasks([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadTasks() }, [])

  // Auto-refresh every 3s when any task is in progress
  useEffect(() => {
    const hasRunning = tasks.some(t =>
      ['pending', 'script_generated', 'tts_processing', 'tts_done', 'video_generating', 'video_done'].includes(t.status)
    )
    if (!hasRunning) return
    const interval = setInterval(loadTasks, 3000)
    return () => clearInterval(interval)
  }, [tasks])

  const handleCreate = async (values: any) => {
    try {
      await taskAPI.create({
        ip_profile_id: values.ip_profile_id,
        script_content: values.script_content || '',
        topic: values.topic || '',
        params: values.style ? { style: values.style } : {},
      })
      message.success('任务创建成功，流水线已启动')
      setModalOpen(false)
      form.resetFields()
      setSelectedScript(null)
      loadTasks()
    } catch (e: any) {
      message.error(e.response?.data?.detail || '创建失败')
    }
  }

  const handleScriptSelect = (id: number) => {
    const found = scripts.find(s => s.id === id)
    if (found) {
      setSelectedScript(found)
      form.setFieldsValue({
        script_content: found.content,
        topic: found.topic || form.getFieldValue('topic'),
      })
    }
  }

  const getStatusComponent = (status: string, progress: number) => {
    const cfg = statusConfig[status] || { color: 'default', label: status }
    if (['completed', 'failed'].includes(status)) {
      return <Tag color={cfg.color}>{cfg.label}</Tag>
    }
    if (progress > 0) {
      return (
        <Space>
          <Tag color={cfg.color}>{cfg.label}</Tag>
          <Progress percent={progress} size="small" style={{ width: 80 }} />
        </Space>
      )
    }
    return <Tag color={cfg.color}>{cfg.label}</Tag>
  }

  const columns = [
    {
      title: '任务ID',
      dataIndex: 'task_id',
      key: 'task_id',
      width: 120,
      ellipsis: true,
      render: (id: string) => <Text copyable={{ text: id }} style={{ fontSize: 12 }}>{id.slice(0, 8)}...</Text>,
    },
    {
      title: 'IP人设',
      dataIndex: 'ip_profile_id',
      key: 'ip_profile_id',
      width: 100,
      render: (id: number) => {
        const profile = ipProfiles.find(p => p.id === id)
        return <span><UserOutlined /> {profile?.name || `ID: ${id}`}</span>
      },
    },
    {
      title: '主题',
      dataIndex: 'params',
      key: 'topic',
      ellipsis: true,
      render: (params: any) => params?.topic || '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 200,
      render: (_: string, record: any) => getStatusComponent(record.status, record.progress),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 160,
      render: (t: string) => t ? new Date(t).toLocaleString('zh-CN') : '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      render: (_: any, record: any) => (
        <Space>
          {record.status === 'completed' && record.result_url && (
            <>
              <Tooltip title="下载视频">
                <a href={record.result_url} download target="_blank" rel="noreferrer">
                  <Button type="primary" size="small" icon={<DownloadOutlined />}>
                    下载
                  </Button>
                </a>
              </Tooltip>
              <Tooltip title="在线播放">
                <Button size="small" icon={<PlayCircleOutlined />}
                  onClick={() => setPreviewUrl(record.result_url)} />
              </Tooltip>
            </>
          )}
          {record.status === 'failed' && (
            <Tooltip title={record.error_message || '无详细信息'}>
              <Button size="small" danger icon={<EyeOutlined />}
                onClick={() => message.error(record.error_message || '任务失败')}>
                详情
              </Button>
            </Tooltip>
          )}
          {!['completed', 'failed'].includes(record.status) && (
            <Button danger size="small" icon={<DeleteOutlined />}
              onClick={async () => {
                await taskAPI.cancel(record.task_id)
                loadTasks()
              }}>
              取消
            </Button>
          )}
        </Space>
      ),
    },
  ]

  const emptyForm = !ipProfiles.length && !scripts.length

  return (
    <div>
      <Card
        title={<span><FileTextOutlined /> 任务管理</span>}
        extra={
          <Space>
            <Badge count={tasks.filter(t => ['pending', 'script_generated', 'tts_processing', 'video_generating'].includes(t.status)).length} offset={[5, -5]}>
              <Button icon={<ReloadOutlined />} onClick={loadTasks} loading={loading}>刷新</Button>
            </Badge>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
              新建任务
            </Button>
          </Space>
        }
      >
        <Table
          dataSource={tasks}
          columns={columns}
          rowKey="task_id"
          loading={loading}
          pagination={pagination}
          onChange={(pag) => setPagination({ current: pag.current || 1, pageSize: pag.pageSize || 10 })}
          locale={{ emptyText: <Empty description="还没有任务，点击新建任务开始吧" /> }}
        />
      </Card>

      <Modal
        title={<span><PlusOutlined /> 新建视频任务</span>}
        open={modalOpen}
        onCancel={() => { setModalOpen(false); setSelectedScript(null); form.resetFields() }}
        onOk={() => form.submit()}
        okText="创建任务"
        cancelText="取消"
        width={600}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item
            label={<span><UserOutlined /> IP人设 <Text type="secondary">从已有人设中选择</Text></span>}
            name="ip_profile_id"
            rules={[{ required: true, message: '请选择IP人设' }]}
          >
            <Select
              placeholder="请选择IP人设"
              showSearch
              optionFilterProp="label"
              loading={!ipProfiles.length}
              notFoundContent={ipProfiles.length === 0 ? <Spin size="small" /> : <Empty description="没有人设，请先创建" />}
            >
              {ipProfiles.map(p => (
                <Select.Option key={p.id} value={p.id} label={p.name}>
                  <UserOutlined /> {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label={<span><HistoryOutlined /> 历史文案 <Text type="secondary">可选：从已生成的文案中选择</Text></span>}
            name="script_select"
          >
            <Select
              placeholder="选择历史文案（可选）"
              allowClear
              showSearch
              optionFilterProp="label"
              onChange={handleScriptSelect}
              value={selectedScript?.id}
              notFoundContent={scripts.length === 0 ? <Spin size="small" /> : <Empty description="没有历史文案" />}
            >
              {scripts.map(s => (
                <Select.Option key={s.id} value={s.id} label={`${s.topic || '未命名'} (${s.word_count || 0}字)`}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span><HistoryOutlined /> {s.topic || '未命名'}</span>
                    <Tag color="blue">{s.word_count || 0}字</Tag>
                  </div>
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label={<span><FileTextOutlined /> 主题</span>}
            name="topic"
          >
            <Input placeholder="输入视频主题（如未选择文案，系统会自动生成）" />
          </Form.Item>

          <Form.Item
            label={<span><FileTextOutlined /> 文案内容 <Text type="secondary">可手动输入或选择历史文案后自动填充</Text></span>}
            name="script_content"
          >
            <TextArea rows={5} placeholder="输入口播文案，或留空让 AI 自动生成" />
          </Form.Item>

          {selectedScript && (
            <div style={{ background: '#f6f8fa', padding: 12, borderRadius: 8, marginBottom: 12 }}>
              <Text type="secondary">
                已选择文案: <strong>{selectedScript.topic}</strong>
                {' '}(约{selectedScript.word_count}字)
              </Text>
              <Paragraph ellipsis={{ rows: 2 }} style={{ margin: '4px 0 0', fontSize: 12, color: '#666' }}>
                {selectedScript.content?.slice(0, 200)}
              </Paragraph>
            </div>
          )}
        </Form>
      </Modal>

      <Modal
        title="视频预览"
        open={!!previewUrl}
        onCancel={() => setPreviewUrl('')}
        footer={null}
        width={480}
      >
        <video
          controls
          autoPlay
          style={{ width: '100%', maxHeight: '70vh', background: '#000', borderRadius: 8 }}
          src={previewUrl}
          onError={(e) => message.error('视频加载失败，请检查链接: ' + previewUrl)}
        />
        <div style={{ marginTop: 8, textAlign: 'center' }}>
          <a href={previewUrl} download>
            <Button type="primary" icon={<DownloadOutlined />} size="small">
              下载视频
            </Button>
          </a>
        </div>
      </Modal>
    </div>
  )
}

export default TaskManager
