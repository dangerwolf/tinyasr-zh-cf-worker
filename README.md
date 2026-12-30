# 中文语音转文字（TinyASR · Cloudflare Workers）

简体中文语音转文字网页：上传音频/视频文件（或拖放、或直接录音），
在本机浏览器内用 WebAssembly 识别，**音频不上传服务器**，结果可复制 / 下载 .txt，
点击文字可从该处播放（带词级时间戳、标点、自动分段）。

基于 [tinyasr](https://github.com/dkaraush/tinyasr) /
[TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)，
Apache-2.0。中文模型 `zh.tzf.gz`（37.2 MB，zh-Hans / zh-Hant，本站固定 zh-Hans）。

## 部署到 Cloudflare Workers

方式一（本地命令行）：

```bash
npx wrangler login
npx wrangler deploy
```

方式二（GitHub 关联）：把本目录推到 GitHub 仓库，在 Cloudflare 后台
Workers & Pages → Create → Import a repository，构建命令留空，
部署命令 `npx wrangler deploy`，根目录为仓库根。

部署后得到 `https://tinyasr-zh.<你的子域>.workers.dev`，也可在后台绑自定义域名。

## 为什么模型被切成两半

Cloudflare Workers Static Assets / Pages 单文件上限 25 MiB（免费与付费相同），
中文模型 37.2 MB 超限，故切为 `public/models/zh.tzf.gz.part0/.part1`
（各约 18.6 MB），页面下载后在浏览器内拼接解压。无需 R2。
其余文件均远小于上限：WASM 约 0.9 MB×4、Silero VAD 1.9 MB、分段模型 0.7 MB。

## 限制与说明

- 识别在访客浏览器运行，不消耗 Worker CPU；Worker 只发静态文件并加
  COOP/COEP 头以启用多线程 WASM（无此头也能跑，单线程较慢）。
- 首次使用下载约 37 MB 模型 + 约 3 MB 其余资源，之后浏览器缓存（immutable 一年）。
  换模型版本时请改文件名或清缓存。
- 支持格式取决于浏览器解码能力：常见 wav / mp3 / m4a / aac / ogg，
  以及 mp4 / webm 视频的音轨（Chrome 最全）。
- 整文件先在浏览器内存中解码为 16 kHz 单声道：几分钟到几十分钟没问题，
  数小时长文件可能内存不足（尤其手机），建议先切段。
- 官方基准（简体中文）：FLEURS CER 10.0、Common Voice 17 CER 13.1，
  接近 Apple Speech（9.2 / 12.2），明显好于 MLKit（20.2 / 26.0）；
  不是 Whisper large 量级，专有名词与方言会有错字。
- 公开部署等于任何人可用（但只消耗访客自己设备算力与你的静态流量）；
  只想自己用请加 Cloudflare Access，或改 workers.dev 子域为不易猜的名字。

## 本地预览

```bash
npx wrangler dev
# 或任意静态服务器（无 COOP/COEP 头时单线程）：
python3 -m http.server -d public 8000
```
