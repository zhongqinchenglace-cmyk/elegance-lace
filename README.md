# Elegance Lace — 蕾丝产品展示网站

## 项目结构

```
lace-website/
├── index.html          # 主页面 — 纯 HTML，含 data-i18n 多语言标记
├── css/
│   └── style.css       # 响应式样式 + RTL（阿拉伯语）支持
├── js/
│   ├── i18n.js         # 5 语种翻译引擎（EN/ZH/AR/FR/RU）
│   ├── gallery.js      # 数据驱动产品画廊
│   └── main.js         # 菜单 / 灯箱 / 动画 / 语言切换器
├── images/
│   ├── water-soluble/  # 水溶蕾丝花边 — 13 页
│   ├── g-lace/         # G-蕾丝面料 — 10 页
│   ├── non-stretch/    # 无弹蕾丝 — 12 页
│   └── elastic/        # 弹力蕾丝 — 54 页
├── _headers            # Cloudflare 缓存策略
├── .gitignore
└── README.md
```

## 多语言支持

右上角语言切换器，支持 5 种语言：

| 代码 | 语言 | 文字方向 |
|------|------|----------|
| EN | English | LTR（左到右） |
| 中文 | 简体中文 | LTR |
| العربية | Arabic | **RTL**（右到左，自动翻转布局） |
| Français | French | LTR |
| Русский | Russian | LTR |

语言选择保存在浏览器 localStorage，刷新后保持。

## Cloudflare Pages 部署

1. 将本项目推送到 GitHub 仓库
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → Workers & Pages → Pages
3. 点击 **Create a project** → **Connect to Git** → 选择你的仓库
4. 构建设置全部留空（纯静态站点，零构建步骤）
5. 部署后自动获得临时域名：`你的项目名.pages.dev`

## 自定义

| 文件 | 占位符 | 替换为 |
|------|--------|--------|
| `index.html` | `your-whatsapp-number` | WhatsApp 号码 |
| `index.html` | `your-page` | Facebook 主页 ID |
| `index.html` | `your-handle` | Instagram 用户名 |
| `index.html` | `info@elegancelace.com` | 公司邮箱 |

## 4 大产品分类

| 分类 | 材质 | 规格 | 款数 |
|------|------|------|------|
| Water‑Soluble Lace Edging | Milk Silk | 0.9–4.6 cm | 45+ |
| G‑Lace Fabric | Nylon/Cotton/Polyester | 145–155 cm | 50+ |
| Non‑Stretch Lace | 100% Nylon | 1.0–3.3 cm | 60+ |
| Elastic Lace | Nylon + Spandex | 1.0–2.5 cm | 110+ |
