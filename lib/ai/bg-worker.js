import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2';
env.allowLocalModels = false;
env.useBrowserCache = true;
let pipeCache = new Map();
self.onmessage = async event => {
  const { blob, model } = event.data || {};
  try {
    let pipe = pipeCache.get(model);
    if (!pipe) {
      const modelId = model === 'portrait' || model === 'Xenova/modnet' ? 'Xenova/modnet' : 'onnx-community/BiRefNet_lite-ONNX';
      const portrait = modelId === 'Xenova/modnet';
      pipe = await pipeline('image-segmentation', modelId, {
        dtype: portrait ? 'q8' : 'fp16',
        device: portrait ? 'wasm' : 'webgpu',
        progress_callback: data => self.postMessage({ type: 'progress', data })
      });
      pipeCache.set(model, pipe);
    }
    const url = URL.createObjectURL(blob);
    try {
      const output = await pipe(url);
      const first = Array.isArray(output) ? output[0] : output;
      const mask = first && (first.mask || first);
      if (!mask || !mask.data || !mask.width || !mask.height) throw new Error('Model tidak menghasilkan mask yang dapat dibaca.');
      const src = mask.data;
      const channels = mask.channels || Math.max(1, Math.round(src.length / (mask.width * mask.height)));
      // Transformers.js can expose mask pixels as normalized floats (0..1)
      // or byte values (0..255). Convert both formats to a consistent 8-bit mask.
      let maxValue = 0;
      for (let i = 0; i < src.length; i++) {
        const value = Number(src[i]);
        if (Number.isFinite(value)) maxValue = Math.max(maxValue, value);
      }
      const normalized = src instanceof Float32Array || src instanceof Float64Array || maxValue <= 1.5;
      const scale = normalized ? 255 : 1;
      const gray = new Uint8Array(mask.width * mask.height);
      for (let i = 0; i < gray.length; i++) {
        const offset = i * channels;
        const value = channels === 1
          ? Number(src[offset])
          : Number(src[offset]) * 0.299 + Number(src[offset + 1]) * 0.587 + Number(src[offset + 2]) * 0.114;
        gray[i] = Math.max(0, Math.min(255, Math.round((Number.isFinite(value) ? value : 0) * scale)));
      }
      self.postMessage({ type: 'done', width: mask.width, height: mask.height, data: gray }, [gray.buffer]);
    } finally { URL.revokeObjectURL(url); }
  } catch (error) { self.postMessage({ type: 'error', message: error?.message || String(error) }); }
};