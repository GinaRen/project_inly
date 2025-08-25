# INLY 营销活动管理系统

一个专为营销活动管理和达人资源整合而设计的企业级管理系统。

## 🚀 项目概述

INLY 是一个全面的营销活动管理平台，旨在帮助企业高效管理达人资源、策划营销活动、跟踪项目进度并分析营销效果。

### 核心功能

- **达人资源库管理** - 统一管理各平台达人信息，支持智能筛选和匹配
- **项目管理** - 端到端的营销活动项目管理，从策划到执行全流程跟踪
- **用户权限管理** - 多角色权限体系，支持团队协作
- **数据分析** - 实时监控项目效果，提供数据洞察

## 🛠️ 技术栈

### 前端
- **React 18** - 现代化的用户界面框架
- **TypeScript** - 类型安全的开发体验
- **Vite** - 快速的构建工具
- **Tailwind CSS** - 实用优先的CSS框架
- **Shadcn/ui** - 高质量的UI组件库
- **React Router** - 客户端路由管理
- **Zustand** - 轻量级状态管理

### 后端
- **Express.js** - Node.js Web应用框架
- **TypeScript** - 类型安全的服务端开发
- **SQLite** - 轻量级关系型数据库
- **CORS** - 跨域资源共享支持

### 开发工具
- **ESLint** - 代码质量检查
- **Nodemon** - 开发时自动重启
- **Concurrently** - 并行运行多个命令

## 📦 快速开始

### 环境要求

- Node.js (v18 或更高版本)
- pnpm (推荐) 或 npm

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd Project\ INLY
   ```

2. **安装依赖**
   ```bash
   pnpm install
   # 或
   npm install
   ```

3. **初始化数据库**
   ```bash
   pnpm run setup
   # 或
   npm run setup
   ```

4. **启动开发服务器**
   ```bash
   pnpm dev
   # 或
   npm run dev
   ```

5. **访问应用**
   - 前端: http://localhost:5173
   - 后端API: http://localhost:3000

## 📁 项目结构

```
Project INLY/
├── src/                    # 前端源码
│   ├── components/         # React组件
│   │   ├── ui/            # Shadcn UI组件
│   │   └── Layout.tsx     # 主布局组件
│   ├── pages/             # 页面组件
│   │   ├── Dashboard.tsx  # 仪表盘
│   │   ├── Influencers.tsx # 达人管理
│   │   ├── Projects.tsx   # 项目管理
│   │   └── Users.tsx      # 用户管理
│   ├── router/            # 路由配置
│   ├── lib/               # 工具函数
│   └── hooks/             # 自定义Hooks
├── api/                   # 后端源码
│   ├── routes/            # API路由
│   │   ├── auth.ts        # 认证相关
│   │   ├── users.ts       # 用户管理
│   │   ├── influencers.ts # 达人管理
│   │   └── projects.ts    # 项目管理
│   ├── config/            # 配置文件
│   │   └── database.ts    # 数据库配置
│   ├── scripts/           # 脚本文件
│   └── app.ts             # 应用入口
├── data/                  # 数据库文件
├── public/                # 静态资源
└── docs/                  # 项目文档
```

## 🔧 可用脚本

### 开发相关
- `pnpm dev` - 同时启动前端和后端开发服务器
- `pnpm client:dev` - 仅启动前端开发服务器
- `pnpm server:dev` - 仅启动后端开发服务器

### 构建相关
- `pnpm build` - 构建生产版本
- `pnpm preview` - 预览生产构建
- `pnpm check` - TypeScript类型检查
- `pnpm lint` - 代码质量检查

### 数据库相关
- `pnpm db:init` - 初始化数据库
- `pnpm db:reset` - 重置数据库
- `pnpm setup` - 项目初始化设置

## 🌟 功能特性

### 第一阶段功能 (已实现)

#### 通用模块
- ✅ 用户管理系统
- ✅ 角色权限控制
- ✅ 团队管理功能
- ✅ 系统设置界面

#### 达人资源库
- ✅ 达人信息管理
- ✅ 多平台支持 (小红书、抖音、B站、微博)
- ✅ 智能筛选功能
- ✅ 达人评级系统
- ✅ 合作历史记录

#### 项目管理
- ✅ 项目全生命周期管理
- ✅ 任务分配与跟踪
- ✅ 预算管理
- ✅ 进度监控
- ✅ 团队协作

### 第二阶段功能 (规划中)
- 🔄 AI智能达人推荐
- 🔄 自动化内容审核
- 🔄 智能报价系统
- 🔄 效果预测模型

### 第三阶段功能 (规划中)
- 🔄 全自动化工作流
- 🔄 智能撮合交易
- 🔄 AI策略优化
- 🔄 高级数据分析

## 🔐 环境配置

项目使用环境变量进行配置，请参考 `.env.example` 文件创建 `.env` 文件：

```bash
cp .env.example .env
```

主要配置项：
- 数据库配置
- JWT密钥设置
- 第三方API密钥
- 文件上传配置

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系我们

- 项目负责人: [联系信息]
- 技术支持: [技术支持邮箱]
- 项目地址: [GitHub仓库地址]

---

**INLY** - 让营销活动管理更智能、更高效！
