---
title: Product Positioning
toc: content
group: Guide
order: 2
---

## Positioning

Ant Buddy Pro is **not** intended to replace Ant Design or Pro-Components, but rather to fill the gaps in enterprise-level development — those niche scenarios where developers keep rewriting the same wheel.

| Layer | Responsibility | Representative Components |
|-------|---------------|---------------------------|
| Foundation Layer | Layout, Table, Form skeleton | [Ant Design](https://ant.design) |
| Page Layer | ProLayout / ProTable / ProForm | [Pro-Components](https://procomponents.ant.design) |
| **Scenario Layer** | **Fine-grained interactions + ready-to-use** | **Ant Buddy Pro** |

## Core Scenario Components

| Component | Problem Solved |
|-----------|---------------|
| [CronInput](/form/cron-input) | Visual cron expression editor (graphical selection + natural language hints) |
| [MathInput](/form/math-input) | Math formula input field (powered by MathLive, Chinese menu, LaTeX import) |
| [JsonEditor](/editor/json-editor) | JSON code editor (powered by CodeMirror 6, syntax highlighting, folding and localized lint diagnostics) |
| [IconSelect](/form/icon-select) | Icon library search + preview + select (supports Ant Design Icon) |
| [TagInput](/form/tag-input) | Tag-style batch input (deduplication, length limits, keyword warnings) |
| [LocaleInput](/form/locale-input) | Text input field with multi-language dropdown popup |
| [LocaleTextarea](/form/locale-textarea) | Multiline text input switchable between languages (via tabs) |
| [CollapseForm](/form/collapse-form) | Collapsible form (suitable for comment reply scenarios) |
| [AvatarUpload](/form/avatar-upload) | Displays avatar with upload and crop capability |
| [MenuTabs](/layout/menu-tabs) | Integrates Menu with Tabs (similar to Pro settings page) |
| [NotifyBadge](/field/notify-badge) | Badge with dropdown popup (suitable for notifications and task lists) |
| [RemoteField](/field/remote-field) | Renders fields using remote data |
| [DivideSelect](/form/divide-select) | Select where label and value are displayed in separate columns |
| [AddonInput](/form/addon-input) | Text input supporting addonBefore/addonAfter, restores early Ant Design Input addon effect |
| [CaptchaInput](/form/captcha-input) | Provides captcha retrieval button and verification code input (supports rich callbacks and dependent validation) |
| [ChronoSelect](/form/chrono-select) | Dropdown select for time units (options from Java ChronoUnit) |
| [CipherStrength](/form/cipher-strength) | Password strength meter |
| [StretchInput](/form/stretch-input) | Dynamically stretchable text input (expands on click) |
| [ExactInput](/form/exact-input) | Text input with checkbox for exact query support |
| [MaskInput](/form/mask-input) | Text input constrained by regular expressions |
| [SortableList](/form/sortable-list) | Adds drag-to-sort capability to ProFormList |
| [ServerTuple](/form/server-tuple) | Combo input for server host and port |
| [ChronoTuple](/form/chrono-tuple) | Duration input (number + time unit, e.g. "3 weeks") |

> **Design Principle**: Each component solves one specific scenario with a simple API, ready to use out of the box.
> They coexist harmoniously with Pro-Components — ProForm provides the form skeleton; AntBuddyPro fills the cells where standard components fall short.
