import axios from 'axios'

const api = axios.create({
  baseURL: '/api/v1',
  timeout: 60000,
})

// IP人设相关
export const ipProfileAPI = {
  list: () => api.get('/ip-profiles/'),
  get: (id: number) => api.get(`/ip-profiles/${id}`),
  create: (data: any) => api.post('/ip-profiles/', data),
  update: (id: number, data: any) => api.put(`/ip-profiles/${id}`, data),
  delete: (id: number) => api.delete(`/ip-profiles/${id}`),
}

// 任务调度相关
export const taskAPI = {
  list: () => api.get('/tasks/'),
  get: (taskId: string) => api.get(`/tasks/${taskId}`),
  create: (data: any) => api.post('/tasks/', data),
  cancel: (taskId: string) => api.delete(`/tasks/${taskId}`),
}

// 文案生成 (已接入 DeepSeek)
export const scriptAPI = {
  generate: (data: { topic: string; style?: any; length?: number }) =>
    api.post('/scripts/generate', data),
  optimize: (data: { script: string }) =>
    api.post('/scripts/optimize', data),
  analyze: (data: { script: string }) =>
    api.post('/scripts/analyze', data),
  templates: () => api.get('/scripts/templates'),
  applyTemplate: (data: { template_id: string; topic: string; params?: any }) =>
    api.post('/scripts/templates/apply', data),
  batchGenerate: (data: { requests: { topic: string; style?: any }[] }) =>
    api.post('/scripts/batch-generate', data),
}

// TTS语音合成
export const ttsAPI = {
  voices: () => api.get('/tts/voices'),
  synthesize: (data: { text: string; voice_id: string; params?: any }) =>
    api.post('/tts/synthesize', data),
}

// 数字人
export const digitalHumanAPI = {
  avatars: () => api.get('/digital-human/avatars'),
  render: (data: { audio_url: string; avatar_id: string }) =>
    api.post('/digital-human/render', data),
}

// 素材管理
export const materialsAPI = {
  list: () => api.get('/materials/'),
  upload: (data: FormData) => api.post('/materials/upload', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id: number) => api.delete(`/materials/${id}`),
}

// 工作流
export const workflowAPI = {
  list: () => api.get('/workflows/'),
  get: (id: number) => api.get(`/workflows/${id}`),
  create: (data: any) => api.post('/workflows/', data),
  update: (id: number, data: any) => api.put(`/workflows/${id}`, data),
  delete: (id: number) => api.delete(`/workflows/${id}`),
}

// 发布
export const publishAPI = {
  platforms: () => api.get('/publish/platforms'),
  publish: (data: { video_url: string; platforms: string[] }) =>
    api.post('/publish/', data),
}


// 文案历史（持久化）
export const scriptsHistoryAPI = {
  list: () => api.get('/scripts-history/'),
  get: (id: number) => api.get(`/scripts-history/${id}`),
  save: (data: { topic: string; content: string; style?: string; word_count?: number; estimated_duration?: number; tags?: string[] }) =>
    api.post('/scripts-history/save', data),
  delete: (id: number) => api.delete(`/scripts-history/${id}`),
}

export default api
