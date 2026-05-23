const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, AlignmentType, HeadingLevel, LevelFormat, BorderStyle, WidthType, ShadingType, PageNumber, PageBreak, TableOfContents } = require('docx');
const fs = require('fs');

// 颜色常量
const COLORS = {
  primary: "1F4E79",      // 深蓝色
  secondary: "2E75B6",    // 中蓝色
  accent: "4472C4",       // 亮蓝色
  light: "D6DCE5",        // 浅灰色
  white: "FFFFFF",
  black: "000000",
  gray: "595959"
};

// 创建表格边框
const createBorder = () => ({
  top: { style: BorderStyle.SINGLE, size: 1, color: COLORS.light },
  bottom: { style: BorderStyle.SINGLE, size: 1, color: COLORS.light },
  left: { style: BorderStyle.SINGLE, size: 1, color: COLORS.light },
  right: { style: BorderStyle.SINGLE, size: 1, color: COLORS.light }
});

// 创建表头单元格
const createHeaderCell = (text, width) => new TableCell({
  borders: createBorder(),
  width: { size: width, type: WidthType.DXA },
  shading: { fill: COLORS.primary, type: ShadingType.CLEAR },
  margins: { top: 80, bottom: 80, left: 120, right: 120 },
  children: [new Paragraph({
    children: [new TextRun({ text, bold: true, color: COLORS.white, font: "微软雅黑", size: 22 })],
    alignment: AlignmentType.CENTER
  })]
});

// 创建普通单元格
const createCell = (text, width) => new TableCell({
  borders: createBorder(),
  width: { size: width, type: WidthType.DXA },
  shading: { fill: COLORS.white, type: ShadingType.CLEAR },
  margins: { top: 80, bottom: 80, left: 120, right: 120 },
  children: [new Paragraph({
    children: [new TextRun({ text, font: "微软雅黑", size: 20 })]
  })]
});

