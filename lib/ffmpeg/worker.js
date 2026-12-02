const T={LOAD:"LOAD",EXEC:"EXEC",WRITE_FILE:"WRITE_FILE",READ_FILE:"READ_FILE",DELETE_FILE:"DELETE_FILE",RENAME:"RENAME",CREATE_DIR:"CREATE_DIR",LIST_DIR:"LIST_DIR",DELETE_DIR:"DELETE_DIR",ERROR:"ERROR",LOG:"LOG",PROGRESS:"PROGRESS",MOUNT:"MOUNT",UNMOUNT:"UNMOUNT"};
let ffmpeg;
const fail={unknown:"unknown message type",notLoaded:"ffmpeg is not loaded, call await ffmpeg.load() first",import:"failed to import ffmpeg-core.js"};
async function load(config){
 const first=!ffmpeg;let coreURL=config.coreURL;
 if(!coreURL)throw new Error(fail.import);
 try{
  const mod=await import(coreURL);
  const factory=mod.default;
  if(typeof factory!=="function")throw new Error(fail.import);
  ffmpeg=await factory({mainScriptUrlOrBlob:coreURL+"#"+btoa(JSON.stringify({wasmURL:config.wasmURL||coreURL.replace(/.js$/,".wasm"),workerURL:config.workerURL||coreURL.replace(/.js$/,".worker.js")}))});
  ffmpeg.setLogger(data=>self.postMessage({type:T.LOG,data}));
  ffmpeg.setProgress(data=>self.postMessage({type:T.PROGRESS,data}));
  return first;
 }catch(e){throw new Error(e&&e.message||fail.import)}
}
function run(type,d){
 if(type===T.EXEC){ffmpeg.setTimeout(d.timeout??-1);ffmpeg.exec(...d.args);const code=ffmpeg.ret;ffmpeg.reset();return code}
 if(type===T.WRITE_FILE){ffmpeg.FS.writeFile(d.path,d.data);return true}
 if(type===T.READ_FILE)return ffmpeg.FS.readFile(d.path,{encoding:d.encoding});
 if(type===T.DELETE_FILE){ffmpeg.FS.unlink(d.path);return true}
 if(type===T.RENAME){ffmpeg.FS.rename(d.oldPath,d.newPath);return true}
 if(type===T.CREATE_DIR){ffmpeg.FS.mkdir(d.path);return true}
 if(type===T.LIST_DIR)return ffmpeg.FS.readdir(d.path).map(name=>({name,isDir:ffmpeg.FS.isDir(ffmpeg.FS.stat(d.path+"/"+name).mode)}));
 if(type===T.DELETE_DIR){ffmpeg.FS.rmdir(d.path);return true}
 if(type===T.MOUNT){const fs=ffmpeg.FS.filesystems[d.fsType];if(!fs)return false;ffmpeg.FS.mount(fs,d.options,d.mountPoint);return true}
 if(type===T.UNMOUNT){ffmpeg.FS.unmount(d.mountPoint);return true}
 throw new Error(fail.unknown);
}
self.onmessage=async({data:{id,type,data}})=>{
 try{
  if(type!==T.LOAD&&!ffmpeg)throw new Error(fail.notLoaded);
  const result=type===T.LOAD?await load(data):run(type,data);
  const transfer=result instanceof Uint8Array?[result.buffer]:[];
  self.postMessage({id,type,data:result},transfer);
 }catch(e){self.postMessage({id,type:T.ERROR,data:String(e&&e.message||e)})}
};