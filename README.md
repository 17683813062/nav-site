# 简导航 · 精选优质网站导航

一个简约大气的中文网址导航站，纯静态（HTML + CSS + JS），无需构建，可直接托管在 GitHub Pages。

## 本地预览

在维护好的文件夹里直接打开 `index.html` 即可，或者用任意静态服务器：

```bash
cd nav-site
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 部署到 GitHub Pages

### 方式一：网页界面（最简单）
1. 打开 <https://github.com/new>，新建一个仓库，例如 `nav-site`。
   - 仓库名建议小写字母、数字和连字符。
   - 可勾选 **Add a README file**。
2. 把本文件夹里的全部文件上传到仓库（拖拽上传即可）：
   `index.html`、`style.css`、`app.js`、`data.js`、`.nojekyll`。
3. 进入仓库 **Settings → Pages**。
4. Source 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，点击 Save。
5. 等待几十秒后，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。

### 方式二：命令行推送
```bash
cd nav-site
git init
git add .
git commit -m "init nav site"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```
然后到 **Settings → Pages** 开启 Pages（main / root）。

> 若仓库用于个人主页（`username.github.io`），访问地址是 `https://<你的用户名>.github.io/`，无需带仓库名。

## 自定义站点数据

所有网站都在 `data.js` 的 `CATEGORIES` 数组里，按分类组织。新增一个站点只需往对应分类的 `sites` 数组添加一项：

```js
{ name: "站点名", url: "https://example.com", desc: "一句话简介", tags: ["标签1", "标签2"], icon: "🔗", color: "#6366f1" }
```

新增分类则复制整个分类对象结构（id 需唯一）。页面会自动渲染，无需改动 HTML。

## 功能
- 顶部搜索，支持名称 / 简介 / 标签 / 网址实时过滤，`/` 快捷键聚焦，Esc 清空
- 精选合集卡片，点击直达对应分类
- 分类标签切换 + 网站卡片网格
- 深浅主题切换，记忆偏好并跟随系统
- 响应式布局，适配手机 / 平板 / 桌面
- 站点图标用内联 SVG 生成，完全离线可用，无外部依赖
