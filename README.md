# 儿童识字小报生成器

基于 AI 的儿童识字小报自动生成系统，集成 Claude API 和 Nano Banana 2 图像生成 API。

## 功能特点

- 🎨 自动生成 15-20 个适合 5-9 岁儿童的识字词汇
- 🖼️ 生成带拼音标注的卡通风格识字小报图片
- 🌈 高饱和度、明快温暖的儿童绘本风格
- 💫 简单易用的 Web 界面

## 技术栈

- **后端**: Node.js + Express
- **前端**: React + Vite
- **AI 集成**:
  - Claude API (词汇生成)
  - Nano Banana 2 API (图像生成)

## 项目结构

```
AI-picture/
├── backend/                # 后端服务
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── services/       # 服务层
│   │   ├── routes/         # 路由
│   │   ├── utils/          # 工具函数
│   │   └── app.js          # 入口文件
│   ├── package.json
│   └── .env                # 环境变量配置
│
├── frontend/               # 前端应用
│   ├── src/
│   │   ├── components/     # React 组件
│   │   ├── services/      # API 服务
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 快速开始

### 1. 获取 API Keys

你需要以下两个 API Key：

- **Claude API**: https://console.anthropic.com/
- **Nano Banana 2 API**: https://kie.ai/zh-CN/api-key

### 2. 安装依赖

#### 后端
```bash
cd backend
npm install
```

#### 前端
```bash
cd frontend
npm install
```

### 3. 配置环境变量

在 `backend` 目录下创建 `.env` 文件（可参考 `.env.example`）：

```env
# API Keys
CLAUDE_API_KEY=your_claude_api_key_here
NANO_BANANA_API_KEY=your_nano_banana_api_key_here

# Server Config
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:5173
```

### 4. 运行项目

#### 后端
```bash
cd backend
npm run dev
```

#### 前端
```bash
cd frontend
npm run dev
```

### 5. 访问应用

打开浏览器访问: http://localhost:5173

## 使用说明

1. 在输入框中填写主题/场景（如：超市、医院、公园）
2. 填写小报标题（如：走进超市、快乐医院）
3. 点击"生成识字小报"按钮
4. 等待生成完成（可能需要 30-60 秒）
5. 预览并下载生成的图片

## API 端点

### 生成识字小报
```
POST /api/generate-poster

Body:
{
  "theme": "超市",
  "title": "走进超市",
  "async": false
}
```

### 查询任务状态
```
GET /api/task-status/:taskId
```

### 健康检查
```
GET /api/health
```

## 开发

### 后端开发
```bash
cd backend
npm run dev  # 使用 --watch 模式自动重启
```

### 前端开发
```bash
cd frontend
npm run dev  # Vite 开发服务器
```

### 构建前端
```bash
cd frontend
npm run build
```

## 注意事项

1. **API 成本**: Claude 和 Nano Banana 2 都按次收费，请注意控制使用量
2. **生成时间**: 图像生成可能需要 30-60 秒，请耐心等待
3. **网络要求**: 需要稳定的网络连接访问外部 API
4. **环境变量**: 请妥善保管 API Key，不要提交到代码仓库

## 许可证

MIT
