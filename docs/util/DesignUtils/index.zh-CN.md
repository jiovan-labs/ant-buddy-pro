---
title: DesignUtils
toc: content
group: Utils
---

## 说明

在 React context 不可靠时，从 DOM 兜底探测表单状态与布局。

## 导入

```tsx | pure
import { DesignUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| hasFormFeedback | `hasFormFeedback(element?: HTMLElement \| null, prefix: string = "ant"): boolean` | 向上查找 error / success / warning / feedback 表单项类名。 |
| hasFormAdditional | `hasFormAdditional(element?: HTMLElement \| null, prefix: string = "ant"): boolean` | 检查元素自身或后代是否存在 additional 节点。 |
| getFormAdditionalHeight | `getFormAdditionalHeight(element?: HTMLElement \| null, prefix: string = "ant"): number` | 返回 additional 节点的 `offsetHeight`，否则 `0`。 |
| detectFormLayout | `detectFormLayout(element?: HTMLElement \| null, prefix: string = "ant"): "horizontal" \| "vertical" \| "inline" \| null` | 从 DOM 类名探测表单布局。 |

## 行为

- 全部方法依赖 DOM，传入 `null` 时安全返回。
- `hasFormFeedback` 与 `detectFormLayout` 向上遍历；`hasFormAdditional` 查询后代。

## 示例

```tsx | pure
const element = document.activeElement as HTMLElement;
if (DesignUtils.hasFormFeedback(element)) {
    // feedback is visible
}
DesignUtils.detectFormLayout(element); // 'vertical'
```
