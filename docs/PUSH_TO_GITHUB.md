# 推送到 GitHub（首次发布，共 5 步）

本地仓库已经初始化完成（51 个文件，首次提交 `1bf1315`）。还差远程仓库这一步，需要你在 GitHub 网页操作，约 3 分钟。

## 步骤

### 1. 在 GitHub 创建仓库

打开 https://github.com/new ，填写：

- Repository name：`chaochang-app`（或你想要的名字）
- 选择 Private（团队内部）或 Public
- **不要勾选** "Add a README file" / ".gitignore" / "license"（本地已有，避免冲突）
- 点击 Create repository

### 2. 把公钥添加到 GitHub（密钥已在本地生成）

本机已生成密钥对 `C:\Users\DEL\.ssh\id_ed25519`（私钥，勿外传）与 `id_ed25519.pub`（公钥）。复制这一整行公钥：

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAklB2NW/Rh7HiyVCPHIqHPcEJM2Curlaz7Wk59NYRaT chaochang-app
```

到 GitHub 右上角头像 → Settings → SSH and GPG keys → New SSH key，Title 填 `chaochang-app`，粘贴保存。

> 如需换成你自己的密钥：`ssh-keygen -t ed25519 -C "你的邮箱@domain.com"` 覆盖生成后再复制公钥。

验证：

```bash
ssh -T git@github.com
```

### 3. 关联远程仓库并推送

在 `chaochang-app` 目录下执行（把 `<用户名>` 和 `<仓库名>` 换成你自己的）：

```bash
git remote add origin git@github.com:<用户名>/<仓库名>.git
git push -u origin main
```

如果提示 `remote origin already exists`，先执行 `git remote remove origin` 再重试。

### 4. 改成你自己的提交身份（重要）

本地仓库当前用的是占位身份 `chaochang-dev`。改成你自己的：

```bash
git config user.name "你的名字"
git config user.email "你的邮箱@domain.com"
```

> 这条只影响后续提交。首次提交的作者是占位值，如需修正，可改完后执行一次 `git commit --amend --reset-author --no-edit` 然后 `git push -f origin main`（仅在首次推送后、无其他协作者时操作）。

### 5. 邀请团队成员

GitHub 仓库页 → Settings → Collaborators → Add people，输入成员 GitHub 用户名。成员收到邀请后，按 `docs/GIT_SETUP.md` 配置环境并克隆仓库即可开始协作。

## 验证推送成功

```bash
git remote -v                  # 应显示 origin 地址
git log --oneline -1           # 应显示 1bf1315
```

打开 GitHub 仓库页，能看到 `index.html`、`assets/`、`docs/` 即完成。