// 创建文档
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "微软雅黑", size: 24 }
      }
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 36, bold: true, font: "微软雅黑", color: COLORS.primary },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 32, bold: true, font: "微软雅黑", color: COLORS.secondary },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 }
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: "微软雅黑", color: COLORS.accent },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 2 }
      }
    ]
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: "•",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers2",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers3",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers4",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers5",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers6",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers7",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers8",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers9",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers10",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers11",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers12",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers13",
        levels: [{
          level: 0,
          format: LevelFormat.DECIMAL,
          text: "%1.",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [new TextRun({ text: "AI口播视频智能体系统功能开发手册", font: "微软雅黑", size: 18, color: COLORS.gray })],
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.accent } }
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          children: [
            new TextRun({ text: "第 ", font: "微软雅黑", size: 18 }),
            new TextRun({ children: [PageNumber.CURRENT], font: "微软雅黑", size: 18 }),
            new TextRun({ text: " 页 / 共 ", font: "微软雅黑", size: 18 }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], font: "微软雅黑", size: 18 }),
            new TextRun({ text: " 页", font: "微软雅黑", size: 18 })
          ],
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.accent } }
        })]
      })
    },
    children: [
      // ==================== 封面 ====================
      new Paragraph({ spacing: { before: 2400 } }),
      new Paragraph({
        children: [new TextRun({ text: "AI口播视频智能体系统", font: "微软雅黑", size: 72, bold: true, color: COLORS.primary })],
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({
        children: [new TextRun({ text: "功能开发手册", font: "微软雅黑", size: 72, bold: true, color: COLORS.primary })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 800 }
      }),
      new Paragraph({
        children: [new TextRun({ text: "——基于超级IP口播智能体的技术架构与实现方案", font: "微软雅黑", size: 32, color: COLORS.gray })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 1600 }
      }),
      new Paragraph({ spacing: { before: 1600 } }),
      new Paragraph({
        children: [new TextRun({ text: "文档编号：AIKBD-2026-001", font: "微软雅黑", size: 24, color: COLORS.gray })],
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({
        children: [new TextRun({ text: "版本号：V1.0", font: "微软雅黑", size: 24, color: COLORS.gray })],
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({
        children: [new TextRun({ text: "编制日期：2026年4月", font: "微软雅黑", size: 24, color: COLORS.gray })],
        alignment: AlignmentType.CENTER
      }),
      new Paragraph({
        children: [new TextRun({ text: "基于B站视频 BV1qqQbB3Emp 反向工程分析", font: "微软雅黑", size: 20, color: COLORS.gray, italics: true })],
        alignment: AlignmentType.CENTER
      }),

      // ==================== 目录页 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        children: [new TextRun({ text: "目 录", font: "微软雅黑", size: 48, bold: true, color: COLORS.primary })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 }
      }),
      new TableOfContents("目 录", {
        hyperlink: true,
        headingStyleRange: "1-3"
      }),

      // ==================== 第1章 系统总体架构设计 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第1章 系统总体架构设计", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "1.1 系统概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "本系统是一套基于AI智能体技术的自动化口播视频生产平台，代号「超级IP口播智能体」。系统通过整合大语言模型（LLM）、语音合成（TTS）、数字人驱动、视频自动化剪辑等技术，实现从文案创作到视频发布的全链路自动化，支持批量生成数字人口播视频。", font: "微软雅黑", size: 24 })],
        spacing: { after: 200 }
      }),
      new Paragraph({
        children: [new TextRun({ text: "核心特性：", font: "微软雅黑", size: 24, bold: true })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "超级IP打造：支持数字人形象定制和声音克隆，构建独特IP人设", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "智能文案生成：基于LLM的爆款文案仿写和原创脚本创作", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "批量自动化生产：任务队列驱动，支持日产百条视频", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "一键多平台发布：支持抖音、B站、小红书、视频号等主流平台", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "1.2 技术架构总览", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "系统采用四层架构设计，从上至下依次为：用户交互层、业务逻辑层、AI能力层、基础设施层。", font: "微软雅黑", size: 24 })]
      }),

      // 架构表格
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1805, 7221],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("架构层次", 1805),
              createHeaderCell("功能模块", 7221)
            ]
          }),
          new TableRow({
            children: [
              createCell("用户交互层", 1805),
              createCell("Web管理台、工作流可视化编辑器、API开放接口、定时任务调度", 7221)
            ]
          }),
          new TableRow({
            children: [
              createCell("业务逻辑层", 1805),
              createCell("IP人设管理、智能文案引擎、TTS语音合成、数字人驱动、视频剪辑引擎、批量调度、发布分发、素材管理", 7221)
            ]
          }),
          new TableRow({
            children: [
              createCell("AI能力层", 1805),
              createCell("大语言模型(LLM)、文本转语音(TTS)、数字人渲染(Avatar)、语音识别(ASR)", 7221)
            ]
          }),
          new TableRow({
            children: [
              createCell("基础设施层", 1805),
              createCell("FFmpeg视频处理、Redis队列、对象存储(COS/OSS)、PostgreSQL数据库、监控日志", 7221)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "1.3 核心数据流", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "1.3.1 单条视频生产流水线", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "选题/输入 → LLM生成文案 → TTS合成语音 → 数字人渲染视频 → FFmpeg合成(字幕+BGM+特效) → 输出成品", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "1.3.2 批量生产流水线", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "批量选题入库 → 任务队列分发 → 并发执行各条流水线 → 结果汇总 → 批量发布", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "1.3.3 工作流自定义模式", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "用户可视化编排节点链路 → 引擎解析DAG → 按序执行各节点 → 收集输出", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "1.4 技术选型", font: "微软雅黑" })]
      }),

      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2256, 3385, 3385],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("技术领域", 2256),
              createHeaderCell("推荐方案", 3385),
              createHeaderCell("备选方案", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("大语言模型", 2256),
              createCell("DeepSeek-V3 / 豆包API", 3385),
              createCell("通义千问 / GPT-4", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("TTS语音", 2256),
              createCell("火山引擎TTS / Edge-TTS", 3385),
              createCell("阿里云语音合成", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("数字人", 2256),
              createCell("火山引擎数字人 / HeyGen", 3385),
              createCell("SadTalker+Wav2Lip(开源)", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("视频处理", 2256),
              createCell("FFmpeg + MoviePy", 3385),
              createCell("OpenCV", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("工作流引擎", 2256),
              createCell("Coze Workflow / n8n", 3385),
              createCell("Dify / 自研DAG", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("任务队列", 2256),
              createCell("Redis + Celery", 3385),
              createCell("BullMQ / RabbitMQ", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("后端框架", 2256),
              createCell("Python FastAPI", 3385),
              createCell("Node.js + Express", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("数据库", 2256),
              createCell("PostgreSQL + Redis", 3385),
              createCell("MySQL + MongoDB", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("对象存储", 2256),
              createCell("腾讯云COS / 阿里云OSS", 3385),
              createCell("MinIO(自托管)", 3385)
            ]
          })
        ]
      }),

      // ==================== 第2章 IP人设管理模块 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第2章 IP人设管理模块", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "2.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "IP人设管理模块是整个口播视频智能体的核心配置中心，负责管理数字人形象、声音克隆、表达风格等关键元素，确保生成的内容具有一致性和辨识度。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "2.2 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "2.2.1 数字人形象管理", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持上传自定义数字人形象（照片/视频）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "内置多个预设数字人模板（商务、活泼、知性等风格）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持数字人背景场景自定义", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持肢体动作配置（站姿、坐姿、手势）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "2.2.2 声音克隆管理", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持上传参考音频进行声音克隆（如LuoGen-agent的Whisper+CosyVoice方案）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "提供多音色预设（磁性男声、知性女声、活力童声等）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持语速、语调、音量参数调节", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "情感模式配置（热情、平缓、严肃、幽默）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "2.2.3 表达风格配置", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "口播语速偏好设置（快速、中速、慢速）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "口头禅和结束语配置", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "专业术语使用频率控制", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "地域语言特色（普通话/方言）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "2.3 输入输出定义", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 3500, 3526],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("参数", 2000),
              createHeaderCell("类型", 3500),
              createHeaderCell("说明", 3526)
            ]
          }),
          new TableRow({
            children: [
              createCell("avatar_id", 2000),
              createCell("string", 3500),
              createCell("数字人形象唯一标识", 3526)
            ]
          }),
          new TableRow({
            children: [
              createCell("voice_config", 2000),
              createCell("object", 3500),
              createCell("声音配置（音色ID、语速、音调）", 3526)
            ]
          }),
          new TableRow({
            children: [
              createCell("style_config", 2000),
              createCell("object", 3500),
              createCell("表达风格配置", 3526)
            ]
          }),
          new TableRow({
            children: [
              createCell("output", 2000),
              createCell("IPProfile", 3500),
              createCell("完整IP人设配置对象", 3526)
            ]
          })
        ]
      }),

      // ==================== 第3章 AI文案生成引擎 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第3章 AI文案生成引擎", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "3.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "AI文案生成引擎是视频生产的起点，基于大语言模型实现智能文案处理，包括对标文案提取、爆款仿写、原创脚本创作等功能。对标LuoGen-agent的「智能仿写」和Pixelle-Video的「LLM生成文案并分镜」能力。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "3.2 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "3.2.1 文案提取功能", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持输入对标视频URL，自动提取并分析文案结构", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持粘贴参考文案进行风格分析", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "提取核心论点、叙事结构、情感节奏", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "3.2.2 爆款文案仿写", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "基于参考文案风格，自动生成多条原创变体", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持不同风格：爆款风格、专业口播、剧情型、知识讲解", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "内置爆款文案数据库，支持快速调用", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "3.2.3 脚本分镜生成", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "将长文案自动拆分为多个分镜脚本", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "每个分镜包含：画面描述、口播文字、时长估算", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持画面关键词提取，用于后续素材匹配", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "3.3 Prompt工程设计", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 7026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("场景", 2000),
              createHeaderCell("Prompt模板", 7026)
            ]
          }),
          new TableRow({
            children: [
              createCell("文案仿写", 2000),
              createCell("请参考以下文案的风格和结构，生成3条原创变体，保持相同的信息密度和情感节奏，但要完全不同的表达方式。", 7026)
            ]
          }),
          new TableRow({
            children: [
              createCell("分镜生成", 2000),
              createCell("将以下文案拆分为分镜脚本，每个分镜控制在15-30秒，包含：1.画面描述 2.口播文字 3.时长估算 4.背景音乐建议", 7026)
            ]
          }),
          new TableRow({
            children: [
              createCell("热点结合", 2000),
              createCell("结合当前热门话题【{hot_topic}】，生成一条{industry}领域的口播文案，要求：1.自然融入热点 2.保持专业调性 3.字数控制在150字以内", 7026)
            ]
          })
        ]
      }),

      // ==================== 第4章 TTS语音合成服务 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第4章 TTS语音合成服务", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "4.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "TTS（Text-to-Speech）语音合成服务负责将文本文案转换为自然语音。对标LuoGen-agent的CosyVoice方案和MoneyPrinterTurbo的语音合成能力，支持多引擎适配和音色管理。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "4.2 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "4.2.1 多引擎接入", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2256, 3385, 3385],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("引擎", 2256),
              createHeaderCell("特点", 3385),
              createHeaderCell("适用场景", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("火山引擎TTS", 2256),
              createCell("高质量、支持情感控制", 3385),
              createCell("商业化生产", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("Edge-TTS", 2256),
              createCell("免费、延迟低、免API", 3385),
              createCell("开发测试/低成本方案", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("CosyVoice", 2256),
              createCell("支持声音克隆、高保真", 3385),
              createCell("需要本地部署", 3385)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "4.2.2 语音参数控制", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "语速调节：0.5x - 2.0x", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "音调调节：-50% ~ +50%", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "音量调节：0% ~ 200%", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "情感模式：热情/平静/严肃/悲伤", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "4.2.3 SSML标记支持", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "支持SSML（Speech Synthesis Markup Language）精细控制：", font: "微软雅黑", size: 24, bold: true })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "停顿标记（用于节奏控制）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "重音标记（强调关键词）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "语速渐变（开头慢、后面快）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "4.3 接口定义", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [3000, 6026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("接口", 3000),
              createHeaderCell("说明", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("POST /api/v1/tts/synthesize", 3000),
              createCell("合成语音，参数：text, voice_id, speed, pitch", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("GET /api/v1/voices", 3000),
              createCell("获取可用音色列表", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("POST /api/v1/voice/clone", 3000),
              createCell("上传音频进行声音克隆", 6026)
            ]
          })
        ]
      }),

      // ==================== 第5章 数字人渲染引擎 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第5章 数字人渲染引擎", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "5.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "数字人渲染引擎是口播视频的核心，负责根据音频内容驱动数字人进行口播表演，实现音画同步。对标LuoGen-agent的HeyGem方案和视频中提到的Wan2.1+InfiniteTalk组合。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "5.2 技术方案", font: "微软雅黑" })]
      }),

      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2256, 3385, 3385],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("方案", 2256),
              createHeaderCell("特点", 3385),
              createHeaderCell("部署方式", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("HeyGen API", 2256),
              createCell("专业级数字人、口型精准", 3385),
              createCell("云端API", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("火山引擎数字人", 2256),
              createCell("国产方案、性价比高", 3385),
              createCell("云端API", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("SadTalker+Wav2Lip", 2256),
              createCell("开源免费、需GPU", 3385),
              createCell("本地部署", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("Wan2.1+InfiniteTalk", 2256),
              createCell("视频中提到的方案", 3385),
              createCell("本地部署", 3385)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "5.3 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "5.3.1 口型同步", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "毫秒级音画同步精度", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持中英文唇形匹配", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "自动检测并处理静音片段", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "5.3.2 表情动作", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "基础表情：正常、微笑、严肃", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "头部动作：自然点头、摇头、侧头", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "手势动作：预设手势库支持自定义", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "5.3.3 背景场景", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "内置多套背景模板（办公室、客厅、户外等）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持上传自定义背景图片/视频", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持绿幕抠像合成", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "5.4 输出规格", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [3000, 6026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("参数", 3000),
              createHeaderCell("规格", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("分辨率", 3000),
              createCell("1080P(1920x1080) / 720P(1280x720)", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("帧率", 3000),
              createCell("25fps / 30fps", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("格式", 3000),
              createCell("MP4 (H.264)", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("音频", 3000),
              createCell("AAC 48kHz 立体声", 6026)
            ]
          })
        ]
      }),

      // ==================== 第6章 视频自动化剪辑 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第6章 视频自动化剪辑", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "6.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "视频自动化剪辑引擎负责将数字人画面、字幕、BGM、特效等多轨道素材进行合成输出。对标LuoGen-agent的FFmpeg视频合成方案，实现「全自动接管剪映完成剪辑」的能力。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "6.2 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "6.2.1 字幕系统", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "基于ASR自动生成字幕（参考Whisper）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "字幕样式自定义：字体、颜色、大小、位置", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "关键词高亮显示", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "字幕时间轴自动对齐", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "6.2.2 BGM配乐", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "内置BGM素材库（励志、温馨、动感等分类）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "智能推荐适合视频语气的BGM", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "音量淡入淡出自动处理", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "人声与BGM智能混音（人声优先）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "6.2.3 特效包装", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "片头片尾自动生成", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "转场特效（溶解、滑动、模糊等）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "贴纸、水印、花字包装", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "6.3 FFmpeg集成方案", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "核心命令示例：", font: "微软雅黑", size: 24, bold: true })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "# 合成数字人视频与音频\nffmpeg -i avatar_video.mp4 -i voice_audio.aac -c:v copy -c:a aac output.mp4\n\n# 添加字幕\nffmpeg -i output.mp4 -vf \"subtitles=subtitle.srt\" final.mp4\n\n# 混音BGM\nffmpeg -i final.mp4 -i bgm.mp3 -filter_complex \"[0:a][1:a]amix=inputs=2:duration=shortest[aout]\" -map 0:v -map \"[aout]\" result.mp4", font: "Consolas", size: 20 })]
      }),

      // ==================== 第7章 批量调度与任务系统 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第7章 批量调度与任务系统", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "7.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "批量调度与任务系统是实现「日产百条」能力的关键，通过任务队列管理、并发控制、失败重试等机制，支持大规模批量视频生产。对标Coze的批量生产能力和LuoGen-agent的任务调度设计。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "7.2 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "7.2.1 任务队列管理", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "基于Redis+Celery实现分布式任务队列", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "任务优先级配置（高/中/低）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "任务状态跟踪（待处理/处理中/已完成/失败）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "任务取消与批量操作", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "7.2.2 并发控制", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "全局并发数限制（防止API限流）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "单用户并发数限制（公平调度）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "资源池管理（GPU/CPU/内存）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "7.2.3 失败重试机制", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "自动重试次数配置（默认3次）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "指数退避策略（避免雪崩）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "失败告警通知（邮件/钉钉/飞书）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "错误日志持久化存储", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "7.3 任务状态机", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "待提交 → 待处理 → 文案生成中 → TTS合成中 → 数字人渲染中 → 视频剪辑中 → 待发布 → 已发布", font: "微软雅黑", size: 24 })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "失败状态可跳转至：重新执行（从失败节点）/ 跳过（进入下一节点）/ 终止", font: "微软雅黑", size: 24, italics: true })]
      }),

      // ==================== 第8章 多平台发布分发 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第8章 多平台发布分发", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "8.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "多平台发布分发模块实现「一键发布」能力，支持抖音、B站、小红书、视频号等主流短视频平台的API对接。对标LuoGen-agent的social-auto-upload框架和「一键发布」功能。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "8.2 平台支持", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2500, 2513, 2513],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("平台", 1500),
              createHeaderCell("API状态", 2500),
              createHeaderCell("支持功能", 2513),
              createHeaderCell("配置要求", 2513)
            ]
          }),
          new TableRow({
            children: [
              createCell("抖音", 1500),
              createCell("官方开放", 2500),
              createCell("上传、发布、定时", 2513),
              createCell("企业号/创作者账号", 2513)
            ]
          }),
          new TableRow({
            children: [
              createCell("B站", 1500),
              createCell("官方开放", 2500),
              createCell("上传、发布、定时", 2513),
              createCell("创作激励计划账号", 2513)
            ]
          }),
          new TableRow({
            children: [
              createCell("小红书", 1500),
              createCell("第三方SDK", 2500),
              createCell("上传、发布", 2513),
              createCell("专业号", 2513)
            ]
          }),
          new TableRow({
            children: [
              createCell("视频号", 1500),
              createCell("官方开放", 2500),
              createCell("上传、发布", 2513),
              createCell("视频号小店账号", 2513)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "8.3 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "8.3.1 账号管理", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "多平台账号绑定与授权（OAuth2.0）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "账号分组管理（矩阵号运营）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Token自动刷新机制", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "8.3.2 发布配置", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "标题、描述、标签自动生成（基于文案AI扩展）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "封面图自动选择/自定义上传", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "定时发布（精确到分钟）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "发布位置选择（话题挑战/合集）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "8.3.3 数据回传", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "播放量、点赞量、评论量实时同步", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "数据可视化看板", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "热门内容分析（反哺文案优化）", font: "微软雅黑", size: 24 })] }),

      // ==================== 第9章 素材资源管理系统 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第9章 素材资源管理系统", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "9.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "素材资源管理系统提供视频生产所需的各类素材管理能力，包括BGM库、字体库、贴纸库、模板库等。对标LuoGen-agent的「素材库管理」和「文案模板库」功能。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "9.2 功能规格", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "9.2.1 BGM素材库", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持MP3/WAV格式", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "分类标签（励志/温馨/动感/安静等）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "时长筛选（15s/30s/60s等）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "版权信息标注（自用/商用授权）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "9.2.2 字体库", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "内置常用字体（思源黑体/思源宋体/阿里巴巴普惠体）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "支持上传自定义字体（TTF/OTF）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "字体预览与搜索", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "9.2.3 贴纸/特效库", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "片头片尾模板", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "花字/字幕样式包", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "转场特效包", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "动态贴纸", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "9.2.4 视频模板库", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "预设视频模板（产品介绍/知识科普/好物分享）", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "模板自定义编辑", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "模板预览与批量套用", font: "微软雅黑", size: 24 })] }),

      // ==================== 第10章 工作流编排引擎 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第10章 工作流编排引擎", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "10.1 模块概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "工作流编排引擎提供可视化流程设计能力，用户可通过拖拽节点的方式自定义视频生产流程。对标Coze Workflow和n8n的工作流设计理念，是实现「超级IP口播智能体」灵活性的关键。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "10.2 节点类型", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 3000, 4026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("节点类型", 2000),
              createHeaderCell("节点名称", 3000),
              createHeaderCell("功能说明", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("触发节点", 2000),
              createCell("定时触发/手动触发/Webhook", 3000),
              createCell("工作流启动入口", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("输入节点", 2000),
              createCell("文本输入/文件上传/API输入", 3000),
              createCell("接收外部数据", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("AI节点", 2000),
              createCell("LLM文案/分镜生成", 3000),
              createCell("调用大模型能力", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("TTS节点", 2000),
              createCell("语音合成", 3000),
              createCell("文本转语音", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("数字人节点", 2000),
              createCell("口播渲染", 3000),
              createCell("生成数字人视频", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("剪辑节点", 2000),
              createCell("字幕/BGM/特效", 3000),
              createCell("视频合成处理", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("分支节点", 2000),
              createCell("条件判断/并行分支", 3000),
              createCell("流程路由控制", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("发布节点", 2000),
              createCell("多平台发布", 3000),
              createCell("一键分发视频", 4026)
            ]
          }),
          new TableRow({
            children: [
              createCell("输出节点", 2000),
              createCell("保存/通知/回调", 3000),
              createCell("流程结果输出", 4026)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "10.3 可视化编辑器", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "拖拽式节点添加", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "节点参数可视化配置", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "连线式流程连接", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "流程版本管理与回滚", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "流程模拟运行与调试", font: "微软雅黑", size: 24 })] }),

      // ==================== 第11章 数据库设计 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第11章 数据库设计", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "11.1 设计原则", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "采用PostgreSQL作为主数据库", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Redis用于缓存和任务队列状态", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "对象存储用于媒体文件（视频/音频/图片）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "11.2 核心数据表", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "11.2.1 IP人设表（ip_profile）", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 2000, 5026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("字段名", 2000),
              createHeaderCell("类型", 2000),
              createHeaderCell("说明", 5026)
            ]
          }),
          new TableRow({
            children: [createCell("id", 2000), createCell("UUID", 2000), createCell("主键", 5026)]
          }),
          new TableRow({
            children: [createCell("name", 2000), createCell("VARCHAR", 2000), createCell("人设名称", 5026)]
          }),
          new TableRow({
            children: [createCell("avatar_url", 2000), createCell("TEXT", 2000), createCell("数字人形象URL", 5026)]
          }),
          new TableRow({
            children: [createCell("voice_id", 2000), createCell("VARCHAR", 2000), createCell("音色ID", 5026)]
          }),
          new TableRow({
            children: [createCell("style_config", 2000), createCell("JSONB", 2000), createCell("风格配置JSON", 5026)]
          }),
          new TableRow({
            children: [createCell("created_at", 2000), createCell("TIMESTAMP", 2000), createCell("创建时间", 5026)]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "11.2.2 视频任务表（video_task）", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 2000, 5026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("字段名", 2000),
              createHeaderCell("类型", 2000),
              createHeaderCell("说明", 5026)
            ]
          }),
          new TableRow({
            children: [createCell("id", 2000), createCell("UUID", 2000), createCell("主键", 5026)]
          }),
          new TableRow({
            children: [createCell("profile_id", 2000), createCell("UUID", 2000), createCell("关联IP人设", 5026)]
          }),
          new TableRow({
            children: [createCell("script", 2000), createCell("TEXT", 2000), createCell("口播文案", 5026)]
          }),
          new TableRow({
            children: [createCell("status", 2000), createCell("VARCHAR", 2000), createCell("任务状态", 5026)]
          }),
          new TableRow({
            children: [createCell("output_url", 2000), createCell("TEXT", 2000), createCell("输出视频URL", 5026)]
          }),
          new TableRow({
            children: [createCell("error_msg", 2000), createCell("TEXT", 2000), createCell("错误信息", 5026)]
          }),
          new TableRow({
            children: [createCell("created_at", 2000), createCell("TIMESTAMP", 2000), createCell("创建时间", 5026)]
          }),
          new TableRow({
            children: [createCell("finished_at", 2000), createCell("TIMESTAMP", 2000), createCell("完成时间", 5026)]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "11.2.3 素材表（material）", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 2000, 5026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("字段名", 2000),
              createHeaderCell("类型", 2000),
              createHeaderCell("说明", 5026)
            ]
          }),
          new TableRow({
            children: [createCell("id", 2000), createCell("UUID", 2000), createCell("主键", 5026)]
          }),
          new TableRow({
            children: [createCell("type", 2000), createCell("VARCHAR", 2000), createCell("素材类型(bgm/font/sticker)", 5026)]
          }),
          new TableRow({
            children: [createCell("name", 2000), createCell("VARCHAR", 2000), createCell("素材名称", 5026)]
          }),
          new TableRow({
            children: [createCell("url", 2000), createCell("TEXT", 2000), createCell("存储URL", 5026)]
          }),
          new TableRow({
            children: [createCell("tags", 2000), createCell("JSONB", 2000), createCell("标签数组", 5026)]
          }),
          new TableRow({
            children: [createCell("duration", 2000), createCell("INT", 2000), createCell("时长(秒)", 5026)]
          })
        ]
      }),

      // ==================== 第12章 API接口规范 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第12章 API接口规范", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "12.1 接口概述", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "RESTful API设计规范，支持JSON格式请求与响应。", font: "微软雅黑", size: 24 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "12.2 认证授权", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "采用Bearer Token认证，Header格式：", font: "微软雅黑", size: 24 })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "Authorization: Bearer {access_token}", font: "Consolas", size: 20 })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "12.3 核心接口", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "12.3.1 视频任务接口", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2000, 5526],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("方法", 1500),
              createHeaderCell("路径", 2000),
              createHeaderCell("说明", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("POST", 1500),
              createCell("/api/v1/tasks", 2000),
              createCell("创建视频任务", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("GET", 1500),
              createCell("/api/v1/tasks", 2000),
              createCell("查询任务列表（支持分页、状态筛选）", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("GET", 1500),
              createCell("/api/v1/tasks/{id}", 2000),
              createCell("查询单个任务详情", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("DELETE", 1500),
              createCell("/api/v1/tasks/{id}", 2000),
              createCell("取消/删除任务", 5526)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "12.3.2 IP人设接口", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2000, 5526],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("方法", 1500),
              createHeaderCell("路径", 2000),
              createHeaderCell("说明", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("POST", 1500),
              createCell("/api/v1/profiles", 2000),
              createCell("创建IP人设", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("GET", 1500),
              createCell("/api/v1/profiles", 2000),
              createCell("查询人设列表", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("PUT", 1500),
              createCell("/api/v1/profiles/{id}", 2000),
              createCell("更新人设配置", 5526)
            ]
          }),
          new TableRow({
            children: [
              createCell("DELETE", 1500),
              createCell("/api/v1/profiles/{id}", 2000),
              createCell("删除人设", 5526)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "12.4 错误码体系", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 2000, 5026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("错误码", 2000),
              createHeaderCell("含义", 2000),
              createHeaderCell("处理建议", 5026)
            ]
          }),
          new TableRow({
            children: [
              createCell("10001", 2000),
              createCell("参数校验失败", 2000),
              createCell("检查请求参数格式", 5026)
            ]
          }),
          new TableRow({
            children: [
              createCell("10002", 2000),
              createCell("认证失败", 2000),
              createCell("检查Token有效性", 5026)
            ]
          }),
          new TableRow({
            children: [
              createCell("20001", 2000),
              createCell("LLM调用超时", 2000),
              createCell("重试或切换模型", 5026)
            ]
          }),
          new TableRow({
            children: [
              createCell("20002", 2000),
              createCell("TTS服务异常", 2000),
              createCell("检查TTS配置", 5026)
            ]
          }),
          new TableRow({
            children: [
              createCell("20003", 2000),
              createCell("数字人渲染失败", 2000),
              createCell("检查素材或API", 5026)
            ]
          }),
          new TableRow({
            children: [
              createCell("30001", 2000),
              createCell("存储空间不足", 2000),
              createCell("清理或扩容存储", 5026)
            ]
          })
        ]
      }),

      // ==================== 第13章 开发实施路线图 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第13章 开发实施路线图", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "13.1 阶段划分", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "阶段一：核心引擎搭建（8周）", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "完成LLM、TTS、数字人三大AI能力集成", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "实现FFmpeg视频合成基础功能", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "完成数据库设计和基础API", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "交付物：单条视频端到端可运行", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "阶段二：批量系统与Web端（6周）", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "实现任务队列和批量调度系统", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "开发Web管理后台", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "完善素材管理系统", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "交付物：支持批量生产的Web平台", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "阶段三：多平台发布与工作流（4周）", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "对接抖音、B站等平台API", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "开发可视化工作流编辑器", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "实现一键发布功能", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "交付物：完整的生产级系统", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "阶段四：优化与商业化（4周）", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "性能优化与稳定性提升", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "监控告警系统建设", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "文档完善与用户培训", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "交付物：商业化可用版本", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "13.2 里程碑定义", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 2000, 3000, 2526],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("里程碑", 1500),
              createHeaderCell("时间点", 2000),
              createHeaderCell("验收标准", 3000),
              createHeaderCell("负责人", 2526)
            ]
          }),
          new TableRow({
            children: [
              createCell("M1", 1500),
              createCell("第8周", 2000),
              createCell("单条视频全流程可运行", 3000),
              createCell("AI负责人", 2526)
            ]
          }),
          new TableRow({
            children: [
              createCell("M2", 1500),
              createCell("第14周", 2000),
              createCell("支持100并发任务", 3000),
              createCell("后端负责人", 2526)
            ]
          }),
          new TableRow({
            children: [
              createCell("M3", 1500),
              createCell("第18周", 2000),
              createCell("多平台一键发布", 3000),
              createCell("全栈负责人", 2526)
            ]
          }),
          new TableRow({
            children: [
              createCell("M4", 1500),
              createCell("第22周", 2000),
              createCell("商业化版本上线", 3000),
              createCell("项目经理", 2526)
            ]
          })
        ]
      }),

      // ==================== 第14章 部署与运维 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "第14章 部署与运维", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "14.1 部署方案", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "14.1.1 云端部署方案（推荐）", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2256, 3385, 3385],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("组件", 2256),
              createHeaderCell("推荐配置", 3385),
              createHeaderCell("说明", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("Web服务", 2256),
              createCell("2核4G × 2台", 3385),
              createCell("负载均衡", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("API服务", 2256),
              createCell("4核8G × 2台", 3385),
              createCell("高可用部署", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("Worker节点", 2256),
              createCell("8核16G + GPU", 3385),
              createCell("视频渲染", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("数据库", 2256),
              createCell("RDS PostgreSQL", 3385),
              createCell("高可用版", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("缓存/队列", 2256),
              createCell("Redis Cluster", 3385),
              createCell("集群版", 3385)
            ]
          }),
          new TableRow({
            children: [
              createCell("对象存储", 2256),
              createCell("COS/OSS", 3385),
              createCell("按量计费", 3385)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: "14.1.2 本地部署方案（低成本）", font: "微软雅黑" })]
      }),
      new Paragraph({
        children: [new TextRun({ text: "参考LuoGen-agent的部署模式，适合个人开发者或小团队：", font: "微软雅黑", size: 24 })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "操作系统：Ubuntu 20.04 / Windows 10+", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Python 3.8-3.10", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "GPU：NVIDIA RTX 3060+ (8GB显存)", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "FFmpeg（添加至系统环境变量）", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "14.2 监控告警", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "系统监控：CPU/内存/磁盘/网络", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "业务监控：任务成功率、生成时长、API调用量", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "告警方式：邮件/钉钉/飞书/短信", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "日志收集：ELK/Graylog", font: "微软雅黑", size: 24 })] }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "14.3 运维规范", font: "微软雅黑" })]
      }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "版本发布：蓝绿部署/灰度发布", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "配置管理：环境变量 + 配置中心", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "数据备份：每日全量 + 实时增量", font: "微软雅黑", size: 24 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "应急响应：故障分级 + 应急预案", font: "微软雅黑", size: 24 })] }),

      // ==================== 附录 ====================
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun({ text: "附录", font: "微软雅黑" })]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "附录A：参考开源项目", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2500, 3500, 3026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("项目", 2500),
              createHeaderCell("地址", 3500),
              createHeaderCell("用途", 3026)
            ]
          }),
          new TableRow({
            children: [
              createCell("LuoGen-agent", 2500),
              createCell("github.com/LuoGen-AI/LuoGen-agent", 3500),
              createCell("核心技术参考", 3026)
            ]
          }),
          new TableRow({
            children: [
              createCell("MoneyPrinterTurbo", 2500),
              createCell("gitee.com/mirrors/moneyprinterturbo", 3500),
              createCell("视频生成参考", 3026)
            ]
          }),
          new TableRow({
            children: [
              createCell("Pixelle-Video", 2500),
              createCell("github.com/AIDC-AI/Pixelle-Video", 3500),
              createCell("LLM+ComfyUI方案", 3026)
            ]
          }),
          new TableRow({
            children: [
              createCell("Whisper", 2500),
              createCell("github.com/openai/whisper", 3500),
              createCell("语音识别", 3026)
            ]
          }),
          new TableRow({
            children: [
              createCell("CosyVoice", 2500),
              createCell("github.com/SusheerK/CosyVoice", 3500),
              createCell("语音克隆", 3026)
            ]
          }),
          new TableRow({
            children: [
              createCell("social-auto-upload", 2500),
              createCell("github.com/jxxghp/social-auto-upload", 3500),
              createCell("多平台发布", 3026)
            ]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "附录B：术语表", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [2000, 7026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("术语", 2000),
              createHeaderCell("说明", 7026)
            ]
          }),
          new TableRow({
            children: [createCell("TTS", 2000), createCell("Text-to-Speech，文本转语音", 7026)]
          }),
          new TableRow({
            children: [createCell("ASR", 2000), createCell("Automatic Speech Recognition，自动语音识别", 7026)]
          }),
          new TableRow({
            children: [createCell("LLM", 2000), createCell("Large Language Model，大语言模型", 7026)]
          }),
          new TableRow({
            children: [createCell("DAG", 2000), createCell("Directed Acyclic Graph，有向无环图（工作流编排）", 7026)]
          }),
          new TableRow({
            children: [createCell("FFmpeg", 2000), createCell("开源音视频处理工具", 7026)]
          }),
          new TableRow({
            children: [createCell("SSML", 2000), createCell("Speech Synthesis Markup Language，语音合成标记语言", 7026)]
          })
        ]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun({ text: "附录C：版本历史", font: "微软雅黑" })]
      }),
      new Table({
        width: { size: 9026, type: WidthType.DXA },
        columnWidths: [1500, 1500, 6026],
        rows: [
          new TableRow({
            children: [
              createHeaderCell("版本", 1500),
              createHeaderCell("日期", 1500),
              createHeaderCell("变更说明", 6026)
            ]
          }),
          new TableRow({
            children: [
              createCell("V1.0", 1500),
              createCell("2026-04-26", 1500),
              createCell("初始版本，基于B站视频BV1qqQbB3Emp分析生成", 6026)
            ]
          })
        ]
      }),

      // 文档结尾
      new Paragraph({ spacing: { before: 1000 } }),
      new Paragraph({
        children: [new TextRun({ text: "— 文档结束 —", font: "微软雅黑", size: 24, color: COLORS.gray })],
        alignment: AlignmentType.CENTER
      })
    ]
  }]
});

// 生成文档
const outputPath = "d:/wwwroot/vidoe-agent/AI口播视频智能体系统功能开发手册.docx";
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outputPath, buffer);
  console.log(`文档已生成: ${outputPath}`);
}).catch(err => {
  console.error('生成失败:', err);
});
