---
name: ai-koubo-video-system-dev-manual
overview: 从B站视频(BV1qqQbB3Emp)中提炼"超级IP口播智能体"AI视频自动生成系统的完整功能逻辑，反向工程生成一套可执行的功能开发手册，涵盖技术架构、核心模块、数据流、接口设计和实现方案。
todos:
  - id: research-deep-dive
    content: 深度调研竞品方案(KrLongAI/MoneyPrinterTurbo/Pixelle-Video)，提炼技术架构最佳实践
    status: completed
  - id: outline-spec
    content: 设计手册完整大纲结构（含9大功能模块章节规划和附录）
    status: completed
    dependencies:
      - research-deep-dive
  - id: write-core-modules
    content: 编写9大功能模块的详细规格说明（IP人设/文案引擎/TTS/数字人/剪辑/批量调度/发布/素材库/工作流编排）
    status: completed
    dependencies:
      - outline-spec
  - id: write-architecture
    content: 撰写系统总体架构设计、数据流图、技术选型对比分析、数据库ER模型
    status: completed
    dependencies:
      - write-core-modules
  - id: write-api-specs
    content: 编写全部API接口定义（RESTful规范）、请求响应格式、错误码体系
    status: completed
    dependencies:
      - write-architecture
  - id: write-roadmap-appendix
    content: 撰写开发实施路线图（4阶段里程碑）、部署方案、运维监控方案及附录
    status: completed
    dependencies:
      - write-api-specs
  - id: generate-docx
    content: 使用[skill:docx]生成最终Word格式开发手册文档，含封面、目录、页眉页脚
    status: completed
    dependencies:
      - write-roadmap-appendix
---

## 产品概述

基于B站视频《超级IP，口播智能体，自动帮你做视频》(BV1qqQbB3Emp) 的功能拆解，反向工程生成一份完整的 **AI口播视频智能体系统功能开发手册**。该系统是一套自动化口播视频生产平台，通过AI智能体技术实现从文案创作到视频发布的全链路自动化，支持批量生成数字人口播视频，服务于内容创作者、矩阵号运营者等场景。

## 核心功能模块（从视频中提炼）

1. **IP人设管理系统** - 超级IP形象配置（数字人外观、声音克隆、表达风格）
2. **智能文案引擎** - LLM驱动的口播脚本自动生成（热点捕捉、仿写、原创）
3. **TTS语音合成管线** - 文字转自然语音（多音色、情感控制、语速调节）
4. **数字人驱动引擎** - 唇形同步、表情动作、肢体语言渲染
5. **视频自动剪辑引擎** - 字幕烧录、BGM匹配、特效叠加、画面合成
6. **批量生产调度系统** - 任务队列、并发控制、日产百条能力
7. **多平台发布分发** - 一键分发到抖音/B站/小红书/视频号等
8. **素材资源库管理** - 模板库、BGM库、字体库、贴纸库
9. **工作流编排引擎** - 可视化流程编排（类似Coze Workflow）

## 交付物要求

输出为一份结构完整、内容详实的 **Word格式开发手册文档**，包含：系统总体架构图、各模块功能规格说明、数据流与接口定义、技术选型建议、数据库设计、API接口规范、开发实施路线图。

## Tech Stack（手册文档技术选型 + 系统推荐技术栈）

### 文档交付技术

- **文档格式**: Word (.docx)，使用 python-docx 库生成
- **文档结构**: 采用标准软件需求规格说明书(SRS)框架

### 系统推荐技术栈（手册内容部分）

#### 核心引擎层

- **大模型层**: DeepSeek-API / 豆包( Doubao )-API / 通义千问 - 用于文案生成、脚本改写、热点分析
- **TTS语音**: 火山引擎TTS / 阿里云语音合成 / Edge-TTS（免费方案）- 支持情感和语速控制
- **数字人驱动**: 
- 高配方案: HeyGen API / A2E数字人 / 火山引擎数字人
- 开源方案: SadTalker + Wav2Lip（本地部署）
- 视频中提及: Wan2.1 + InfiniteTalk 组合
- **视频处理**: FFmpeg（核心）+ MoviePy / Opencv-python
- **剪映集成**: 剪映专业版 API（云剪辑）/ CapCut Desktop API

