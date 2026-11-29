# 工具与项目接口

Python 3.10+，FFmpeg/ffprobe，faster-whisper，Pillow。使用已有合适环境；缺失时在技能目录外建立虚拟环境，按 `scripts/requirements.txt` 安装。不要把模型、虚拟环境、源素材或测试输出提交进技能仓库。

环境变量：`THE_FFMPEG`、`THE_FFPROBE`、`THE_FONT`、`THE_MODEL_DIR`。未指定二进制时从PATH发现；字体按系统常见中文字体发现，找不到则停止。环境路径属于本机配置，不写进可分发技能。faster-whisper默认CPU/int8，macOS不承诺Metal加速。

可用 `python3 <skill>/scripts/run.py doctor` 启动。该入口读取技能外的 `~/.config/talking-head-editor/runtime.json`（尊重XDG_CONFIG_HOME），字段为python、ffmpeg、ffprobe、font、model_dir；THE_PYTHON及上述环境变量优先。本机配置可用THE_RUNTIME_CONFIG另指定；缺少配置时使用当前Python和PATH。不要提交包含个人目录的runtime.json。

机器配置举例仅用占位说明：`{"python":"<venv>/bin/python","ffmpeg":"<bin>/ffmpeg","ffprobe":"<bin>/ffprobe","model_dir":"<cache>/models","font":"<fonts>/Chinese.ttf"}`。初始化一次后，后续调用无需记住路径。

命令示例（`PY`为选定Python，`EDITOR`为本技能scripts/editor.py，`PROJECT`为独立工作目录；这些变量由调用者设置为实际路径）：

```bash
"$PY" "$EDITOR" doctor --model-dir "$MODEL_DIR"
"$PY" "$EDITOR" init --project "$PROJECT" '/素材目录/分享 01.mp4' '/素材目录/分享 02.mp4'
"$PY" "$EDITOR" prepare --project "$PROJECT" --source S001 --proxy
"$PY" "$EDITOR" transcribe --project "$PROJECT" --source S001 --model small --model-dir "$MODEL_DIR" --limit 60
"$PY" "$EDITOR" transcribe --project "$PROJECT" --source S001 --model small --model-dir "$MODEL_DIR" --chunk 600 --overlap 2
"$PY" "$EDITOR" map-captions --project "$PROJECT" '/实际返回的转写缓存/merged.json'
"$PY" "$EDITOR" preview --project "$PROJECT" --time 46.7
"$PY" "$EDITOR" render --project "$PROJECT" --backend auto
"$PY" "$EDITOR" verify --export '/render返回的版本目录'
```

模型默认离线。明确允许获取模型时添加 `--allow-download`；不要反复变更模型导致重复下载。`doctor`的model_cached只检查缓存目录存在，不能当成完整模型已下载。

## 三个主文件

初始化后由Agent填写实际内容，不要把默认整段计划直接当最终方案。

`plan.json`：

```json
{
  "version": 1,
  "width": 1080, "height": 1920, "fps": 30,
  "title": "怕讲错，就不敢分享？",
  "chapters": [{"start": 6.8, "title": "把反馈变成成长"}],
  "clips": [{"id": "E001", "source_id": "S001", "start": 60.6, "end": 68.5, "framing": "fit"}]
}
```

源start/end单位为秒，字幕和chapter单位为成片秒。每段按输出fps量化到整帧，渲染导出的plan包含timeline_start/end，用于回查。`framing=fit`完整画面等比缩放补边。`framing=crop`必须提供`crop:[x,y,width,height]`，单位是旋转修正后的源画面像素，均为偶数且不越界。不自动人脸追踪。

`captions.json`：

```json
{"version":1,"captions":[{"id":"C0025","start":45.833,"end":47.8,"text":"但是呢，借助AI","status":"user_confirmed","source":{"source_id":"S001","start":193.61,"end":195.58,"edit_id":"E004"}}]}
```

source是可选的可追溯锚点；上例仅说明结构，不可复制成真实剪辑点。稳定ID可沿用历史项目，不依赖序号连续。只允许非空文本、无重叠且在主体范围内的字幕。长句通过原声/词级时间拆分；自动换行仅改变版式，不替你决定语音分句。

`style.json`由assets默认预设复制。可设置字体、字号、颜色、关键词颜色、受保护专名、开场时长、轻调色、音频规范化及片尾。关键词映射如`{"事实":"fact","观点":"opinion","立场":"stance"}`，必须与素材主题对应。片尾最多三条短总结；横屏同样按画布缩放，必须预览。

## 输出和恢复

- `project.json`记录源元数据及采样指纹（首尾各1MiB、大小、mtime），并非完整文件校验和；源身份不确定时完整比对或人工核验。
- `cache/`保存按源/参数签名区分的转写块、标准化视频段、合成底片和图层。完成文件原子替换，partial不被当成成功。
- `state.json`记录阶段完成情况。转写各块保存到各自缓存，merged中的complete/scope区分未完成、小样和全片。
- `exports/<版本>/`保存视频、字幕、校对表、主文件快照与manifest；运行verify后增加verification。
- `history/`保存字幕修改前版本与变更记录；`previews/`保存预览。
- 重跑相同参数复用缓存；改字幕/片尾不会重新转写。风格改动复用标准化底片。输出目录随版本新增，不覆盖交付文件。
- 临时/正式成果的空间估算是保守预算，实际占用受素材和编码影响；空间不足先保留已完成缓存并报告，不自动删除用户文件。

自动映射字幕会记录timeline_signature；剪辑区间改变时拒绝带旧签名渲染，必须完成源锚点重映射并更新签名。标题和颜色变化不会改变时间轴签名。

## 维护时验证

运行 `python tests/test_editor.py` 使用生成的合成素材检查关键行为；支持ASS的FFmpeg设为THE_FFMPEG，并设THE_TEST_ASS=1，可测试双字幕路径。普通系统FFmpeg缺少ASS时该项明确跳过，不代表验证成功。测试不下载模型，不调用外部服务；真实ASR小样仍需独立执行。

新增或更改Skill后运行系统skill-creator提供的quick_validate.py。字体、素材和私有校对结果不能作为测试fixture提交；使用临时合成素材或由用户提供、存储于仓库之外的实测样片。
