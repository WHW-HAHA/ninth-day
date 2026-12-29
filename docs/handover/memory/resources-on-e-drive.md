---
name: resources-on-e-drive
description: C 盘占用大，新项目和大文件（素材、下载、node_modules、构建产物）尽量放 E 盘
metadata:
  type: feedback
---

2026-12-28 用户说 C 盘占用已经很大，所有资源尽量存到 E 盘。

**Why:** C 盘空间紧张（之前还被 WSL 崩溃转储占满过，见 [[wsl-crash-dumps-fill-c]]）。

**How to apply:** 新项目建在 E 盘；下载的视频、素材、缓存、截图、构建产物都放 E 盘，不放 C 盘桌面或临时目录。派出的 agent 也要告知。已有项目要搬时，在原位置留目录联接（mklink /J），链接照常能用。末街已搬到 `E:\last-street`，见 [[last-street-zombie-game]]。
