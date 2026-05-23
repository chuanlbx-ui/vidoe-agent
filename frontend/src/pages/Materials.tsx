import React, { useState, useEffect } from 'react'
import { Card, Table, Button, Space, Upload, message, Image, Popconfirm, Tag, Typography } from 'antd'
import { PlusOutlined, DeleteOutlined, UploadOutlined, ReloadOutlined, FileImageOutlined } from '@ant-design/icons'
import { materialsAPI } from '../services/api'

const { Text } = Typography

const fileTypeColors: Record<string, string> = {
  image: 'green', video: 'blue', audio: 'orange', other: 'default',
}

function formatSize(bytes: number) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / 1024 / 1024).toFixed(1) + ' MB'
}

export default function Materials() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const res = await materialsAPI.list()
      setData(res.data || [])
    } catch { setData([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadData() }, [])

  const handleUpload = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    try {
      await materialsAPI.upload(formData)
      message.success(`${file.name} 上传成功`)
      loadData()
    } catch (e: any) {
      message.error(e.response?.data?.detail || '上传失败')
    }
    return false // prevent default upload
  }

  const handleDelete = async (id: number) => {
    try {
      await materialsAPI.delete(id)
      message.success('删除成功')
      loadData()
    } catch (e: any) {
      message.error(e.response?.data?.detail || '删除失败')
    }
  }

  const getPreviewUrl = (item: any) => {
    if (!item.url) return ''
    if (item.url.startsWith('http')) return item.url
    return item.url // local path
  }

  const getFileType = (name: string) => {
    const ext = (name || '').split('.').pop()?.toLowerCase()
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'].includes(ext || '')) return 'image'
    if (['mp4', 'mov', 'avi', 'webm', 'mkv'].includes(ext || '')) return 'video'
    if (['mp3', 'wav', 'ogg', 'aac'].includes(ext || '')) return 'audio'
    return 'other'
  }

  const columns = [
    { 
      title: '预览', dataIndex: 'url', key: 'preview', width: 80,
      render: (url: string, record: any) => {
        const type = getFileType(record.name || '')
        if (type === 'image' && url) return <Image width={50} height={50} src={getPreviewUrl(record)} style={{ objectFit: 'cover', borderRadius: 4 }} />
        if (type === 'video') return <FileImageOutlined style={{ fontSize: 32, color: '#2563EB' }} />
        return <FileImageOutlined style={{ fontSize: 32, color: '#999' }} />
      }
    },
    { title: '文件名', dataIndex: 'name', key: 'name', ellipsis: true },
    { 
      title: '类型', dataIndex: 'name', key: 'type', width: 80,
      render: (name: string) => {
        const type = getFileType(name)
        return <Tag color={fileTypeColors[type] || 'default'}>{type}</Tag>
      }
    },
    { title: '大小', dataIndex: 'size', key: 'size', width: 100, 
      render: (s: number) => s ? formatSize(s) : '-' },
    { title: '上传时间', dataIndex: 'created_at', key: 'created_at', width: 160,
      render: (t: string) => t ? new Date(t).toLocaleString('zh-CN') : '-' },
    {
      title: '操作', key: 'action', width: 80,
      render: (_: any, r: any) => (
        <Popconfirm title="确定删除？" onConfirm={() => handleDelete(r.id)}>
          <Button size="small" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ]

  return (
    <div>
      <Card 
        title={<span><FileImageOutlined /> 素材库</span>}
        extra={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={loadData} loading={loading}>刷新</Button>
            <Upload 
              showUploadList={false} 
              beforeUpload={(file) => { handleUpload(file); return false }}
              accept="image/*,video/*,audio/*"
            >
              <Button type="primary" icon={<UploadOutlined />}>上传素材</Button>
            </Upload>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: '暂无素材，点击「上传素材」添加图片、视频或音频文件' }}
        />
      </Card>
    </div>
  )
}
