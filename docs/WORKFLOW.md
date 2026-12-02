# 多人协作流程与规范

## 分支模型

采用 `main` + 功能分支（GitHub Flow 简化版）：

| 分支 | 用途 | 规则 |
|---|---|---|
| `main` | 可随时上线的稳定版本 | **禁止直接提交**，只接受 PR 合并 |
| `feature/xxx` | 新功能、新页面 | 从 main 切出，完成后提 PR |
| `fix/xxx` | 缺陷修复 | 同上 |
| `docs/xxx` | 文档、SEO 内容 | 同上 |

命名示例：`feature/seo-sitemap`、`fix/mobile-scale`、`docs/faq-content`

## 日常开发流程

```bash
# 1. 同步主干
git checkout main
git pull origin main

# 2. 切分支
git checkout -b feature/你的功能名

# 3. 开发 + 提交（小步提交，一个改动一次提交）
git add <具体文件>
git commit -m "feat: 增加搜索结果筛选"

# 4. 推送分支
git push -u origin feature/你的功能名

# 5. 在 GitHub 上创建 Pull Request → 选 reviewer → 合并后删除分支
```

## 提交信息规范

格式：`<类型>: <简短描述>`，类型包括：

- `feat` 新功能
- `fix` 修复
- `docs` 文档
- `style` 样式调整（不改功能）
- `refactor` 重构
- `seo` SEO 相关改动

例：`seo: 补充工厂详情页结构化数据`

## 关键约定

1. **代码为源头**：视觉调整直接改 `index.html` 对应 CSS，不要从设计稿重新生成覆盖代码。
2. **图片资源**：真实车间/产品实拍替换 `assets/images/` 下的占位图时，保持文件名一致，或同步改 HTML 引用。
3. **PR 检查**：合并前确认三页都能打开、导航可切换、未引入外部依赖。
4. **冲突处理**：`git pull` 出现冲突时，先 `git status` 看冲突文件，手动解决后 `git add` + `git commit`，不要强推。
5. **禁止操作**：`git push --force`（对 main）、直接提交 main、提交 `.env` 等敏感文件。

## 推荐 PR 流程

- 一个 PR 只做一件事，便于 review 和回滚
- 在 PR 描述里说明改了哪些页面、验证方式
- 至少一人 approve 后再合并
- 合并用 Squash merge，保持 main 历史线性清晰
