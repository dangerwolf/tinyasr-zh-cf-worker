# tinyasr-zh-cf-worker
TinyASR 是 INT4 量化的 Zipformer，单个语言模型约 30–38 MiB，浏览器里跑 WebAssembly，带标点、词级时间戳、自动分段和 Silero VAD。简体中文模型 35.5 MiB 级，官方基准 FLEURS 字错率 10.0、Common Voice 17 为 13.1，接近 Apple Speech 的 9.2 / 12.2，明显好于 MLKit。许可证 Apache-2.0，自部署、改页面都没问题。定位是轻量端侧识别，不是 Whisper large 量级，专有名词和方言会有错字。
