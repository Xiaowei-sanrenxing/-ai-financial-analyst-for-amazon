# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个面向亚马逊卖家的AI财务分析工具，使用React + TypeScript + Vite构建。应用通过Google Gemini AI分析亚马逊产品的盈利能力、现金流和资本需求，为卖家提供深度财务诊断。

## 核心命令

### 开发环境
```bash
npm install          # 安装依赖
npm run dev         # 启动开发服务器
npm run build       # 构建生产版本
npm run preview     # 预览构建结果
```

### 环境配置
- 确保 `.env.local` 文件中设置了有效的 `GEMINI_API_KEY`
- API密钥通过Vite配置暴露为 `process.env.API_KEY`

## 架构结构

### 应用架构
- **单页应用**: 基于React的单页面应用，使用函数组件和Hooks
- **状态管理**: 使用React内置状态管理，主要状态在App.tsx中集中管理
- **布局设计**: 左侧边栏输入表单 + 右侧结果面板的经典分割布局

### 核心数据流
1. **输入阶段**: 用户在Sidebar组件填写财务数据（产品信息、成本、销量等）
2. **处理阶段**: 通过`geminiService.ts`调用Google Gemini AI，使用结构化Prompt进行财务分析
3. **输出阶段**: AI返回包含Markdown报告和图表数据的结构化JSON
4. **展示阶段**: ResultPanel组件展示分析结果和可视化图表

### 关键组件职责
- `App.tsx`: 主应用容器，管理全局状态和数据流
- `Sidebar`: 财务数据输入表单，包含产品信息、成本结构、现金流参数
- `ResultPanel`: 分析结果展示，包含Markdown报告渲染和图表可视化
- `geminiService.ts`: AI服务接口，负责与Google Gemini API通信

### TypeScript类型系统
- `FinancialData`: 完整的财务输入数据接口（15个核心财务指标）
- `AnalysisResult`: AI分析结果接口，包含Markdown报告和图表数据
- `ChartData`: 可视化数据结构，包含盈利能力、现金流周期、资本分析三大维度

### AI Prompt工程
- 使用详细的中文Prompt模板（`constants.ts`中的`PROMPT_TEMPLATE`）
- 实现结构化输出，强制AI返回特定格式的JSON
- 采用角色扮演提示词，让AI扮演资深财务顾问角色

## 开发注意事项

### API配置
- Gemini API密钥必须在`.env.local`中正确配置
- 生产环境需要将`PLACEHOLDER_API_KEY`替换为真实密钥
- API调用错误会在控制台显示详细错误信息

### 类型安全
- 所有财务数据都有严格的TypeScript类型定义
- AI API响应有结构化schema验证
- 使用类型守卫确保数据完整性

### 样式系统
- 使用Tailwind CSS进行样式设计
- 采用现代设计系统，石色调色板（stone）为主
- 响应式布局，支持移动端适配

### 错误处理
- API调用失败时显示用户友好的错误信息
- 包含加载状态管理
- JSON解析失败有适当的fallback机制