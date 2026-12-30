# Chen Gong · 个人主页

[打开网站](https://physchen0627.github.io/) · [修改个人资料](./site/pages/home.md) · [查看部署记录](https://github.com/Physchen0627/Physchen0627.github.io/actions)

**日常维护只需打开 [site](./site/) 文件夹。** [pages](./site/pages/) 放页面和文章，[images](./site/images/) 放照片，[assets](./site/assets/) 放脚本和站点资源，[_theme](./site/_theme/) 放布局、样式和插件。两个网站图标直接放在 `site/` 下，浏览器仍从网站根地址读取。

## 日常更新

| 想修改的内容 | 打开这里 | 编辑提示 |
| --- | --- | --- |
| 姓名、身份、学校、地点、邮箱和个人链接 | [home.md](./site/pages/home.md) | 修改开头 `profile` 里的值，保留缩进。Google Scholar 留空时显示占位符。 |
| 首页简介和研究兴趣 | [home.md](./site/pages/home.md) | 编辑第二条 `---` 下面的正文。第一句自动引用身份和学校。 |
| 头像 | [headshot.jpg](./site/images/headshot.jpg) | 可以直接替换同名图片。若文件名变了，同时修改 `profile.photo`。 |
| 简历、论文、研究方向 | [CV](./site/pages/academic/cv.md) · [Publications](./site/pages/academic/publications.md) · [Research](./site/pages/academic/research.md) | 三个页面都在 [academic](./site/pages/academic/) 中。 |
| 课程和博客 | [博客目录](./site/pages/blogs/blogs.md) · [课程文章](./site/pages/blogs/_posts/) | [高等量子力学](./site/pages/blogs/_posts/2026-10-10-advanced-quantum-mechanics.md) 是现有课程示例。博客目录会自动列出标记为 `coursework: true` 的文章。 |
| 相册目录和图文 | [相册目录](./site/pages/gallery/gallery.md) · [A Normal Day](./site/pages/gallery/a-normal-day.md) · [Japan 2026](./site/pages/gallery/japan-2026.md) | 新相册的 Markdown 文件放在 [gallery](./site/pages/gallery/)，并在相册目录中加上链接。 |
| 相册照片 | [A Normal Day 照片](./site/images/gallery/anormalday/) · [日本旅行照片](./site/images/gallery/japan-2026/) | 每个相册在 [images/gallery](./site/images/gallery/) 下使用独立文件夹。 |
| 参考文献 | [BibTeX 文献库](./site/pages/academic/_bibliography/ref.bib) · [引用格式](./site/pages/academic/_bibliography/citesty.csl) | 当前论文页使用手写内容。只有页面加入 `{% bibliography %}` 后，才会自动列出文献。 |

移动已有页面时，保留文件开头的 `permalink`，原来的访问地址和书签就能继续使用。

## 外观和网站功能

| 用途 | 文件或文件夹 |
| --- | --- |
| 导航顺序、主题色、站点地址 | [站点配置](./_config.yml) |
| 页面布局和共用组件 | [页面布局](./site/_theme/layouts/) · [导航栏](./site/_theme/includes/header.html) · [页脚](./site/_theme/includes/footer.html) · [网页头部](./site/_theme/includes/head.html) |
| 首页排版和 Bloch 球 | [首页模板](./site/_theme/layouts/homelay.html) · [首页样式](./site/_theme/sass/layouts/_home.scss) · [球体图形](./site/_theme/includes/bloch-sphere.html) · [交互逻辑](./site/assets/js/bloch-sphere.js) |
| 网站图标 | [SVG](./site/favicon.svg) · [ICO](./site/favicon.ico) |
| 全站样式 | [样式入口](./site/assets/main.scss) · [颜色和字号](./site/_theme/sass/base/_variables.scss) · [组件](./site/_theme/sass/components/) · [布局](./site/_theme/sass/layouts/) |
| 浏览器脚本 | [自有脚本](./site/assets/js/) · [第三方文件](./site/assets/vendor/) |
| 订阅、爬虫规则和站内搜索 | [RSS](./site/assets/meta/feed.xml) · [robots.txt](./site/assets/meta/robots.txt) · [搜索索引](./site/assets/meta/search.json) |
| 自动处理 | [全站个人资料](./site/_theme/plugins/home_profile.rb) · [课程信息](./site/_theme/plugins/coursework_metadata.rb) · [GitHub Pages 部署](./.github/workflows/deploy.yml) |

## 根目录

根目录保留 [站点配置](./_config.yml)、[Ruby 依赖](./Gemfile)、[脚本构建配置](./package.json)、[自动部署](./.github/workflows/deploy.yml)、[忽略规则](./.gitignore) 和 [许可证](./LICENSE)。部署时，Jekyll 从 `site/` 读取网站源文件。

## 预览和发布

在仓库根目录执行 `bundle install` 安装 [网站依赖](./Gemfile)，再执行 `bundle exec jekyll serve`，打开 [本地预览](http://localhost:4000/)。修改 `_config.yml` 或 [插件](./site/_theme/plugins/) 后需要重启预览。

修改 [site.js](./site/assets/js/site.js) 后，在根目录执行 `npm install` 和 `npm run build`，更新网页实际加载的 `site.min.js`。修改 Markdown、照片或 Bloch 球脚本无需执行这一步。

提交并推送到 `source` 分支会触发公开网站的自动部署。整理目录后首次提交时，请同时包含旧路径的删除和新路径的文件。

## 模板来源

基于 [Academic Website Template](https://github.com/sbryngelson/academic-website-template)，部分设计源自 [Allen Lab](https://www.allanlab.org/)。参见 [许可证](./LICENSE)。
