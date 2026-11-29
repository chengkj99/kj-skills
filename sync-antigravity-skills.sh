#!/usr/bin/env bash
# Sync kj-skills/skills/ into an Antigravity global plugin.
# Defaults to ~/.gemini/config/plugins/kj-skills/.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")" && pwd)"
SKILLS_SRC="$REPO_ROOT/skills"
PLUGIN_DIR="${ANTIGRAVITY_PLUGIN_DIR:-$HOME/.gemini/config/plugins/kj-skills}"
SKILLS_DST="$PLUGIN_DIR/skills"
MANIFEST_PATH="$PLUGIN_DIR/plugin.json"

usage() {
  cat <<'EOF'
Usage:
  ./sync-antigravity-skills.sh              # link all valid skills into the Antigravity plugin
  ./sync-antigravity-skills.sh <skill> ...  # link selected skills into the Antigravity plugin

Environment:
  ANTIGRAVITY_PLUGIN_DIR  Override Antigravity plugin directory.
                          Defaults to ~/.gemini/config/plugins/kj-skills.
EOF
}

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ]; then
  usage
  exit 0
fi

mkdir -p "$SKILLS_DST"

write_manifest() {
  cat > "$MANIFEST_PATH" <<'EOF'
{
  "name": "kj-skills",
  "displayName": "KJ Skills",
  "description": "康健技能包：AI 编程内容创作全链路、现象洞察、个人 Wiki 沉淀、课程生产、增长复盘、付费内容质检、AI 日报、周报与 Git 提交推送。",
  "version": "1.0.0",
  "author": {
    "name": "chengkj99",
    "url": "https://github.com/chengkj99"
  },
  "homepage": "https://github.com/chengkj99/kj-skills",
  "repository": {
    "type": "git",
    "url": "https://github.com/chengkj99/kj-skills.git"
  },
  "suggestedPrompts": [
    "帮我用 ai-programming-topic-planner 围绕当前主题规划 3-5 个内容选题",
    "用 content-creator 和 kangjian-skill 写一篇技术公众号文章",
    "用 git-push 整理当前变更并生成规范的 commit 提交推送"
  ]
}
EOF
}

if [ ! -f "$MANIFEST_PATH" ]; then
  write_manifest
  echo "  created manifest: $MANIFEST_PATH"
fi

added=0
skipped=0
missing=0

link_skill() {
  local skill_name="$1"
  local skill_path="$SKILLS_SRC/$skill_name"

  if [ ! -d "$skill_path" ]; then
    echo "  missing: $skill_name" >&2
    missing=$((missing + 1))
    return
  fi

  # 目录必须包含 SKILL.md 才视为有效 Antigravity skill，避免把工作区或已禁用目录注册进去
  if [ ! -f "$skill_path/SKILL.md" ]; then
    echo "  skipped (no SKILL.md): $skill_name"
    return
  fi

  local dst="$SKILLS_DST/$skill_name"
  if [ -e "$dst" ] || [ -L "$dst" ]; then
    skipped=$((skipped + 1))
  else
    ln -s "$skill_path" "$dst"
    echo "  linked: $skill_name"
    added=$((added + 1))
  fi
}

if [ "$#" -gt 0 ]; then
  for skill_name in "$@"; do
    link_skill "$skill_name"
  done
else
  for skill_path in "$SKILLS_SRC"/*/; do
    [ -d "$skill_path" ] || continue
    link_skill "$(basename "$skill_path")"
  done
fi

echo "Done: $added linked, $skipped already exist, $missing missing (plugin: $PLUGIN_DIR)"

if [ "$missing" -gt 0 ]; then
  exit 1
fi
