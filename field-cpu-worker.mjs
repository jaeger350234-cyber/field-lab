/* Browser inference, no student text is transmitted. Pinned weights and runtime. */
import {pipeline,env,LogitsProcessor,LogitsProcessorList} from './transformers-3.8.1.min.mjs';
env.allowLocalModels=false;
env.backends.onnx.wasm.wasmPaths = new URL('./', import.meta.url).href;
env.backends.onnx.wasm.numThreads=self.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1;
const model='onnx-community/Qwen2.5-0.5B-Instruct',revision='22942cb7d7ba4cc81bb4673549ca4d4614469b5e';
let pipe;
self.onmessage=async({data:x})=>{
 try{
  if(x.type==='init'){
   pipe=await pipeline('text-generation',model,{device:'wasm',dtype:'q4',revision,progress_callback:p=>{
    if(p.status==='progress'&&p.file?.endsWith('.onnx'))postMessage({kind:'progress',value:Number(p.progress)/100});
   }});
   // Only assert real logits, not the model's ability to echo a magic string.
   const result=await infer('Continue this list with only a number: 1, 2, 3,', ['4','9']);
   if(!['4','9'].includes(result))throw Error('模型未给出有效推理结果');
   postMessage({kind:'result',id:x.id,value:result});
  }else if(x.type==='infer')postMessage({kind:'result',id:x.id,value:await infer(x.prompt,x.tokens,x.limit)});
 }catch(e){postMessage({kind:'fail',id:x.id,error:String(e?.message??e).slice(0,180)});}
};
async function infer(prompt,tokens,limit=50){
 const opt={max_new_tokens:tokens?.length?1:limit,do_sample:false,return_full_text:false};
 if(tokens?.length){
  const ids=tokens.map(a=>pipe.tokenizer.encode(a,{add_special_tokens:false}));
  if(ids.some(a=>a.length!==1))throw Error('选择项无法编码为单 token');
  const allowed=ids.map(a=>Number(a[0]));
  class Allowed extends LogitsProcessor{
   _call(input,logits){
    const d=logits.data,n=logits.dims.at(-1);
    const vals=allowed.map(i=>d[d.length-n+i]);
    d.fill(-Infinity);
    for(let i=0;i<allowed.length;i++)d[d.length-n+allowed[i]]=vals[i];
    return logits;
   }
  }
  opt.logits_processor=new LogitsProcessorList();opt.logits_processor.push(new Allowed());
 }
 // Short completion rather than chat template for label selection. No generated arbitrary commands.
 const y=await pipe(tokens?.length?prompt:[{role:'user',content:prompt}],opt);
 const t=y?.[0]?.generated_text;
 return String(typeof t==='string'?t:t?.at(-1)?.content??'').trim();
}
