# Nano Banana 2 API 文档

## 模型信息

- **模型名称**: `nano-banana-2`
- **提供商**: Google (Gemini 3.1 Flash Image)
- **功能**: 文本生成图像、图像到图像转换
- **定价**:
  - 1K: 8 credits ($0.04)
  - 2K: 12 credits ($0.06)
  - 4K: 18 credits ($0.09)

## API 认证

所有 API 需要通过 Bearer Token 进行认证：

```
Authorization: Bearer YOUR_API_KEY
```

**获取 API Key**: https://kie.ai/zh-CN/api-key

### 安全提示
- 🔒 保持 API Key 安全
- 🚫 不要与他人分享
- ⚡ 如泄露立即重置

---

## API 端点

### 1. 创建任务 (POST)

**端点**: `POST /api/v1/jobs/createTask`
**基础 URL**: `https://api.kie.ai`

#### 请求参数

##### 根级别参数

| 参数 | 必需 | 类型 | 描述 | 示例 |
|------|------|------|------|------|
| `model` | 必需 | string | 用于生成的模型名称 | `"nano-banana-2"` |
| `callBackUrl` | 可选 | string | 任务完成通知的回调 URL | `"https://your-domain.com/api/callback"` |

##### Input 对象参数

| 参数 | 必需 | 类型 | 描述 | 示例 |
|------|------|------|------|------|
| `prompt` | 必需 | string | 要生成的图像的文本描述 | `"translation of all the text to Hindi."` |
| `image_input` | 可选 | array(URL) | 输入图像以转换或作为参考（最多支持14张图像） | `["https://static.aiquickdraw.com/tools/example/1772164675129_TZfXY2Sn.png"]` |
| `aspect_ratio` | 可选 | string | 生成图像的宽高比 | `"auto"` |
| `resolution` | 可选 | string | 生成图像的分辨率 | `"1K"` |
| `output_format` | 可选 | string | 输出图像的格式 | `"jpg"` |

##### aspect_ratio 可选值

- `1:1`, `1:4`, `1:8`
- `2:3`, `3:2`, `3:4`
- `4:1`, `4:3`, `4:5`
- `5:4`, `8:1`
- `9:16`, `16:9`, `21:9`
- `auto` (自动)

##### resolution 可选值

- `1K`
- `2K`
- `4K` (更高分辨率需要更长的生成时间)

##### output_format 可选值

- `jpg` (JPG)
- `png` (PNG)

#### 请求示例

**cURL**:
```bash
curl -X POST "https://api.kie.ai/api/v1/jobs/createTask" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "nano-banana-2",
    "callBackUrl": "https://your-domain.com/api/callback",
    "input": {
      "prompt": "translation of all the text to Hindi.",
      "image_input": [
        "https://static.aiquickdraw.com/tools/example/1772164675129_TZfXY2Sn.png"
      ],
      "aspect_ratio": "auto",
      "resolution": "1K",
      "output_format": "jpg"
    }
}'
```

#### 响应示例

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "taskId": "task_12345678"
  }
}
```

#### 响应字段

| 字段 | 描述 |
|------|------|
| `code` | 状态码，200 表示成功，其他表示失败 |
| `message` | 响应消息，失败时为错误描述 |
| `data.taskId` | 用于查询任务状态的 Task ID |

---

### 2. 查询任务 (GET)

**端点**: `GET /api/v1/jobs/recordInfo`
**基础 URL**: `https://api.kie.ai`

#### 请求参数

| 参数 | 类型 | 描述 | 必需 |
|------|------|------|------|
| `taskId` | string | 任务 ID | 必需 |

#### 请求示例

**cURL**:
```bash
curl -X GET "https://api.kie.ai/api/v1/jobs/recordInfo?taskId=task_12345678" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

#### 响应示例

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "taskId": "task_12345678",
    "model": "nano-banana-2",
    "state": "success",
    "param": "{\"model\":\"nano-banana-2\",\"callBackUrl\":\"https://your-domain.com/api/callback\",\"input\":{\"prompt\":\"translation of all the text to Hindi.\",\"image_input\":[\"https://static.aiquickdraw.com/tools/example/1772164675129_TZfXY2Sn.png\"],\"aspect_ratio\":\"auto\",\"resolution\":\"1K\",\"output_format\":\"jpg\"}}",
    "resultJson": "{\"resultUrls\":[\"https://example.com/generated-image.jpg\"]}",
    "failCode": "",
    "failMsg": "",
    "costTime": 0,
    "completeTime": 1698765432000,
    "createTime": 1698765400000
  }
}
```

