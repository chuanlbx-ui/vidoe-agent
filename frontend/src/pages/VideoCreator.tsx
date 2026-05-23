import React, { useState } from 'react'
import { Card, Input, Select, Button, Space, message, Spin, Steps, Typography, Tag } from 'antd'
import { ThunderboltOutlined, SoundOutlined, VideoCameraOutlined } from '@ant-design/icons'
import { scriptAPI, ttsAPI } from '../services/api'

const { TextArea } = Input
const { Title, Text } = Typography

const VideoCreator: React.FC = () => {
  const [topic, setTopic] = useState('')
  const [step, setStep] = useState(0)
  const [script, setScript] = useState('')
  const [scriptLoading, setScriptLoading] = useState(false)
  const [audioUrl, setAudioUrl] = useState('')
  const [ttsLoading, setTtsLoading] = useState(false)

  const handleGenerate = async () => {
    if (!topic.trim()) { message.warning('请输入主题'); return }
    setScriptLoading(true)
    try {
      const res = await scriptAPI.generate({ topic, style: { tone: '通俗易懂' }, length: 200 })
      setScript(res.data.script)
      setStep(1)
      message.success('文案生成成功')
    } catch (e: any) { message.error(e.response?.data?.detail || '生成失败') }
    finally { setScriptLoading(false) }
  }

  const handleTTS = async () => {
    if (!script) { message.warning('请先生成文案'); return }
    setTtsLoading(true)
    try {
      const res = await ttsAPI.synthesize({ text: script.slice(0, 3000), voice_id: 'zh-CN-XiaoxiaoNeural' })
      setAudioUrl(res.data.audio_url)
      setStep(2)
      message.success('语音合成成功')
    } catch (e: any) { message.error(e.response?.data?.detail || '合成失败') }
    finally { setTtsLoading(false) }
  }

  return (
    <Card title={<><VideoCameraOutlined /> 视频创作</>}>
      <Steps current={step} style={{ marginBottom: 24 }}
        items={[
          { title: '输入主题', icon: <ThunderboltOutlined /> },
          { title: '生成文案', icon: <SoundOutlined /> },
          { title: '合成语音', icon: <SoundOutlined /> }
        ]}
      />
      {step === 0 && (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Text strong>视频主题</Text>
          <Input size="large" placeholder="输入视频主题（如：文山三七的养生功效）" value={topic} onChange={e => setTopic(e.target.value)} />
          <Button type="primary" size="large" icon={<ThunderboltOutlined />}
            onClick={handleGenerate} loading={scriptLoading}>
            {scriptLoading ? 'AI生成中...' : '生成文案'}
          </Button>
        </Space>
      )}
      {(step >= 1) && (
        <div style={{ marginTop: 16 }}>
          <Tag color="blue">AI 文案</Tag>
          <div style={{ background: '#f6f8fa', padding: 16, borderRadius: 8, marginTop: 8, whiteSpace: 'pre-wrap' }}>
            {script}
          </div>
          {step === 1 && (
            <Button type="primary" icon={<SoundOutlined />} onClick={handleTTS} loading={ttsLoading}
              style={{ marginTop: 12 }} size="large">
              {ttsLoading ? '合成中...' : '合成语音'}
            </Button>
          )}
          {audioUrl && (
            <div style={{ marginTop: 12 }}>
              <Tag color="purple">AI 语音</Tag>
              <audio controls style={{ width: '100%', marginTop: 8 }} src={audioUrl} />
            </div>
          )}
        </div>
      )}
    </Card>
  )
}
export default VideoCreator
