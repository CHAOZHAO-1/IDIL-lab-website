# 东北大学工业数据智能实验室网站（IDIL）

本项目为纯静态网站，可直接部署到 GitHub Pages，无需安装构建工具。

## 本地预览

使用 VS Code 的 Live Server 打开 `index.html`，或在项目目录运行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 部署到 GitHub Pages

1. 将本目录中的全部文件上传到 GitHub 仓库根目录，确保 `index.html` 位于根目录。
2. 进入仓库 Settings → Pages。
3. Source 选择 Deploy from a branch，Branch 选择 `main`，目录选择 `/(root)`，保存。
4. 等待 GitHub Pages 完成部署。

## 正式发布前请检查

- 将 `CNAME` 文件中的占位域名替换为真实域名；暂不绑定独立域名时删除 `CNAME` 文件。
- 将联系页面、招生页面中的占位邮箱替换为课题组官方邮箱。
- 核对论文正式题目、作者、期刊卷期、文章编号和 DOI。
- 补充经本人确认的团队成员简介与照片。
- 核实数据集许可协议、引用方式及公开范围。

## 网站栏目

首页、研究方向、学术论文、科研项目、数据与代码、团队成员、实验室动态、加入我们、联系我们。