#### 响应字段

| 字段 | 描述 |
|------|------|
| `code` | 状态码，200 表示成功，其他表示失败 |
| `message` | 响应消息，失败时为错误描述 |
| `data.taskId` | 任务 ID |
| `data.model` | 用于生成的模型 |
| `data.state` | 生成状态 |
| `data.param` | 完整的创建任务请求参数（包括 model, callBackUrl, input 和所有其他参数） |
| `data.resultJson` | 包含生成媒体 URL 的结果 JSON 字符串 |
| `data.failCode` | 错误代码（当生成失败时） |
| `data.failMsg` | 错误消息（当生成失败时） |
| `data.completeTime` | 完成时间戳 |
| `data.createTime` | 创建时间戳 |
| `data.costTime` | 耗时（毫秒） |

#### 状态值 (State)

| 状态 | 描述 |
|------|------|
| `waiting` | 等待生成 |
| `queuing` | 在队列中 |
| `generating` | 生成中 |
| `success` | 生成成功 |
| `fail` | 生成失败 |

---

## 回调通知

当您在创建任务时提供 `callBackUrl` 参数，系统会在任务完成（成功或失败）时向指定的 URL 发送 POST 请求。

### 成功回调示例

```json
{
    "code": 200,
    "data": {
        "completeTime": 1755599644000,
        "costTime": 8,
        "createTime": 1755599634000,
        "model": "nano-banana-2",
        "param": "{\"callBackUrl\":\"https://your-domain.com/api/callback\",\"model\":\"nano-banana-2\",\"input\":{\"prompt\":\"translation of all the text to Hindi.\",\"image_input\":[\"https://static.aiquickdraw.com/tools/example/1772164675129_TZfXY2Sn.png\"],\"aspect_ratio\":\"auto\",\"resolution\":\"1K\",\"output_format\":\"jpg\"}}",
        "resultJson": "{\"resultUrls\":[\"https://example.com/generated-image.jpg\"]}",
        "state": "success",
        "taskId": "e989621f54392584b05867f87b160672",
        "failCode": null,
        "failMsg": null,
    },
    "msg": "Playground task completed successfully."
}
```

### 失败回调示例

```json
{
    "code": 501,
    "data": {
        "completeTime": 1755597081000,
        "costTime": 0,
        "createTime": 1755596341000,
        "failCode": "500",
        "failMsg": "Internal server error",
        "model": "nano-banana-2",
        "param": "{\"callBackUrl\":\"https://your-domain.com/api/callback\",\"model\":\"nano-banana-2\",\"input\":{\"prompt\":\"translation of all the text to Hindi.\",\"image_input\":[\"https://static.aiquickdraw.com/tools/example/1772164675129_TZfXY2Sn.png\"],\"aspect_ratio\":\"auto\",\"resolution\":\"1K\",\"output_format\":\"jpg\"}}",
        "state": "fail",
        "taskId": "bd3a37c523149e4adf45a3ddb5faf1a8",
        "resultJson": null,
    },
    "msg": "Playground task failed."
}
```

### 重要说明

- 回调内容结构与查询任务 API 响应相同
- `param` 字段包含完整的创建任务请求参数，而不仅仅是 input 部分
- 如果未提供 `callBackUrl`，则不会发送回调通知

---

## 文件上传说明

### image_input 参数

- 支持的文件类型: `image/jpeg`, `image/png`, `image/webp`
- 最大文件大小: 30.0MB
- 最多支持: 14 张图像
- 需要提供已上传文件的 URL

---

## 模型特性

### 核心功能
- **4K 输出支持**: 商业级 4K 高画质输出
- **超宽画幅**: 支持 4:1、1:4 和 8:1 等超宽画幅比例
- **极速生成**: Flash 级别的生成速度，Pro 级的视觉质量
- **文本渲染**: 高保真文本渲染，支持多语言
- **角色一致性**: 处理多角色或多物体时保持极佳的主体一致性

### 适用场景
- 不可能的自拍创作
- 照片合成
- 照片转手办风格
- 百变造型尝试

---

## 使用流程

1. **在 Kie AI Playground 免费体验** - 新用户将获赠免费额度
2. **获取 API Key 并查阅开发文档**
3. **发起首次 API 调用** - 通过"文生图"或"图像编辑"工作流

---

## 相关链接

- API 市场: https://kie.ai/market
- 定价: https://kie.ai/pricing
- API 密钥管理: https://kie.ai/zh-CN/api-key
- 入门指南: https://kie.ai/getting-started
- 模型页面: https://kie.ai/zh-CN/nano-banana-2
