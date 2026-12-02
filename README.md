# 潮厂直连 · 潮汕源头厂家直供网

面向采购商的 B2B 源头工厂网站。当前版本为**静态站点原型**，由 Ardot 设计稿 1:1 还原生成。

> **代码为源头**：本仓库的 `index.html` 是唯一的迭代基线。Ardot 画布设计稿仅作视觉参考，归档于 `docs/design-reference/`。功能开发、视觉调整都直接改代码，不再从设计稿重新生成，避免双向覆盖。

## 快速开始

无需构建工具，双击 `index.html` 即可打开；或起一个本地服务：

```bash
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 目录结构

```
.
├── index.html                  # 三页应用（首页 / 搜索结果 / 工厂详情）
├── assets/
│   ├── images/                 # 工厂、产品占位图（后续替换真实实拍）
│   └── svg/                    # 从设计稿导出的图标
├── docs/
│   ├── design-reference/       # 三页设计稿截图（视觉基准）
│   ├── GIT_SETUP.md            # 环境与 GitHub 配置
│   └── WORKFLOW.md             # 多人协作流程与规范
└── .github/
    └── PULL_REQUEST_TEMPLATE.md
```

## 三页导航

- 页 1：首页 — AI 搜索入口、产业带分类、验厂工厂、热销产品、SEO 能力说明
- 页 2：搜索结果 — AI 语义解析、筛选、工厂结果列表
- 页 3：工厂详情 — 工厂档案、图库、产品、资质、JSON-LD 结构化标注

页面内点击导航或按键盘 `1 / 2 / 3` 切换。

## 协作

新成员请先阅读 [docs/GIT_SETUP.md](docs/GIT_SETUP.md) 配置环境，再按 [docs/WORKFLOW.md](docs/WORKFLOW.md) 参与开发。**不要直接向 `main` 提交**。
