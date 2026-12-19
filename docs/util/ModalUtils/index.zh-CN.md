---
title: ModalUtils
toc: content
group: Utils
---

## 说明

对 antd 静态 Modal 方法的封装，支持预处理并避免上下文警告。

## 导入

```tsx | pure
import { ModalUtils } from '@jiovan-labs/ant-buddy-pro';
```

## 方法

| 方法 | 签名 | 说明 |
|---|---|---|
| confirm | `confirm(props?: ModalFuncProps, preprocess?: boolean): void` | 调用 `Modal.confirm`，可选套用 `withConfirm`。 |
| info | `info(props?: ModalFuncProps, preprocess?: boolean): void` | 调用 `Modal.info`，可选套用 `withInfo`。 |
| warn | `warn(props?: ModalFuncProps, preprocess?: boolean): void` | 调用 `Modal.warning`，可选套用 `withWarn`。 |
| success | `success(props?: ModalFuncProps, preprocess?: boolean): void` | 调用 `Modal.success`，可选套用 `withSuccess`。 |
| error | `error(props?: ModalFuncProps, preprocess?: boolean): void` | 调用 `Modal.error`，可选套用 `withError`。 |

## 行为

- 每个方法在打开弹窗前都会懒执行 `HolderUtils.initHolderRender()`。
- 与 antd 原生方法不同，这里返回 `void`，没有 `destroy` / `update` 句柄。
- `preprocess` 会补上标准图标和类型；省略时原样透传。

## 示例

```tsx | pure
ModalUtils.confirm({
    title: '确认删除？',
    okType: 'danger',
    onOk: async () => doDelete(),
}, true);
```