#### 工作流与调度层

- **工作流引擎**: n8n / Dify / Coze Workflow API（推荐Coze对齐视频方案）
- **任务队列**: Redis + Celery（Python）或 BullMQ（Node.js）
- **批量调度**: 并发控制、速率限制、失败重试机制

#### 后端服务层

- **框架**: Python FastAPI（推荐，AI生态丰富）或 Node.js + Express
- **数据库**: PostgreSQL（主库）+ Redis（缓存/队列）
- **文件存储**: 腾讯云COS / 阿里云OSS / MinIO（自托管）
- **对象存储**: 视频素材、音频文件、数字人资源的持久化存储

#### 前端管理层

- **Web管理台**: React + TypeScript + Ant Design Pro（或TDesign）
- **可视化编排**: React Flow（工作流编辑器）
- **视频预览**: Video.js / Plyr

### 架构设计思路

```
┌──────────────────────────────────────────────────────┐
│                    用户交互层                          │
│   Web管理台 │ 工作流编排器 │ API开放接口 │ 定时任务     │
├──────────────────────────────────────────────────────┤
│                   业务逻辑层                           │
│  IP人设管理 │ 文案引擎 │ TTS管线 │ 数字人引擎        │
│  剪辑引擎   │ 批量调度 │ 发布分发 │ 素材资源库         │
├──────────────────────────────────────────────────────┤
│                   工作流编排层                         │
│          Coze Workflow / n8n / 自研DAG引擎            │
├──────────────────────────────────────────────────────┤
│                    AI能力层                            │
│  LLM(API) │ TTS(API) │ 数字人(API) │ ASR(可选)      │
├──────────────────────────────────────────────────────┤
│                   基础设施层                           │
│  FFmpeg │ Redis队列 │ 对象存储 │ PostgreSQL │ 监控   │
└──────────────────────────────────────────────────────┘
```

### 关键数据流

1. **单条视频生产流水线**: 选题/输入 -> LLM生成文案 -> TTS合成语音 -> 数字人渲染视频 -> FFmpeg合成(字幕+BGM+特效) -> 输出成品
2. **批量生产流水线**: 批量选题入库 -> 任务队列分发 -> 并发执行各条流水线 -> 结果汇总 -> 批量发布
3. **工作流自定义模式**: 用户通过可视化编辑器编排节点链路 -> 引擎解析DAG -> 按序执行各节点 -> 收集输出

## 实施要点

- 手册需覆盖9大功能模块的详细规格定义
- 每个模块包含：功能描述、输入输出、接口定义、异常处理、性能指标
- 提供两种部署方案：云端API聚合方案 vs 本地化部署方案（如旗博士KrLongAI模式）
- 包含完整的开发阶段划分和里程碑定义

### Skill 扩展

- **docx**
- Purpose: 生成专业的Word格式开发手册文档，确保文档结构清晰、排版美观、目录索引完整
- Expected outcome: 产出 `d:\wwwroot\vidoe-agent\AI口播视频智能体系统功能开发手册.docx`，包含完整的封面、目录、9大章节、架构图、接口表等
- **spec-workflow**
- Purpose: 按照标准软件工程方法论进行需求分析和规格定义，确保手册内容的完整性和专业性
- Expected outcome: 手册遵循SRS文档规范，涵盖功能性需求、非功能性需求、用例场景、验收标准
- **architecture-design**
- Purpose: 设计合理的系统架构方案，确保模块划分清晰、扩展性良好
- Expected outcome: 手册中的架构设计部分包含清晰的分层架构、模块依赖关系、技术选型理由

### SubAgent 扩展

- **code-explorer**
- Purpose: 在创建文档过程中探索参考项目的代码结构和实现模式（如开源项目KrLongAI/MoneyPrinterTurbo的技术细节），补充到手册的最佳实践部分
- Expected outcome: 从同类开源项目中提炼有价值的架构设计和实现经验