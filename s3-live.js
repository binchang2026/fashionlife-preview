/* 把場景放進畫面：看得到才動，平常一秒 12 格，鏡頭移動時才全速 */
import {build} from './s3-scene.js';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export async function live(canvas,onFrame){
 const small=Math.min(innerWidth,innerHeight)<=600||matchMedia('(pointer:coarse)').matches;let a;
 try{a=await build(canvas,{quality:small?0:1})}catch(e){console.warn('3D 開不起來，改用圖片',e);return null}
 const fit=()=>{const r=canvas.parentElement.getBoundingClientRect();if(!r.width||!r.height)return;a.size(Math.round(r.width),Math.round(r.height),Math.min(devicePixelRatio||1,small?1.5:1.75));a.dirty=1};
 let last=0,tick=0;a.dirty=1;a.fit=fit;a.go=n=>{a.shot(n,calm);a.dirty=1};
 new ResizeObserver(fit).observe(canvas.parentElement);fit();a.rd.shadowMap.needsUpdate=true;
 const loop=t=>{requestAnimationFrame(loop);if(document.hidden||a.off)return;const dt=Math.min(.05,(t-last)/1000);last=t;const mv=a.step(dt);if(!calm&&t-tick>83){tick=t;a.idle(t/1000);a.extra?.(t/1000);a.dirty=1}if(mv||a.dirty){a.dirty=0;a.render();onFrame?.(a)}};
 a.shot('all',1);requestAnimationFrame(loop);return a}
