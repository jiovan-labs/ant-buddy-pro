---
nav:
  title: 工具
  order: 7
title: 工具总览
toc: false
---

## 工具总览

`ant-buddy-pro` 的工具类是一组不依赖组件状态的静态方法类，用于统一处理数据、React 节点、样式、文件以及 Ant Design 运行时配置，让组件和页面复用同一套处理逻辑。

均从包入口导出，按需引入即可：

```tsx | pure
import { DatasetUtils, HolderUtils, ModalUtils } from '@jiovan-labs/ant-buddy-pro';
```

## Ant Design 集成

| 工具 | 用途 |
|---|---|
| [ColorUtils](/util/color-utils-cn) | 把 antd Color 实例转换为 CSS 字符串，并提供 ProForm transform 工具 |
| [DatasetUtils](/util/dataset-utils-cn) | 把请求结果转换为 `ProTable` / `ProDescriptions` 所需的数据结构 |
| [DesignUtils](/util/design-utils-cn) | 设计令牌与主题相关工具 |
| [FieldUtils](/util/field-utils-cn) | 表单字段相关工具 |
| [HolderUtils](/util/holder-utils-cn) | 初始化静态方法使用的全局 `holderRender` |
| [IconUtils](/util/icon-utils-cn) | 图标相关工具 |
| [ModalUtils](/util/modal-utils-cn) | 静态 Modal 方法的统一封装，支持预处理并避免上下文警告 |

## React 与 DOM

| 工具 | 用途 |
|---|---|
| [ChildUtils](/util/child-utils-cn) | React children 相关工具 |
| [ElementUtils](/util/element-utils-cn) | HTML 元素相关工具 |
| [NodeUtils](/util/node-utils-cn) | React 节点转字符串及节点内容读取 |
| [ReactUtils](/util/react-utils-cn) | React 运行时信息，例如主版本号 |
| [ParticleUtils](/util/particle-utils-cn) | `tsParticles` 粒子效果相关工具 |
| [TriggerUtils](/util/trigger-utils-cn) | 触发器相关工具 |

## 数据、属性与样式

| 工具 | 用途 |
|---|---|
| [PropUtils](/util/prop-utils-cn) | ProComponents 属性的省略、转发与宽度预设解析 |
| [SizeUtils](/util/size-utils-cn) | 尺寸解析 |
| [StyleUtils](/util/style-utils-cn) | 样式处理 |
| [LocaleUtils](/util/locale-utils-cn) | 语言标识归一化 |

## 文件与图片

| 工具 | 用途 |
|---|---|
| [FileUtils](/util/file-utils-cn) | 文件读取与处理 |
| [ImageUtils](/util/image-utils-cn) | 图片处理 |

## 其他

| 工具 | 用途 |
|---|---|
| [ConsoleUtils](/util/console-utils-cn) | 控制台输出辅助 |
| [PaginationUtils](/util/pagination-utils-cn) | 表格序号与重载辅助 |

## HolderUtils 与静态方法

`ModalUtils` 会在调用静态 Modal 方法前懒执行 `HolderUtils.initHolderRender()`。该方法仅在业务方尚未配置 `holderRender` 时，通过 `ConfigProvider.config` 注册一个透传函数，从而避免 antd v6 的 `Static function can not consume context like dynamic theme` 警告，同时不改变静态调用方式。

需要明确的是：静态 Modal 仍然不会继承应用树中的动态主题与 locale。如果需要继承，请使用 `App` 配合 `useModal` / `useApp`。
