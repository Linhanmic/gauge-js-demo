# gauge-js-demo

Gauge Studio 本地联调示例项目（`gauge init js` + 无浏览器 smoke 规格）。

```bash
# 仅跑轻量冒烟（推荐）
gauge run specs/smoke.spec

# 模板自带的 todo 示例（需浏览器 / Taiko）
gauge run specs/example.spec
```

`manifest.json` 已包含 `studio-reporter`，供 Studio 实时执行面板使用。
