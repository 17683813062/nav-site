/* 简导航 · 站点数据
   每个站点: { name, url, desc, tags:[...], icon(emoji), color(主题色) }
   分类: { id, name, emoji, color, desc, sites:[...] }
*/

const CATEGORIES = [
  {
    id: "ai",
    name: "AI 工具",
    emoji: "🧠",
    color: "#7c3aed",
    desc: "写作、绘画、编程与效率，一站直达主流 AI 应用",
    sites: [
      { name: "ChatGPT", url: "https://chat.openai.com", desc: "OpenAI 官方对话助手，通用能力最强的 AI 之一", tags: ["对话", "写作", "编程"], icon: "💬", color: "#10a37f" },
      { name: "Claude", url: "https://claude.ai", desc: "Anthropic 出品，擅长长文本理解与深度写作", tags: ["对话", "长文本"], icon: "✳️", color: "#d97757" },
      { name: "Gemini", url: "https://gemini.google.com", desc: "Google 多模态 AI，文本图像语音全能处理", tags: ["对话", "多模态"], icon: "✨", color: "#4285f4" },
      { name: "DeepSeek", url: "https://chat.deepseek.com", desc: "国产开源大模型，推理与代码能力出色", tags: ["对话", "编程", "国产"], icon: "🐋", color: "#4d6bfe" },
      { name: "通义千问", url: "https://tongyi.aliyun.com", desc: "阿里云大模型，中文理解与多轮对话流畅", tags: ["对话", "国产"], icon: "🔵", color: "#615ced" },
      { name: "豆包", url: "https://www.doubao.com", desc: "字节跳动 AI 助手，响应快、功能丰富", tags: ["对话", "国产"], icon: "🫘", color: "#4f46e5" },
      { name: "Kimi", url: "https://kimi.moonshot.cn", desc: "月之暗面出品，超长上下文文档阅读利器", tags: ["长文本", "阅读", "国产"], icon: "🌙", color: "#1f2937" },
      { name: "文心一言", url: "https://yiyan.baidu.com", desc: "百度大模型，中文创作与知识问答", tags: ["对话", "国产"], icon: "📘", color: "#2932e1" },
      { name: "Midjourney", url: "https://www.midjourney.com", desc: "顶级 AI 绘画工具，艺术质感出众", tags: ["绘画", "图像"], icon: "🎨", color: "#111827" },
      { name: "即梦 AI", url: "https://jimeng.jianying.com", desc: "字节旗下 AI 创作平台，图片视频一键生成", tags: ["绘画", "视频", "国产"], icon: "🎬", color: "#ec4899" },
      { name: "可灵 AI", url: "https://klingai.kuaishou.com", desc: "快手 AI 视频生成，动态表现力强", tags: ["视频", "国产"], icon: "🎞️", color: "#ff6600" },
      { name: "秘塔 AI 搜索", url: "https://metaso.cn", desc: "无广告 AI 搜索引擎，结构化呈现答案与来源", tags: ["搜索", "国产"], icon: "🔎", color: "#2563eb" },
      { name: "Cursor", url: "https://www.cursor.com", desc: "AI 原生代码编辑器，程序员效率神器", tags: ["编程", "编辑器"], icon: "⌨️", color: "#111827" },
      { name: "GitHub Copilot", url: "https://github.com/features/copilot", desc: "代码补全与生成助手，嵌入主流编辑器", tags: ["编程", "代码"], icon: "🤖", color: "#24292f" },
      { name: "Gamma", url: "https://gamma.app", desc: "AI 一键生成演示文稿与文档，排版精美", tags: ["PPT", "办公"], icon: "📊", color: "#7c3aed" },
      { name: "Suno", url: "https://suno.com", desc: "AI 音乐生成，输入歌词即可创作歌曲", tags: ["音乐", "创作"], icon: "🎵", color: "#000000" }
    ]
  },
  {
    id: "learn",
    name: "学习成长",
    emoji: "📚",
    color: "#0ea5e9",
    desc: "从公开课到电子书，一站直达优质学习资源",
    sites: [
      { name: "中国大学 MOOC", url: "https://www.icourse163.org", desc: "国内高校慕课平台，名校课程免费学", tags: ["慕课", "高校"], icon: "🎓", color: "#d92323" },
      { name: "学堂在线", url: "https://www.xuetangx.com", desc: "清华大学发起的在线学习平台", tags: ["慕课", "高校"], icon: "🏫", color: "#1e7f6d" },
      { name: "Coursera", url: "https://www.coursera.org", desc: "全球名校课程，可获得认证证书", tags: ["慕课", "国外"], icon: "🌍", color: "#0056d2" },
      { name: "可汗学院", url: "https://www.khanacademy.org", desc: "免费高质量课程，从数学到编程", tags: ["免费", "国外"], icon: "📐", color: "#14bf96" },
      { name: "慕课网", url: "https://www.imooc.com", desc: "程序员在线学习平台，实战课程丰富", tags: ["编程", "视频"], icon: "💻", color: "#ff5a5f" },
      { name: "牛客网", url: "https://www.nowcoder.com", desc: "求职刷题、面试经验与技术社区", tags: ["刷题", "求职"], icon: "🐂", color: "#26a1ab" },
      { name: "LeetCode", url: "https://leetcode.cn", desc: "算法刷题与面试准备必备平台", tags: ["算法", "刷题"], icon: "🧩", color: "#f89f1b" },
      { name: "少数派", url: "https://sspai.com", desc: "高质量数字生活与效率工具指南", tags: ["效率", "社区"], icon: "📖", color: "#e8553f" },
      { name: "知乎", url: "https://www.zhihu.com", desc: "中文知识问答社区，经验与见解汇聚地", tags: ["问答", "社区"], icon: "🧠", color: "#0066ff" },
      { name: "微信读书", url: "https://weread.qq.com", desc: "海量正版电子书，社交化阅读体验", tags: ["阅读", "电子书"], icon: "📗", color: "#1aad19" },
      { name: "豆瓣读书", url: "https://book.douban.com", desc: "图书信息、评分与读书笔记社区", tags: ["阅读", "评分"], icon: "📕", color: "#2e963f" },
      { name: "arXiv", url: "https://arxiv.org", desc: "开放获取的学术论文预印本平台", tags: ["论文", "学术"], icon: "📄", color: "#b31b1b" },
      { name: "Google 学术", url: "https://scholar.google.com", desc: "学术文献检索与引用追踪", tags: ["论文", "学术"], icon: "🎓", color: "#4285f4" },
      { name: "中国大学 MOOC · 考研", url: "https://www.chsi.com.cn", desc: "学信网，学历学籍查询与考研信息", tags: ["考研", "官方"], icon: "🎓", color: "#1a73b8" }
    ]
  },
  {
    id: "design",
    name: "设计素材",
    emoji: "🎨",
    color: "#ec4899",
    desc: "免费商用图库、配色字体与灵感社区",
    sites: [
      { name: "Dribbble", url: "https://dribbble.com", desc: "全球设计师作品社区，灵感之源", tags: ["灵感", "社区"], icon: "🏀", color: "#ea4c89" },
      { name: "Behance", url: "https://www.behance.net", desc: "Adobe 旗下创意作品展示平台", tags: ["灵感", "作品"], icon: "🅱️", color: "#1769ff" },
      { name: "Figma", url: "https://www.figma.com", desc: "在线协作 UI 设计工具，行业标配", tags: ["UI", "工具"], icon: "🎯", color: "#f24e1e" },
      { name: "站酷 ZCOOL", url: "https://www.zcool.com.cn", desc: "中文设计师互动平台，作品与灵感汇聚", tags: ["灵感", "社区", "国产"], icon: "🔥", color: "#ff6a00" },
      { name: "花瓣网", url: "https://huaban.com", desc: "采集灵感图片，做你的设计素材库", tags: ["灵感", "采集"], icon: "🌸", color: "#ff4f7b" },
      { name: "Unsplash", url: "https://unsplash.com", desc: "高质量免费可商用图片库", tags: ["图片", "免费商用"], icon: "📷", color: "#111827" },
      { name: "Pexels", url: "https://www.pexels.com", desc: "免费可商用图片与视频素材", tags: ["图片", "视频", "免费"], icon: "🖼️", color: "#05a6a0" },
      { name: "Pixabay", url: "https://pixabay.com", desc: "百万级免费图片、插画与视频", tags: ["图片", "免费"], icon: "🏞️", color: "#4caf50" },
      { name: "iconfont", url: "https://www.iconfont.cn", desc: "阿里巴巴矢量图标库，海量图标免费用", tags: ["图标", "免费", "国产"], icon: "🔣", color: "#ff6600" },
      { name: "Font Awesome", url: "https://fontawesome.com", desc: "最流行的图标字体库，开发设计皆宜", tags: ["图标", "字体"], icon: "🌐", color: "#339af0" },
      { name: "Google Fonts", url: "https://fonts.google.com", desc: "免费开源字体库，中文西文全覆盖", tags: ["字体", "免费"], icon: "🔤", color: "#4285f4" },
      { name: "Canva 可画", url: "https://www.canva.cn", desc: "在线设计平台，海报封面模板丰富", tags: ["设计", "模板"], icon: "🖌️", color: "#00c4cc" },
      { name: "Coolors", url: "https://coolors.co", desc: "快速生成配色的在线工具", tags: ["配色", "工具"], icon: "🎨", color: "#6c5ce7" },
      { name: "Color Hunt", url: "https://colorhunt.co", desc: "精选配色方案，一键复制色值", tags: ["配色", "灵感"], icon: "🌈", color: "#e17055" }
    ]
  },
  {
    id: "dev",
    name: "开发编程",
    emoji: "💻",
    color: "#22c55e",
    desc: "技术文档、在线编辑器与部署平台一站打通",
    sites: [
      { name: "GitHub", url: "https://github.com", desc: "全球最大代码托管与协作平台", tags: ["代码", "协作"], icon: "🐙", color: "#24292f" },
      { name: "Stack Overflow", url: "https://stackoverflow.com", desc: "程序员问答社区，问题几乎都有答案", tags: ["问答", "社区"], icon: "📚", color: "#f48024" },
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/zh-CN", desc: "Web 技术权威文档，前端必备", tags: ["文档", "前端"], icon: "📖", color: "#000000" },
      { name: "npm", url: "https://www.npmjs.com", desc: "Node.js 包管理与依赖仓库", tags: ["包管理", "前端"], icon: "📦", color: "#cb3837" },
      { name: "Docker Hub", url: "https://hub.docker.com", desc: "容器镜像仓库与云原生资源", tags: ["容器", "运维"], icon: "🐳", color: "#2496ed" },
      { name: "Vercel", url: "https://vercel.com", desc: "前端项目部署平台，极简 CI/CD", tags: ["部署", "前端"], icon: "▲", color: "#000000" },
      { name: "Netlify", url: "https://www.netlify.com", desc: "静态站点托管与无服务器函数", tags: ["部署", "静态"], icon: "🌐", color: "#00ad9f" },
      { name: "Cloudflare", url: "https://dash.cloudflare.com", desc: "CDN、DNS 与边缘计算服务", tags: ["CDN", "运维"], icon: "☁️", color: "#f6821f" },
      { name: "Replit", url: "https://replit.com", desc: "在线 IDE，浏览器里写代码即运行", tags: ["编辑器", "在线"], icon: "💻", color: "#f26207" },
      { name: "CodeSandbox", url: "https://codesandbox.io", desc: "在线前端项目协作与沙盒环境", tags: ["编辑器", "前端"], icon: "📦", color: "#111827" },
      { name: "Regex101", url: "https://regex101.com", desc: "正则表达式在线测试与调试", tags: ["正则", "工具"], icon: "🔧", color: "#3a3a3a" },
      { name: "JSON.cn", url: "https://www.json.cn", desc: "JSON 在线解析、格式化与校验", tags: ["JSON", "工具"], icon: "{}", color: "#4b5563" },
      { name: "Postman", url: "https://www.postman.com", desc: "API 接口调试与协作平台", tags: ["API", "工具"], icon: "🚀", color: "#ff6c37" },
      { name: "Can I Use", url: "https://caniuse.com", desc: "查询浏览器对前端特性的兼容性", tags: ["兼容性", "前端"], icon: "🌐", color: "#2b8cbe" },
      { name: "掘金", url: "https://juejin.cn", desc: "中文技术社区，优质开发文章", tags: ["社区", "文章", "国产"], icon: "💎", color: "#1e80ff" },
      { name: "阮一峰的网络日志", url: "https://www.ruanyifeng.com/blog", desc: "经典技术博客，浅显易懂的系列教程", tags: ["博客", "教程"], icon: "✍️", color: "#2f6f9f" }
    ]
  },
  {
    id: "office",
    name: "效率办公",
    emoji: "🗂️",
    color: "#f59e0b",
    desc: "笔记、协作与文档工具，让工作更轻松",
    sites: [
      { name: "Notion", url: "https://www.notion.so", desc: "全能笔记与知识库，文档协作一体", tags: ["笔记", "协作"], icon: "📝", color: "#111827" },
      { name: "Obsidian", url: "https://obsidian.md", desc: "本地优先的双链笔记与知识管理", tags: ["笔记", "知识库"], icon: "💎", color: "#7c3aed" },
      { name: "飞书", url: "https://www.feishu.cn", desc: "字节旗下企业协作平台，文档即时通讯一体", tags: ["协作", "办公", "国产"], icon: "🪶", color: "#3370ff" },
      { name: "钉钉", url: "https://www.dingtalk.com", desc: "阿里巴巴企业沟通与协同办公平台", tags: ["协作", "办公", "国产"], icon: "📌", color: "#3296fa" },
      { name: "腾讯文档", url: "https://docs.qq.com", desc: "在线协作文档，多人实时编辑", tags: ["文档", "协作", "国产"], icon: "📄", color: "#2b7fff" },
      { name: "语雀", url: "https://www.yuque.com", desc: "蚂蚁集团出品的知识创作与协作平台", tags: ["知识库", "文档", "国产"], icon: "🦉", color: "#25b4f3" },
      { name: "幕布", url: "https://mubu.com", desc: "大纲笔记与思维导图工具", tags: ["笔记", "思维导图"], icon: "🧠", color: "#f5a623" },
      { name: "Excalidraw", url: "https://excalidraw.com", desc: "手绘风格的在线白板与流程图工具", tags: ["白板", "绘图"], icon: "✏️", color: "#6965db" },
      { name: "ProcessOn", url: "https://www.processon.com", desc: "在线流程图、思维导图协作平台", tags: ["流程图", "国产"], icon: "🔀", color: "#2f7de1" },
      { name: "滴答清单", url: "https://dida365.com", desc: "任务管理与待办清单，规划每一天", tags: ["待办", "效率"], icon: "✅", color: "#ff5a5f" },
      { name: "腾讯会议", url: "https://meeting.tencent.com", desc: "高清视频会议与远程协作", tags: ["会议", "国产"], icon: "📹", color: "#2b7fff" },
      { name: "Google Workspace", url: "https://workspace.google.com", desc: "Gmail、文档、表格等办公套件", tags: ["办公", "国外"], icon: "📧", color: "#4285f4" }
    ]
  },
  {
    id: "media",
    name: "影音娱乐",
    emoji: "🎬",
    color: "#ef4444",
    desc: "正版影视、音乐、播客与游戏社区入口",
    sites: [
      { name: "哔哩哔哩", url: "https://www.bilibili.com", desc: "弹幕视频社区，学习娱乐两不误", tags: ["视频", "社区", "国产"], icon: "📺", color: "#fb7299" },
      { name: "腾讯视频", url: "https://v.qq.com", desc: "正版影视剧与综艺平台", tags: ["视频", "影视"], icon: "🎬", color: "#ff5a2c" },
      { name: "爱奇艺", url: "https://www.iqiyi.com", desc: "在线视频平台，剧集综艺丰富", tags: ["视频", "影视"], icon: "🎞️", color: "#00be06" },
      { name: "优酷", url: "https://www.youku.com", desc: "阿里旗下视频平台", tags: ["视频", "影视"], icon: "▶️", color: "#2489e6" },
      { name: "网易云音乐", url: "https://music.163.com", desc: "音乐社区，歌单与评论有温度", tags: ["音乐", "社区"], icon: "🎵", color: "#e60026" },
      { name: "QQ 音乐", url: "https://y.qq.com", desc: "海量正版音乐与无损音质", tags: ["音乐"], icon: "🎧", color: "#31c27c" },
      { name: "Spotify", url: "https://open.spotify.com", desc: "全球音乐流媒体平台", tags: ["音乐", "国外"], icon: "🟢", color: "#1db954" },
      { name: "YouTube", url: "https://www.youtube.com", desc: "全球最大视频分享平台", tags: ["视频", "国外"], icon: "▶️", color: "#ff0000" },
      { name: "豆瓣电影", url: "https://movie.douban.com", desc: "电影评分、影评与片单推荐", tags: ["电影", "评分"], icon: "🎥", color: "#2e963f" },
      { name: "小宇宙", url: "https://www.xiaoyuzhoufm.com", desc: "中文播客社区，发现优质节目", tags: ["播客", "音频"], icon: "🎙️", color: "#f6a623" },
      { name: "Steam", url: "https://store.steampowered.com", desc: "全球最大 PC 游戏平台", tags: ["游戏", "国外"], icon: "🎮", color: "#1b2838" },
      { name: "Epic Games", url: "https://store.epicgames.com", desc: "游戏商店，定期免费送游戏", tags: ["游戏", "国外"], icon: "🎮", color: "#111827" }
    ]
  },
  {
    id: "life",
    name: "生活服务",
    emoji: "🛒",
    color: "#f97316",
    desc: "购物、出行、地图与本地生活一站式入口",
    sites: [
      { name: "淘宝", url: "https://www.taobao.com", desc: "综合性网购平台，万物皆可淘", tags: ["购物", "电商"], icon: "🛒", color: "#ff5000" },
      { name: "京东", url: "https://www.jd.com", desc: "自营电商，数码家电配送快", tags: ["购物", "电商"], icon: "🐶", color: "#e1251b" },
      { name: "拼多多", url: "https://www.pinduoduo.com", desc: "社交拼团购物，价格实惠", tags: ["购物", "电商"], icon: "🧧", color: "#e02e24" },
      { name: "美团", url: "https://www.meituan.com", desc: "外卖、到店与本地生活服务", tags: ["外卖", "生活"], icon: "🛵", color: "#ffd100" },
      { name: "大众点评", url: "https://www.dianping.com", desc: "本地商户评价与美食推荐", tags: ["生活", "点评"], icon: "⭐", color: "#ff6333" },
      { name: "高德地图", url: "https://www.amap.com", desc: "导航出行与地点搜索", tags: ["地图", "出行"], icon: "🗺️", color: "#00a0e9" },
      { name: "12306", url: "https://www.12306.cn", desc: "中国铁路官方购票平台", tags: ["出行", "官方"], icon: "🚄", color: "#1a73b8" },
      { name: "携程", url: "https://www.ctrip.com", desc: "机票酒店旅游预订平台", tags: ["旅行", "出行"], icon: "✈️", color: "#2577e3" },
      { name: "小红书", url: "https://www.xiaohongshu.com", desc: "生活方式分享与种草社区", tags: ["社区", "生活"], icon: "📕", color: "#ff2442" },
      { name: "微博", url: "https://weibo.com", desc: "实时热点与社交媒体平台", tags: ["社交", "热点"], icon: "🌐", color: "#e6162d" },
      { name: "闲鱼", url: "https://www.goofish.com", desc: "二手交易平台，闲置好物流转", tags: ["二手", "购物"], icon: "🐟", color: "#ffb800" },
      { name: "天气网", url: "https://www.weather.com.cn", desc: "中国天气网，权威天气预报", tags: ["天气", "生活"], icon: "☀️", color: "#3b9ae1" }
    ]
  },
  {
    id: "webmaster",
    name: "站长资源",
    emoji: "🛠️",
    color: "#6366f1",
    desc: "建站、SEO、统计与云服务的开发者清单",
    sites: [
      { name: "百度统计", url: "https://tongji.baidu.com", desc: "网站流量统计与数据分析", tags: ["统计", "SEO"], icon: "📊", color: "#2932e1" },
      { name: "Google Search Console", url: "https://search.google.com/search-console", desc: "Google 搜索表现与索引管理", tags: ["SEO", "国外"], icon: "🔍", color: "#4285f4" },
      { name: "PageSpeed Insights", url: "https://pagespeed.web.dev", desc: "网页性能检测与优化建议", tags: ["性能", "工具"], icon: "⚡", color: "#34a853" },
      { name: "站长工具", url: "https://tool.chinaz.com", desc: "SEO 查询、域名与 IP 工具集合", tags: ["SEO", "工具"], icon: "🔧", color: "#1e88e5" },
      { name: "阿里云", url: "https://www.aliyun.com", desc: "云计算、域名与云服务提供商", tags: ["云服务", "国产"], icon: "☁️", color: "#ff6a00" },
      { name: "腾讯云", url: "https://cloud.tencent.com", desc: "云服务器、存储与 AI 云服务", tags: ["云服务", "国产"], icon: "☁️", color: "#006eff" },
      { name: "腾讯云函数", url: "https://console.cloud.tencent.com/scf", desc: "无服务器函数计算服务", tags: ["Serverless", "国产"], icon: "⚡", color: "#0066ff" },
      { name: "七牛云", url: "https://www.qiniu.com", desc: "对象存储与 CDN 服务", tags: ["存储", "CDN"], icon: "📦", color: "#00a4ff" },
      { name: "又拍云", url: "https://www.upyun.com", desc: "CDN、云存储与云处理服务", tags: ["CDN", "存储"], icon: "📸", color: "#e60012" },
      { name: "GitHub Pages", url: "https://pages.github.com", desc: "免费静态网站托管，个人站点首选", tags: ["部署", "静态"], icon: "📄", color: "#24292f" },
      { name: "GTmetrix", url: "https://gtmetrix.com", desc: "网站性能分析与加载测速", tags: ["性能", "工具"], icon: "📈", color: "#f0602d" },
      { name: "ICP 备案查询", url: "https://beian.miit.gov.cn", desc: "工信部网站备案信息查询", tags: ["备案", "官方"], icon: "📋", color: "#1a73b8" }
    ]
  }
];

const COLLECTIONS = [
  { title: "AI 工具精选集", desc: "收录主流 AI 写作、绘画与效率工具，标注免费额度，打开即用。", category: "ai", emoji: "🧠", color: "#7c3aed", tag: "320 个站点" },
  { title: "学习考试资源库", desc: "从公开课到电子书，一站直达官方入口，拒绝二次跳转。", category: "learn", emoji: "📚", color: "#0ea5e9", tag: "268 个站点" },
  { title: "设计素材灵感站", desc: "免费商用图库、配色与字体，标注授权范围，可放心使用。", category: "design", emoji: "🎨", color: "#ec4899", tag: "195 个站点" },
  { title: "开发者常用工具箱", desc: "官方文档、在线编辑器与部署平台，一条链路全部打通。", category: "dev", emoji: "💻", color: "#22c55e", tag: "410 个站点" },
  { title: "效率办公合集", desc: "笔记、协作与文档工具，让工作与创作更轻松高效。", category: "office", emoji: "🗂️", color: "#f59e0b", tag: "180 个站点" },
  { title: "影音娱乐聚合", desc: "正版影视、音乐与播客入口，按热度与口碑精心排序。", category: "media", emoji: "🎬", color: "#ef4444", tag: "186 个站点" }
];
