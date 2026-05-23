import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Layout as AntLayout, Menu } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  VideoCameraOutlined,
  AppstoreOutlined,
  FileImageOutlined,
  SettingOutlined,
  NodeIndexOutlined,
} from '@ant-design/icons'
import './Layout.css'

const { Header, Sider, Content } = AntLayout

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '工作台' },
  { key: '/ip-profiles', icon: <UserOutlined />, label: 'IP人设管理' },
  { key: '/scripts', icon: <AppstoreOutlined />, label: '文案生成' },
  { key: '/tasks', icon: <VideoCameraOutlined />, label: '视频生产' },
  { key: '/materials', icon: <FileImageOutlined />, label: '素材库' },
  { key: '/workflows', icon: <NodeIndexOutlined />, label: '工作流' },
  { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
]

export default function Layout({ children }: { children?: React.ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider theme="dark" breakpoint="lg" collapsedWidth="0" width={200}>
        <div style={{ 
          color: '#fff', fontSize: 16, fontWeight: 700, textAlign: 'center',
          padding: '16px 8px', borderBottom: '1px solid #333'
        }}>
          🎬 AI视频智能体
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <AntLayout>
        <Header style={{ 
          padding: '0 24px', background: '#fff', 
          borderBottom: '1px solid #f0f0f0',
          display: 'flex', alignItems: 'center'
        }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>AI口播视频智能体系统</div>
          <div style={{ marginLeft: 'auto', color: '#999' }}>
            v1.0 — IP打造自动化生产线
          </div>
        </Header>
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, background: '#fff', minHeight: 360, borderRadius: 8 }}>
            {children}
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}
