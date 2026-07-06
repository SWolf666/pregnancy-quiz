#!/usr/bin/env bash
set -e

# 自动进入脚本所在目录（即项目根目录 project_pregnant/）
cd "$(dirname "$0")"

REPO="pregnancy-quiz"
OWNER="SWolf666"
DESC="新手父母备孕·孕期·分娩·育儿 知识答题库（纯前端 H5，含图文与结构化知识点）"

echo "📁 当前目录：$(pwd)"

# 1) 初始化 git 仓库（初次运行需要）
if [ ! -d .git ]; then
  echo "📂 初始化 git 仓库…"
  git init
fi

# 2) 排除本地记忆目录，避免上传到公开仓库
grep -qxF '.workbuddy/' .gitignore 2>/dev/null || echo '.workbuddy/' >> .gitignore
# 3) 关闭 Jekyll，保证相对路径与 data/ 目录原样发布
touch .nojekyll

# 4) 配置 git 身份（首次提交需要）
git config user.name "SWolf666" 2>/dev/null
git config user.email "swolf666@users.noreply.github.com" 2>/dev/null

# 5) 首次提交
echo "📝 提交代码…"
git add -A
git commit -m "init: pregnancy quiz" && echo "  ✅ 提交成功" || echo "  ⚠️ 提交失败或无变更"

# 5) 确保 gh 已登录（未登录会自动打开浏览器授权）
if ! gh auth status >/dev/null 2>&1; then
  echo "🔑 需要登录 GitHub，即将打开浏览器授权…"
  gh auth login
fi

# 6) 创建公开仓库并推送当前目录
echo "🚀 创建公开仓库并推送…"
gh repo create "$REPO" --public --source=. --remote=origin --push -d "$DESC"

# 7) 开启 GitHub Pages（从 main 分支根目录发布）
echo "⚙️ 开启 GitHub Pages…"
if gh api -X POST "/repos/$OWNER/$REPO/pages" \
    -f "source[branch]=main" -f "source[path]=/" >/dev/null 2>&1; then
  echo "✅ Pages 已开启"
else
  echo "⚠️ 自动开启 Pages 失败（可能已开启或权限不足）。"
  echo "   请手动到 https://github.com/$OWNER/$REPO/settings/pages"
  echo "   选择 Deploy from a branch → main → /(root) → Save。"
fi

echo ""
echo "🎉 完成！约 1 分钟后访问："
echo "   https://$OWNER.github.io/$REPO/"
