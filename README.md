# 港艺奢护｜海雅缤纷城店 - 客户反馈征集页

一个优雅的客户反馈征集页面，专为奢侈品修复养护店铺设计。

## 功能特点

- 🎨 奢侈品官网极简风格设计
- 📱 移动端优先适配，微信内流畅体验
- 🏷️ 多标签反馈选择
- 🔒 支持匿名/微信同名两种提交方式
- ✉️ 提交后自动发送邮件通知店主

## 项目结构

```
feedback-page/
├── api/
│   └── submit.js          # Serverless Function (发送邮件)
├── public/
│   └── index.html         # 前端页面
├── package.json
├── vercel.json            # Vercel 配置
└── README.md              # 部署说明
```

## 部署步骤

### 1. 注册 Vercel 账号

访问 [vercel.com](https://vercel.com) 注册账号（推荐使用 GitHub 账号登录）。

### 2. 安装 Vercel CLI（可选）

如果你希望通过命令行部署：

```bash
npm install -g vercel
vercel login
```

### 3. 配置环境变量

在 Vercel Dashboard 中配置以下环境变量：

1. 登录 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击你的项目 → Settings → Environment Variables
3. 添加以下变量：

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `RESEND_API_KEY` | Resend 邮件 API Key | `re_xxxxxxxxxxxx` |
| `NOTIFICATION_EMAIL` | 接收通知的邮箱地址 | `店主QQ邮箱@qq.com` |
| `EMAIL_FROM` | 发件人邮箱（可选） | `feedback@gangyi.app` |

#### 获取 Resend API Key

1. 访问 [resend.com](https://resend.com) 注册账号
2. 登录后进入 Dashboard
3. 点击 "API Keys" → "Create API Key"
4. 复制生成的 Key（格式：`re_xxxxxx`）

> 💡 Resend 免费额度：每天 100 封邮件，足够小型店铺使用

### 4. 部署方式

#### 方式一：通过 GitHub 部署（推荐）

1. 将项目文件上传到 GitHub 仓库
2. 在 Vercel Dashboard 点击 "Import Project"
3. 选择你的 GitHub 仓库
4. 配置环境变量（见上一步）
5. 点击 "Deploy"

#### 方式二：通过 Vercel CLI 部署

```bash
# 进入项目目录
cd feedback-page

# 登录（如果未登录）
vercel login

# 部署到预览环境
vercel

# 部署到生产环境
vercel --prod

# 部署时设置环境变量
vercel env add RESEND_API_KEY
vercel env add NOTIFICATION_EMAIL
```

### 5. 访问你的网站

部署成功后，Vercel 会提供一个域名，格式如：
- 生产环境：`https://your-project.vercel.app`
- 预览环境：`https://your-project-xxx.vercel.app`

## 微信中使用

### 方案一：直接分享链接

将生成的 URL 分享到客户微信，客户点击即可打开反馈页面。

### 方案二：生成二维码（推荐用于门店展示）

1. 访问 [草料二维码](https://cli.im) 或 [QR Code Generator](https://www.qrcode monkey.com)
2. 输入你的反馈页面 URL
3. 生成二维码并打印放置在门店

### 注意事项

- 微信内打开可能会提示"非微信官方网页"，这是正常现象
- 建议在页面底部或宣传物料上注明"点击链接填写反馈"

## 自定义修改

### 修改店铺名称

编辑 `public/index.html`，找到以下内容并修改：

```html
<h1 class="shop-name">港艺奢护<span>｜</span>海雅缤纷城店</h1>
```

### 修改标签选项

编辑 `public/index.html`，找到标签容器，添加或修改按钮：

```html
<div class="tags-container" id="tagsContainer">
  <button type="button" class="tag" data-value="新的标签">新的标签</button>
  ...
</div>
```

### 修改引导文字

编辑 `public/index.html`，找到引导文字区域并修改：

```html
<p class="intro-text">你的新引导文字...</p>
```

### 修改邮件模板

编辑 `api/submit.js` 中的 `htmlContent` 变量，自定义邮件样式和内容。

## 常见问题

### Q: 邮件发送失败怎么办？

1. 检查 `RESEND_API_KEY` 是否正确配置
2. 检查 `NOTIFICATION_EMAIL` 是否正确
3. 查看 Vercel 函数日志排查具体错误

### Q: 如何添加更多标签？

在 `public/index.html` 的标签容器中添加新的 `<button>` 元素即可。

### Q: 能不使用 Resend 吗？

可以。你可以使用 nodemailer + SMTP 替代。请参考 [nodemailer 官方文档](https://nodemailer.com/smtp/)。

### Q: 邮件被拦截/进入垃圾箱？

1. 建议使用企业邮箱作为通知邮箱
2. 避免邮件内容包含敏感词汇
3. Resend 的邮件送达率较高，如有问题可检查垃圾箱

## 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **后端**: Vercel Serverless Functions (Node.js)
- **邮件服务**: Resend
- **部署**: Vercel

## License

MIT License
