import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import IPProfile from './pages/IPProfile'
import ScriptGenerator from './pages/ScriptGenerator'
import VideoCreator from './pages/VideoCreator'
import TaskManager from './pages/TaskManager'
import Materials from './pages/Materials'
import Settings from './pages/Settings'
import Workflow from './pages/Workflow'
import './App.css'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ip-profiles" element={<IPProfile />} />
        <Route path="/scripts" element={<ScriptGenerator />} />
        <Route path="/videos/create" element={<VideoCreator />} />
        <Route path="/tasks" element={<TaskManager />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/workflows" element={<Workflow />} />
      </Routes>
    </Layout>
  )
}

export default App
