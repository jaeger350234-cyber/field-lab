# FIELD 静电场交互实验室

一个可在浏览器打开的大学物理静电学 H5。星图进入后可选七章指导实验或自由工作台。七章各有预测、控制变量、拖动实测、现象判断、原因解释、分支复测和证据记录。

## 使用

- 点入口后选指导实验，按界面拖动探针或模型控制点。可用微调滑条，键盘可用方向键。
- 对照台记录 A、B、C。读数和物理约束由模拟器校验；带符号的数据变化与绝对量大小须区分。
- 本地 Qwen 准备好后，结合当前读数和错因选择已经过物理验证的复测方案，并选择针对学生解释的教学反馈。模型不能操作场景、替学生通过、伪造读数或给分。规则与模型反馈有不同标识。
- 首次打开模型会自动获取并缓存权重。实验先显示，权重不进入首屏；浏览器条件不满足时仍可实测和获得课程反馈。无须安装客户端或填写密钥。实验过程和进度保存在本机浏览器中；可以导出文本。

## 部署与开发

发布入口为 `index.html`；网页与各运行时文件须在同一目录。使用 HTTPS，或在本机用 HTTP localhost 测试。直接双击单文件可使用仿真，不能运行模型线程。启用硬件 WebGPU 时优先使用 WebLLM Qwen 0.8B；不支持时尝试 Transformers.js / ONNX Runtime 上的 Qwen 0.5B CPU/WASM（首次约 750 MiB、需要支持 WebAssembly SIMD 及足够内存）。弱设备或节省流量设置默认不自动下载。没有服务端推理。

- [WebLLM](https://github.com/mlc-ai/web-llm) 0.2.89
- [Transformers.js](https://github.com/huggingface/transformers.js) 3.8.1、ONNX Runtime Web（随发布包保留原许可证）
- [Qwen2.5 0.5B 浏览器权重](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct/tree/22942cb7d7ba4cc81bb4673549ca4d4614469b5e)；[Qwen3.5 0.8B](https://huggingface.co/Qwen/Qwen3.5-0.8B)
- 模型使用公开预训练权重，经结构化数据与受限输出接入课程；未宣称完成模型后训练。
