import React, { useState, useEffect } from 'react'
import { Card, Table, Button, Space, Modal, Form, Input, message, Popconfirm, Tag, Tooltip, Typography, Divider, Alert } from 'antd'
import { PlusOutlined, ReloadOutlined, EditOutlined, DeleteOutlined, ThunderboltOutlined, QuestionCircleOutlined, LinkOutlined, AudioOutlined, FileTextOutlined } from '@ant-design/icons'
import { ipProfileAPI, scriptAPI } from '../services/api'

const { Text, Paragraph } = Typography

const IPProfile: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [aiGenerating, setAiGenerating] = useState(false)
  const [form] = Form.useForm()
  const nameVal = Form.useWatch('name', form)

  const loadData = async () => {
    setLoading(true)
    try {
      const res = await ipProfileAPI.list()
      setData(res.data || [])
    } catch { setData([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadData() }, [])

  const onCreate = () => { setEditing(null); form.resetFields(); setModalOpen(true) }
  const onEdit = (r: any) => { setEditing(r); form.setFieldsValue(r); setModalOpen(true) }
  const onDelete = async (id: number) => {
    try { await ipProfileAPI.delete(id); message.success('删除成功'); loadData() }
    catch (e: any) { message.error(e.response?.data?.detail || '删除失败') }
  }
  const onSubmit = async () => {
    try {
      const v = await form.validateFields()
      if (editing) { await ipProfileAPI.update(editing.id, v); message.success('更新成功') }
      else { await ipProfileAPI.create(v); message.success('创建成功') }
      setModalOpen(false); loadData()
    } catch (e: any) { if (e.response) message.error(e.response.data?.detail || '操作失败') }
  }

  const handleAiDescription = async () => {
    const name = form.getFieldValue('name')
    if (!name) { message.warning('请输入名称后使用AI生成'); return }
    setAiGenerating(true)
    try {
      const res = await scriptAPI.generate({ topic: name, style: { tone: '专业' }, length: 100 })
      form.setFieldsValue({ description: res.data.script.slice(0, 500) })
      message.success('描述已生成')
    } catch (e: any) { message.error(e.response?.data?.detail || '生成失败') }
    finally { setAiGenerating(false) }
  }

  const cols = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true },
    { title: '声音参数', key: 'voice',
      render: (_: any, r: any) => r.voice_params ? <Tag>{JSON.stringify(r.voice_params)}</Tag> : '-' },
    { title: '创建时间', dataIndex: 'created_at', key: 'created_at', width: 180 },
    { title: '操作', key: 'action', width: 140,
      render: (_: any, r: any) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => onEdit(r)}>编辑</Button>
          <Popconfirm title="确定删除？" onConfirm={() => onDelete(r.id)}>
            <Button size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  return (
    <div>
      <Card title="IP人设管理" extra={
        <Space>
          <Button icon={<ReloadOutlined />} onClick={loadData} loading={loading}>刷新</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>新建人设</Button>
        </Space>
      }>
        <Table dataSource={data} columns={cols} rowKey="id" loading={loading}
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: '暂无数据，点击新建人设创建' }} />
      </Card>

      <Modal title={editing ? '编辑人设' : '新建人设'} open={modalOpen}
        onCancel={() => setModalOpen(false)} onOk={onSubmit} width={640}>
        <Form form={form} layout="vertical" size="middle">

          <Divider orientation="left" plain><FileTextOutlined /> 基本信息</Divider>

          <Form.Item label={<span>名称 <Text type="danger">*</Text></span>}
            name="name" rules={[{ required: true, message: '请输入名称' }]}
            extra="给这个IP人设取一个容易识别的名字，将显示在视频列表中">
            <Input placeholder="如：王老师、小美" size="large" />
          </Form.Item>

          <Form.Item label={<span>描述 <Text type="secondary">（选填）</Text></span>}
            name="description" extra="描述这个人设的定位、风格和擅长领域。AI生成视频时会参考此描述来调整文案风格">
            <Input.TextArea rows={4} placeholder="描述这个人设的定位、风格和擅长领域" />
          </Form.Item>

          <Form.Item style={{ marginTop: -8, marginBottom: 16 }}>
            <Button type="dashed" icon={<ThunderboltOutlined />}
              onClick={handleAiDescription} loading={aiGenerating}
              disabled={!nameVal} size="small">
              {aiGenerating ? 'AI生成中...' : 'AI生成描述'}
            </Button>
            {!nameVal && <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>请输入名称后使用AI生成</Text>}
          </Form.Item>

          <Divider orientation="left" plain><AudioOutlined /> 数字人配置（可选）</Divider>

          <Form.Item label={<span>形象图片 <Text type="secondary">（选填）</Text></span>}
            name="avatar_url" extra="粘贴数字人形象图片URL。可以是HeyGen或其他平台生成的数字人截图">
            <Input placeholder="粘贴数字人形象图片的互联网URL地址"
              prefix={<LinkOutlined style={{ color: '#999' }} />} size="large" />
          </Form.Item>

          <Form.Item label={<span>TTS声音ID <Text type="secondary">（选填）</Text></span>}
            name="voice_id" extra="填写TTS引擎的声音ID。Edge TTS默认：zh-CN-XiaoxiaoNeural（晓晓，女声）">
            <Input placeholder="如：zh-CN-XiaoxiaoNeural（晓晓女声）"
              prefix={<AudioOutlined style={{ color: '#999' }} />} size="large" />
          </Form.Item>

          <Alert type="info" showIcon message="提示" description="名称和人设描述是必填项，其他配置可在后续使用中随时修改。不填形象图片和声音ID则会使用默认配置" style={{ marginTop: 8 }} />

        </Form>
      </Modal>
    </div>
  )
}
export default IPProfile
