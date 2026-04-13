# Filter Match / 滤镜对齐 — 高层设计

本文档描述当前共识下的**架构与实现方向**；细节可在编码时迭代。

**专题文档**：[计分与相似度](scoring.md)（体验层 / 得分层 / 误差层、MVP 与扩展约定）。

## 目标与循环

- **目标侧**：按关卡配置，在原图上应用「标准答案」滤镜栈，得到目标图。
- **玩家侧**：在同一张原图上应用玩家选择的滤镜与参数。
- **计分**：以**参数空间距离**为主（MVP：镜头中心对齐），光滑映射为 0–100（见 [scoring.md](scoring.md)）；基于像素的相似度曾考虑后**未采纳**，记录于该文档附录。

```mermaid
flowchart LR
  subgraph level [LevelConfig]
    image[src]
    targetStack[targetFilterStack]
    playerAllow[allowedFilters]
    freedoms[freedoms]
  end
  subgraph engine [RenderEngine]
    apply[applyFilterStack]
    composite[compositeToCanvas]
  end
  subgraph ui [UI]
    left[TargetView]
    right[PlayerView]
    score[ScoreDisplay]
  end
  level --> engine
  engine --> left
  engine --> right
  left --> score
  right --> score
```

## 技术选型（建议）

- **构建**：Vite + TypeScript。
- **渲染（MVP）**：Canvas 2D（`drawImage`、裁剪、局部重采样）实现三种放大镜变体即可。
- **后续**：若多滤镜、大图性能不足，可迁到单全屏 WebGL（单纹理 + shader 按遮罩叠加）。

## 核心概念

### 1. 滤镜抽象

- 每种滤镜有 `id`、展示名、参数 schema（MVP 可将半径/倍率固定为常量）。
- 运行时以有序栈应用：`原图 → filter₁ → filter₂ → …`。
- **三种放大镜**：同一类效果下用不同采样/畸变系数区分（如径向缩放强弱、鱼眼程度）。

### 2. 关卡配置（数据驱动）

建议用 TS 常量或 JSON，包含例如：

- 原图资源路径（注意 CORS；开发期宜用 `public/` 本地图）。
- `targetFilters`：标准答案的有序列表（类型、变体、位置等）。
- `playerFilters`：本关允许玩家使用的滤镜集合；进阶关卡可「不展示本关用了哪些」，改为从全库选择。
- `freedoms`：MVP 为「仅位移」；后续扩展半径、倍率等。

### 3. 渲染与交互

- 加载原图后分别渲染目标画布与玩家画布。
- 拖拽：命中镜头区域后更新该实例的 `position`，`requestAnimationFrame` 重绘。
- 可选：关卡级开关「幽灵轮廓」辅助新手。

### 4. 计分

详见 **[scoring.md](scoring.md)**。摘要：

- MVP：镜头位置与目标的**无量纲误差**（光滑尺度合成 + RMS 聚合 + 光滑分数曲线）；像素 MSE 路径未采用（见 [scoring.md](scoring.md) 附录）。

## 建议目录结构

```
src/
  main.ts
  game/
    types.ts
    filters/
      magnifier.ts
      index.ts
    render/
      pipeline.ts
      scoreParam.ts
  levels/
    level01.ts
  ui/
    App.ts
```

## 里程碑

| 阶段 | 内容 |
|------|------|
| MVP | 一关、一图、三种放大镜、固定半径、仅位移、明确告知可用滤镜 |
| + | 多关卡、选关；隐藏本关滤镜，从全库自选 |
| + | 开放半径、倍率等 freedom |
| + | 局部 blur、局部 brightness 等新滤镜类型 |

## 风险与约束

- 外链图片若无 CORS，`canvas` 会被污染；若将来做依赖 `getImageData` 的玩法（例如像素相似度），该路径会失效。
- 计分路径必须与预览使用同一套渲染管线，避免「看得一样分不一样」。
