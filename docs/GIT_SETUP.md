# 环境配置指南（GitHub）

## 1. 安装与身份验证

确认 Git 已安装：

```bash
git --version
```

设置提交身份（**每人本地执行一次**，名字和邮箱用你自己的）：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱@domain.com"
```

> 邮箱建议用 GitHub 账号邮箱；如开启「保持邮箱私密」，使用 GitHub 提供的 `ID+用户名@users.noreply.github.com`。

## 2. 生成 SSH Key（推荐，免每次输密码）

```bash
ssh-keygen -t ed25519 -C "你的邮箱@domain.com"
```

一路回车即可。然后复制公钥：

```bash
# Windows Git Bash
cat ~/.ssh/id_ed25519.pub
```

到 GitHub → Settings → SSH and GPG keys → New SSH key，粘贴保存。验证：

```bash
ssh -T git@github.com
```

看到 `Hi 用户名! You've successfully authenticated` 即成功。

> 若所在网络 SSH 22 端口被拦，改用 HTTPS + Personal Access Token：Settings → Developer settings → Personal access tokens 生成 `repo` 权限 token，推送时用它当密码。

## 3. 克隆仓库

```bash
git clone git@github.com:<组织>/<仓库名>.git
cd <仓库名>
```

## 4. 本地开发前检查

```bash
git status          # 确认在干净的工作区
git config user.name && git config user.email   # 确认身份正确
```

完成以上步骤后，按 [WORKFLOW.md](WORKFLOW.md) 开始开发。
