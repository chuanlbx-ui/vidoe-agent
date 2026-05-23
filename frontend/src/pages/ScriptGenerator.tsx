import React, { useState, useEffect } from 'react'
import { Card, Input, Select, Button, Space, message, Spin, Typography, Divider, Tag, Row, Col, Tooltip, Tabs, List, Popconfirm, Empty } from 'antd'
import { ThunderboltOutlined, CopyOutlined, SendOutlined, ReloadOutlined, ExperimentOutlined, ClearOutlined, DeleteOutlined, HistoryOutlined, FileTextOutlined } from '@ant-design/icons'
import { scriptAPI, ttsAPI } from '../services/api'
import axios from 'axios'

const { TextArea } = Input
const { Title, Paragraph, Text } = Typography
const api = axios.create({ baseURL: '/api/v1', timeout: 30000 })

const ScriptGenerator: React.FC = () => {
  const [topic, setTopic] = useState('')
  const [style, setStyle] = useState('通俗易懂')
  const [length, setLength] = useState<number>(300)
  const [generated, setGenerated] = useState('')
  const [loading, setLoading] = useState(false)
  const [optimized, setOptimized] = useState('')
  const [optimizing, setOptimizing] = useState(false)
  const [activeTab, setActiveTab] = useState('generate')
  const [voices, setVoices] = useState<any[]>([])
  const [selectedVoice, setSelectedVoice] = useState('zh-CN-XiaoxiaoNeural')
  const [ttsLoading, setTtsLoading] = useState(false)
  const [audioUrl, setAudioUrl] = useState('')
  const [history, setHistory] = useState<any[]>([])
  const [histLoading, setHistLoading] = useState(false)

  const styleOptions = [
    { value: '通俗易懂', label: '通俗易懂' },
    { value: '专业权威', label: '专业权威' },
    { value: '幽默风趣', label: '幽默风趣' },
    { value: '情感共鸣', label: '情感共鸣' },
    { value: '激情澎湃', label: '激情澎湃' },
  ]

  const loadHistory = async () => {
    setHistLoading(true)
    try {
      const res = await api.get('/scripts-history/')
      setHistory(res.data || [])
    } catch { setHistory([]) }
    finally { setHistLoading(false) }
  }

  useEffect(() => { loadHistory() }, [])
  useEffect(() => {
    ttsAPI.voices().then(res => setVoices(res.data)).catch(() => {})
  }, [])

  const autoSave = async (content: string, t: string, s: string) => {
    try {
      await api.post('/scripts-history/save', {
        topic: t || '未命名', content, style: s,
        word_count: content.length,
        estimated_duration: Math.max(30, Math.floor(content.length / 4))
      })
      loadHistory()
    } catch {}
  }

  const handleGenerate = async () => {
    if (!topic.trim()) { message.warning('请输入主题'); return }
    setLoading(true); setGenerated(''); setOptimized(''); setAudioUrl('')
    try {
      const res = await scriptAPI.generate({ topic: topic.trim(), style: { tone: style }, length })
      const script = res.data.script
      setGenerated(script)
      await autoSave(script, topic.trim(), style)
      message.success('生成成功！共 ' + res.data.word_count + ' 字')
    } catch (err: any) { message.error(err.response?.data?.detail || '生成失败') }
    finally { setLoading(false) }
  }

  const handleOptimize = async () => {
    if (!generated.trim()) { message.warning('请先生成或输入文案'); return }
    setOptimizing(true)
    try {
      const res = await scriptAPI.optimize({ script: generated })
      setOptimized(res.data.optimized)
      message.success('优化完成！' + res.data.original_length + '字→' + res.data.optimized_length + '字')
      setActiveTab('optimize')
    } catch (err: any) { message.error(err.response?.data?.detail || '优化失败') }
    finally { setOptimizing(false) }
  }

  const handleTTS = async () => {
    const text = activeTab === 'optimize' && optimized ? optimized : generated
    if (!text.trim()) { message.warning('请先生成文案'); return }
    setTtsLoading(true)
    try {
      const res = await ttsAPI.synthesize({ text: text.slice(0, 3000), voice_id: selectedVoice })
      setAudioUrl(res.data.audio_url)
      message.success('语音合成成功！' + (res.data.duration?.toFixed(1) || '') + '秒')
    } catch (err: any) { message.error(err.response?.data?.detail || 'TTS失败') }
    finally { setTtsLoading(false) }
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    message.success('已复制到剪贴板')
  }

  const handleClear = () => { setGenerated(''); setOptimized(''); setAudioUrl(''); setActiveTab('generate') }
  const handleReuse = (item: any) => { setGenerated(item.content); setTopic(item.topic); setStyle(item.style || '通用'); message.success('\u5df2加载到编辑区') }
  const handleDelete = async (id: number) => {
    try { await api.delete('/scripts-history/' + id); loadHistory(); message.success('已删除') }
    catch (e: any) { message.error(e.response?.data?.detail || '删除失败') }
  }

  return (
    <Row gutter={16}>
      <Col xs={24} lg={16}>
        <Card style={{ marginBottom: 16 }}>
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Title level={4} style={{ margin: 0 }}>
              <ThunderboltOutlined style={{ color: '#1677ff', marginRight: 8 }} />AI 智能文案生成
            </Title>
            <Paragraph type="secondary" style={{ margin: 0 }}>输入主题，AI 自动生成专业口播文案。已接入 DeepSeek 大模型，支持多种风格和模板。</Paragraph>
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Text strong>主题 <Text type="danger">*</Text></Text>
                <Input placeholder="输入文案主题，如：文山三七的养生价值" value={topic} onChange={e => setTopic(e.target.value)} size="large" onPressEnter={handleGenerate} />
              </Col>
              <Col xs={12} md={6}>
                <Text strong>风格</Text>
                <Select value={style} onChange={setStyle} options={styleOptions} style={{ width: '100%' }} size="large" />
              </Col>
              <Col xs={12} md={6}>
                <Text strong>目标字数</Text>
                <Select value={length} onChange={setLength}
                  options={[{ value: 200, label: '200\u5b57 (~30\u79d2)' },{ value: 300, label: '300\u5b57 (~1\u5206\u949f)' },{ value: 500, label: '500\u5b57 (~2\u5206\u949f)' },{ value: 800, label: '800\u5b57 (~3\u5206\u949f)' }]}
                  style={{ width: '100%' }} size="large" />
              </Col>
            </Row>
            <Space wrap>
              <Button type="primary" icon={<ThunderboltOutlined />} onClick={handleGenerate} loading={loading} size="large">{loading ? 'AI 生成中...' : '生成文案'}</Button>
              <Button icon={<ExperimentOutlined />} onClick={handleOptimize} loading={optimizing} disabled={!generated} size="large">优化文案</Button>
              <Button icon={<SendOutlined />} onClick={handleTTS} loading={ttsLoading} disabled={!generated && !optimized} size="large" type="primary" ghost>
                {ttsLoading ? '合成中...' : '生成语音'}
              </Button>
              <Select value={selectedVoice} onChange={setSelectedVoice} style={{ width: 200 }} size="large"
                options={voices.filter((v: any) => v.type === 'chinese').slice(0, 10).map((v: any) => ({ value: v.id, label: v.name }))}
                placeholder="选择音色" />
              <Button icon={<ClearOutlined />} onClick={handleClear} disabled={!generated && !optimized} size="large">清空</Button>
            </Space>
          </Space>
        </Card>

        {(generated || loading) && (
          <Card>
            <Tabs activeKey={activeTab} onChange={setActiveTab}
              items={[
                {
                  key: 'generate',
                  label: <span><FileTextOutlined /> 生成结果</span>,
                  children: loading ? (
                    <div style={{ textAlign: 'center', padding: 40 }}><Spin size="large" tip="AI AI正在思考创作中......" /></div>
                  ) : generated ? (
                    <div>
                      <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                        <Space>
                          <Tag color="blue">AI 生成</Tag>
                          <Text type="secondary">{generated.length} 字</Text>
                        </Space>
                        <Button icon={<CopyOutlined />} size="small" onClick={() => handleCopy(generated)}>复制</Button>
                      </div>
                      <div style={{ background: '#f6f8fa', padding: 16, borderRadius: 8, whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: 15, minHeight: 200 }}>
                        {generated}
                      </div>
                    </div>
                  ) : null
                },
                ...(optimized ? [{
                  key: 'optimize',
                  label: <span><ExperimentOutlined /> 优化版本</span>,
                  children: (
                    <div>
                      <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                        <Space><Tag color="green">AI 优化</Tag><Text type="secondary">{optimized.length} 字</Text></Space>
                        <Button icon={<CopyOutlined />} size="small" onClick={() => handleCopy(optimized)}>复制</Button>
                      </div>
                      <div style={{ background: '#f6ffed', padding: 16, borderRadius: 8, whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: 15, minHeight: 200 }}>{optimized}</div>
                    </div>
                  )
                }] : [])
              ]}
            />
            {audioUrl && (
              <div style={{ marginTop: 12 }}>
                <Tag color="purple">AI 语音</Tag>
                <audio controls style={{ width: '100%' }} src={audioUrl} preload="auto">您的浏览器不支持音频播放</audio>
              </div>
            )}
          </Card>
        )}
      </Col>

      <Col xs={24} lg={8}>
        <Card title={<span><HistoryOutlined /> 历史记录</span>}
          extra={<Button size="small" icon={<ReloadOutlined />} onClick={loadHistory} loading={histLoading}>刷新</Button>}>
          {histLoading ? (
            <div style={{ textAlign: 'center', padding: 20 }}><Spin /></div>
          ) : history.length === 0 ? (
            <Empty description="暂无历史记录" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          ) : (
            <List dataSource={history} renderItem={(item: any) => (
              <List.Item actions={[
                <Tooltip title="加载到编辑区"><Button size="small" type="link" onClick={() => handleReuse(item)}>复用</Button></Tooltip>,
                <Popconfirm title="确定删除？" onConfirm={() => handleDelete(item.id)}>
                  <Button size="small" type="link" danger icon={<DeleteOutlined />} />
                </Popconfirm>
              ]}>
                <List.Item.Meta
                  title={<Space><Tag color="blue">{item.style}</Tag><Text strong ellipsis style={{ maxWidth: 120 }}>{item.topic}</Text></Space>}
                  description={<div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{item.word_count}字</Text>
                    <div style={{ color: '#666', fontSize: 13, marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.content?.slice(0, 60)}...
                    </div>
                  </div>}
                />
              </List.Item>
            )} />
          )}
        </Card>
      </Col>
    </Row>
  )
}
export default ScriptGenerator
