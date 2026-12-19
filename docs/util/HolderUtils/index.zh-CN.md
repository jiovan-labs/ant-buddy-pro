---
title: HolderUtils
toc: content
group: Utils
---

## 说明

初始化静态方法使用的 antd 全局 holder。

## 导入

```tsx | pure
import { HolderUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| initHolderRender | `initHolderRender(): void` | 在尚无 `holderRender` 时，通过 `ConfigProvider.config` 注册透传函数。 |

## 行为

- 幂等：不会覆盖已有的 `holderRender`。
- 会修改 antd 全局配置；`ModalUtils` 会在静态 Modal 调用前懒执行。
- 静态 Modal 仍然不会继承应用树中的动态主题与 locale。

## 示例

```tsx | pure
HolderUtils.initHolderRender();
// ModalUtils 也会在 Modal.confirm / info / warn / success / error 前自动调用
```
