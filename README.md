# Guinea Pig Gacha

**Play: https://zyhate.github.io/guinea-gacha/**

Open foil packs, collect guinea pigs, make friends with them and give them a home.
Works on phones and computers. Your progress is saved in your browser.

Choose **EN / 中文** in the top bar, or **Settings → Language**, to switch between English and Simplified Chinese. The game remembers your choice; existing saves work in either language. Switching reloads the game in the same section.

**中文游玩：https://zyhate.github.io/guinea-gacha/?lang=zh-CN**

开卡包、收集豚鼠，和它们成为朋友，布置温馨家园。支持电脑和手机，进度保存在当前浏览器。点击顶部的 **EN / 中文**，或前往 **设置 → 语言** 切换语言。

This is a test version. Tell me what you think!

## Localization

Translations and language selection live in `i18n.js`. Card IDs, inventory keys and the existing save format stay the same across languages. First visits follow the browser language; `?lang=zh-CN` or `?lang=en` takes priority over the saved choice.

Run the language and save compatibility checks with:

```sh
node tests/localization.cjs
```
