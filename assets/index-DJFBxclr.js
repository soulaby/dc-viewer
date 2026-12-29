const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./register_types.CkA3Rryn.js","./needle-engine@5.1.16.js","./rolldown-runtime.BLXQ4ufn.js","./three@0.169.19.js","./needle-engine-ui.DvM1u0Gv.js","./materialx.DvJMl2Rl.js","./three-mesh-ui.O34mAuWa.js","./three-examples@0.169.19.js","./gltf-progressive.p8-ugxSO.js","./needle-engine-webxr.BF-aKTTM.js","./needle-engine.extras.nFwInDZd.js","./needle-engine-particles.B1lP8S0P.js","./three-quarks.DOzKtc4U.js","./needle-engine.extras.C_vI_cAQ.js","./three-mesh-bvh.ChRejLuE.js"])))=>i.map(i=>d[i]);
import{n as e}from"./materialx.DvJMl2Rl.js";import"./needle-engine@5.1.16.js";import{Cs as t,E as n,Ma as r,Pr as i,Xi as a,Zi as o,ea as s,k as c,na as l,pt as u,sn as d,ta as f,ui as p,ws as m,wt as h}from"./needle-engine-ui.DvM1u0Gv.js";import{$ as g,$t as _,B as v,Bt as y,Dn as b,Dr as x,E as S,Er as C,F as w,H as T,It as E,J as D,Jn as O,Jt as k,Lr as A,Mr as j,Nr as M,O as N,On as P,Pr as F,Qt as I,Rr as L,Rt as R,Tr as ee,Wn as te,Xt as z,Y as ne,Yn as re,Z as ie,Zn as B,Zt as V,_ as ae,_n as oe,_t as se,b as H,bn as ce,br as le,dt as ue,er as U,f as de,fn as fe,ft as pe,gn as me,gt as he,h as W,hn as ge,hr as _e,in as ve,ir as G,it as ye,mn as be,nr as K,on as xe,ot as Se,pr as Ce,qn as we,rt as Te,st as Ee,tr as De,u as Oe,v as ke,vn as Ae,wn as q,wr as J,y as je,yr as Me,yt as Ne}from"./three@0.169.19.js";import{A as Pe,M as Fe,y as Ie}from"./three-examples@0.169.19.js";import{t as Le}from"./three-examples.extras@0.169.19.js";import{Dt as Re,Et as ze,Rt as Y,Wt as Be,Zt as Ve,bt as He,xt as Ue,zt as We}from"./needle-engine-webxr.BF-aKTTM.js";import{B as Ge,W as Ke}from"./needle-engine.extras.nFwInDZd.js";import{c as qe,g as Je,l as Ye,r as Xe,s as Ze,w as Qe}from"./needle-engine.extras.C_vI_cAQ.js";import{t as $e}from"./needle-engine-particles.B1lP8S0P.js";import{i as et}from"./gltf-progressive.p8-ugxSO.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),globalThis[`needle:dependencies:ready`]=e(()=>import(`./register_types.CkA3Rryn.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url);var tt=[];globalThis[`needle:codegen_files`]=tt,tt.push(`./assets/DC.glb`),typeof window<`u`&&document.addEventListener(`DOMContentLoaded`,()=>{let e=document.querySelector(`needle-engine`);e&&e.getAttribute(`src`)===null&&(e.setAttribute(`hash`,`1798515706437`),e.setAttribute(`src`,JSON.stringify(tt)))}),console.log(`Made with ♥ by 🌵 Needle - https://needle.tools — Version 5.1.16`);var nt=1<<29,rt=-536870913,it={inside:!1};function at(e){return e.layers.mask===nt}var ot=class extends u{moveSpeed=7;fastMultiplier=3;lookSensitivity=.2;minMoveSpeed=.1;maxMoveSpeed=100;positionDamping=20;rotationDamping=20;flyAcceleration=15;showAllLayers=!0;framedAtFov=40;minZoomDistance=9;maxZoomDistance=50;minHeight=4;maxHeight=60;groundLevel=-6.5;wheelStep=.15;wheelMaxDistance=0;orbitKeepAbove=!0;orbitPivot=null;pivotOffset=new M;orbitAtClick=!1;orbitPoint=null;pivotWorld(){return this.orbitPivot.getWorldPosition(new M).add(this.pivotOffset)}dragEnabled=!0;middlePanEnabled=!0;panSpeed=1;rightButtonEnabled=!0;autoOrbitSpeed=0;autoOrbitIdle=4;orbitBounds=null;autoDist=0;lastInput=-1e9;autoOrbiting=!1;zoomSmoothing=7;zoomEaseZone=4;pendingZoom=0;originalCullingMask=null;target={pos:new M,yaw:0,pitch:0,dist:10};current={pos:new M,yaw:0,pitch:0,dist:10};velocity=new M;orbitAnchored=!1;home={pos:new M,yaw:0,pitch:0,dist:10};pendingOrbit=!1;orbitAboveGround=!1;mode=`none`;keys=new Set;lastX=0;lastY=0;downX=0;downY=0;downButton=-1;activePointer=-1;fingers=new Map;pinch={x:0,y:0,gap:0};touchPanRange=60;room=null;outside=null;turnDist=null;selected=null;selectionHelper=null;showSelectionBox=!1;exported={pos:new M,quat:new q};transition=null;clickAt=null;raycaster=new O;tmpQuat=new q;tmpEuler=new g(0,0,0,`YXZ`);tmpVec=new M;get canvas(){return this.context.renderer.domElement}get fovRad(){let e=this.context.mainCamera;return k.degToRad(e?.fov??60)}awake(){this.exported.pos.copy(this.gameObject.worldPosition),this.exported.quat.copy(this.gameObject.worldQuaternion),this.syncFromTransform()}get exportedPose(){return{pos:this.exported.pos.clone(),quat:this.exported.quat.clone()}}get view(){return{pos:this.target.pos.clone(),quat:this.rotationOf(this.target).clone()}}get moving(){return this.transition!==null}get locked(){return!!this.transition?.locked}flyTo(e,t,n=1.8,r=!1){let i={pos:e.clone(),yaw:0,pitch:0,dist:this.target.dist};this.tmpEuler.setFromQuaternion(t,`YXZ`),i.pitch=this.tmpEuler.x,i.yaw=this.tmpEuler.y;let a={pos:this.current.pos.clone(),yaw:this.current.yaw,pitch:this.current.pitch,dist:this.current.dist};i.yaw=a.yaw+k.euclideanModulo(i.yaw-a.yaw+Math.PI,Math.PI*2)-Math.PI;let o=new M(0,0,-1).applyQuaternion(t).y,s=i.pos.y-this.groundLevel;o<-.02&&s>0&&(i.dist=s/-o),this.pendingZoom=0,this.velocity.set(0,0,0),this.orbitAnchored=!1,this.transition={from:a,to:i,t:0,seconds:Math.max(.05,n),locked:r}}enterRoom(e){this.stopMove(),this.outside??={home:ct(this.home),target:ct(this.target),values:st.map(([e])=>this[e])};for(let[e,t]of st)this[e]=t;this.groundLevel=e.floor,this.room=e.box.clone(),this.tmpEuler.setFromQuaternion(e.quat,`YXZ`);let t={pos:e.pos.clone(),yaw:this.tmpEuler.y,pitch:this.tmpEuler.x,dist:2},n=this.forwardOf(t).y;n<-.02&&(t.dist=(t.pos.y-e.floor)/-n),this.jumpTo(t),lt(this.home,t),this.applyLayerVisibility()}leaveRoom(){let e=this.outside;e&&(this.outside=null,this.room=null,st.forEach(([t],n)=>{this[t]=e.values[n]}),lt(this.home,e.home),this.jumpTo(e.target),this.applyLayerVisibility())}jumpTo(e){this.transition=null,this.pendingZoom=0,this.velocity.set(0,0,0),this.orbitAnchored=!1,this.pendingOrbit=!1,this.mode=`none`,this.clickAt=null,this.setSelected(null),lt(this.target,e),lt(this.current,e),this.gameObject.worldPosition=e.pos,this.gameObject.worldQuaternion=this.rotationOf(e)}stopMove(){if(!this.transition)return;this.transition=null;let e=this.current,t=this.target;t.pos.copy(e.pos),t.yaw=e.yaw,t.pitch=e.pitch,t.dist=e.dist}updateTransition(e){let t=this.transition;t.t=Math.min(t.seconds,t.t+e);let n=t.t/t.seconds,r=n<.5?4*n*n*n:1-(-2*n+2)**3/2,i=this.current,a=t.from,o=t.to;i.pos.lerpVectors(a.pos,o.pos,r),i.yaw=k.lerp(a.yaw,o.yaw,r),i.pitch=k.lerp(a.pitch,o.pitch,r),i.dist=k.lerp(a.dist,o.dist,r);let s=this.target;s.pos.copy(i.pos),s.yaw=i.yaw,s.pitch=i.pitch,s.dist=i.dist,this.gameObject.worldPosition=i.pos,this.gameObject.worldQuaternion=this.rotationOf(i),n>=1&&(this.transition=null)}start(){let e=this.gameObject.getComponent(c)?.controls?.target;if(e){let t=this.current.pos.distanceTo(e);t>.01&&(this.current.dist=this.target.dist=t)}this.pullBackForLens(),this.home.pos.copy(this.current.pos),this.home.yaw=this.current.yaw,this.home.pitch=this.current.pitch,this.home.dist=this.current.dist,this.applyLayerVisibility()}pullBackForLens(){let e=this.context.mainCamera?.fov;if(!e||!(this.framedAtFov>e))return;let t=Math.tan(k.degToRad(this.framedAtFov)/2)/Math.tan(k.degToRad(e)/2);for(let e of[this.current,this.target]){let n=e.pos.clone().addScaledVector(this.forwardOf(e),e.dist);e.dist*=t,e.pos.copy(n).addScaledVector(this.forwardOf(e),-e.dist)}this.moveSpeed*=t}get desiredCullingMask(){return this.originalCullingMask===null?null:this.room?1<<29:(this.showAllLayers?0xffffffff:this.originalCullingMask)&rt}applyLayerVisibility(){let e=this.context.mainCameraComponent,t=this.context.mainCamera;if(!e||!t)return;this.originalCullingMask===null&&(this.originalCullingMask=e.cullingMask);let n=this.desiredCullingMask;e.cullingMask=n,t.layers.mask=n,this.raycaster.layers.mask=n}onEnable(){this.syncFromTransform();let e=this.canvas;e.addEventListener(`pointerdown`,this.handlePointerDown),e.addEventListener(`pointermove`,this.handlePointerMove),e.addEventListener(`pointerup`,this.handlePointerUp),e.addEventListener(`pointercancel`,this.handlePointerUp),e.addEventListener(`wheel`,this.handleWheel,{passive:!1}),e.addEventListener(`contextmenu`,this.handleContextMenu),e.addEventListener(`dblclick`,this.handleDoubleClick),window.addEventListener(`keydown`,this.handleKeyDown),window.addEventListener(`keyup`,this.handleKeyUp),window.addEventListener(`blur`,this.handleBlur)}onDisable(){let e=this.canvas;e.removeEventListener(`pointerdown`,this.handlePointerDown),e.removeEventListener(`pointermove`,this.handlePointerMove),e.removeEventListener(`pointerup`,this.handlePointerUp),e.removeEventListener(`pointercancel`,this.handlePointerUp),e.removeEventListener(`wheel`,this.handleWheel),e.removeEventListener(`contextmenu`,this.handleContextMenu),e.removeEventListener(`dblclick`,this.handleDoubleClick),window.removeEventListener(`keydown`,this.handleKeyDown),window.removeEventListener(`keyup`,this.handleKeyUp),window.removeEventListener(`blur`,this.handleBlur),this.setSelected(null),this.mode=`none`,this.fingers.clear(),this.activePointer=-1,this.keys.clear(),this.velocity.set(0,0,0)}update(){let e=Math.min(this.context.time.deltaTime,.1);if(e<=0)return;this.transition?this.updateTransition(e):(this.updateFly(e),this.followTwoFingers(),this.updateZoom(e),this.keepHeight(),this.updateAutoOrbit(e),this.updateSmoothing(e)),this.selectionHelper?.update();let t=this.context.mainCamera,n=this.desiredCullingMask;t&&(n===null||(t.layers.mask|0)!=(n|0))&&this.applyLayerVisibility()}updateAutoOrbit(e){let t=this.activePointer!==-1||this.keys.size>0||this.fingers.size>0||this.pendingZoom!==0||this.mode!==`none`;if(!this.orbitPivot||this.autoOrbitSpeed<=0||t||this.context.time.time-this.lastInput<this.autoOrbitIdle){this.autoOrbiting=!1;return}this.autoOrbiting||(this.pivotAtViewCentre(),this.orbitAnchored=!0,this.autoOrbiting=!0,this.autoDist=this.target.dist);let n=this.target;n.yaw-=k.degToRad(this.autoOrbitSpeed)*e;let r=this.pivotWorld();n.dist=this.orbitBounds?Math.min(this.autoDist,Math.max(.3,ut(this.orbitBounds,r,this.forwardOf(n).negate())-.3)):this.autoDist,n.pos.copy(r).addScaledVector(this.forwardOf(n),-n.dist)}updateZoom(e){if(this.pendingZoom===0)return;if(this.mode===`fly`||this.mode===`orbit`&&this.orbitPivot){this.pendingZoom=0;return}let t=this.pendingZoom*ft(this.zoomSmoothing,e);this.pendingZoom-=t,Math.abs(this.pendingZoom)<1e-4&&(this.pendingZoom=0),this.dolly(t)===0&&(this.pendingZoom=0)}maxDistanceNow(e){let t=Math.max(0,-e);return this.maxHeight>0?Math.max(this.maxZoomDistance,this.maxHeight*t):this.maxZoomDistance}keepHeight(){let e=this.target.pos,t=this.minHeight>0?this.groundLevel+this.minHeight:-1/0,n=this.maxHeight>0?this.groundLevel+this.maxHeight:1/0;e.y<t?e.y=t:e.y>n&&(e.y=n),this.room?.clampPoint(e,e)}distanceToViewCentre(){let e=this.forwardOf(this.target).y,t=this.target.pos.y-this.groundLevel;return e>-.02||t<=0?-1:t/-e}updateFly(e){let t=this.tmpVec.set(0,0,0);if(this.mode===`fly`&&(this.keys.has(`KeyW`)&&--t.z,this.keys.has(`KeyS`)&&(t.z+=1),this.keys.has(`KeyA`)&&--t.x,this.keys.has(`KeyD`)&&(t.x+=1),this.keys.has(`KeyE`)&&(t.y+=1),this.keys.has(`KeyQ`)&&--t.y,t.lengthSq()>0)){let e=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`);t.normalize().multiplyScalar(this.moveSpeed*(e?this.fastMultiplier:1)).applyQuaternion(this.rotationOf(this.target))}this.velocity.lerp(t,ft(this.flyAcceleration,e)),this.velocity.lengthSq()<1e-8?this.velocity.set(0,0,0):(this.orbitAnchored=!1,this.target.pos.addScaledVector(this.velocity,e))}updateSmoothing(e){let t=ft(this.positionDamping,e),n=ft(this.rotationDamping,e),r=this.current,i=this.target;if(this.orbitPoint){r.yaw=k.lerp(r.yaw,i.yaw,n),r.pitch=k.lerp(r.pitch,i.pitch,n),r.dist=k.lerp(r.dist,i.dist,t);let e=this.rotationOf(r).clone().multiply(this.rotationOf(i).clone().invert());r.pos.copy(i.pos).sub(this.orbitPoint).applyQuaternion(e).add(this.orbitPoint)}else if(this.orbitAnchored){let e=this.pivotOf(r),a=this.pivotOf(i);e.lerp(a,t),r.yaw=k.lerp(r.yaw,i.yaw,n),r.pitch=k.lerp(r.pitch,i.pitch,n),r.dist=k.lerp(r.dist,i.dist,t),r.pos.copy(e).addScaledVector(this.forwardOf(r),-r.dist)}else r.pos.lerp(i.pos,t),r.yaw=k.lerp(r.yaw,i.yaw,n),r.pitch=k.lerp(r.pitch,i.pitch,n),r.dist=k.lerp(r.dist,i.dist,t);if(r.pos.distanceToSquared(i.pos)<1e-10&&Math.abs(r.yaw-i.yaw)<1e-6&&Math.abs(r.pitch-i.pitch)<1e-6){if(this.isAtTransform())return;r.pos.copy(i.pos),r.yaw=i.yaw,r.pitch=i.pitch,r.dist=i.dist}this.minHeight>0&&r.pos.y<this.groundLevel+this.minHeight&&(r.pos.y=this.groundLevel+this.minHeight),this.gameObject.worldPosition=r.pos,this.gameObject.worldQuaternion=this.rotationOf(r)}handlePointerDown=e=>{if(this.lastInput=this.context.time.time,!this.locked&&this.dragEnabled){if(e.pointerType===`touch`){if(this.fingers.size>=2)return;if(this.fingers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.fingers.size===2){this.startTwoFingers(e.pointerId);return}}if(this.activePointer===-1){if(this.stopMove(),this.turnDist=null,this.orbitPoint=null,e.button===2){if(!this.rightButtonEnabled){e.preventDefault();return}this.mode=e.altKey?`zoom`:`fly`}else if(e.button===1){if(!this.middlePanEnabled){e.preventDefault();return}this.mode=`pan`}else this.mode=e.button===0&&e.altKey?e.ctrlKey?`pan`:`orbit`:`none`;this.mode===`orbit`?this.orbitAnchored=!0:this.mode!==`none`&&(this.orbitAnchored=!1),this.pendingOrbit=e.button===0&&this.mode===`none`,this.orbitAboveGround=!1,this.activePointer=e.pointerId,this.downButton=e.button,this.lastX=this.downX=e.clientX,this.lastY=this.downY=e.clientY,this.canvas.setPointerCapture(e.pointerId),e.button===1&&e.preventDefault()}}};handlePointerMove=e=>{let t=this.fingers.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY),this.fingers.size===2||e.pointerId!==this.activePointer)return;let n=e.clientX-this.lastX,r=e.clientY-this.lastY;if(this.lastX=e.clientX,this.lastY=e.clientY,n===0&&r===0)return;if(this.pendingOrbit){if(Math.hypot(e.clientX-this.downX,e.clientY-this.downY)<dt(e))return;this.pendingOrbit=!1,this.pendingZoom=0,this.turnDist=null,this.mode=`orbit`,this.orbitAboveGround=!0,this.orbitAtClick&&!this.orbitPivot?(this.orbitPoint=this.pointAt(this.downX,this.downY),this.target.pos.copy(this.current.pos),this.target.yaw=this.current.yaw,this.target.pitch=this.current.pitch,this.velocity.set(0,0,0),this.orbitAnchored=!1):(this.pivotAtViewCentre(),this.orbitAnchored=!0)}let i=this.target;switch(this.mode){case`fly`:this.rotate(n,r);break;case`orbit`:{if(this.orbitPoint){let e=this.orbitPoint,t=this.rotationOf(i).clone(),a=i.pitch;this.rotate(n,r);let o=()=>e.clone().add(i.pos.clone().sub(e).applyQuaternion(this.rotationOf(i).clone().multiply(t.clone().invert()))),s=o(),c=this.minHeight>0?this.groundLevel+this.minHeight:-1/0;s.y<c&&(i.pitch=a,s=o()),i.pos.copy(s);break}let e=this.orbitPivot?this.pivotWorld():void 0;e&&(i.dist=Math.max(.2,i.pos.distanceTo(e)));let t=e??this.pivotOf(i),a=i.pitch;this.rotate(n,r);let o=this.minHeight>0?this.groundLevel+this.minHeight:-1/0;if(isFinite(o)&&i.dist>.001){let e=(t.y-o)/i.dist;e<1&&(i.pitch=Math.min(i.pitch,Math.asin(Math.max(-1,e))))}this.orbitAboveGround&&this.orbitKeepAbove&&(i.pitch=Math.min(i.pitch,Math.max(a,-.06)));let s=this.room??(this.orbitPivot?this.orbitBounds:null);s&&(this.turnDist??=i.dist,i.dist=Math.min(this.turnDist,Math.max(.2,ut(s,t,this.forwardOf(i).negate())-(this.room?0:.3)))),i.pos.copy(t).addScaledVector(this.forwardOf(i),-i.dist);break}case`pan`:{let e=this.panSpeed*(2*Math.tan(this.fovRad/2)*i.dist)/Math.max(1,this.canvas.clientHeight),t=this.rotationOf(i),a=new M(1,0,0).applyQuaternion(t),o=new M(0,1,0).applyQuaternion(t),s=a.multiplyScalar(-n*e).addScaledVector(o,r*e);i.pos.add(s),this.orbitPivot&&this.pivotOffset.add(s);break}case`zoom`:this.dolly((n-r)*.01)}};handlePointerUp=e=>{let t=this.fingers.size===2;if(t&&this.followTwoFingers(),this.fingers.delete(e.pointerId)&&t){this.endTwoFingers(e.pointerId);return}if(e.pointerId!==this.activePointer)return;let n=Math.hypot(e.clientX-this.downX,e.clientY-this.downY);this.downButton===0&&this.mode===`none`&&n<dt(e)&&(this.clickAt=new j(e.clientX,e.clientY)),this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId),this.activePointer=-1,this.downButton=-1,this.mode=`none`,this.pendingOrbit=!1};startTwoFingers(e){this.locked||(this.stopMove(),this.canvas.setPointerCapture(e),this.activePointer=-1,this.downButton=-1,this.mode=`none`,this.pendingOrbit=!1,this.orbitAnchored=!1,this.pendingZoom=0,this.clickAt=null,this.pinch=this.betweenFingers())}betweenFingers(){let[e,t]=[...this.fingers.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,gap:Math.hypot(e.x-t.x,e.y-t.y)}}followTwoFingers(){if(this.fingers.size!==2)return;let{x:e,y:t,gap:n}=this.pinch;this.pinch=this.betweenFingers();let{x:r,y:i,gap:a}=this.pinch;if(e===r&&t===i&&n===a||(this.slide(e,t,r,i),n<1||a<1||n===a))return;let o=this.belowHorizon(i),s=this.groundAt(r,o);this.dolly(k.clamp(1-n/a,-.5,.5))!==0&&this.shift(s.sub(this.groundAt(r,o)))}endTwoFingers(e){this.canvas.hasPointerCapture(e)&&this.canvas.releasePointerCapture(e);let[t]=[...this.fingers.entries()];t&&(this.activePointer=t[0],this.downButton=-1,this.mode=`none`,this.pendingOrbit=!0,this.orbitAboveGround=!1,this.lastX=this.downX=t[1].x,this.lastY=this.downY=t[1].y)}slide(e,t,n,r){let i=Math.max(0,this.belowHorizon(t)-t,this.belowHorizon(r)-r);this.shift(this.groundAt(e,t+i).sub(this.groundAt(n,r+i)))}shift(e){let t=this.target.pos;if(this.touchPanRange>0){let t=this.centreOf(this.target),n=this.centreOf(this.home),r=Math.hypot(t.x-n.x,t.z-n.z),i=Math.hypot(t.x+e.x-n.x,t.z+e.z-n.z);if(i>this.touchPanRange&&i>r)return}t.x+=e.x,t.z+=e.z}belowHorizon(e){let t=this.canvas.getBoundingClientRect(),n=k.clamp(-Math.asin(.2)-this.target.pitch,-1.2,1.2),r=t.top+t.height/2*(1-Math.tan(n)/Math.tan(this.fovRad/2));return Math.max(e,r)}groundAt(e,t){let n=this.canvas.getBoundingClientRect(),r=Math.tan(this.fovRad/2)/(n.height/2),i=new M((e-n.left-n.width/2)*r,-(t-n.top-n.height/2)*r,-1).applyQuaternion(this.rotationOf(this.target)),a=Math.max(.1,this.target.pos.y-this.groundLevel);return i.multiplyScalar(a/Math.max(.05,-i.y)).add(this.target.pos)}centreOf(e){let t=this.forwardOf(e),n=e.pos.y-this.groundLevel;return e.pos.clone().addScaledVector(t,t.y<-.02&&n>0?n/-t.y:e.dist)}handleWheel=e=>{if(e.preventDefault(),this.lastInput=this.context.time.time,this.locked)return;this.stopMove();let t=-Math.sign(e.deltaY);t!==0&&(this.mode===`fly`?this.moveSpeed=k.clamp(this.moveSpeed*1.2**t,this.minMoveSpeed,this.maxMoveSpeed):(this.orbitAnchored=!1,this.pendingZoom=k.clamp(this.pendingZoom+t*this.wheelStep,-this.wheelStep*8,this.wheelStep*8)))};handleDoubleClick=e=>{if(e.button!==0||e.altKey)return;let t=this.pick(e.clientX,e.clientY);t&&(this.setSelected(t),this.frameSelected())};handleContextMenu=e=>e.preventDefault();handleKeyDown=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(this.keys.add(e.code),this.lastInput=this.context.time.time,this.locked||(this.transition&&/^(Key[WASDQERF]|Escape)$/.test(e.code)&&this.stopMove(),this.mode!==`fly`&&(e.code===`KeyF`?this.frameSelected():e.code===`KeyR`&&!e.ctrlKey&&!e.metaKey&&!e.altKey?this.goHome():e.code===`Escape`?(this.clickAt=null,this.setSelected(null)):e.code===`KeyH`&&(this.showAllLayers=!this.showAllLayers,this.applyLayerVisibility()))))};handleKeyUp=e=>{this.keys.delete(e.code)};handleBlur=()=>{this.keys.clear()};syncFromTransform(){let e=this.current;e.pos.copy(this.gameObject.worldPosition),this.tmpEuler.setFromQuaternion(this.gameObject.worldQuaternion,`YXZ`),e.pitch=this.tmpEuler.x,e.yaw=this.tmpEuler.y,this.target.pos.copy(e.pos),this.target.yaw=e.yaw,this.target.pitch=e.pitch,this.target.dist=e.dist,this.velocity.set(0,0,0)}isAtTransform(){return this.gameObject.worldPosition.distanceToSquared(this.current.pos)<1e-10}rotationOf(e){return this.tmpEuler.set(e.pitch,e.yaw,0,`YXZ`),this.tmpQuat.setFromEuler(this.tmpEuler)}forwardOf(e){return new M(0,0,-1).applyQuaternion(this.rotationOf(e))}pivotOf(e){return e.pos.clone().addScaledVector(this.forwardOf(e),e.dist)}rotate(e,t){let n=k.degToRad(this.lookSensitivity);this.target.yaw-=e*n,this.target.pitch=k.clamp(this.target.pitch-t*n,-Math.PI/2+.001,Math.PI/2-.001)}faceOrbitPivot(){if(!this.orbitPivot)return;let e=this.pivotWorld().sub(this.current.pos),t=e.length();if(!(t<.05)){for(let n of[this.current,this.target,this.home])n.pos.copy(this.current.pos),n.yaw=Math.atan2(-e.x,-e.z),n.pitch=Math.asin(k.clamp(e.y/t,-1,1)),n.dist=t;this.velocity.set(0,0,0),this.orbitAnchored=!0,this.gameObject.worldPosition=this.current.pos,this.gameObject.worldQuaternion=this.rotationOf(this.current)}}pivotAtViewCentre(){let e=this.context.mainCamera;if(!e)return;if(this.orbitPivot){let e=this.pivotWorld().sub(this.current.pos),t=e.length();if(t>.05){this.target.pos.copy(this.current.pos),this.velocity.set(0,0,0),this.target.yaw=this.current.yaw+k.euclideanModulo(Math.atan2(-e.x,-e.z)-this.current.yaw+Math.PI,Math.PI*2)-Math.PI,this.target.pitch=Math.asin(k.clamp(e.y/t,-1,1)),this.target.dist=t,this.current.dist=t;return}}this.raycaster.setFromCamera(new j(0,0),e);let t=this.raycaster.intersectObjects(this.context.scene.children,!0);for(let e of t){let t=e.object;if(!(!t.isMesh||!t.visible||e.distance<.05)){this.target.pos.copy(this.current.pos),this.target.yaw=this.current.yaw,this.target.pitch=this.current.pitch,this.velocity.set(0,0,0),this.current.dist=this.target.dist=e.distance;return}}}goHome(){this.orbitAnchored=!1,this.orbitPoint=null,this.pivotOffset.set(0,0,0),this.velocity.set(0,0,0);let e=this.target,t=this.current;e.pos.copy(this.home.pos),e.pitch=this.home.pitch,e.dist=this.home.dist;let n=Math.PI*2,r=(this.home.yaw-t.yaw)%n;r>Math.PI?r-=n:r<-Math.PI&&(r+=n),e.yaw=t.yaw+r}dolly(e){this.orbitPoint=null;let t=this.target,n=this.forwardOf(t);if(this.orbitPivot){let r=this.pivotWorld().sub(t.pos),i=r.length();if(i>.001&&r.dot(n)/i>.98){let r=i*e;return r>0&&(r=Math.min(r,Math.max(0,i-.8))),Math.abs(r)<1e-4?0:(t.pos.addScaledVector(n,r),t.dist=i-r,r)}}let r=this.distanceToViewCentre();r>0&&(t.dist=r);let i=(this.wheelMaxDistance>0?Math.min(t.dist,this.wheelMaxDistance):t.dist)*e,a=1/0;if(i>0?(r>0&&this.minZoomDistance>0&&(a=Math.min(a,r-this.minZoomDistance)),n.y<-.001&&this.minHeight>0&&(a=Math.min(a,(t.pos.y-this.groundLevel-this.minHeight)/-n.y)),n.y>.001&&this.maxHeight>0&&(a=Math.min(a,(this.groundLevel+this.maxHeight-t.pos.y)/n.y))):i<0&&(r>0&&this.maxZoomDistance>0&&(a=Math.min(a,this.maxDistanceNow(n.y)-r)),n.y<-.001&&this.maxHeight>0&&(a=Math.min(a,(this.groundLevel+this.maxHeight-t.pos.y)/-n.y)),n.y>.001&&this.minHeight>0&&(a=Math.min(a,(t.pos.y-this.groundLevel-this.minHeight)/n.y))),this.room&&i!==0&&(a=Math.min(a,ut(this.room,t.pos,n.clone().multiplyScalar(Math.sign(i))))),a!==1/0){a=Math.max(0,a);let e=this.zoomEaseZone>0?Math.min(1,a/this.zoomEaseZone):1,t=Math.min(Math.abs(i)*Math.max(e,.08),a);i=Math.sign(i)*(t<1e-4?0:t)}return t.pos.addScaledVector(n,i),t.dist=Math.max(.2,t.dist-i),i}pointAt(e,t){let n=this.context.mainCamera,r=this.canvas.getBoundingClientRect(),i=new j((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1);this.raycaster.setFromCamera(i,n);let a=this.raycaster.intersectObjects(this.context.scene.children,!0);for(let e of a){let t=e.object;if(!t.isMesh||!t.visible||e.distance<.05)continue;let n=Array.isArray(t.material)?t.material[0]:t.material;if(!(n?.transparent&&(n.opacity??1)<.5))return e.point.clone()}return this.raycaster.ray.at(Math.max(2,this.target.dist||5),new M)}pick(e,t){let n=this.context.mainCamera;if(!n)return null;let r=this.canvas.getBoundingClientRect(),i=new j((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1);this.raycaster.setFromCamera(i,n);let a=this.raycaster.intersectObjects(this.context.scene.children,!0);for(let e of a){let t=e.object;if(t.isMesh&&t.visible)return e.object}return null}setSelected(e){this.selected=e,this.selectionHelper&&=(this.selectionHelper.removeFromParent(),this.selectionHelper.geometry.dispose(),null),e&&this.showSelectionBox&&(this.selectionHelper=new ke(e,0xffa500),this.selectionHelper.raycast=()=>{},this.context.scene.add(this.selectionHelper))}frameSelected(){if(this.clickAt&&=(this.setSelected(this.pick(this.clickAt.x,this.clickAt.y)),null),!this.selected)return;let e=new W().setFromObject(this.selected);if(e.isEmpty())return;let t=e.getCenter(new M),n=Math.max(.1,e.getSize(new M).length()/2)/Math.sin(this.fovRad/2)*1.1;this.minZoomDistance>0&&(n=Math.max(n,this.minZoomDistance)),this.maxZoomDistance>0&&(n=Math.min(n,this.maxDistanceNow(this.forwardOf(this.target).y))),this.orbitAnchored=!1,this.velocity.set(0,0,0),this.target.dist=n,this.target.pos.copy(t).addScaledVector(this.forwardOf(this.target),-n)}},st=[[`minZoomDistance`,.8],[`maxZoomDistance`,0],[`minHeight`,0],[`maxHeight`,0],[`groundLevel`,0],[`zoomEaseZone`,.4],[`touchPanRange`,0],[`moveSpeed`,1.2]];function ct(e){return{pos:e.pos.clone(),yaw:e.yaw,pitch:e.pitch,dist:e.dist}}function lt(e,t){e.pos.copy(t.pos),e.yaw=t.yaw,e.pitch=t.pitch,e.dist=t.dist}function ut(e,t,n){let r=1/0;for(let i of[`x`,`y`,`z`])Math.abs(n[i])<1e-6||(r=Math.min(r,((n[i]>0?e.max[i]:e.min[i])-t[i])/n[i]));return Math.max(0,r)}function dt(e){return e.pointerType===`touch`?10:4}function ft(e,t){return 1-Math.exp(-e*t)}K.fog_fragment=`
#ifdef USE_FOG
    #ifdef FOG_EXP2
        float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
        float aerialK = 1.0 - exp( - fogDensity * ${1.6.toFixed(3)} * vFogDepth );
        float aerialLuma = dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
        gl_FragColor.rgb = mix( gl_FragColor.rgb, vec3( aerialLuma ), aerialK * ${.45.toFixed(3)} );
        fogFactor = 1.0 - ( 1.0 - fogFactor ) * ( 1.0 - aerialK * ${.14.toFixed(3)} );
    #else
        float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`;var pt=class{context;settings;base;fog;dome;skyColor;hazeColor;_on=!1;tint=new N(1,1,1);get on(){return this._on}constructor(e,t,n){this.context=e,this.settings=n,this.fog=t,this.base={density:t.density,color:t.color.clone()},this.hazeColor=new N(n.color),this.skyColor=new N(n.skyColor??n.color);let r=(e.mainCamera?.far??1e3)*.9,i=new Ce(r,48,32),a=i.attributes.position,o=new Float32Array(a.count*4);for(let e=0;e<a.count;e++){let t=Math.asin(Math.max(-1,Math.min(1,a.getY(e)/r)))*180/Math.PI,i=t<=0?1:Math.exp(-t/n.skyFalloffDeg);o[e*4]=o[e*4+1]=o[e*4+2]=1,o[e*4+3]=n.skyZenith+(n.skyHorizon-n.skyZenith)*i}i.setAttribute(`color`,new Te(o,4));let s=new I({color:new N(n.skyColor??n.color),vertexColors:!0,transparent:!0,side:1,depthWrite:!1,fog:!1});this.dome=new V(i,s),this.dome.name=`HazeSky`,this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1,this.dome.raycast=()=>{},this.dome.visible=!1,e.scene.add(this.dome)}set(e){this._on=e,this.fog.density=e?this.settings.density:this.base.density,this.dome.visible=e,this.applyColors()}applyColors(){this.fog.color.copy(this._on?this.hazeColor:this.base.color).multiply(this.tint),this.dome.material.color.copy(this.skyColor).multiply(this.tint)}toggle(){this.set(!this._on)}update(){if(this.applyColors(),!this._on)return;let e=this.context.mainCamera;e&&e.getWorldPosition(this.dome.position)}},mt={uniforms:{tSrc:{value:null},texel:{value:new j},dir:{value:new j(1,0)},sigma:{value:1},stepPx:{value:1},lod:{value:0}},vertexShader:`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D tSrc;
uniform vec2 texel;
uniform vec2 dir;
uniform float sigma;
uniform float stepPx;
uniform float lod;
varying vec2 vUv;
void main() {
    vec3 sum = textureLod( tSrc, vUv, lod ).rgb;
    float wsum = 1.0;
    float k = -0.5 / ( sigma * sigma );
    for ( int i = 1; i <= 24; i++ ) {
        float x = float( i ) * stepPx;
        if ( x > 3.0 * sigma ) break;
        float w = exp( x * x * k );
        vec2 o = dir * texel * x;
        sum += ( textureLod( tSrc, vUv + o, lod ).rgb + textureLod( tSrc, vUv - o, lod ).rgb ) * w;
        wsum += 2.0 * w;
    }
    gl_FragColor = vec4( sum / wsum, 1.0 );
}`},ht=class extends u{floors=[];floorName=`Floor`;strength=1;coat=.7;coatPower=3;blur=.2;distortion=.03;resolutionScale=.5;samples=4;roughness=null;idleInterval=.2;skipSmallerThan=2;skipLowerThan=1.5;mirrorOnly=[];tileSize=0;tileJoint=.004;tileJointDark=.35;tileVariation=.03;glossVariation=0;scuff=0;distanceBlur=0;distanceBlurLevels=4;distanceFade=0;distanceFadeMin=.3;distanceStreak=0;skipMaterials=[];highlightSoft=0;creaseDark=0;creaseWidth=.05;creaseRoom=null;creaseBoxes=[];uniforms={tileSize:{value:0},tileJoint:{value:.004},tileJointDark:{value:.35},tileVariation:{value:.03},glossVariation:{value:0},scuff:{value:0},reflMap:{value:null},reflMatrix:{value:new z},reflStrength:{value:1},reflCoat:{value:.5},reflCoatPower:{value:3},reflDistortion:{value:.03},reflTexel:{value:new j(1,1)},reflDepth:{value:null},reflSoft:{value:null},reflInvVP:{value:new z},reflDistBlur:{value:0},reflDistLevels:{value:4},reflDistFade:{value:0},reflDistFadeMin:{value:.3},reflStreak:{value:0},reflHiSoft:{value:0},creaseDark:{value:0},creaseWidth:{value:.05},creaseRoom:{value:new F(-1e5,-1e5,1e5,1e5)},creaseCount:{value:0},creaseBox:{value:Array.from({length:16},()=>new F)}};patched=new Map;hidden=[];hiddenState=[];skipped=[];skippedState=[];nextSkipScan=0;lastView=new Float64Array(34);lastLights=``;lastRender=-1;renders=0;rendersFrom=0;lights=[];virtualCam=new me;rt;blurA;blurB;blurMaterial=new G({uniforms:mt.uniforms,vertexShader:mt.vertexShader,fragmentShader:mt.fragmentShader,depthTest:!1,depthWrite:!1});quad=new Le(this.blurMaterial);planeY=0;size=new j;box=new W;v0=new M;v1=new M;v2=new M;planeNormal=new M(0,1,0);rot=new z;plane=new oe;clip=new F;q=new F;start(){if(!this.floors.length){let e=RegExp(`^${this.floorName}(_\\d+)?$`);this.context.scene.traverse(t=>{t.isMesh&&e.test(t.name)&&this.floors.push(t)})}if(!this.floors.length)console.warn(`[FloorReflection] No mesh named "${this.floorName}" found`),this.enabled=!1;else{this.planeY=-1/0;for(let e of this.floors)e.updateWorldMatrix(!0,!1),this.planeY=Math.max(this.planeY,this.box.setFromObject(e).max.y);for(let e of this.floors)this.assignMaterial(e);this.context.scene.traverse(e=>{let t=e;t.isMesh&&t.geometry&&!t.isInstancedMesh&&!t.isSkinnedMesh&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&(t.updateWorldMatrix(!0,!1),this.box.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),this.box.max.y<=this.planeY+.005&&this.hidden.push(t)))});for(let e of this.floors)this.hidden.includes(e)||this.hidden.push(e)}}onDisable(){this.uniforms.reflStrength.value=0,this.uniforms.reflCoat.value=0}onDestroy(){this.rt?.dispose(),this.blurA?.dispose(),this.blurB?.dispose(),this.blurMaterial.dispose(),this.quad.dispose()}onBeforeRender(){if(it.inside)return;let e=this.context.renderer,t=this.context.mainCamera;if(!t||!this.floors.length||e.xr.isPresenting)return;for(let e of this.floors)this.assignMaterial(e);this.uniforms.reflStrength.value=this.strength,this.uniforms.reflCoat.value=this.coat,this.uniforms.reflCoatPower.value=this.coatPower,this.uniforms.reflDistortion.value=this.distortion,this.uniforms.reflDistBlur.value=this.distanceBlur,this.uniforms.reflDistLevels.value=this.distanceBlurLevels,this.uniforms.reflDistFade.value=this.distanceFade,this.uniforms.reflDistFadeMin.value=this.distanceFadeMin,this.uniforms.reflStreak.value=this.distanceStreak,this.uniforms.reflHiSoft.value=this.highlightSoft,this.uniforms.creaseDark.value=this.creaseDark,this.uniforms.creaseWidth.value=this.creaseWidth,this.creaseRoom&&this.uniforms.creaseRoom.value.copy(this.creaseRoom),this.uniforms.creaseCount.value=Math.min(16,this.creaseBoxes.length);for(let e=0;e<this.uniforms.creaseCount.value;e++)this.uniforms.creaseBox.value[e].copy(this.creaseBoxes[e]);this.uniforms.tileSize.value=this.tileSize,this.uniforms.tileJoint.value=this.tileJoint,this.uniforms.tileJointDark.value=this.tileJointDark,this.uniforms.tileVariation.value=this.tileVariation,this.uniforms.glossVariation.value=this.glossVariation,this.uniforms.scuff.value=this.scuff,t.updateMatrixWorld();let n=this.v0.setFromMatrixPosition(t.matrixWorld);if(n.y<=this.planeY){this.uniforms.reflStrength.value=0,this.uniforms.reflCoat.value=0;return}this.ensureTargets();let r=this.rt;if(!this.needsRender(t))return;let i=this.v1.set(n.x,this.planeY,n.z),a=this.planeNormal,o=this.virtualCam,s=this.v2.subVectors(i,n).reflect(a).negate().add(i);o.position.copy(s),this.rot.extractRotation(t.matrixWorld);let c=new M(0,0,-1).applyMatrix4(this.rot).add(n),l=new M().subVectors(i,c).reflect(a).negate().add(i);o.up.set(0,1,0).applyMatrix4(this.rot).reflect(a),o.lookAt(l),o.far=t.far??1e3,o.layers.mask=t.layers.mask,o.updateMatrixWorld(),o.projectionMatrix.copy(t.projectionMatrix),this.uniforms.reflMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),this.plane.setFromNormalAndCoplanarPoint(a,i).applyMatrix4(o.matrixWorldInverse),this.clip.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant);let u=o.projectionMatrix.elements;this.q.set((Math.sign(this.clip.x)+u[8])/u[0],(Math.sign(this.clip.y)+u[9])/u[5],-1,(1+u[10])/u[14]),this.clip.multiplyScalar(2/this.clip.dot(this.q)),u[2]=this.clip.x,u[6]=this.clip.y,u[10]=this.clip.z+1,u[14]=this.clip.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),this.uniforms.reflInvVP.value.multiplyMatrices(o.matrixWorld,o.projectionMatrixInverse);for(let e=0;e<this.hidden.length;e++)this.hiddenState[e]=this.hidden[e].visible,this.hidden[e].visible=!1;for(let e=0;e<this.skipped.length;e++)this.skippedState[e]=this.skipped[e].visible,this.skipped[e].visible=!1;for(let e of this.mirrorOnly)e.visible=!0;let d=e.getRenderTarget(),f=e.xr.enabled,p=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(r),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear();try{e.render(this.context.scene,o)}finally{for(let e=0;e<this.hidden.length;e++)this.hidden[e].visible=this.hiddenState[e];for(let e=0;e<this.skipped.length;e++)this.skipped[e].visible=this.skippedState[e];for(let e of this.mirrorOnly)e.visible=!1}let m=this.blur*.06*r.height;if(m>.35){let t=Math.max(1,m/6),n=Math.log2(t),i=this.blurMaterial.uniforms;i.sigma.value=m,i.stepPx.value=t,i.lod.value=n,i.texel.value.set(1/r.width,1/r.height),i.tSrc.value=r.texture,i.dir.value.set(1,0),e.setRenderTarget(this.blurA),this.quad.render(e),i.tSrc.value=this.blurA.texture,i.dir.value.set(0,1),e.setRenderTarget(this.blurB),this.quad.render(e),this.uniforms.reflMap.value=this.blurB.texture,this.uniforms.reflSoft.value=this.blurB.texture}else this.uniforms.reflMap.value=r.texture,this.uniforms.reflSoft.value=r.texture;e.xr.enabled=f,e.shadowMap.autoUpdate=p,e.setRenderTarget(d)}needsRender(e){let t=this.context.time.realtimeSinceStartup;t>=this.nextSkipScan&&(this.nextSkipScan=t+(t<60?3:15),this.findSkipped());let n=this.lastView,r=this.lastRender>=0,i=(e,t)=>{n[e]!==t&&(n[e]=t,r=!1)},a=e.matrixWorld.elements,o=e.projectionMatrix.elements;for(let e=0;e<16;e++)i(e,a[e]),i(16+e,o[e]);i(32,this.size.x),i(33,this.size.y);let s=``;for(let e of this.lights){let t=e.matrixWorld.elements;s+=`${+!!e.visible}${t[12].toFixed(2)},${t[13].toFixed(2)},${t[14].toFixed(2)},${e.intensity.toFixed(3)},${e.color.r.toFixed(3)}${e.color.g.toFixed(3)}${e.color.b.toFixed(3)};`}return s!==this.lastLights&&(this.lastLights=s,r=!1),r&&this.idleInterval>0&&t-this.lastRender<this.idleInterval?!1:(this.lastRender=t,this.renders++,!0)}findSkipped(){let e=[],t=[],n=this.box,r=this.v2;this.context.scene.traverse(i=>{if(i.isDirectionalLight){t.push(i);return}let a=i;if(a.isMesh&&a.geometry&&!a.isSkinnedMesh&&!this.hidden.includes(a)){for(let e=a;e;e=e.parent)if(this.mirrorOnly.includes(e))return;if(a.isInstancedMesh)a.computeBoundingBox(),n.copy(a.boundingBox).applyMatrix4(a.matrixWorld);else{if(a.geometry.boundingBox||a.geometry.computeBoundingBox(),!a.geometry.boundingBox)return;n.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld)}this.skipMaterials.length&&(Array.isArray(a.material)?a.material:[a.material]).some(e=>this.skipMaterials.includes(e?.name))?e.push(a):(n.getSize(r),(Math.max(r.x,r.y,r.z)<this.skipSmallerThan||n.max.y-this.planeY<this.skipLowerThan)&&e.push(a))}}),this.skipped=e,this.skippedState=e.map(()=>!0),this.lights=t}get mirrorStats(){let e=this.context.time.realtimeSinceStartup,t=this.renders/Math.max(.001,e-this.rendersFrom);return this.renders=0,this.rendersFrom=e,{perSecond:+t.toFixed(1),skipped:this.skipped.length}}ensureTargets(){this.context.renderer.getDrawingBufferSize(this.size);let e=Math.max(1,Math.round(this.size.x*this.resolutionScale)),t=Math.max(1,Math.round(this.size.y*this.resolutionScale)),n=(n,r,i)=>{let a=new L(e,t,{type:ue,generateMipmaps:r,minFilter:r?R:E,magFilter:E,depthBuffer:n===`FloorReflection`,samples:i});return a.texture.name=n,n===`FloorReflection`&&(a.depthTexture=new D(e,t)),a};this.rt?(this.rt.width!==e||this.rt.height!==t)&&(this.rt.setSize(e,t),this.blurA.setSize(e,t),this.blurB.setSize(e,t)):(this.rt=n(`FloorReflection`,!0,this.samples),this.blurA=n(`FloorReflection_BlurH`,!0,0),this.blurB=n(`FloorReflection_BlurV`,!0,0)),this.uniforms.reflTexel.value.set(1/e,1/t),this.uniforms.reflDepth.value=this.rt.depthTexture}assignMaterial(e){let t=e.material;if(Array.isArray(t)||t.__floorReflection)return;let n=this.patched.get(t);if(!n){if(!t.isMeshStandardMaterial){console.warn(`[FloorReflection] ${e.name}: material "${t.name}" is not a Lit/Standard material`);return}n=this.patchMaterial(t.clone()),this.patched.set(t,n)}let r=e.getComponent?.(Ue);r?r.sharedMaterials[0]=n:e.material=n}patchMaterial(e){e.__floorReflection=!0,e.name+=` (FloorReflection)`,this.roughness!==null&&(e.roughness=this.roughness);let t=this.uniforms,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 reflMatrix;
varying vec4 vReflUv;
varying vec3 vFloorWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vReflUv = reflMatrix * modelMatrix * vec4( transformed, 1.0 );
vFloorWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D reflMap;
uniform float reflStrength;
uniform float reflCoat;
uniform float reflCoatPower;
uniform float reflDistortion;
uniform vec2 reflTexel;
uniform sampler2D reflDepth;
uniform sampler2D reflSoft;
uniform mat4 reflInvVP;
uniform float reflDistBlur;
uniform float reflDistLevels;
uniform float reflDistFade;
uniform float reflDistFadeMin;
uniform float reflStreak;
uniform float reflHiSoft;
float floorReflDist = 0.0;
uniform float creaseDark;
uniform float creaseWidth;
uniform vec4 creaseRoom;
uniform int creaseCount;
uniform vec4 creaseBox[ 16 ];
varying vec4 vReflUv;
uniform float tileSize;
uniform float tileJoint;
uniform float tileJointDark;
uniform float tileVariation;
uniform float glossVariation;
uniform float scuff;
varying vec3 vFloorWorld;
float floorJoint = 0.0;
float floorTileH = 0.5;
float floorHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
if ( tileSize > 0.0 ) {
    // tiles in world xz: a thin darker joint between them (anti-aliased with the screen derivative) and each tile a
    // little brighter or darker than the next
    vec2 tp = vFloorWorld.xz / tileSize;
    vec2 cell = floor( tp );
    vec2 d = abs( fract( tp ) - 0.5 ) * tileSize;          // distance from the tile centre, units
    vec2 edge = 0.5 * tileSize - d;                          // distance to the nearest joint, units
    vec2 aa = fwidth( vFloorWorld.xz ) * 0.75 + 1e-5;
    vec2 j = 1.0 - smoothstep( vec2( tileJoint * 0.5 ), vec2( tileJoint * 0.5 ) + aa, edge );
    floorJoint = max( j.x, j.y );
    floorTileH = fract( sin( dot( cell, vec2( 39.346, 11.135 ) ) ) * 24634.6345 );   // (not the colour's random value)
    float h = fract( sin( dot( cell, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    diffuseColor.rgb *= ( 1.0 + ( h - 0.5 ) * 2.0 * tileVariation ) * ( 1.0 - tileJointDark * floorJoint );
}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
vec3 floorRefl;
{
    vec2 ruv = vReflUv.xy / vReflUv.w;
    ruv += ( normal.xy - nonPerturbedNormal.xy ) * reflDistortion; // normal map wobble
    ruv = clamp( ruv, reflTexel, 1.0 - reflTexel );
    // already blurred on the GPU (gaussian); always read the full-res level so it can't pop between mips
    floorRefl = textureLod( reflMap, ruv, 0.0 ).rgb;
    if ( reflDistBlur > 0.0 || reflDistFade > 0.0 ) {
        // what is seen at this point of the mirror image, and how far it is from this floor point
        float dz = textureLod( reflDepth, ruv, 0.0 ).r;
        vec4 rp = reflInvVP * vec4( ruv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0 );
        floorReflDist = distance( rp.xyz / rp.w, vFloorWorld );
        if ( reflDistBlur > 0.0 ) {
            float k = clamp( floorReflDist / reflDistBlur, 0.0, 1.0 );
            vec3 soft;
            if ( reflStreak > 0.0 ) {
                // 13 taps along the image height (gaussian), from a level fine enough to keep the light's width but soft enough that the taps merge
                float lod = k * reflDistLevels * 0.65;
                float len = k * reflStreak;
                soft = vec3( 0.0 ); float ws = 0.0;
                for ( int i = -6; i <= 6; i++ ) {
                    float t = float( i ) / 6.0;
                    float w = exp( -t * t * 2.0 );
                    vec2 o = vec2( 0.0, t * len );
                    soft += textureLod( reflSoft, clamp( ruv + o, reflTexel, 1.0 - reflTexel ), lod ).rgb * w;
                    ws += w;
                }
                soft /= ws;
            } else soft = textureLod( reflSoft, ruv, k * reflDistLevels ).rgb;
            floorRefl = mix( floorRefl, soft, smoothstep( 0.0, 0.3, k ) );
        }
    }
    if ( reflHiSoft > 0.0 ) {
        float l = max( max( floorRefl.r, floorRefl.g ), floorRefl.b );
        if ( l > 1.0 ) floorRefl *= ( 1.0 + log( 1.0 + ( l - 1.0 ) * reflHiSoft ) / reflHiSoft ) / l;
    }
}
#if defined( RE_IndirectSpecular )
    // physical part: replaces the probe reflection, the PBR BRDF (fresnel/roughness/metal) is applied after this
    radiance = mix( radiance, floorRefl, reflStrength );
#endif`).replace(`#include <opaque_fragment>`,`{
    // art part: glossy coat on top (like a lacquered / epoxy floor), stronger at grazing angles
    float floorNdotV = saturate( dot( normal, normalize( vViewPosition ) ) );
    float floorF = reflCoat * mix( 0.15, 1.0, pow( 1.0 - floorNdotV, reflCoatPower ) ) * ( 1.0 - 0.6 * floorJoint );
    // shine a little different per tile, and weaker in large worn patches
    floorF *= 1.0 + ( floorTileH - 0.5 ) * glossVariation;
    vec2 sp = vFloorWorld.xz * 0.35;
    vec2 si = floor( sp ), sf = fract( sp );
    sf = sf * sf * ( 3.0 - 2.0 * sf );
    float sn = mix( mix( floorHash( si ), floorHash( si + vec2( 1.0, 0.0 ) ), sf.x ), mix( floorHash( si + vec2( 0.0, 1.0 ) ), floorHash( si + vec2( 1.0, 1.0 ) ), sf.x ), sf.y );
    floorF *= 1.0 - scuff * smoothstep( 0.35, 0.8, sn );
    if ( reflDistFade > 0.0 ) floorF *= mix( reflDistFadeMin, 1.0, exp2( -floorReflDist / reflDistFade ) );
    outgoingLight = mix( outgoingLight, floorRefl, floorF );
    if ( creaseDark > 0.0 ) {
        // contact line where the floor meets the walls and the pillars: darkest right at the join
        vec2 p = vFloorWorld.xz;
        float d = min( min( p.x - creaseRoom.x, creaseRoom.z - p.x ), min( p.y - creaseRoom.y, creaseRoom.w - p.y ) );
        for ( int i = 0; i < 16; i++ ) {
            if ( i >= creaseCount ) break;
            vec4 b = creaseBox[ i ];
            vec2 q = abs( p - ( b.xy + b.zw ) * 0.5 ) - ( b.zw - b.xy ) * 0.5;
            d = min( d, length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) );
        }
        // uneven along the line, like the walls' join line (creaseLine in main.ts)
        float along = vFloorWorld.x + vFloorWorld.z;
        vec2 gi = floor( vec2( along * 1.7, 7.1 ) ), gf = fract( vec2( along * 1.7, 7.1 ) );
        float n1 = mix( floorHash( gi ), floorHash( gi + vec2( 1.0, 0.0 ) ), gf.x * gf.x * ( 3.0 - 2.0 * gf.x ) );
        vec2 hi = floor( vec2( along * 0.55, 3.3 ) ), hf = fract( vec2( along * 0.55, 3.3 ) );
        float n2 = mix( floorHash( hi ), floorHash( hi + vec2( 1.0, 0.0 ) ), hf.x * hf.x * ( 3.0 - 2.0 * hf.x ) );
        float c = 1.0 - smoothstep( 0.0, creaseWidth * mix( 0.55, 1.5, n1 ) + fwidth( d ), max( d, 0.0 ) );
        outgoingLight *= 1.0 - creaseDark * mix( 0.45, 1.25, n2 ) * c * c;
    }
}
#include <opaque_fragment>`)};let r=e.customProgramCacheKey?.bind(e);return e.customProgramCacheKey=()=>(r?.()??``)+`|floorReflection`,e.needsUpdate=!0,e}},gt=32,_t=.15,vt=.75,yt=.3,bt=6;function xt(e,t,n,r,i,a,o,s){let c=i,l=r.size/c,u=new G({uniforms:{waterY:{value:n},range:{value:gt}},vertexShader:`
uniform float waterY;
varying float vH;
void main() {
    vec4 w = modelMatrix * vec4( position, 1.0 );
    vH = w.y - waterY;
    gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`
uniform float range;
varying float vH;
void main() {
    float t = clamp( vH / ( 2.0 * range ) + 0.5, 0.0, 1.0 ) * 255.0;
    gl_FragColor = vec4( floor( t ) / 255.0, fract( t ), 0.0, 1.0 );
}`,side:2}),d=new De,f=new De,p=[],m=n+1;for(let e of t){let t=St(e,n+_t);for(let[e,n]of[[t.ground,d],[t.hanging,f]]){if(!e)continue;p.push(e);let t=new V(e,u);t.matrixAutoUpdate=!1,t.frustumCulled=!1,n.add(t)}m=Math.max(m,t.top)}let h=r.size/2,g=new be(-h,h,h,-h,.5,m-n+gt+12);g.position.set(r.minX+h,m+10,r.maxZ-h),g.up.set(0,0,-1),g.lookAt(r.minX+h,n,r.maxZ-h),g.updateMatrixWorld();let _=new L(c,c,{depthBuffer:!0}),y=new Uint8Array(c*c*4),b=e.getRenderTarget(),x=e.xr.enabled,C=e.autoClear,w=e.shadowMap.autoUpdate,D=e.getClearColor(new N),O=e.getClearAlpha();e.xr.enabled=!1,e.autoClear=!0,e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),e.setRenderTarget(_),e.state.buffers.depth.setMask(!0),e.render(d,g),e.readRenderTargetPixels(_,0,0,c,c,y);let k=new Uint8Array(c*c*4);e.render(f,g),e.readRenderTargetPixels(_,0,0,c,c,k),e.setRenderTarget(b),e.setClearColor(D,O),e.xr.enabled=x,e.autoClear=C,e.shadowMap.autoUpdate=w,_.dispose(),u.dispose();for(let e of p)e.dispose();let A=-1e3,j=(e,t)=>e[t*4+3]===0?A:((e[t*4]+e[t*4+1]/255)/255-.5)*2*gt,M=new Float32Array(c*c),F=new Float32Array(c*c);for(let e=0;e<c*c;e++)M[e]=j(y,e),F[e]=Math.max(0,j(k,e));let I=e=>M[e]>0,R=new Float32Array(c*c),ee=s?Math.hypot(s.x,s.z):0;if(s&&s.y>.05&&ee>1e-4){let e=ee/s.y/l,t=-s.x/ee,n=s.z/ee,r=(r,i,a,o)=>{let s=Math.ceil(o*e);for(let l=Math.max(1,Math.floor(a*e));l<=s;l++){let a=Math.round(r+t*l),s=Math.round(i+n*l);if(a<0||s<0||a>=c||s>=c)break;let u=s*c+a;if(I(u)){if(M[u]>=o-l/e)break}else R[u]=1}};for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=e*c+t;M[n]>0&&r(t,e,0,M[n]),F[n]>0&&r(t,e,Math.max(0,F[n]-yt),F[n])}let i=new Float32Array(c*c);for(let e=0;e<2;e++){for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=Math.max(0,t-1),r=Math.min(c-1,t+1);i[e*c+t]=(R[e*c+n]+R[e*c+t]+R[e*c+r])/3}for(let e=0;e<c;e++){let t=Math.max(0,e-1)*c,n=Math.min(c-1,e+1)*c;for(let r=0;r<c;r++)R[e*c+r]=(i[t+r]+i[e*c+r]+i[n+r])/3}}}let te=1e20,z=new Float64Array(c*c);for(let e=0;e<c*c;e++)z[e]=I(e)?0:te;let ne=new Float64Array(c),re=new Float64Array(c),ie=new Int32Array(c),B=new Float64Array(c+1),ae=e=>{let t=0;ie[0]=0,B[0]=-1e20,B[1]=te;let n=(e,t)=>(ne[t]+t*t-(ne[e]+e*e))/(2*t-2*e);for(let r=1;r<e;r++){let e=n(ie[t],r);for(;t>0&&e<=B[t];)t--,e=n(ie[t],r);t++,ie[t]=r,B[t]=e,B[t+1]=te}t=0;for(let n=0;n<e;n++){for(;B[t+1]<n;)t++;let e=ie[t];re[n]=(n-e)*(n-e)+ne[e]}};for(let e=0;e<c;e++){for(let t=0;t<c;t++)ne[t]=z[t*c+e];ae(c);for(let t=0;t<c;t++)z[t*c+e]=re[t]}for(let e=0;e<c;e++){for(let t=0;t<c;t++)ne[t]=z[e*c+t];ae(c);for(let t=0;t<c;t++)z[e*c+t]=re[t]}let oe=new Float32Array(c*c).fill(bt),se=bt,H=(e,t)=>{let n=Math.max(0,Math.ceil(e-se)),r=Math.min(c-1,Math.floor(e+se)),i=Math.max(0,Math.ceil(t-se)),a=Math.min(c-1,Math.floor(t+se));for(let o=i;o<=a;o++)for(let i=n;i<=r;i++){let n=Math.hypot(i-e,o-t);n<oe[o*c+i]&&(oe[o*c+i]=n)}},ce=(e,t)=>t===A||e-t>1?.5:Math.min(.95,Math.max(.05,e/(e-t)));for(let e=0;e<c;e++)for(let t=0;t<c;t++){let n=e*c+t;I(n)&&(t+1<c&&!I(n+1)&&H(t+ce(M[n],M[n+1]),e),t>0&&!I(n-1)&&H(t-ce(M[n],M[n-1]),e),e+1<c&&!I(n+c)&&H(t,e+ce(M[n],M[n+c])),e>0&&!I(n-c)&&H(t,e-ce(M[n],M[n-c])))}let le=new Uint16Array(c*c*4);for(let e=0;e<c*c;e++){let t=0,n=0;if(!I(e)){let r=Math.max(0,Math.sqrt(z[e])-.5),i=Math.min(1,Math.max(0,(oe[e]-4)/2));t=Math.min(a,(oe[e]*(1-i)+Math.max(r,oe[e])*i)*l),n=M[e]===A?o:Math.min(o,-M[e])}le[e*4]=T.toHalfFloat(t),le[e*4+1]=T.toHalfFloat(n),le[e*4+2]=T.toHalfFloat(R[e])}let U=new v(le,c,c,P,ue);return U.name=`ShoreMap`,U.wrapS=U.wrapT=S,U.magFilter=U.minFilter=E,U.generateMipmaps=!1,U.colorSpace=``,U.needsUpdate=!0,U}function St(e,t){let n=e.geometry.attributes.position,r=e.geometry.index,i=n.count,a=new Float32Array(i*3),o=new M,s=new Int32Array(i),c=new Map,l=-1/0;for(let t=0;t<i;t++){o.fromBufferAttribute(n,t).applyMatrix4(e.matrixWorld),a[t*3]=o.x,a[t*3+1]=o.y,a[t*3+2]=o.z,l=Math.max(l,o.y);let r=o.x.toFixed(3)+`,`+o.y.toFixed(3)+`,`+o.z.toFixed(3),i=c.get(r);i===void 0&&c.set(r,t),s[t]=i??t}let u=r?r.count:i,d=e=>s[r?r.getX(e):e],f=new Map;for(let e=0;e+2<u;e+=3)for(let t=0;t<3;t++){let n=d(e+t),r=d(e+(t+1)%3);if(n===r)continue;let a=n<r?n*i+r:r*i+n;f.set(a,(f.get(a)??0)+1)}let p=[];for(let[e,n]of f){if(n!==1)continue;let r=Math.floor(e/i),o=e%i;a[r*3+1]>t&&a[o*3+1]>t&&p.push(r,o)}let m=new Uint8Array(i),h=vt,g=e=>{if(m[e])return m[e]===1;let t=a[e*3],n=a[e*3+1],r=a[e*3+2];m[e]=2;for(let i=0;i<p.length;i+=2){let o=p[i]*3,s=p[i+1]*3,c=a[o],l=a[o+1],u=a[o+2],d=a[s],f=a[s+1],g=a[s+2];if(t<Math.min(c,d)-h||t>Math.max(c,d)+h||r<Math.min(u,g)-h||r>Math.max(u,g)+h||n<Math.min(l,f)-h||n>Math.max(l,f)+h)continue;let _=d-c,v=f-l,y=g-u,b=_*_+v*v+y*y,x=b>0?Math.min(1,Math.max(0,((t-c)*_+(n-l)*v+(r-u)*y)/b)):0,S=t-c-_*x,C=n-l-v*x,w=r-u-y*x;if(S*S+C*C+w*w<=h*h){m[e]=1;break}}return m[e]===1},_=Math.floor(u/3),v=new Uint8Array(_);if(p.length){for(let e=0;e<_;e++)v[e]=g(d(e*3))&&g(d(e*3+1))&&g(d(e*3+2))?1:0;let e=new Set,n=(e,t)=>e<t?e*i+t:t*i+e;for(let r=0;r<2;r++){e.clear();for(let t=0;t<_;t++)if(v[t])for(let r=0;r<3;r++)e.add(n(d(t*3+r),d(t*3+(r+1)%3)));for(let r=0;r<_;r++)if(!v[r])for(let i=0;i<3;i++){let o=d(r*3+i),s=d(r*3+(i+1)%3);if(a[d(r*3+(i+2)%3)*3+1]>t&&g(o)&&g(s)&&e.has(n(o,s))){v[r]=1;break}}}}let y=[],b=[];for(let e=0;e<_;e++)(v[e]?b:y).push(d(e*3),d(e*3+1),d(e*3+2));let x=new je(a,3),S=e=>{if(!e.length)return null;let t=new H;return t.setAttribute(`position`,x),t.setIndex(e),t};return{ground:S(y),hanging:S(b),top:l}}var Ct=class extends ht{floorName=`water`;waterColor=new N(2506572);skyReflection=.05;skyReflectionExtra=0;reflectionTint=new N(0xd9e6f2);fogAmount=.55;surfaceRoughness=.16;sunGlint=.15;moonDirection=new M(0,1,0);moonLight=new N(0,0,0);moonRipples=.45;moonSoftness=.32;rippleSize=new j(6,16);swellSize=50;rippleStrength=.6;swell=1.7;rippleFadeDistance=400;speed=.64;shallowColor=new N(3899274);shallowStrength=.45;shallowReach=1.6;shallowDepth=.4;foam=.9;foamWidth=.32;foamSurge=5.5;foamOpacity=.72;foamBubble=.5;foamBreak=.28;shadow=.9;shoreMapSize=2048;waterUniforms={waterNormals:{value:null},waterTime:{value:0},waterTiles:{value:new F(1,1,1,1)},waterStrength:{value:new j(.2,1)},waterGlint:{value:1},waterShore:{value:null},waterShoreRect:{value:new F(0,0,0,0)},waterShoreParams:{value:new F(1,1,1,0)},waterFoam:{value:new F(0,1,0,0)},waterFoamShape:{value:new F(1,.55,.5,.45)},waterShallow:{value:new N},waterSkyReflection:{value:1},waterFog:{value:1},waterReflectionTint:{value:new N(1,1,1)},waterMoonDir:{value:new M(0,1,0)},waterMoonLight:{value:new N(0,0,0)},waterMoonShape:{value:new j(.45,.32)}};noShore=Mt();shoreKey=``;shoreCheckAt=0;shoreStart=-1;baked={state:`none`};awake(){this.strength=1,this.coat=0,this.coatPower=3.2,this.blur=.06,this.distortion=.1,this.resolutionScale=.5,this.waterUniforms.waterNormals.value=Nt(256),this.waterUniforms.waterShore.value=this.noShore,Dt!==`compute`&&this.loadBakedShore(),globalThis.__bakeShore=()=>this.bakeShore()}update(){let e=this.waterUniforms;e.waterTime.value=this.context.time.time*this.speed,e.waterTiles.value.set(this.rippleSize.x,this.rippleSize.y,this.swellSize,this.rippleFadeDistance),e.waterStrength.value.set(this.rippleStrength,this.swell),e.waterGlint.value=this.sunGlint,e.waterShoreParams.value.set(Math.max(.01,this.shallowReach),Math.max(.01,this.shallowDepth),this.shallowStrength,this.shadow),e.waterFoam.value.x=this.foam,e.waterFoam.value.y=Math.max(.01,this.foamWidth),e.waterFoamShape.value.set(2*Math.PI/Math.max(.5,this.foamSurge)/this.speed,this.foamOpacity,Math.max(.02,this.foamBubble),this.foamBreak),e.waterShallow.value.copy(this.shallowColor),e.waterSkyReflection.value=Math.min(1,this.skyReflection+this.skyReflectionExtra),e.waterFog.value=this.fogAmount,e.waterReflectionTint.value.copy(this.reflectionTint),e.waterMoonDir.value.copy(this.moonDirection).normalize(),e.waterMoonLight.value.copy(this.moonLight),e.waterMoonShape.value.set(Math.min(1,Math.max(0,this.moonRipples)),Math.min(1,Math.max(.02,this.moonSoftness))),this.updateShoreMap()}updateShoreMap(){if(this.baked.state===`used`)return;let e=this.context.time.time;if(this.shoreStart<0&&(this.shoreStart=e),this.baked.state===`loading`&&e-this.shoreStart<Ot||e<this.shoreCheckAt||!this.floors.length||this.shoreMapSize<=0)return;this.shoreCheckAt=e+(e-this.shoreStart<60?1:10);let t=this.findLand();if(!t)return;let{land:n,waterY:r,region:i,toSun:a}=t;if(this.baked.state===`ready`){let e=this.baked.meta,t=kt(n,r,a),i=jt(e.land,t);if(!i){this.useBakedShore();return}console.warn(`[Water] the baked shore map (public/shore) was made from other land (${i}) - working it out here. Make a new one with __bakeShore().`),this.baked={state:`none`}}let o=n.map(e=>e.geometry.uuid).join(`|`)+`|`+this.shoreMapSize;if(o===this.shoreKey)return;this.shoreKey=o;let s=Math.min(this.shoreMapSize,this.context.renderer.capabilities.maxTextureSize),c=this.waterUniforms,l=c.waterShore.value;c.waterShore.value=xt(this.context.renderer,n,r,i,s,Tt,Et,a),c.waterShoreRect.value.set(i.minX,i.maxZ,1/i.size,1),c.waterFoam.value.z=Tt,c.waterFoam.value.w=Et,l&&l!==this.noShore&&l.dispose()}findLand(){let e=new W;for(let t of this.floors)e.expandByObject(t);let t=e.max.y,n=[],r=new W,i=new W;if(this.context.scene.traverse(a=>{let o=a;o.isMesh&&o.geometry&&!this.floors.includes(o)&&wt(o)&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),o.geometry.boundingBox&&(i.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),i.min.y>t-.01||i.max.y<t+.01||i.min.x<=e.min.x&&i.max.x>=e.max.x&&i.min.z<=e.min.z&&i.max.z>=e.max.z||(n.push(o),r.union(i))))}),!n.length)return null;let a=Math.max(e.min.x,r.min.x-15),o=Math.min(e.max.x,r.max.x+15),s=Math.max(e.min.z,r.min.z-15),c=Math.min(e.max.z,r.max.z+15),l=Math.max(o-a,c-s);if(!(l>0))return null;let u={minX:(a+o-l)/2,maxZ:(s+c+l)/2,size:l},d=this.context.scene.getObjectByProperty(`isDirectionalLight`,!0);return{land:n,waterY:t,region:u,toSun:d?d.getWorldPosition(new M).sub(d.target.getWorldPosition(new M)).normalize():void 0}}async loadBakedShore(){this.baked={state:`loading`};try{let e=await(await fetch(new URL(`shore/shore.json`,document.baseURI),{cache:`no-cache`})).json(),t=await fetch(new URL(`shore/shore.png?v=${encodeURIComponent(e.made)}`,document.baseURI));if(!t.ok)throw Error(`shore.png: ${t.status}`);let n=await createImageBitmap(await t.blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`,imageOrientation:`none`});this.baked={state:`ready`,meta:e,image:n}}catch(e){console.warn(`[Water] no baked shore map (public/shore) - working it out here`,e),this.baked={state:`none`}}}useBakedShore(){let{meta:e,image:t}=this.baked,n=new Me(t);n.name=`ShoreMap (baked)`,n.flipY=!1,n.premultiplyAlpha=!1,n.wrapS=n.wrapT=S,n.magFilter=n.minFilter=E,n.generateMipmaps=!1,n.colorSpace=``,n.needsUpdate=!0;let r=this.waterUniforms,i=r.waterShore.value;r.waterShore.value=n,r.waterShoreRect.value.set(e.region.minX,e.region.maxZ,1/e.region.size,2),r.waterFoam.value.z=e.far,r.waterFoam.value.w=e.deep,i&&i!==this.noShore&&i.dispose(),this.baked={state:`used`,meta:e}}async bakeShore(e=!0){let t=this.findLand();if(!t)throw Error(`no land found`);let{land:n,waterY:r,region:i,toSun:a}=t,o=Math.min(this.shoreMapSize,this.context.renderer.capabilities.maxTextureSize),s=xt(this.context.renderer,n,r,i,o,Tt,Et,a),c=s.image.data,l=new Uint8ClampedArray(o*o*4);for(let e=0;e<o*o;e++)l[e*4]=Math.round(Math.sqrt(Math.min(1,T.fromHalfFloat(c[e*4])/Tt))*255),l[e*4+1]=Math.round(Math.min(1,T.fromHalfFloat(c[e*4+1])/Et)*255),l[e*4+2]=Math.round(Math.min(1,T.fromHalfFloat(c[e*4+2]))*255),l[e*4+3]=255;s.dispose();let u=new OffscreenCanvas(o,o);u.getContext(`2d`).putImageData(new ImageData(l,o,o),0,0);let d=await u.convertToBlob({type:`image/png`}),f={land:kt(n,r,a),region:i,far:Tt,deep:Et,pixels:o,made:new Date().toISOString()},p=new Blob([JSON.stringify(f,null,1)],{type:`application/json`});if(e)for(let[e,t]of[[`shore.png`,d],[`shore.json`,p]]){let n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}return{meta:f,png:d,json:p}}onDestroy(){super.onDestroy(),this.waterUniforms.waterNormals.value?.dispose(),this.waterUniforms.waterShore.value?.dispose(),this.noShore.dispose()}patchMaterial(e){e.color.copy(this.waterColor),e.map=null,e.normalMap=null,e.roughnessMap=null,e.metalnessMap=null,e.aoMap=null,e.metalness=0,e.roughness=this.surfaceRoughness,super.patchMaterial(e),e.name=`Water`;let t=this.waterUniforms,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWaterWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWaterWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D waterNormals;
uniform float waterTime;
uniform vec4 waterTiles;
uniform vec2 waterStrength;
uniform float waterGlint;
uniform sampler2D waterShore;
uniform vec4 waterShoreRect;
uniform vec4 waterShoreParams;
uniform vec4 waterFoam;
uniform vec4 waterFoamShape;
uniform vec3 waterShallow;
uniform float waterSkyReflection;
uniform float waterFog;
uniform vec3 waterReflectionTint;
uniform vec3 waterMoonDir;
uniform vec3 waterMoonLight;
uniform vec2 waterMoonShape;
varying vec3 vWaterWorld;
float waterFoamAmount = 0.0;
float waterShade = 0.0;`).replace(`#include <color_fragment>`,`#include <color_fragment>
if ( waterShoreRect.w > 0.5 ) {
    // red = distance to the shore, green = depth of the water there (units), blue = shadow; outside the map: open sea
    vec2 suv = vec2( vWaterWorld.x - waterShoreRect.x, waterShoreRect.y - vWaterWorld.z ) * waterShoreRect.z;
    vec3 shore = texture2D( waterShore, suv ).rgb;
    // baked map (8 bit): red holds the square root of distance / far, green depth / deep
    if ( waterShoreRect.w > 1.5 ) shore = vec3( shore.r * shore.r * waterFoam.z, shore.g * waterFoam.w, shore.b );
    float inMap = step( 0.0, suv.x ) * step( suv.x, 1.0 ) * step( 0.0, suv.y ) * step( suv.y, 1.0 );
    waterShade = shore.b * inMap * waterShoreParams.w;
    float shoreDist = mix( waterFoam.z, shore.r, inMap );
    float shoreDepth = mix( waterFoam.w, shore.g, inMap );

    // shallow water: lighter and greener towards the shore, and where the sea bed is close under the surface
    float shallow = max( exp( - shoreDist / waterShoreParams.x ), 1.0 - smoothstep( 0.0, waterShoreParams.y, shoreDepth ) );
    diffuseColor.rgb = mix( diffuseColor.rgb, waterShallow, shallow * waterShoreParams.z );

    // foam: the water surges up the wall and falls back; the foam band grows and shrinks with it, made of
    // drifting bubbles that thin out and break into patches as the water falls back. Never solid.
    vec2 fp = vWaterWorld.xz;
    float w = waterFoam.y, bub = waterFoamShape.z;
    // each stretch of shore surges in its own rhythm (a slow, large noise sets the timing)
    float rhythm = texture2D( waterNormals, fp / 19.0 ).x * 9.0 + texture2D( waterNormals, fp.yx / 7.0 ).y * 3.0;
    float surge = sin( waterTime * waterFoamShape.x + rhythm ) * 0.5 + 0.5;
    surge = surge * surge * ( 3.0 - 2.0 * surge );
    // bubbles: three layers of noise drifting in different directions, centred around 0
    float b1 = texture2D( waterNormals, fp / ( bub * 2.6 ) + waterTime * vec2( 0.035, -0.05 ) ).x;
    float b2 = texture2D( waterNormals, fp.yx / bub - waterTime * vec2( 0.07, 0.03 ) ).y;
    float b3 = texture2D( waterNormals, fp / ( bub * 0.45 ) + waterTime * vec2( -0.09, 0.11 ) ).x;
    float bubbles = ( ( b1 - 0.5 ) * 0.9 + ( b2 - 0.5 ) * 0.7 + ( b3 - 0.5 ) * 0.5 ) * 3.5;
    // the band: reaches out with the surge, its edge ragged by the bubbles
    float reach = w * ( 0.3 + 0.85 * surge ) * ( 1.0 + 0.35 * bubbles );
    float band = 1.0 - smoothstep( 0.0, max( reach, 1e-3 ), shoreDist );
    // falling back: the foam opens up into patches and thins out
    float open = waterFoamShape.w * ( 1.2 - surge );
    float patches = smoothstep( open - 0.35, open + 0.45, bubbles + band * 0.9 );
    // where the water touches the wall: a thin wet line that comes and goes with the surge
    float contact = ( 1.0 - smoothstep( 0.0, w * 0.1, shoreDist ) ) * ( 0.35 + 0.4 * surge );
    // the water running back leaves a few faint streaks that drift away from the wall
    float back = smoothstep( 0.75, 1.0, sin( shoreDist / w * 4.0 - waterTime * waterFoamShape.x * 1.3 + rhythm ) * 0.5 + 0.5 );
    back *= exp( - shoreDist / ( w * 2.2 ) ) * smoothstep( 0.1, 0.6, bubbles ) * ( 1.0 - surge ) * 0.35;
    // from far away the band is thinner than a pixel: let it fade instead of flicker
    float seen = 1.0 - smoothstep( 0.6, 2.0, fwidth( shoreDist ) / w );
    waterFoamAmount = clamp( band * patches + contact + back, 0.0, 1.0 ) * waterFoamShape.y * waterFoam.x * seen;
    diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.8, 0.85, 0.87 ), waterFoamAmount );
}`).replace(`floorRefl = textureLod( reflMap, ruv, 0.0 ).rgb;`,`floorRefl = textureLod( reflMap, ruv, 0.0 ).rgb * waterReflectionTint;`).replace(`radiance = mix( radiance, floorRefl, reflStrength );`,`radiance = mix( radiance, floorRefl, reflStrength );
    {
        // waves: the surface never mirrors more than this share of the sky, even seen edge-on
        float waterFresnel = 0.04 + 0.96 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 );
        radiance *= min( 1.0, waterSkyReflection / waterFresnel );
    }`).replace(`#include <fog_fragment>`,`#ifdef USE_FOG
    #ifdef FOG_EXP2
        float waterFogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
    #else
        float waterFogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, waterFogFactor * waterFog );
#endif`).replace(`#include <opaque_fragment>`,`{
    // moonlight: glitter on the ripples along a path towards the moon. Added here, after the light of the
    // time of day has darkened the sunlight, and before the fog.
    vec3 moonView = normalize( ( viewMatrix * vec4( waterMoonDir, 0.0 ) ).xyz );
    // only part of the ripples, and soft glints: a calm path of light instead of sparks scattered over the sea
    vec3 moonN = normalize( mix( geometryNormal, normal, waterMoonShape.x ) );
    PhysicalMaterial moonMat = material;
    moonMat.roughness = max( material.roughness, waterMoonShape.y );
    float moonNL = saturate( dot( moonN, moonView ) );
    outgoingLight += BRDF_GGX( moonView, geometryViewDir, moonN, moonMat ) * moonNL * waterMoonLight * ( 1.0 - waterFoamAmount );
}
#include <opaque_fragment>`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix( roughnessFactor, 0.85, waterFoamAmount ); // foam is matt`).replace(`outgoingLight = mix( outgoingLight, floorRefl, floorF );`,`outgoingLight = mix( outgoingLight, floorRefl, floorF * ( 1.0 - waterFoamAmount * 0.85 ) ); // ... and does not mirror`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directSpecular *= waterGlint * ( 1.0 - waterShade );
reflectedLight.directDiffuse *= 1.0 - waterShade;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
    // three layers of the same ripple map, moving in different directions (never repeats visibly)
    vec2 p = vWaterWorld.xz;
    vec2 sA = texture2D( waterNormals, p / waterTiles.x + waterTime * vec2( 0.31, 0.19 ) ).xy * 2.0 - 1.0;
    vec2 sB = texture2D( waterNormals, p.yx / waterTiles.y + waterTime * vec2( -0.11, 0.17 ) ).xy * 2.0 - 1.0;
    // large waves: the same pattern running against itself, so the surface heaves up and down
    // in place instead of only sliding in one direction
    vec2 sC = texture2D( waterNormals, p / waterTiles.z + waterTime * vec2( 0.045, 0.02 ) ).xy * 2.0 - 1.0;
    vec2 sD = texture2D( waterNormals, p.yx / ( waterTiles.z * 0.83 ) - waterTime * vec2( 0.035, 0.03 ) + 0.37 ).xy * 2.0 - 1.0;
    float fade = 1.0 / ( 1.0 + length( vViewPosition ) / waterTiles.w );
    vec2 slope = ( sA * 0.6 + sB + ( sC + sD.yx ) * 0.6 * waterStrength.y ) * waterStrength.x * fade;
    vec3 waterN = normalize( vec3( slope.x, 1.0, slope.y ) );   // world space, the surface is horizontal
    normal = normalize( ( viewMatrix * vec4( waterN, 0.0 ) ).xyz );
}`)};let r=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>r()+`|water8`,e.needsUpdate=!0,e}};function wt(e){if(e.isBatchedMesh||e.isInstancedMesh)return!1;for(let t=e;t;t=t.parent)if(!t.visible)return!1;if(e.renderOrder<0)return!1;let t=Array.isArray(e.material)?e.material:[e.material];return t.length>0&&t.every(e=>!!e&&e.isMeshStandardMaterial&&!e.transparent&&e.depthWrite&&e.side!==1&&e.opacity>=1)}var Tt=12,Et=2,Dt=new URLSearchParams(location.search).get(`shore`),Ot=8;function kt(e,t,n){let r=new W,i=e=>Math.round(e*100)/100;return{meshes:e.map(e=>(r.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),{name:e.name,box:[r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].map(i)})).sort((e,t)=>e.name<t.name?-1:e.name>t.name?1:e.box[0]-t.box[0]),waterY:i(t),sun:n?[n.x,n.y,n.z].map(i):null}}var At=1;function jt(e,t){if(!e?.meshes)return`old file`;if(Math.abs(e.waterY-t.waterY)>.01)return`water level ${e.waterY} -> ${t.waterY}`;let n=e=>e?e.join(`,`):`-`;if(!e.sun!=!t.sun||e.sun&&t.sun&&e.sun.some((e,n)=>Math.abs(e-t.sun[n])>.02))return`sun ${n(e.sun)} -> ${n(t.sun)}`;if(e.meshes.length!==t.meshes.length)return`${e.meshes.length} -> ${t.meshes.length} land meshes`;for(let n=0;n<t.meshes.length;n++){let r=e.meshes[n],i=t.meshes[n];if(r.name!==i.name)return`mesh ${r.name} -> ${i.name}`;if(r.box.some((e,t)=>Math.abs(e-i.box[t])>At))return`${i.name} moved or changed`}return``}function Mt(){let e=new v(new Uint8Array([255,255,255,255]),1,1,P,x);return e.colorSpace=``,e.needsUpdate=!0,e}function Nt(e){let t=0x9e3779b9,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=new Float32Array(e*e),i=1;for(let t of[4,8,16,32,64]){let a=new Float32Array(t*t);for(let e=0;e<a.length;e++)a[e]=n();for(let n=0;n<e;n++){let o=n/e*t,s=Math.floor(o),c=(s+1)%t,l=o-s;l=l*l*(3-2*l);for(let o=0;o<e;o++){let u=o/e*t,d=Math.floor(u),f=(d+1)%t,p=u-d;p=p*p*(3-2*p);let m=a[s*t+d]+(a[s*t+f]-a[s*t+d])*p,h=a[c*t+d]+(a[c*t+f]-a[c*t+d])*p;r[n*e+o]+=(m+(h-m)*l)*i}}i*=.6}let a=new Float32Array(e*e),o=new Float32Array(e*e),s=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=t*e+n;a[i]=r[t*e+(n+1)%e]-r[t*e+(n+e-1)%e],o[i]=r[(t+1)%e*e+n]-r[(t+e-1)%e*e+n],s+=a[i]*a[i]+o[i]*o[i]}let c=.35/Math.sqrt(s/(e*e)),l=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)l[t*4]=Math.max(0,Math.min(255,Math.round((a[t]*c*.5+.5)*255))),l[t*4+1]=Math.max(0,Math.min(255,Math.round((o[t]*c*.5+.5)*255))),l[t*4+2]=255,l[t*4+3]=255;let u=new v(l,e,e,P,x);return u.name=`WaterRipples`,u.wrapS=u.wrapT=B,u.magFilter=E,u.minFilter=R,u.generateMipmaps=!0,u.anisotropy=8,u.colorSpace=``,u.needsUpdate=!0,u}var Pt=.1,Ft=400,It=24,Lt=10,Rt=.8,zt=11,Bt=class extends u{stacks=[];height=11;scatterFrom=.35;topRadius=1.5;riseSpeed=.42;windDirection=new M(.8,0,.6);windDrift=3;density=.85;raggedness=.7;litColor=new N(1.5,1.48,1.42);shadeColor=new N(.27,.34,.51);dayLit=new N(1,1,1);dayShade=new N(1,1,1);glow=new N(0,0,0);puffs=110;mesh;material;noise;rand=new Float32Array;depth=new Float32Array;order=new Uint32Array;scratch=new Float32Array;aPos;aData;aExtra;history=new Float32Array(Ft);historyTime=-1;windNow=NaN;bendTable=new Float32Array;toSun=new M(-.68,.68,.26).normalize();v0=new M;v1=new M;start(){if(!this.stacks.length){this.enabled=!1;return}let e=this.stacks.length*this.puffs,t=625341585,n=()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296);this.rand=new Float32Array(e*6);for(let e=0;e<this.rand.length;e++)this.rand[e]=n();this.depth=new Float32Array(e),this.order=new Uint32Array(e),this.scratch=new Float32Array(e*8);let r=new se;r.setAttribute(`position`,new je(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.aPos=new he(new Float32Array(e*3),3),this.aData=new he(new Float32Array(e*4),4),this.aExtra=new he(new Float32Array(e*2),2);for(let e of[this.aPos,this.aData,this.aExtra])e.setUsage(ie);r.setAttribute(`iPos`,this.aPos),r.setAttribute(`iData`,this.aData),r.setAttribute(`iExtra`,this.aExtra),r.instanceCount=e,this.noise=Wt(128),this.material=new G({name:`Steam`,uniforms:C.merge([ee.fog,{steamNoise:{value:null},steamTime:{value:0},steamToSun:{value:new M},steamLit:{value:new N},steamShade:{value:new N},steamRagged:{value:.7}}]),vertexShader:Ht,fragmentShader:Ut,transparent:!0,depthWrite:!1,blending:1,fog:!0}),this.material.uniforms.steamNoise.value=this.noise,this.mesh=new V(r,this.material),this.mesh.name=`SteamPlumes`,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=10,this.context.scene.add(this.mesh)}updateWind(e){let t=this.history;if(this.windNow!==this.windNow||this.historyTime<0||e<this.historyTime){this.windNow=this.windDrift,t.fill(this.windDrift),this.historyTime=e;return}let n=Math.min(1,e-this.historyTime);this.windNow+=(this.windDrift-this.windNow)*(1-Math.exp(-n/Rt));let r=Math.floor((e-this.historyTime)/Pt);r<=0?t[t.length-1]=this.windNow:(this.historyTime+=r*Pt,r=Math.min(r,t.length),t.copyWithin(0,r),t.fill(this.windNow,t.length-r))}windAgo(e){let t=this.history,n=t.length-1-e/Pt;if(n<=0)return t[0];let r=Math.floor(n);return r>=t.length-1?t[t.length-1]:t[r]+(t[r+1]-t[r])*(n-r)}fillBend(e,t){e[0]=0;for(let n=1;n<=It;n++){let r=n/It,i=0;for(let e=0;e<Lt;e++){let n=r*e/Lt,a=r*(e+1)/Lt,o=(n+a)/2;i+=(a**1.5-n**1.5)*this.windAgo((r-o)*t)}e[n]=i}}onEnable(){this.mesh&&(this.mesh.visible=!0)}onDisable(){this.mesh&&(this.mesh.visible=!1)}onDestroy(){this.mesh?.removeFromParent(),this.mesh?.geometry.dispose(),this.material?.dispose(),this.noise?.dispose()}onBeforeRender(){let e=this.mesh,t=this.context.mainCamera;if(!e||!t||!this.material)return;let n=this.context.time.time,r=this.context.scene.getObjectByProperty(`isDirectionalLight`,!0);r?.target&&this.toSun.copy(r.getWorldPosition(this.v0)).sub(r.target.getWorldPosition(this.v1)).normalize();let i=this.material.uniforms;i.steamTime.value=n,i.steamToSun.value.copy(this.toSun),i.steamLit.value.copy(this.litColor).multiply(this.dayLit).add(this.glow),i.steamShade.value.copy(this.shadeColor).multiply(this.dayShade).add(this.glow),i.steamRagged.value=this.raggedness;let a=t.getWorldPosition(this.v0),o=t.getWorldDirection(this.v1),s=this.windDirection,c=Math.hypot(s.x,s.z)||1,l=s.x/c,u=s.z/c,d=-u,f=l,p=this.toSun.x,m=this.toSun.y,h=this.toSun.z,g=this.puffs,_=this.scratch,v=this.rand,y=0;this.updateWind(n),this.bendTable.length!==this.stacks.length*25&&(this.bendTable=new Float32Array(this.stacks.length*25));for(let e=0;e<this.stacks.length;e++){let t=this.stacks[e],r=t.scale??1,i=this.height*r,s=i/this.riseSpeed,c=this.bendTable.subarray(e*25,(e+1)*25);this.fillBend(c,s);let b=t.diameter*.25,x=this.topRadius*r,S=e*1.618;for(let C=0;C<g;C++){let w=(e*g+C)*6,T=(n/s+(C+v[w])/g+S)%1,E=i*T,D=1+.22*Math.sin(E*1.6-n*this.riseSpeed*1.6+S*3)*Math.min(1,T*5),O=(b+(x-b)*T**.7)*D,k=T*It,A=Math.min(23,Math.floor(k)),j=r*this.height/zt*(c[A]+(c[A+1]-c[A])*(k-A))+Math.sin(E*.9-n*.2+S*2)*.2*T,M=Math.sin(E*.55+n*.12+S)*.35*T,N=v[w+1]*6.2831853+n*.12*(v[w+5]-.5),P=Vt(this.scatterFrom,1,T),F=Math.sqrt(v[w+2])*O*(.7+.9*P),I=Math.cos(N)*F,L=Math.sin(N)*F,R=(v[w+4]-.5)*O*(.6+.8*P),ee=t.x+l*j+d*M+I,te=t.y+E+R,z=t.z+u*j+f*M+L,ne=Vt(0,.03,T),re=(1-P)*(1-P),ie=this.density*ne*re*(1-T*.6*v[w+5]),B=.5+.5*Math.max(-1,Math.min(1,(I*p+R*m+L*h)/(.5*O))),V=y*8;_[V]=ee,_[V+1]=te,_[V+2]=z,_[V+3]=O*(.55+.6*v[w+3])*(1+.5*P),_[V+4]=ie,_[V+5]=v[w+1],_[V+6]=B,_[V+7]=T,this.depth[y]=(ee-a.x)*o.x+(te-a.y)*o.y+(z-a.z)*o.z,this.order[y]=y,y++}}let b=this.depth;this.order.sort((e,t)=>b[t]-b[e]);let x=this.aPos.array,S=this.aData.array,C=this.aExtra.array;for(let e=0;e<y;e++){let t=this.order[e]*8;x[e*3]=_[t],x[e*3+1]=_[t+1],x[e*3+2]=_[t+2],S[e*4]=_[t+3],S[e*4+1]=_[t+4],S[e*4+2]=_[t+5],S[e*4+3]=0,C[e*2]=_[t+6],C[e*2+1]=_[t+7]}this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0,this.aExtra.needsUpdate=!0}};function Vt(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var Ht=`
attribute vec3 iPos;    // world position of the puff
attribute vec4 iData;   // size, alpha, seed, -
attribute vec2 iExtra;  // column shade, age
uniform vec3 steamToSun;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vSun;
#include <common>
#include <fog_pars_vertex>
void main() {
    vUv = position.xy;
    vData = vec4( iData.y, iData.z, iExtra.x, iExtra.y );
    vSun = ( viewMatrix * vec4( steamToSun, 0.0 ) ).xyz;
    vec4 mvPosition = viewMatrix * vec4( iPos, 1.0 );
    mvPosition.xy += position.xy * iData.x;   // always faces the camera
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
}`,Ut=`
uniform sampler2D steamNoise;
uniform float steamTime;
uniform vec3 steamLit;
uniform vec3 steamShade;
uniform float steamRagged;
varying vec2 vUv;
varying vec4 vData;
varying vec3 vSun;
#include <common>
#include <fog_pars_fragment>
void main() {
    float r2 = dot( vUv, vUv );
    if ( r2 >= 1.0 ) discard;
    float alpha = vData.x, seed = vData.y, shade = vData.z, age = vData.w;

    // every puff looks at a different, slowly moving piece of the noise pattern
    float ang = seed * 6.2831853;
    mat2 rot = mat2( cos( ang ), -sin( ang ), sin( ang ), cos( ang ) );
    vec2 q = rot * vUv * 0.17 + vec2( seed * 7.13, seed * 3.71 - steamTime * 0.012 );
    vec4 nA = texture2D( steamNoise, q );
    vec4 nB = texture2D( steamNoise, q * 2.3 + 0.37 );
    float n = nA.r * 0.65 + nB.g * 0.35;

    // soft ball with a ragged outline; older puffs break up more
    float body = 1.0 - r2;
    float a = smoothstep( 0.0, 0.45, body - n * mix( steamRagged, 1.0, age ) ) * alpha;
    if ( a < 0.004 ) discard;

    // shaded like a lumpy ball (view space)
    vec2 lump = ( nA.ba * 2.0 - 1.0 ) * rot;
    vec3 N = normalize( vec3( vUv + lump * 1.3, sqrt( body ) + 0.3 ) );
    float d = clamp( ( dot( N, normalize( vSun ) ) + 0.5 ) / 1.5, 0.0, 1.0 );
    float light = smoothstep( 0.0, 1.0, d * 0.75 + shade * 0.55 - 0.15 );

    gl_FragColor = vec4( mix( steamShade, steamLit, light ), a );
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
}`;function Wt(e){let t=305441741,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=()=>{let t=new Float32Array(e*e),r=1;for(let i of[4,8,16,32]){let a=new Float32Array(i*i);for(let e=0;e<a.length;e++)a[e]=n();for(let n=0;n<e;n++){let o=n/e*i,s=Math.floor(o),c=(s+1)%i,l=o-s;l=l*l*(3-2*l);for(let o=0;o<e;o++){let u=o/e*i,d=Math.floor(u),f=(d+1)%i,p=u-d;p=p*p*(3-2*p);let m=a[s*i+d]+(a[s*i+f]-a[s*i+d])*p,h=a[c*i+d]+(a[c*i+f]-a[c*i+d])*p;t[n*e+o]+=(m+(h-m)*l)*r}}r*=.55}let i=1/0,a=-1/0;for(let e of t)e<i&&(i=e),e>a&&(a=e);for(let e=0;e<t.length;e++)t[e]=(t[e]-i)/(a-i);return t},i=r(),a=r(),o=new Uint8Array(e*e*4),s=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n,c=i[t*e+(n+1)%e]-i[t*e+(n+e-1)%e],l=i[(t+1)%e*e+n]-i[(t+e-1)%e*e+n];o[r*4]=s(i[r]),o[r*4+1]=s(a[r]),o[r*4+2]=s(.5-c*6),o[r*4+3]=s(.5-l*6)}let c=new v(o,e,e,P,x);return c.name=`SteamNoise`,c.wrapS=c.wrapT=B,c.magFilter=E,c.minFilter=R,c.generateMipmaps=!0,c.colorSpace=``,c.needsUpdate=!0,c}var Gt=class extends u{mapSize=4096;maxFootprint=70;noShadow=/^(SM_SkySphere|Area_Horizon|LandSub|water|HazeSky|SteamPlumes)$/;normalBias=.02;bias=-3e-4;reachGround=!1;light;frustum=[0,0,0,0,0,0];lastPos=new M;lastRot=new q;p=new M;q=new q;startTime=0;nextLoadRefresh=0;refreshAt=0;drawnFrom=``;start(){let e=this.context.scene,t=e.getObjectByProperty(`isDirectionalLight`,!0);if(!t?.shadow||!t.castShadow){console.warn(`[StaticSunShadow] no shadow casting directional light found`),this.enabled=!1;return}this.light=t,e.traverse(e=>{e.isMesh&&this.noShadow.test(e.name)&&(e.castShadow=!1)}),e.updateMatrixWorld(!0);let n=t.shadow.camera;t.shadow.updateMatrices(t);let r=n.matrixWorldInverse,i=new W,a=new W,o=new M,s=t.getWorldPosition(new M).sub(t.target.getWorldPosition(new M)).normalize().negate();if(e.traverse(e=>{let t=e;if(t.isMesh&&t.castShadow&&t.visible&&t.geometry&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&(a.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),!(a.max.x-a.min.x>this.maxFootprint||a.max.z-a.min.z>this.maxFootprint))))for(let e=0;e<8;e++)o.set(e&1?a.max.x:a.min.x,e&2?a.max.y:a.min.y,e&4?a.max.z:a.min.z),this.reachGround&&s.y<-.05&&i.expandByPoint(o.clone().addScaledVector(s,(o.y-a.min.y)/-s.y).applyMatrix4(r)),i.expandByPoint(o.applyMatrix4(r))}),i.isEmpty()){this.enabled=!1;return}this.frustum=[i.min.x-2,i.max.x+2,i.min.y-2,i.max.y+2,-i.max.z-60,-i.min.z+5],this.applyFrustum();let c=Math.min(this.mapSize,this.context.renderer.capabilities.maxTextureSize);t.shadow.mapSize.set(c,c),t.shadow.map?.dispose(),t.shadow.map=null,t.shadow.bias=this.bias,t.shadow.normalBias=this.normalBias,this.context.renderer.shadowMap.autoUpdate=!1,this.context.renderer.shadowMap.needsUpdate=!0,this.castersChanged(),this.startTime=this.context.time.time,console.log(`[StaticSunShadow] ${c}px over ${(this.frustum[1]-this.frustum[0]).toFixed(0)} x ${(this.frustum[3]-this.frustum[2]).toFixed(0)} units`)}onDisable(){this.context.renderer.shadowMap.autoUpdate=!0}castersChanged(){let e=[];this.context.scene.traverseVisible(t=>{let n=t;if(!n.isMesh||!n.castShadow||!n.geometry)return;let r=Array.isArray(n.material)?n.material[0]:n.material,i=n.geometry.getAttribute(`position`);e.push(n.id,n.geometry.id,i?i.version??0:0,n.geometry.index?.count??0,r?.alphaTest>0?(r.map?.id??0)+`:`+(r.map?.image?.width??0):0)});let t=e.join(`,`);return t!==this.drawnFrom&&(this.drawnFrom=t,!0)}applyFrustum(){let e=this.light.shadow.camera,t=this.frustum;e.left=t[0],e.right=t[1],e.bottom=t[2],e.top=t[3],e.near=t[4],e.far=t[5],e.updateProjectionMatrix()}update(){let e=this.light,t=this.context.mainCamera;if(!e||!t)return;let n=this.context.renderer,r=this.context.time.time,i=!1,a=!1;(e.shadow.camera.right!==this.frustum[1]||e.shadow.camera.far!==this.frustum[5])&&(this.applyFrustum(),i=a=!0),n.shadowMap.autoUpdate&&(n.shadowMap.autoUpdate=!1),r<this.startTime+30&&r>=this.nextLoadRefresh&&(this.nextLoadRefresh=r+1.5,i=!0),t.getWorldPosition(this.p),t.getWorldQuaternion(this.q),this.p.distanceToSquared(this.lastPos)>1e-6||Math.abs(this.q.dot(this.lastRot))<.999999?(this.lastPos.copy(this.p),this.lastRot.copy(this.q),this.refreshAt=r+.4):this.refreshAt&&r>=this.refreshAt&&(this.refreshAt=0,i=!0),i&&(a||this.castersChanged())&&(n.shadowMap.needsUpdate=!0)}},Kt=.2,qt=.8,Jt=.3,Yt=`irradiance += lightMapIrradiance;`,Xt=`( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`;{let e=K.lights_fragment_maps;e.includes(Yt)?K.lights_fragment_maps=e.replace(Yt,`
		#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
		{
			// the last shadow casting sun is a helper without light (GroundShadows.ts)
			vec3 gsHelper = directionalLights[ NUM_DIR_LIGHT_SHADOWS - 1 ].color;
			if ( receiveShadow && gsHelper.r + gsHelper.g + gsHelper.b == 0.0 ) {
				DirectionalLightShadow gsShadow = directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS - 1 ];
				float gsLit = getShadow( directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS - 1 ], gsShadow.shadowMapSize, gsShadow.shadowIntensity, gsShadow.shadowBias, gsShadow.shadowRadius, vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS - 1 ] );
				vec3 gsSun = directionalLights[ 0 ].color * saturate( dot( geometryNormal, directionalLights[ 0 ].direction ) );
				vec3 gsFloor = min( lightMapIrradiance, directionalLights[ 0 ].color * ${Kt.toFixed(3)} ) * ${qt.toFixed(3)};
				vec3 gsDark = max( lightMapIrradiance - gsSun * ( 1.0 - gsLit ), gsFloor );
				const vec3 gsLuma = vec3( 0.2126, 0.7152, 0.0722 );
				float gsRatio = dot( gsDark, gsLuma ) / max( dot( lightMapIrradiance, gsLuma ), 0.0001 );
				lightMapIrradiance = min( lightMapIrradiance, mix( lightMapIrradiance * gsRatio, gsDark, ${Jt.toFixed(3)} ) );
			}
		}
		#endif
		${Yt}`):console.warn(`[GroundShadows] lightmap line not found - no tree shadows on the baked ground.`);let t=K.lights_fragment_begin;t.includes(Xt)&&(K.lights_fragment_begin=t.replace(Xt,`( directLight.visible && receiveShadow && directLight.color != vec3( 0.0 ) ) ? getShadow( directionalShadowMap[ i ]`))}var Zt=/^(trees?|vehicles?|cars?|props?)([ _\-.(]|\d|$)/i,Qt=/^props?([ _\-.(]|\d|$)/i;function $t(e,t=Zt){for(;e;e=e.parent)if(t.test(e.name))return!0;return!1}var en=class extends u{groups=Zt;mapSize=2048;strength=1;softness=1.5;helper;sun;casters=new Set;parked=[];sunAuto=!0;drawing=!1;drawn=!1;want=!0;startTime=0;nextLoadRefresh=0;refreshAt=0;lastPos=new M;lastRot=new q;p=new M;q=new q;start(){let e=this.context.scene,t=e.getObjectByProperty(`isDirectionalLight`,!0);if(this.collect(),!t?.shadow||!t.castShadow||!this.casters.size){this.enabled=!1;return}this.sun=t,e.updateMatrixWorld(!0);let n=new W,r=new W,i=[...this.casters].filter(e=>!e.isBatchedMesh&&!e.isInstancedMesh);for(let e of i)n.union(this.boxOf(e,r));let a=n.getCenter(new M),o=t.getWorldPosition(new M).sub(t.target.getWorldPosition(new M)).normalize(),s=new ne(0,0);s.name=`GroundShadowHelper`,s.castShadow=!0,s.target.position.copy(a),s.position.copy(a).addScaledVector(o,100),e.add(s.target),e.add(s),s.updateMatrixWorld(!0),s.target.updateMatrixWorld(!0);let c=s.shadow;c.updateMatrices(s);let l=c.camera.matrixWorldInverse,u=new W,d=new M;for(let e of i){this.boxOf(e,r);for(let e=0;e<8;e++)d.set(e&1?r.max.x:r.min.x,e&2?r.max.y:r.min.y,e&4?r.max.z:r.min.z),u.expandByPoint(d.applyMatrix4(l))}let f=c.camera;f.left=u.min.x-1,f.right=u.max.x+1,f.bottom=u.min.y-1,f.top=u.max.y+1,f.near=-u.max.z-5,f.far=-u.min.z+80,f.updateProjectionMatrix();let p=Math.min(this.mapSize,this.context.renderer.capabilities.maxTextureSize);c.mapSize.set(p,p),c.bias=0,c.normalBias=0,c.radius=this.softness,c.intensity=0,c.autoUpdate=!1,this.helper=s,this.startTime=this.context.time.time,console.log(`[GroundShadows] ${this.casters.size} casters, ${p}px over ${(f.right-f.left).toFixed(0)} x ${(f.top-f.bottom).toFixed(0)} units`)}collect(){let e=this.context.scene;this.casters.clear();let t=new Set,n=new Set;e.traverse(e=>{let r=e;if(r.isMesh&&$t(r,Qt)){r.castShadow=!0;for(let e of Array.isArray(r.material)?r.material:[r.material])n.add(e)}if(r.isMesh&&r.castShadow&&$t(r,this.groups)){this.casters.add(r);for(let e of Array.isArray(r.material)?r.material:[r.material])t.add(e)}}),e.traverse(e=>{let r=e;if(!(r.isBatchedMesh||r.isInstancedMesh)||this.casters.has(r))return;let i=Array.isArray(r.material)?r.material:[r.material];i.length&&i.every(e=>t.has(e))&&(!r.castShadow&&i.every(e=>n.has(e))&&(r.castShadow=!0),r.castShadow&&this.casters.add(r))})}boxOf(e,t){return e.geometry.boundingBox||e.geometry.computeBoundingBox(),t.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld)}onDestroy(){this.restore(),this.helper&&(this.helper.removeFromParent(),this.helper.target.removeFromParent(),this.helper.shadow.map?.dispose())}update(){let e=this.helper,t=this.context.mainCamera;if(!e||!t)return;e.shadow.radius=this.softness,this.drawn&&(e.shadow.intensity=this.strength);let n=this.context.time.time;n<this.startTime+30&&n>=this.nextLoadRefresh&&(this.nextLoadRefresh=n+1.5,this.want=!0),t.getWorldPosition(this.p),t.getWorldQuaternion(this.q),this.p.distanceToSquared(this.lastPos)>1e-6||Math.abs(this.q.dot(this.lastRot))<.999999?(this.lastPos.copy(this.p),this.lastRot.copy(this.q),this.refreshAt=n+.5):this.refreshAt&&n>=this.refreshAt&&(this.refreshAt=0,this.want=!0)}onBeforeRender(){let e=this.helper,t=this.sun;if(!e||!t||!this.want||this.drawing||it.inside)return;let n=this.context.renderer.shadowMap;n.enabled&&!n.needsUpdate&&(this.collect(),this.context.scene.traverse(e=>{e.castShadow&&e.isMesh&&!this.casters.has(e)&&(e.castShadow=!1,this.parked.push(e))}),this.sunAuto=t.shadow.autoUpdate,t.shadow.autoUpdate=!1,t.shadow.needsUpdate=!1,e.shadow.needsUpdate=!0,n.needsUpdate=!0,this.drawing=!0)}onAfterRender(){if(!this.drawing)return;let e=this.helper.shadow.needsUpdate===!1;this.restore(),e&&(this.want=!1,this.drawn=!0)}restore(){if(this.drawing){for(let e of this.parked)e.castShadow=!0;this.parked.length=0,this.sun&&(this.sun.shadow.autoUpdate=this.sunAuto),this.drawing=!1}}},tn=new URLSearchParams(location.search).has(`treeshadowwind`),nn=`uniform vec4 foliageParams;
uniform vec4 foliageWind;
uniform vec4 foliageGust;
uniform float foliageTreeHeight;
uniform float foliageTime;
float foliageHash( float n ) { return fract( sin( n * 127.1 ) * 43758.5453 ); }`,rn=`{
    // wind: one way only; the tree stands bent a little, gusts bend it further and let go (see "wind" above)
    mat4 foliageM = modelMatrix;
    #ifdef USE_BATCHING
        foliageM = foliageM * batchingMatrix;
    #endif
    #ifdef USE_INSTANCING
        foliageM = foliageM * instanceMatrix;
    #endif
    vec3 foliageFoot = ( foliageM * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
    vec3 foliageAt = ( foliageM * vec4( transformed, 1.0 ) ).xyz;
    float foliageUp = max( foliageAt.y - foliageFoot.y, 0.0 );
    float foliageTall = max( foliageTreeHeight, 0.1 );
    vec2 foliageTo = vec2( foliageWind.x, foliageWind.y );
    float foliageOwn = fract( sin( dot( foliageFoot.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    // where the gust is: it runs across the site with the wind (+ a little of the tree's own)
    float foliageCycle = ( foliageTime - dot( foliageFoot.xz, foliageTo ) / foliageGust.y ) / foliageGust.x + foliageOwn * 0.15;
    float foliageK = floor( foliageCycle ), foliageW = fract( foliageCycle );
    float foliageAmp = 0.25 + 0.75 * foliageHash( foliageK );
    // quick to come (first 15 % of the cycle), slow to go, a small swing back past rest, then still
    float foliageGustNow = foliageW < 0.15
        ? smoothstep( 0.0, 0.15, foliageW )
        : exp( - ( foliageW - 0.15 ) * 5.0 ) * cos( ( foliageW - 0.15 ) * 6.0 );
    // the end of the last gust fades into this one
    float foliageLast = 0.25 + 0.75 * foliageHash( foliageK - 1.0 );
    foliageGustNow = foliageAmp * foliageGustNow + foliageLast * exp( - ( foliageW + 0.85 ) * 5.0 ) * cos( ( foliageW + 0.85 ) * 6.0 );
    float foliageLean = foliageWind.z * ( foliageGust.w + foliageGust.z * foliageGustNow );
    // foot stays, the top bends: the sideways move grows with the square of the height
    float foliageBend = foliageUp * foliageUp / foliageTall;
    vec3 foliageMove = vec3( foliageTo.x, 0.0, foliageTo.y ) * foliageLean * foliageBend;
    foliageMove.y -= 0.5 * foliageLean * foliageLean * foliageBend;
    if ( foliageParams.w > 0.0 ) {
        // leaves shimmer: small, quick, sideways only, stronger in a gust; neighbouring leaves out of step
        float foliageWave = foliageTime * 9.0 + dot( foliageAt, vec3( 9.1, 7.3, 8.7 ) );
        float foliageFlutter = foliageWind.w * foliageTall * ( 0.6 + 0.6 * max( foliageGustNow, 0.0 ) ) * min( foliageUp / foliageTall, 1.0 );
        foliageMove.xz += vec2( sin( foliageWave ), cos( foliageWave * 1.13 ) ) * foliageFlutter;
    }
    transformed += inverse( mat3( foliageM ) ) * foliageMove;
}`,an=class extends u{groups=/^trees?([ _\-.(]|\d|$)/i;skyLight=new N(.82,.93,1.1);groundLight=new N(.6,.62,.52);fill=.85;translucency=.45;scatter=.22;throughColor=new N(1,1.08,.75);saturation=.75;bottom=.25;top=1.1;gradientFrom=.3;gradientTo=.95;gradientOnSun=.9;topOnSun=.75;airColor=new N(.92,.97,1.06);shadeToAir=.6;shadeBelow=.12;veil=0;skySheen=.15;variety=.12;mipAlpha=.3;wind=15;windDirection=new M(1,0,0);leanStill=.03;leanPerWind=.02;leanMax=.3;leanSteady=.5;gustStrength=1.2;gustEvery=5;gustSpeed=14;flutterStill=.005;flutterPerWind=3e-4;vivid=.2;backlight=.45;looks={"Lemon Branch Terain":{saturation:.5,tint:[1.02,.92,.93],sun:.55,shade:.95,gradient:.4,air:.5,sheen:.5}};shared={foliageSky:{value:new N},foliageGround:{value:new N},foliageThrough:{value:new N},foliageHeights:{value:null},foliageRect:{value:new F(0,0,0,0)},foliageGradient:{value:new F(1,1,0,1)},foliageOnSun:{value:1},foliageSunTop:{value:1},foliageAir:{value:new F(0,0,.1,0)},foliageAirColor:{value:new N(1,1,1)},foliageVariety:{value:new F(0,0,0,0)},foliageWind:{value:new F(1,0,0,0)},foliageGust:{value:new F(5,14,.8,.5)},foliageTreeHeight:{value:3},foliageTime:{value:0}};heightsKey=``;leafParams={value:new F};barkParams={value:new F};daylight=1;done=new Set;shadowOf=new Map;leaves=[];barkGradient={value:1};barkTint={value:new N(1,1,1)};barkLook={value:new F(1,1,1,1)};nextScan=0;windNow=15;update(){this.shared.foliageSky.value.copy(this.skyLight).multiplyScalar(this.fill),this.shared.foliageGround.value.copy(this.groundLight).multiplyScalar(this.fill),this.shared.foliageThrough.value.copy(this.throughColor),this.leafParams.value.set(this.translucency,this.scatter,this.saturation,1);for(let e of this.leaves){let t=this.looks[e.name];e.params.value.set(this.translucency,this.scatter,t?.saturation??this.saturation,1),t?.tint?e.tint.value.setRGB(t.tint[0],t.tint[1],t.tint[2]):e.tint.value.setRGB(1,1,1),e.look.value.set(t?.sun??1,t?.shade??1,t?.air??1,t?.sheen??1),e.gradient.value=t?.gradient??1}this.shared.foliageAir.value.set(this.shadeToAir,this.veil*this.daylight,Math.max(.001,this.shadeBelow),this.skySheen*this.daylight);let e=this.shared.foliageAirColor.value.copy(this.airColor);e.multiplyScalar(1/Math.max(.001,.2126*e.r+.7152*e.g+.0722*e.b)),this.barkParams.value.set(0,0,1,0),this.shared.foliageGradient.value.set(this.bottom,this.top,this.gradientFrom,Math.max(this.gradientFrom+.01,this.gradientTo)),this.shared.foliageOnSun.value=this.gradientOnSun,this.shared.foliageSunTop.value=this.topOnSun,this.shared.foliageVariety.value.set(this.variety,this.mipAlpha,this.vivid,this.backlight);let t=Math.min(.1,this.context.time.deltaTime);this.windNow+=(this.wind-this.windNow)*(1-Math.exp(-t/.8));let n=this.windDirection,r=Math.hypot(n.x,n.z)||1;this.shared.foliageWind.value.set(n.x/r,n.z/r,Math.min(this.leanMax,this.leanStill+this.leanPerWind*this.windNow),this.flutterStill+this.flutterPerWind*this.windNow),this.shared.foliageTime.value=this.context.time.time%3600,this.shared.foliageGust.value.set(Math.max(.5,this.gustEvery),Math.max(.1,this.gustSpeed),this.gustStrength,this.leanSteady);let i=this.context.time.time;if(i<this.nextScan)return;this.nextScan=i+(i<60?2:20);let a=[];this.context.scene.traverse(e=>{let t=e;if(t.isMesh&&t.geometry&&$t(t,this.groups)){a.push(t);for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&!this.done.has(e)&&this.patch(e)}}),tn&&this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||Array.isArray(t.material))return;let n=this.shadowOf.get(t.material);n&&t.customDepthMaterial!==n&&(t.customDepthMaterial=n)}),this.updateHeights(a)}onDestroy(){this.shared.foliageHeights.value?.dispose()}updateHeights(e){let t=new Map,n=new W;for(let r of e){if(r.geometry.boundingBox||r.geometry.computeBoundingBox(),!r.geometry.boundingBox)continue;n.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);let e=r.parent&&!this.groups.test(r.parent.name)?r.parent:r,i=t.get(e);i?i.union(n):t.set(e,n.clone())}let r=[...t.values()];r.length&&(this.shared.foliageTreeHeight.value=r.reduce((e,t)=>e+t.max.y-t.min.y,0)/r.length);let i=new W,a=``;for(let e of r)i.union(e),a+=`${e.min.x.toFixed(2)},${e.min.y.toFixed(2)},${e.max.y.toFixed(2)},${e.max.z.toFixed(2)};`;if(!r.length||a===this.heightsKey)return;this.heightsKey=a;let o=Math.max(i.max.x-i.min.x,i.max.z-i.min.z)+2,s=i.getCenter(new M),c=s.x-o/2,l=s.z+o/2,u=i.min.y,d=Math.max(64,Math.min(1024,Math.ceil(o/.08))),f=o/d,p=new Float32Array(d*d),m=new Float32Array(d*d),h=new Float32Array(d*d);for(let e of r){let t=(e.min.x+e.max.x)/2,n=(e.min.z+e.max.z)/2,r=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)*.5*1.45,i=Math.max(0,Math.floor((t-r-c)/f)),a=Math.min(d-1,Math.ceil((t+r-c)/f)),o=Math.max(0,Math.floor((l-n-r)/f)),s=Math.min(d-1,Math.ceil((l-n+r)/f));for(let u=o;u<=s;u++)for(let o=i;o<=a;o++){let i=c+(o+.5)*f-t,a=l-(u+.5)*f-n,s=Math.sqrt(i*i+a*a)/r;if(s>=1)continue;let g=(1-s*s)*(1-s*s)+.001,_=u*d+o;p[_]+=g,m[_]+=g*e.min.y,h[_]+=g*e.max.y}}let g=new Uint16Array(d*d*2);for(let e=0;e<d*d;e++)p[e]<=0||(g[e*2]=T.toHalfFloat(m[e]/p[e]-u+1),g[e*2+1]=T.toHalfFloat(h[e]/p[e]-u+1));let _=new v(g,d,d,te,ue);_.name=`FoliageHeights`,_.wrapS=_.wrapT=S,_.magFilter=_.minFilter=E,_.generateMipmaps=!1,_.colorSpace=``,_.needsUpdate=!0,this.shared.foliageHeights.value?.dispose(),this.shared.foliageHeights.value=_,this.shared.foliageRect.value.set(c,l,1/o,u-1)}patch(e){this.done.add(e);let t=e.alphaTest>0;t&&(e.shadowSide=2);let n=t?{name:e.name,params:{value:this.leafParams.value.clone()},tint:{value:new N(1,1,1)},look:{value:new F(1,1,1,1)},gradient:{value:1}}:null;n&&this.leaves.push(n);let r={...this.shared,foliageParams:n?n.params:this.barkParams,foliageTint:n?n.tint:this.barkTint,foliageLook:n?n.look:this.barkLook,foliageGradientAmount:n?n.gradient:this.barkGradient},i=new _({depthPacking:b});i.name=e.name+` (shadow, wind)`,i.onBeforeCompile=e=>{Object.assign(e.uniforms,{foliageParams:r.foliageParams,foliageWind:this.shared.foliageWind,foliageGust:this.shared.foliageGust,foliageTreeHeight:this.shared.foliageTreeHeight,foliageTime:this.shared.foliageTime}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${nn}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${rn}`)},i.customProgramCacheKey=()=>`foliage-wind-shadow1`,this.shadowOf.set(e,i);let a=e.onBeforeCompile;e.onBeforeCompile=(t,n)=>{a?.call(e,t,n),Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${nn}
varying vec3 vFoliageWorld;
varying vec2 vFoliageTree;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${rn}`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 foliagePos = vec4( transformed, 1.0 );
    vec4 foliageRoot = vec4( 0.0, 0.0, 0.0, 1.0 );
    #ifdef USE_BATCHING
        foliagePos = batchingMatrix * foliagePos;
        foliageRoot = batchingMatrix * foliageRoot;
    #endif
    #ifdef USE_INSTANCING
        foliagePos = instanceMatrix * foliagePos;
        foliageRoot = instanceMatrix * foliageRoot;
    #endif
    vFoliageWorld = ( modelMatrix * foliagePos ).xyz;
    // two random numbers per tree, from where the tree stands
    vec3 foliageAt = ( modelMatrix * foliageRoot ).xyz;
    vFoliageTree = fract( sin( vec2( dot( foliageAt.xz, vec2( 12.9898, 78.233 ) ), dot( foliageAt.xz, vec2( 39.346, 11.135 ) ) ) ) * 43758.5453 );
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 foliageSky;
uniform vec3 foliageGround;
uniform vec3 foliageThrough;
uniform vec4 foliageParams;
uniform vec3 foliageTint;
uniform vec4 foliageLook;
uniform float foliageGradientAmount;
uniform sampler2D foliageHeights;
uniform vec4 foliageRect;
uniform vec4 foliageGradient;
uniform float foliageOnSun;
uniform float foliageSunTop;
uniform vec4 foliageAir;
uniform vec3 foliageAirColor;
uniform vec4 foliageVariety;
varying vec3 vFoliageWorld;
varying vec2 vFoliageTree;`).replace(`#include <alphatest_fragment>`,`#if defined( USE_MAP ) && defined( USE_ALPHATEST )
{
    // keep the crown as full far away as near by: raise the alpha with the mip level the texture is read from
    vec2 foliageTexel = vMapUv * vec2( textureSize( map, 0 ) );
    vec2 foliageDx = dFdx( foliageTexel ), foliageDy = dFdy( foliageTexel );
    float foliageMip = max( 0.0, 0.5 * log2( max( dot( foliageDx, foliageDx ), dot( foliageDy, foliageDy ) ) ) );
    diffuseColor.a *= 1.0 + foliageMip * foliageVariety.y;
}
#endif
#include <alphatest_fragment>`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = mix( vec3( dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), diffuseColor.rgb, foliageParams.z ) * foliageTint;
if ( foliageParams.w > 0.0 ) {
    // every tree a little different: brighter or darker, a little more yellow or more green
    diffuseColor.rgb *= ( 1.0 + ( vFoliageTree.x * 2.0 - 1.0 ) * foliageVariety.x ) * mix( vec3( 1.0, 1.0, 1.0 ), vec3( 1.06, 1.0, 0.86 ), vFoliageTree.y * foliageVariety.x * 4.0 );
}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectDiffuse )
{
    // fill light: sky from above, bounce from below, instead of the reflection probe
    float foliageUp = inverseTransformDirection( geometryNormal, viewMatrix ).y * 0.5 + 0.5;
    iblIrradiance = vec3( 0.0 );
    irradiance += mix( foliageGround, foliageSky, foliageUp );
}
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
if ( foliageParams.x + foliageParams.y > 0.0 ) {
    float foliageLit = 1.0;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    {
        DirectionalLightShadow foliageShadow = directionalLightShadows[ 0 ];
        foliageLit = receiveShadow ? getShadow( directionalShadowMap[ 0 ], foliageShadow.shadowMapSize, foliageShadow.shadowIntensity, foliageShadow.shadowBias, foliageShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] ) : 1.0;
    }
    #endif
    // through the leaf from behind + sunlight scattered into the shaded inside of the crown
    float foliageBack = saturate( - dot( geometryNormal, directionalLights[ 0 ].direction ) );
    float foliageAmount = foliageBack * foliageLit * foliageParams.x + ( 1.0 - foliageLit ) * foliageParams.y;
    reflectedLight.directDiffuse += directionalLights[ 0 ].color * foliageAmount * BRDF_Lambert( material.diffuseColor * foliageThrough );
    #ifdef USE_COLOR
    if ( foliageParams.w > 0.0 && foliageVariety.w > 0.0 ) {
        // backlight: looking towards the sun, the outer leaves of the crown glow yellow-green with the light coming
        // through them; the leaves deep inside (darker vertex colour, see TreeLook) stay dark
        // compared on the ground plane: the site is mostly seen from above, the sun stands high, so "towards the sun"
        // means facing the sun's side of the sky
        vec3 foliageSunW = inverseTransformDirection( directionalLights[ 0 ].direction, viewMatrix );
        vec3 foliageLookW = vFoliageWorld - cameraPosition;
        float foliageToSun = saturate( dot( normalize( foliageLookW.xz + 1e-4 ), normalize( foliageSunW.xz + 1e-4 ) ) );
        float foliageBackFace = saturate( - dot( geometryNormal, directionalLights[ 0 ].direction ) );
        float foliageGlow = pow( foliageToSun, 2.0 ) * ( 0.35 + 0.65 * foliageBackFace );
        float foliageOuter = smoothstep( 0.6, 1.0, vColor.r );
        reflectedLight.directDiffuse += directionalLights[ 0 ].color * ( foliageGlow * foliageOuter * ( 0.4 + 0.6 * foliageLit ) * foliageVariety.w ) * material.diffuseColor * foliageThrough;
    }
    #endif
}
#endif
float foliageShade = 1.0;
if ( foliageRect.z > 0.0 ) {
    // brighter at the top of the tree, darker towards its foot (red = ground level, green = top of the tree here)
    vec2 foliageUv = vec2( vFoliageWorld.x - foliageRect.x, foliageRect.y - vFoliageWorld.z ) * foliageRect.z;
    vec2 foliageSpan = texture2D( foliageHeights, foliageUv ).rg;
    if ( foliageSpan.g > 0.0 ) {
        float foliageH = clamp( ( vFoliageWorld.y - foliageRect.w - foliageSpan.r ) / max( foliageSpan.g - foliageSpan.r, 0.05 ), 0.0, 1.0 );
        foliageShade = mix( 1.0, mix( foliageGradient.x, foliageGradient.y, smoothstep( foliageGradient.z, foliageGradient.w, foliageH ) ), foliageGradientAmount );
        reflectedLight.indirectDiffuse *= foliageShade;
        reflectedLight.directDiffuse *= mix( 1.0, min( foliageShade, foliageSunTop ), foliageOnSun );
    }
}
// the look of this material: sunlight and all other light, each on its own
reflectedLight.directDiffuse *= foliageLook.x;
reflectedLight.indirectDiffuse *= foliageLook.y;`).replace(`#include <opaque_fragment>`,`if ( foliageParams.w > 0.0 && foliageVariety.z > 0.0 ) {
    // leaves in the sun: some colour back and a little warmer, so the trees look fresh; the shade is left alone
    float foliageAll = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) + 1e-4;
    float foliageSunShare = clamp( dot( reflectedLight.directDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) ) / foliageAll, 0.0, 1.0 );
    float foliageVivid = foliageVariety.z * foliageSunShare;
    outgoingLight = max( mix( vec3( foliageAll ), outgoingLight, 1.0 + foliageVivid ), 0.0 ) * mix( vec3( 1.0 ), vec3( 1.03, 1.06, 0.9 ), foliageVivid );
}
if ( foliageParams.w > 0.0 ) {
    // same air as the rest of the scene: leaves in the shade take the colour of the air, leaves facing up mirror the sky
    float foliageLuma = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    float foliageInShade = 1.0 - smoothstep( 0.0, foliageAir.z, foliageLuma );
    outgoingLight = mix( outgoingLight, foliageLuma * foliageAirColor, foliageInShade * foliageAir.x * foliageLook.z );
    outgoingLight += foliageAirColor * foliageAir.y * foliageInShade;
    float foliageFresnel = min( 0.04 + 0.96 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 ), 0.5 );
    float foliageUpward = saturate( inverseTransformDirection( geometryNormal, viewMatrix ).y );
    outgoingLight += foliageSky * foliageFresnel * foliageUpward * clamp( foliageShade, 0.0, 1.0 ) * foliageAir.w * foliageLook.w;
}
#include <opaque_fragment>`)};let o=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>o()+`|foliage8`,e.needsUpdate=!0}},on={hornbeam:`./trees/hornbeam_field_01.glb`},sn=[12,30],cn=.9,ln=2,un=.2,dn=class{ctx;group;url;lodDistances=[...sn];levels=[];spots=[];lastCam=new M(1/0,0,0);lastDist=``;ready=!1;constructor(e,t,n){this.ctx=e,this.group=t,this.url=n}async load(){let e=(await new Pe().loadAsync(this.url)).scene;e.updateMatrixWorld(!0);let t=this.group.children.slice(),n=new W;for(let e of t){if(n.setFromObject(e),n.isEmpty())continue;let t=n.getSize(new M),r=new M((n.min.x+n.max.x)/2,n.min.y,(n.min.z+n.max.z)/2);this.spots.push({pos:r,m:new z().compose(r,new q,new M(t.y,t.y,t.y))}),e.visible=!1}let r=new W().setFromObject(e),i=r.max.y-r.min.y,a=new z().makeScale(1/i,1/i,1/i).multiply(new z().makeTranslation(-(r.min.x+r.max.x)/2,-r.min.y,-(r.min.z+r.max.z)/2)),o=new Map;e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t,r=-1;for(;n&&r<0;){let e=/_LOD(\d+)$/.exec(n.name);e&&(r=+e[1]),n=n.parent}r<0||(o.get(r)??o.set(r,[]).get(r)).push(t)}),e.traverse(e=>{let t=e;if(t.isMesh)for(let e of[t.material].flat())e.vertexColors=!1,/Leaves/.test(e.name)&&(e.roughness=cn,e.color.setScalar(ln),e.alphaTest=un,e.alphaToCoverage=!1),e.needsUpdate=!0});let s=globalThis.__foliage;s?.looks&&(s.looks.M_Hornbeam_Leaves={saturation:1,air:.5,sheen:.3});let c=this.spots.length;this.group.updateWorldMatrix(!0,!1);let l=this.group.matrixWorld.clone().invert();for(let e of[...o.keys()].sort((e,t)=>e-t)){let t=o.get(e).map(t=>{let n=t.geometry.clone().applyMatrix4(new z().multiplyMatrices(a,t.matrixWorld)),r=new Ne(n,t.material,c);return r.name=`hornbeam_LOD${e}_${t.material.name}`,r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.matrix.copy(l),r.count=0,r});this.levels.push({parts:t});for(let e of t)this.group.add(e)}let u=7,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff,f=new q,p=new M(0,1,0);for(let e of this.spots){let t=new M().setFromMatrixScale(e.m);e.m.compose(e.pos,f.setFromAxisAngle(p,d()*Math.PI*2),t)}this.ready=!0,console.log(`[TreeSwap] ${c} trees, levels ${this.levels.map(e=>e.parts.length).join(`/`)}`)}update(){if(!this.ready)return;let e=this.ctx.mainCamera?.getWorldPosition(new M);if(!e)return;let t=this.lodDistances.join(`,`);if(e.distanceToSquared(this.lastCam)<.04&&t===this.lastDist)return;this.lastCam.copy(e),this.lastDist=t;let n=this.levels.map(()=>0);for(let t of this.spots){let r=t.pos.distanceTo(e),i=0;for(;i<this.levels.length-1&&r>this.lodDistances[i];)i++;for(let e of this.levels[i].parts)e.setMatrixAt(n[i],t.m);n[i]++}this.levels.forEach((e,t)=>e.parts.forEach(e=>{e.count=n[t],e.instanceMatrix.needsUpdate=!0}))}stats(){return this.levels.map((e,t)=>({level:t,trees:e.parts[0]?.count??0,triangles:e.parts.reduce((e,t)=>e+(t.geometry.index?.count??0)/3,0)}))}},fn=class extends u{groups=/^trees?([ _\-.(]|\d|$)/i;crownNormals=.75;crownCentreDrop=.15;sizeVariation=.12;turn=!0;innerLayer=.8;innerTurn=2.4;crownShade=.45;crownShadeTo=.9;groundAO=.45;groundAOReach=1.15;groundAOLift=.12;started=!1;group=null;edited=new Map;fuller=new Map;synced=new WeakMap;leafMaterials=new Set;nextScan=0;info={trees:0,leafGeometries:0,bundlesSynced:0,layered:0,groundAO:0};start(){this.setUp()}setUp(){if(this.started)return;let e=this.context.scene.children.find(e=>this.groups.test(e.name))??this.context.scene.getObjectByName(`tree`);e&&(this.started=!0,this.group=e,this.vary(e),this.groundAO>0&&this.addGroundAO(e),this.bendNormals(e))}addGroundAO(e){let t=new Uint8Array(16384);for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=(n+.5)/64*2-1,i=(e+.5)/64*2-1,a=Math.min(1,Math.sqrt(r*r+i*i)),o=(1-a*a)**1.6*(1-.35*Math.max(0,1-a*3));t.set([0,0,0,Math.round(255*o)],(e*64+n)*4)}let n=new v(t,64,64,P);n.magFilter=n.minFilter=E,n.needsUpdate=!0;let r=new I({color:0,map:n,transparent:!0,opacity:this.groundAO,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,fog:!0}),i=e.children,a=[],o=[],s=[],c=new W,l=new M,u=0;for(let e of i){if(c.setFromObject(e),c.isEmpty())continue;let t=Math.max(c.max.x-c.min.x,c.max.z-c.min.z)*.5*this.groundAOReach;e.getWorldPosition(l);let n=l.y+this.groundAOLift,r=u*4;a.push(l.x-t,n,l.z+t,l.x+t,n,l.z+t,l.x+t,n,l.z-t,l.x-t,n,l.z-t),o.push(0,0,1,0,1,1,0,1),s.push(r,r+1,r+2,r,r+2,r+3),u++}let d=new H;d.setAttribute(`position`,new je(new Float32Array(a),3)),d.setAttribute(`uv`,new je(new Float32Array(o),2)),d.setIndex(s),d.computeBoundingBox(),d.computeBoundingSphere();let f=new V(d,r);f.name=`TreeGroundAO`,f.castShadow=f.receiveShadow=!1,f.renderOrder=-1,this.context.scene.add(f),this.info.groundAO=u}update(){this.setUp();let e=this.context.time.time;e<this.nextScan||!this.group||(this.nextScan=e+(e<30?.25:1),this.bendNormals(this.group)&&(this.synced=new WeakMap),this.syncBundles())}vary(e){for(let t of e.children){let e=t.position,n=pn(e.x*12.9898+e.z*78.233),r=pn(e.x*39.346+e.z*11.135+.5);this.turn&&t.rotateY(n*Math.PI*2),t.scale.multiplyScalar(1+(r*2-1)*this.sizeVariation),t.updateMatrixWorld(!0),d.markDirty(t),this.info.trees++}}bendNormals(e){let t=0;return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=Array.isArray(n.material)?n.material:[n.material];if(!r.some(e=>e&&e.alphaTest>0))return;for(let e of r)this.leafMaterials.add(e);let i=n.geometry;if(this.edited.has(i)||!i.attributes.normal)return;if(this.innerLayer>0&&i.index){let e=this.fuller.get(i);if(e||(e=gn(i,this.innerLayer,this.innerTurn,this.crownCentreDrop),this.fuller.set(i,e),this.info.layered++),this.swap(n,e)&&(i=e),this.edited.has(i))return}let a=i.attributes.position,o=i.attributes.normal,s=new Float32Array(a.count*3);for(let e=0;e<a.count;e++)s.set([a.getX(e),a.getY(e),a.getZ(e)],e*3);let c=new Float32Array(o.count*3),l=new Float32Array(o.count);hn(s,o,this.crownNormals,this.crownCentreDrop,c,l);for(let e=0;e<o.count;e++)o.setXYZ(e,c[e*3],c[e*3+1],c[e*3+2]);o.needsUpdate=!0;let u=i.attributes.color;if(u&&this.crownShade<1){for(let e=0;e<u.count;e++){let t=Math.min(1,l[e]/this.crownShadeTo),n=this.crownShade+(1-this.crownShade)*t*t*(3-2*t);u.setXYZ(e,n,n,n)}u.needsUpdate=!0}this.edited.set(i,s),this.info.leafGeometries++,t++}),t}swap(e,t){for(let n=e;n;n=n.parent){let r=(n.userData?.components??[]).find(e=>`_handles`in e);if(!r)continue;let i=r._handles?.find(t=>t.object===e);if(!i)break;return i.setGeometry(t)?(e.geometry=t,!0):!1}return e.geometry=t,!0}syncBundles(){this.edited.size&&this.context.scene.traverse(e=>{let t=e;if(!t.isBatchedMesh||!this.leafMaterials.has(t.material)||!t._reservedRanges)return;let n=t._reservedRanges.length;if(this.synced.get(t)===n)return;let r=t.geometry.attributes.position,i=t.geometry.attributes.normal;if(i){for(let e of t._reservedRanges)for(let[n,a]of this.edited){let o=n.attributes.position.count;if(o>e.vertexCount||!mn(r,e.vertexStart,a))continue;let s=n.attributes.normal;for(let t=0;t<o;t++)i.setXYZ(e.vertexStart+t,s.getX(t),s.getY(t),s.getZ(t));i.addUpdateRange(e.vertexStart*3,o*3),i.needsUpdate=!0;let c=t.geometry.attributes.color,l=n.attributes.color;if(c&&l&&c.itemSize===l.itemSize){let t=c.itemSize;for(let n=0;n<o;n++)for(let r=0;r<t;r++)c.setComponent(e.vertexStart+n,r,l.getComponent(n,r));c.addUpdateRange(e.vertexStart*t,o*t),c.needsUpdate=!0}break}this.synced.set(t,n),this.info.bundlesSynced++}})}};function pn(e){let t=Math.sin(e)*43758.5453;return t-Math.floor(t)}function mn(e,t,n){let r=n.length/3;for(let i of[0,r>>1,r-1])if(Math.abs(e.getX(t+i)-n[i*3])>1e-4||Math.abs(e.getY(t+i)-n[i*3+1])>1e-4||Math.abs(e.getZ(t+i)-n[i*3+2])>1e-4)return!1;return!0}function hn(e,t,n,r,i,a){let o=new W,s=new M,c=new M,l=new M;for(let t=0;t<e.length;t+=3)o.expandByPoint(s.fromArray(e,t));let u=o.getCenter(new M),d=o.getSize(new M);u.y-=d.y*r;let f=1/Math.max(d.x,1e-4),p=1/Math.max(d.y,1e-4),m=1/Math.max(d.z,1e-4);for(let r=0;r<t.count;r++)s.fromArray(e,r*3).sub(u),l.set(s.x*f,s.y*p,s.z*m),a[r]=Math.min(1,l.length()*2),l.lengthSq()<1e-8&&l.set(0,1,0),l.normalize(),c.set(t.getX(r),t.getY(r),t.getZ(r)).normalize(),c.lerp(l,n).normalize(),c.toArray(i,r*3)}function gn(e,t,n,r){let i=e.attributes.position,a=new W().setFromBufferAttribute(i),o=a.getCenter(new M);o.y-=a.getSize(new M).y*r;let s=Math.cos(n),c=Math.sin(n),l=i.count,u=new H;for(let[n,r]of Object.entries(e.attributes)){let e=r,i=e.itemSize,a=new Float32Array(l*2*i);for(let t=0;t<l;t++)for(let n=0;n<i;n++)a[t*i+n]=e.getComponent(t,n);for(let e=0;e<l;e++){let r=e*i,u=(l+e)*i;for(let e=0;e<i;e++)a[u+e]=a[r+e];if(n===`position`){let e=a[r]-o.x,n=a[r+1]-o.y,i=a[r+2]-o.z;a[u]=o.x+(e*s+i*c)*t,a[u+1]=o.y+n*t,a[u+2]=o.z+(-e*c+i*s)*t}else if(n===`normal`||n===`tangent`){let e=a[r],t=a[r+2];a[u]=e*s+t*c,a[u+2]=-e*c+t*s}}u.setAttribute(n,new je(a,i,e.normalized))}let d=e.index,f=new Uint32Array(d.count*2);for(let e=0;e<d.count;e++)f[e]=d.getX(e),f[d.count+e]=d.getX(e)+l;return u.setIndex(new je(f,1)),u.name=e.name,u.userData=e.userData,u.computeBoundingBox(),u.computeBoundingSphere(),u}var _n=class extends u{groups=/^trees?([ _\-.(]|\d|$)/i;crownNormals=.75;crownCentreDrop=.15;sizeVariation=.12;turn=!0;innerLayer=.8;innerTurn=2.4;crownShade=.6;crownShadeTo=.9;groundAO=.45;groundAOReach=1.15;groundAOLift=.12;started=!1;group=null;edited=new Map;fuller=new Map;synced=new WeakMap;leafMaterials=new Set;nextScan=0;info={trees:0,leafGeometries:0,bundlesSynced:0,layered:0,groundAO:0};start(){this.setUp()}setUp(){if(this.started)return;let e=this.context.scene.children.find(e=>this.groups.test(e.name))??this.context.scene.getObjectByName(`tree`);e&&(this.started=!0,this.group=e,this.vary(e),this.groundAO>0&&this.addGroundAO(e),this.bendNormals(e))}addGroundAO(e){let t=new Uint8Array(16384);for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=(n+.5)/64*2-1,i=(e+.5)/64*2-1,a=Math.min(1,Math.sqrt(r*r+i*i)),o=(1-a*a)**1.6*(1-.35*Math.max(0,1-a*3));t.set([0,0,0,Math.round(255*o)],(e*64+n)*4)}let n=new v(t,64,64,P);n.magFilter=n.minFilter=E,n.needsUpdate=!0;let r=new I({color:0,map:n,transparent:!0,opacity:this.groundAO,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,fog:!0}),i=e.children,a=[],o=[],s=[],c=new W,l=new M,u=0;for(let e of i){if(c.setFromObject(e),c.isEmpty())continue;let t=Math.max(c.max.x-c.min.x,c.max.z-c.min.z)*.5*this.groundAOReach;e.getWorldPosition(l);let n=l.y+this.groundAOLift,r=u*4;a.push(l.x-t,n,l.z+t,l.x+t,n,l.z+t,l.x+t,n,l.z-t,l.x-t,n,l.z-t),o.push(0,0,1,0,1,1,0,1),s.push(r,r+1,r+2,r,r+2,r+3),u++}let d=new H;d.setAttribute(`position`,new je(new Float32Array(a),3)),d.setAttribute(`uv`,new je(new Float32Array(o),2)),d.setIndex(s),d.computeBoundingBox(),d.computeBoundingSphere();let f=new V(d,r);f.name=`TreeGroundAO`,f.castShadow=f.receiveShadow=!1,f.renderOrder=-1,this.context.scene.add(f),this.info.groundAO=u}update(){this.setUp();let e=this.context.time.time;e<this.nextScan||!this.group||(this.nextScan=e+(e<30?.25:1),this.bendNormals(this.group)&&(this.synced=new WeakMap),this.syncBundles())}vary(e){for(let t of e.children){let e=t.position,n=vn(e.x*12.9898+e.z*78.233),r=vn(e.x*39.346+e.z*11.135+.5);this.turn&&t.rotateY(n*Math.PI*2),t.scale.multiplyScalar(1+(r*2-1)*this.sizeVariation),t.updateMatrixWorld(!0),d.markDirty(t),this.info.trees++}}bendNormals(e){let t=0;return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=Array.isArray(n.material)?n.material:[n.material];if(!r.some(e=>e&&e.alphaTest>0))return;for(let e of r)this.leafMaterials.add(e);let i=n.geometry;if(this.edited.has(i)||!i.attributes.normal)return;if(this.innerLayer>0&&i.index){let e=this.fuller.get(i);if(e||(e=xn(i,this.innerLayer,this.innerTurn,this.crownCentreDrop),this.fuller.set(i,e),this.info.layered++),this.swap(n,e)&&(i=e),this.edited.has(i))return}let a=i.attributes.position,o=i.attributes.normal,s=new Float32Array(a.count*3);for(let e=0;e<a.count;e++)s.set([a.getX(e),a.getY(e),a.getZ(e)],e*3);let c=new Float32Array(o.count*3),l=new Float32Array(o.count);bn(s,o,this.crownNormals,this.crownCentreDrop,c,l);for(let e=0;e<o.count;e++)o.setXYZ(e,c[e*3],c[e*3+1],c[e*3+2]);o.needsUpdate=!0;let u=i.attributes.color;if(u&&this.crownShade<1){for(let e=0;e<u.count;e++){let t=Math.min(1,l[e]/this.crownShadeTo),n=this.crownShade+(1-this.crownShade)*t*t*(3-2*t);u.setXYZ(e,n,n,n)}u.needsUpdate=!0}this.edited.set(i,s),this.info.leafGeometries++,t++}),t}swap(e,t){for(let n=e;n;n=n.parent){let r=(n.userData?.components??[]).find(e=>`_handles`in e);if(!r)continue;let i=r._handles?.find(t=>t.object===e);if(!i)break;return i.setGeometry(t)?(e.geometry=t,!0):!1}return e.geometry=t,!0}syncBundles(){this.edited.size&&this.context.scene.traverse(e=>{let t=e;if(!t.isBatchedMesh||!this.leafMaterials.has(t.material)||!t._reservedRanges)return;let n=t._reservedRanges.length;if(this.synced.get(t)===n)return;let r=t.geometry.attributes.position,i=t.geometry.attributes.normal;if(i){for(let e of t._reservedRanges)for(let[n,a]of this.edited){let o=n.attributes.position.count;if(o>e.vertexCount||!yn(r,e.vertexStart,a))continue;let s=n.attributes.normal;for(let t=0;t<o;t++)i.setXYZ(e.vertexStart+t,s.getX(t),s.getY(t),s.getZ(t));i.addUpdateRange(e.vertexStart*3,o*3),i.needsUpdate=!0;let c=t.geometry.attributes.color,l=n.attributes.color;if(c&&l&&c.itemSize===l.itemSize){let t=c.itemSize;for(let n=0;n<o;n++)for(let r=0;r<t;r++)c.setComponent(e.vertexStart+n,r,l.getComponent(n,r));c.addUpdateRange(e.vertexStart*t,o*t),c.needsUpdate=!0}break}this.synced.set(t,n),this.info.bundlesSynced++}})}};function vn(e){let t=Math.sin(e)*43758.5453;return t-Math.floor(t)}function yn(e,t,n){let r=n.length/3;for(let i of[0,r>>1,r-1])if(Math.abs(e.getX(t+i)-n[i*3])>1e-4||Math.abs(e.getY(t+i)-n[i*3+1])>1e-4||Math.abs(e.getZ(t+i)-n[i*3+2])>1e-4)return!1;return!0}function bn(e,t,n,r,i,a){let o=new W,s=new M,c=new M,l=new M;for(let t=0;t<e.length;t+=3)o.expandByPoint(s.fromArray(e,t));let u=o.getCenter(new M),d=o.getSize(new M);u.y-=d.y*r;let f=1/Math.max(d.x,1e-4),p=1/Math.max(d.y,1e-4),m=1/Math.max(d.z,1e-4);for(let r=0;r<t.count;r++)s.fromArray(e,r*3).sub(u),l.set(s.x*f,s.y*p,s.z*m),a[r]=Math.min(1,l.length()*2),l.lengthSq()<1e-8&&l.set(0,1,0),l.normalize(),c.set(t.getX(r),t.getY(r),t.getZ(r)).normalize(),c.lerp(l,n).normalize(),c.toArray(i,r*3)}function xn(e,t,n,r){let i=e.attributes.position,a=new W().setFromBufferAttribute(i),o=a.getCenter(new M);o.y-=a.getSize(new M).y*r;let s=Math.cos(n),c=Math.sin(n),l=i.count,u=new H;for(let[n,r]of Object.entries(e.attributes)){let e=r,i=e.itemSize,a=new Float32Array(l*2*i);for(let t=0;t<l;t++)for(let n=0;n<i;n++)a[t*i+n]=e.getComponent(t,n);for(let e=0;e<l;e++){let r=e*i,u=(l+e)*i;for(let e=0;e<i;e++)a[u+e]=a[r+e];if(n===`position`){let e=a[r]-o.x,n=a[r+1]-o.y,i=a[r+2]-o.z;a[u]=o.x+(e*s+i*c)*t,a[u+1]=o.y+n*t,a[u+2]=o.z+(-e*c+i*s)*t}else if(n===`normal`||n===`tangent`){let e=a[r],t=a[r+2];a[u]=e*s+t*c,a[u+2]=-e*c+t*s}}u.setAttribute(n,new je(a,i,e.normalized))}let d=e.index,f=new Uint32Array(d.count*2);for(let e=0;e<d.count;e++)f[e]=d.getX(e),f[d.count+e]=d.getX(e)+l;return u.setIndex(new je(f,1)),u.name=e.name,u.userData=e.userData,u.computeBoundingBox(),u.computeBoundingSphere(),u}var Sn=/^(trees?|vehicles?|cars?|props?)([ _\-.(]|\d|$)/i;function Cn(e,t=Sn){for(;e;e=e.parent)if(t.test(e.name))return!0;return!1}var wn=new URLSearchParams(location.search).has(`treeshadowwind`),Tn=`uniform vec4 foliageParams;
uniform vec4 foliageWind;
uniform vec4 foliageGust;
uniform float foliageTreeHeight;
uniform float foliageTime;
float foliageHash( float n ) { return fract( sin( n * 127.1 ) * 43758.5453 ); }`,En=`{
    // wind: one way only; the tree stands bent a little, gusts bend it further and let go (see "wind" above)
    mat4 foliageM = modelMatrix;
    #ifdef USE_BATCHING
        foliageM = foliageM * batchingMatrix;
    #endif
    #ifdef USE_INSTANCING
        foliageM = foliageM * instanceMatrix;
    #endif
    vec3 foliageFoot = ( foliageM * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
    vec3 foliageAt = ( foliageM * vec4( transformed, 1.0 ) ).xyz;
    float foliageUp = max( foliageAt.y - foliageFoot.y, 0.0 );
    float foliageTall = max( foliageTreeHeight, 0.1 );
    vec2 foliageTo = vec2( foliageWind.x, foliageWind.y );
    float foliageOwn = fract( sin( dot( foliageFoot.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    // where the gust is: it runs across the site with the wind (+ a little of the tree's own)
    float foliageCycle = ( foliageTime - dot( foliageFoot.xz, foliageTo ) / foliageGust.y ) / foliageGust.x + foliageOwn * 0.15;
    float foliageK = floor( foliageCycle ), foliageW = fract( foliageCycle );
    float foliageAmp = 0.25 + 0.75 * foliageHash( foliageK );
    // quick to come (first 15 % of the cycle), slow to go, a small swing back past rest, then still
    float foliageGustNow = foliageW < 0.15
        ? smoothstep( 0.0, 0.15, foliageW )
        : exp( - ( foliageW - 0.15 ) * 5.0 ) * cos( ( foliageW - 0.15 ) * 6.0 );
    // the end of the last gust fades into this one
    float foliageLast = 0.25 + 0.75 * foliageHash( foliageK - 1.0 );
    foliageGustNow = foliageAmp * foliageGustNow + foliageLast * exp( - ( foliageW + 0.85 ) * 5.0 ) * cos( ( foliageW + 0.85 ) * 6.0 );
    float foliageLean = foliageWind.z * ( foliageGust.w + foliageGust.z * foliageGustNow );
    // foot stays, the top bends: the sideways move grows with the square of the height
    float foliageBend = foliageUp * foliageUp / foliageTall;
    vec3 foliageMove = vec3( foliageTo.x, 0.0, foliageTo.y ) * foliageLean * foliageBend;
    foliageMove.y -= 0.5 * foliageLean * foliageLean * foliageBend;
    if ( foliageParams.w > 0.0 ) {
        // leaves shimmer: small, quick, sideways only, stronger in a gust; neighbouring leaves out of step
        float foliageWave = foliageTime * 9.0 + dot( foliageAt, vec3( 9.1, 7.3, 8.7 ) );
        float foliageFlutter = foliageWind.w * foliageTall * ( 0.6 + 0.6 * max( foliageGustNow, 0.0 ) ) * min( foliageUp / foliageTall, 1.0 );
        foliageMove.xz += vec2( sin( foliageWave ), cos( foliageWave * 1.13 ) ) * foliageFlutter;
    }
    transformed += inverse( mat3( foliageM ) ) * foliageMove;
}`,Dn=class extends u{groups=/^trees?([ _\-.(]|\d|$)/i;skyLight=new N(.82,.93,1.1);groundLight=new N(.8,.82,.7);fill=1.15;translucency=.45;scatter=.22;throughColor=new N(1,1.08,.75);saturation=.95;brightness=.88;bottom=.65;top=1.1;gradientFrom=.3;gradientTo=.95;gradientOnSun=.9;topOnSun=.75;airColor=new N(.92,.97,1.06);shadeToAir=.6;shadeBelow=.12;veil=0;skySheen=.15;variety=.12;hueSpread=1;hueBias=0;buildingShade=.5;mipAlpha=.3;wind=15;windDirection=new M(1,0,0);leanStill=.03;leanPerWind=.02;leanMax=.3;leanSteady=.5;gustStrength=1.2;gustEvery=5;gustSpeed=14;flutterStill=.005;flutterPerWind=3e-4;vivid=.5;backlight=.45;looks={"Lemon Branch Terain":{saturation:.5,tint:[1.02,.92,.93],sun:.55,shade:.95,gradient:.4,air:.5,sheen:.5}};shared={foliageSky:{value:new N},foliageGround:{value:new N},foliageThrough:{value:new N},foliageHeights:{value:null},foliageRect:{value:new F(0,0,0,0)},foliageGradient:{value:new F(1,1,0,1)},foliageOnSun:{value:1},foliageSunTop:{value:1},foliageAir:{value:new F(0,0,.1,0)},foliageAirColor:{value:new N(1,1,1)},foliageVariety:{value:new F(0,0,0,0)},foliageHue:{value:new F(0,0,1,0)},foliageWind:{value:new F(1,0,0,0)},foliageGust:{value:new F(5,14,.8,.5)},foliageTreeHeight:{value:3},foliageTime:{value:0}};heightsKey=``;leafParams={value:new F};barkParams={value:new F};daylight=1;done=new Set;shadowOf=new Map;leaves=[];barkGradient={value:1};barkTint={value:new N(1,1,1)};barkLook={value:new F(1,1,1,1)};nextScan=0;windNow=15;update(){this.shared.foliageSky.value.copy(this.skyLight).multiplyScalar(this.fill),this.shared.foliageGround.value.copy(this.groundLight).multiplyScalar(this.fill),this.shared.foliageThrough.value.copy(this.throughColor),this.leafParams.value.set(this.translucency,this.scatter,this.saturation,1);for(let e of this.leaves){let t=this.looks[e.name];e.params.value.set(this.translucency,this.scatter,t?.saturation??this.saturation,1);let n=t?.tint??[1,1,1],r=this.brightness;e.tint.value.setRGB(n[0]*r,n[1]*r,n[2]*r),e.look.value.set(t?.sun??1,t?.shade??1,t?.air??1,t?.sheen??1),e.gradient.value=t?.gradient??1}this.shared.foliageAir.value.set(this.shadeToAir,this.veil*this.daylight,Math.max(.001,this.shadeBelow),this.skySheen*this.daylight);let e=this.shared.foliageAirColor.value.copy(this.airColor);e.multiplyScalar(1/Math.max(.001,.2126*e.r+.7152*e.g+.0722*e.b)),this.barkParams.value.set(0,0,1,0),this.shared.foliageGradient.value.set(this.bottom,this.top,this.gradientFrom,Math.max(this.gradientFrom+.01,this.gradientTo)),this.shared.foliageOnSun.value=this.gradientOnSun,this.shared.foliageSunTop.value=this.topOnSun,this.shared.foliageVariety.value.set(this.variety,this.mipAlpha,this.vivid,this.backlight),this.shared.foliageHue.value.set(this.hueSpread,this.hueBias,this.buildingShade,0);let t=Math.min(.1,this.context.time.deltaTime);this.windNow+=(this.wind-this.windNow)*(1-Math.exp(-t/.8));let n=this.windDirection,r=Math.hypot(n.x,n.z)||1;this.shared.foliageWind.value.set(n.x/r,n.z/r,Math.min(this.leanMax,this.leanStill+this.leanPerWind*this.windNow),this.flutterStill+this.flutterPerWind*this.windNow),this.shared.foliageTime.value=this.context.time.time%3600,this.shared.foliageGust.value.set(Math.max(.5,this.gustEvery),Math.max(.1,this.gustSpeed),this.gustStrength,this.leanSteady);let i=this.context.time.time;if(i<this.nextScan)return;this.nextScan=i+(i<60?2:20);let a=[];this.context.scene.traverse(e=>{let t=e;if(t.isMesh&&t.geometry&&Cn(t,this.groups)){a.push(t);for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&!this.done.has(e)&&this.patch(e)}}),wn&&this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||Array.isArray(t.material))return;let n=this.shadowOf.get(t.material);n&&t.customDepthMaterial!==n&&(t.customDepthMaterial=n)}),this.updateHeights(a)}onDestroy(){this.shared.foliageHeights.value?.dispose()}buildingShadowInfo=[];buildingShadow(e,t){let n=e.map(()=>0),r=null;if(this.context.scene.traverse(e=>{!r&&e.isDirectionalLight&&e.castShadow&&(r=e)}),!r)return n;let i=new M().setFromMatrixPosition(r.matrixWorld).sub(new M().setFromMatrixPosition(r.target.matrixWorld)).normalize();if(i.y<=.02)return n;let a=new Set(t),o=this.context.scene.children.find(e=>e.name===`tree`),s=[];this.context.scene.traverse(e=>{if(!(!e.isMesh||e.isBatchedMesh||e.isSkinnedMesh||a.has(e)||!e.visible)){for(let t=e;t;t=t.parent)if(t===o||!t.visible)return;(Array.isArray(e.material)?e.material:[e.material]).every(e=>!e||e.alphaTest>0)||s.push(e)}});let c=new O;c.firstHitOnly=!0,c.far=400;let l=new M,u=new M;for(let t=0;t<e.length;t++){let r=e[t];r.getSize(u);let a=0,o=0;for(let e of[.35,.65,.9])for(let[t,n]of[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]])l.set(r.min.x+u.x*(.5+t),r.min.y+u.y*e,r.min.z+u.z*(.5+n)),c.set(l.addScaledVector(i,u.length()*.6),i),o++,c.intersectObjects(s,!1).length&&a++;n[t]=a/o}return this.buildingShadowInfo=n.map(e=>+e.toFixed(2)),n}updateHeights(e){let t=new Map,n=new W;for(let r of e){if(r.geometry.boundingBox||r.geometry.computeBoundingBox(),!r.geometry.boundingBox)continue;n.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);let e=r.parent&&!this.groups.test(r.parent.name)?r.parent:r,i=t.get(e);i?i.union(n):t.set(e,n.clone())}let r=[...t.values()];r.length&&(this.shared.foliageTreeHeight.value=r.reduce((e,t)=>e+t.max.y-t.min.y,0)/r.length);let i=new W,a=``;for(let e of r)i.union(e),a+=`${e.min.x.toFixed(2)},${e.min.y.toFixed(2)},${e.max.y.toFixed(2)},${e.max.z.toFixed(2)};`;if(!r.length||a===this.heightsKey)return;this.heightsKey=a;let o=Math.max(i.max.x-i.min.x,i.max.z-i.min.z)+2,s=i.getCenter(new M),c=s.x-o/2,l=s.z+o/2,u=i.min.y,d=Math.max(64,Math.min(1024,Math.ceil(o/.08))),f=o/d,p=new Float32Array(d*d),m=new Float32Array(d*d),h=new Float32Array(d*d),g=new Float32Array(d*d),_=this.buildingShadow(r,e);for(let e=0;e<r.length;e++){let t=r[e],n=(t.min.x+t.max.x)/2,i=(t.min.z+t.max.z)/2,a=Math.max(t.max.x-t.min.x,t.max.z-t.min.z)*.5*1.45,o=Math.max(0,Math.floor((n-a-c)/f)),s=Math.min(d-1,Math.ceil((n+a-c)/f)),u=Math.max(0,Math.floor((l-i-a)/f)),v=Math.min(d-1,Math.ceil((l-i+a)/f));for(let r=u;r<=v;r++)for(let u=o;u<=s;u++){let o=c+(u+.5)*f-n,s=l-(r+.5)*f-i,v=Math.sqrt(o*o+s*s)/a;if(v>=1)continue;let y=(1-v*v)*(1-v*v)+.001,b=r*d+u;p[b]+=y,m[b]+=y*t.min.y,h[b]+=y*t.max.y,g[b]+=y*_[e]}}let y=new Uint16Array(d*d*4);for(let e=0;e<d*d;e++)p[e]<=0||(y[e*4]=T.toHalfFloat(m[e]/p[e]-u+1),y[e*4+1]=T.toHalfFloat(h[e]/p[e]-u+1),y[e*4+2]=T.toHalfFloat(g[e]/p[e]));let b=new v(y,d,d,P,ue);b.name=`FoliageHeights`,b.wrapS=b.wrapT=S,b.magFilter=b.minFilter=E,b.generateMipmaps=!1,b.colorSpace=``,b.needsUpdate=!0,this.shared.foliageHeights.value?.dispose(),this.shared.foliageHeights.value=b,this.shared.foliageRect.value.set(c,l,1/o,u-1)}patch(e){this.done.add(e);let t=e.alphaTest>0;t&&(e.shadowSide=2);let n=t?{name:e.name,params:{value:this.leafParams.value.clone()},tint:{value:new N(1,1,1)},look:{value:new F(1,1,1,1)},gradient:{value:1}}:null;n&&this.leaves.push(n);let r={...this.shared,foliageParams:n?n.params:this.barkParams,foliageTint:n?n.tint:this.barkTint,foliageLook:n?n.look:this.barkLook,foliageGradientAmount:n?n.gradient:this.barkGradient},i=new _({depthPacking:b});i.name=e.name+` (shadow, wind)`,i.onBeforeCompile=e=>{Object.assign(e.uniforms,{foliageParams:r.foliageParams,foliageWind:this.shared.foliageWind,foliageGust:this.shared.foliageGust,foliageTreeHeight:this.shared.foliageTreeHeight,foliageTime:this.shared.foliageTime}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Tn}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${En}`)},i.customProgramCacheKey=()=>`foliage-wind-shadow1`,this.shadowOf.set(e,i);let a=e.onBeforeCompile;e.onBeforeCompile=(t,n)=>{a?.call(e,t,n),Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${Tn}
varying vec3 vFoliageWorld;
varying vec2 vFoliageTree;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${En}`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 foliagePos = vec4( transformed, 1.0 );
    vec4 foliageRoot = vec4( 0.0, 0.0, 0.0, 1.0 );
    #ifdef USE_BATCHING
        foliagePos = batchingMatrix * foliagePos;
        foliageRoot = batchingMatrix * foliageRoot;
    #endif
    #ifdef USE_INSTANCING
        foliagePos = instanceMatrix * foliagePos;
        foliageRoot = instanceMatrix * foliageRoot;
    #endif
    vFoliageWorld = ( modelMatrix * foliagePos ).xyz;
    // two random numbers per tree, from where the tree stands
    vec3 foliageAt = ( modelMatrix * foliageRoot ).xyz;
    vFoliageTree = fract( sin( vec2( dot( foliageAt.xz, vec2( 12.9898, 78.233 ) ), dot( foliageAt.xz, vec2( 39.346, 11.135 ) ) ) ) * 43758.5453 );
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 foliageSky;
uniform vec3 foliageGround;
uniform vec3 foliageThrough;
uniform vec4 foliageParams;
uniform vec3 foliageTint;
uniform vec4 foliageLook;
uniform float foliageGradientAmount;
uniform sampler2D foliageHeights;
uniform vec4 foliageRect;
uniform vec4 foliageGradient;
uniform float foliageOnSun;
uniform float foliageSunTop;
uniform vec4 foliageAir;
uniform vec3 foliageAirColor;
uniform vec4 foliageVariety;
uniform vec4 foliageHue;
varying vec3 vFoliageWorld;
varying vec2 vFoliageTree;`).replace(`#include <alphatest_fragment>`,`#if defined( USE_MAP ) && defined( USE_ALPHATEST )
{
    // keep the crown as full far away as near by: raise the alpha with the mip level the texture is read from
    vec2 foliageTexel = vMapUv * vec2( textureSize( map, 0 ) );
    vec2 foliageDx = dFdx( foliageTexel ), foliageDy = dFdy( foliageTexel );
    float foliageMip = max( 0.0, 0.5 * log2( max( dot( foliageDx, foliageDx ), dot( foliageDy, foliageDy ) ) ) );
    diffuseColor.a *= 1.0 + foliageMip * foliageVariety.y;
}
#endif
#include <alphatest_fragment>`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = max( mix( vec3( dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), diffuseColor.rgb, foliageParams.z ), 0.0 ) * foliageTint;   // max: saturation above 1 (BuildingPack1)
if ( foliageParams.w > 0.0 ) {
    // every tree a little different: brighter or darker, a little more yellow or more green
    diffuseColor.rgb *= ( 1.0 + ( vFoliageTree.x * 2.0 - 1.0 ) * foliageVariety.x ) * mix( vec3( 1.0, 1.0, 1.0 ), vec3( 1.06, 1.0, 0.86 ), vFoliageTree.y * foliageVariety.x * 4.0 );
    // BuildingPack1: a green of its own per tree, deep green .. yellow-green
    if ( foliageHue.x > 0.0 ) {
        float foliageT = clamp( fract( vFoliageTree.x * 7.13 + vFoliageTree.y * 3.71 ) + foliageHue.y, 0.0, 1.0 );
        vec3 foliageDeep = vec3( 0.5, 1.0, 0.62 );   // 12-18: wider apart (was 0.78, 1.0, 0.70)
        vec3 foliageLime = vec3( 1.55, 1.3, 0.3 );   // (was 1.32, 1.20, 0.42)
        vec3 foliageMul = mix( foliageDeep, foliageLime, foliageT );
        foliageMul *= mix( 0.7, 1.2, foliageT ) / dot( foliageMul, vec3( 0.2126, 0.7152, 0.0722 ) );
        diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * foliageMul, foliageHue.x );
    }
}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectDiffuse )
{
    // fill light: sky from above, bounce from below, instead of the reflection probe
    float foliageUp = inverseTransformDirection( geometryNormal, viewMatrix ).y * 0.5 + 0.5;
    iblIrradiance = vec3( 0.0 );
    irradiance += mix( foliageGround, foliageSky, foliageUp );
}
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
if ( foliageParams.x + foliageParams.y > 0.0 ) {
    float foliageLit = 1.0;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    {
        DirectionalLightShadow foliageShadow = directionalLightShadows[ 0 ];
        foliageLit = receiveShadow ? getShadow( directionalShadowMap[ 0 ], foliageShadow.shadowMapSize, foliageShadow.shadowIntensity, foliageShadow.shadowBias, foliageShadow.shadowRadius, vDirectionalShadowCoord[ 0 ] ) : 1.0;
    }
    #endif
    // through the leaf from behind + sunlight scattered into the shaded inside of the crown
    float foliageBack = saturate( - dot( geometryNormal, directionalLights[ 0 ].direction ) );
    float foliageAmount = foliageBack * foliageLit * foliageParams.x + ( 1.0 - foliageLit ) * foliageParams.y;
    reflectedLight.directDiffuse += directionalLights[ 0 ].color * foliageAmount * BRDF_Lambert( material.diffuseColor * foliageThrough );
    #ifdef USE_COLOR
    if ( foliageParams.w > 0.0 && foliageVariety.w > 0.0 ) {
        // backlight: looking towards the sun, the outer leaves of the crown glow yellow-green with the light coming
        // through them; the leaves deep inside (darker vertex colour, see TreeLook) stay dark
        // compared on the ground plane: the site is mostly seen from above, the sun stands high, so "towards the sun"
        // means facing the sun's side of the sky
        vec3 foliageSunW = inverseTransformDirection( directionalLights[ 0 ].direction, viewMatrix );
        vec3 foliageLookW = vFoliageWorld - cameraPosition;
        float foliageToSun = saturate( dot( normalize( foliageLookW.xz + 1e-4 ), normalize( foliageSunW.xz + 1e-4 ) ) );
        float foliageBackFace = saturate( - dot( geometryNormal, directionalLights[ 0 ].direction ) );
        float foliageGlow = pow( foliageToSun, 2.0 ) * ( 0.35 + 0.65 * foliageBackFace );
        float foliageOuter = smoothstep( 0.6, 1.0, vColor.r );
        reflectedLight.directDiffuse += directionalLights[ 0 ].color * ( foliageGlow * foliageOuter * ( 0.4 + 0.6 * foliageLit ) * foliageVariety.w ) * material.diffuseColor * foliageThrough;
    }
    #endif
}
#endif
float foliageShade = 1.0;
float foliageInBuilding = 0.0;
if ( foliageRect.z > 0.0 ) {
    // brighter at the top of the tree, darker towards its foot (red = ground level, green = top of the tree here)
    vec2 foliageUv = vec2( vFoliageWorld.x - foliageRect.x, foliageRect.y - vFoliageWorld.z ) * foliageRect.z;
    vec3 foliageTexel = texture2D( foliageHeights, foliageUv ).rgb;
    vec2 foliageSpan = foliageTexel.rg;
    if ( foliageSpan.g > 0.0 ) foliageInBuilding = foliageTexel.b;
    if ( foliageSpan.g > 0.0 ) {
        float foliageH = clamp( ( vFoliageWorld.y - foliageRect.w - foliageSpan.r ) / max( foliageSpan.g - foliageSpan.r, 0.05 ), 0.0, 1.0 );
        foliageShade = mix( 1.0, mix( foliageGradient.x, foliageGradient.y, smoothstep( foliageGradient.z, foliageGradient.w, foliageH ) ), foliageGradientAmount );
        reflectedLight.indirectDiffuse *= foliageShade;
        reflectedLight.directDiffuse *= mix( 1.0, min( foliageShade, foliageSunTop ), foliageOnSun );
    }
}
// the look of this material: sunlight and all other light, each on its own
reflectedLight.directDiffuse *= foliageLook.x;
reflectedLight.indirectDiffuse *= foliageLook.y;`).replace(`#include <opaque_fragment>`,`// BuildingPack1: a tree in the shadow of a building is darker as a whole (also the light it gives back to itself)
outgoingLight *= mix( 1.0, foliageHue.z, foliageInBuilding );
if ( foliageParams.w > 0.0 && foliageVariety.z > 0.0 ) {
    // leaves in the sun: some colour back and a little warmer, so the trees look fresh; the shade is left alone
    float foliageAll = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) + 1e-4;
    float foliageSunShare = clamp( dot( reflectedLight.directDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) ) / foliageAll, 0.0, 1.0 );
    float foliageVivid = foliageVariety.z * foliageSunShare;
    outgoingLight = max( mix( vec3( foliageAll ), outgoingLight, 1.0 + foliageVivid ), 0.0 ) * mix( vec3( 1.0 ), vec3( 1.03, 1.06, 0.9 ), foliageVivid );
}
if ( foliageParams.w > 0.0 ) {
    // same air as the rest of the scene: leaves in the shade take the colour of the air, leaves facing up mirror the sky
    float foliageLuma = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
    float foliageInShade = 1.0 - smoothstep( 0.0, foliageAir.z, foliageLuma );
    outgoingLight = mix( outgoingLight, foliageLuma * foliageAirColor, foliageInShade * foliageAir.x * foliageLook.z );
    outgoingLight += foliageAirColor * foliageAir.y * foliageInShade;
    float foliageFresnel = min( 0.04 + 0.96 * pow( 1.0 - saturate( dot( geometryNormal, geometryViewDir ) ), 5.0 ), 0.5 );
    float foliageUpward = saturate( inverseTransformDirection( geometryNormal, viewMatrix ).y );
    outgoingLight += foliageSky * foliageFresnel * foliageUpward * clamp( foliageShade, 0.0, 1.0 ) * foliageAir.w * foliageLook.w;
}
#include <opaque_fragment>`)};let o=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>o()+`|foliage8bp1shade`,e.needsUpdate=!0}},On=class extends u{strength=.8;from=.55;to=.97;toSun=new M;root;elements=[];viewDir=new M;sunScreen=new M;occluders=[];ray=new O;visibleNow=1;visibleWanted=1;frame=0;start(){let e=null;if(this.context.scene.traverse(t=>{!e&&t.isDirectionalLight&&t.castShadow&&(e=t)}),!e)return;this.toSun.setFromMatrixPosition(e.matrixWorld).sub(new M().setFromMatrixPosition(e.target.matrixWorld)).normalize(),this.context.scene.traverse(e=>{e.isMesh&&!e.isBatchedMesh&&!e.isSkinnedMesh&&e.visible&&((Array.isArray(e.material)?e.material:[e.material]).every(e=>!e||e.alphaTest>0)||this.occluders.push(e))}),this.ray.firstHitOnly=!0;let t=this.context.domElement,n=document.createElement(`div`);n.style.cssText=`position:absolute;inset:0;pointer-events:none;overflow:hidden;mix-blend-mode:screen;z-index:1;`,(t.shadowRoot??t).appendChild(n),this.root=n;let r=(e,t,r,i,a=!1)=>{let o=document.createElement(`div`);o.style.cssText=`position:absolute;left:0;top:0;border-radius:50%;will-change:transform,opacity;`,o.style.background=a?`radial-gradient(circle, rgba(${r},0.25) 0%, rgba(${r},0.5) 70%, rgba(${r},0.2) 88%, rgba(${r},0) 100%)`:`radial-gradient(circle, rgba(${r},1) 0%, rgba(${r},0.35) 18%, rgba(${r},0) 70%)`,n.appendChild(o),this.elements.push({el:o,size:e,distance:t,alpha:i})};r(.55,0,`255,246,225`,.9),r(1.4,0,`255,240,215`,.35),r(.07,.35,`170,230,190`,.5,!0),r(.11,.55,`200,180,240`,.45,!0),r(.17,.8,`160,200,255`,.4,!0),r(.05,1.05,`255,230,160`,.55,!0),r(.24,1.3,`150,180,230`,.3,!0)}onBeforeRender(){let e=this.root,t=this.context.mainCamera;if(!e||!t)return;t.getWorldDirection(this.viewDir);let n=this.viewDir.dot(this.toSun),r=Math.min(1,Math.max(0,(n-this.from)/Math.max(.001,this.to-this.from))),i=r*r*(3-2*r);t.getWorldPosition(this.sunScreen).addScaledVector(this.toSun,100).project(t);let a=n>0&&Math.abs(this.sunScreen.x)<1.6&&Math.abs(this.sunScreen.y)<1.6;a&&i>0&&this.frame++%6==0&&(this.ray.set(t.getWorldPosition(new M),this.toSun),this.ray.far=2e3,this.visibleWanted=+!this.ray.intersectObjects(this.occluders,!1).length);let o=Math.min(.1,this.context.time.deltaTime);this.visibleNow+=(this.visibleWanted-this.visibleNow)*(1-Math.exp(-o/.12));let s=a?i*this.visibleNow*this.strength:0;if(e.style.display=s>.002?`block`:`none`,s<=.002)return;let c=e.clientWidth,l=e.clientHeight,u=this.sunScreen.x,d=this.sunScreen.y;for(let e of this.elements){let t=u-2*u*e.distance,n=d-2*d*e.distance,r=(t*.5+.5)*c,i=(.5-n*.5)*l,a=e.size*l;e.el.style.width=e.el.style.height=`${a}px`,e.el.style.transform=`translate(${r-a/2}px, ${i-a/2}px)`,e.el.style.opacity=`${Math.min(1,e.alpha*s)}`}}onDestroy(){this.root?.remove()}},kn=class extends Qe{get typeName(){return`SharpenBP1`}order=Ze.BrightnessContrast+4;amount=.3;limit=.2;_effect;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`SharpenBP1`,An,{blendFunction:e.BlendFunction.NORMAL,attributes:e.EffectAttribute.CONVOLUTION,uniforms:new Map([[`shParams`,new J(new j(0,0))]])}),this._effect}update(){this._effect&&this._effect.uniforms.get(`shParams`).value.set(this.amount,this.limit)}},An=`
uniform vec2 shParams;   // amount, limit

float shLuma( vec2 uv ) { return dot( texture2D( inputBuffer, uv ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) ); }

void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
    outputColor = inputColor;
    if ( shParams.x <= 0.0 ) return;
    float c = shLuma( uv );
    float n = shLuma( uv + vec2( 0.0, texelSize.y ) ) + shLuma( uv - vec2( 0.0, texelSize.y ) )
            + shLuma( uv + vec2( texelSize.x, 0.0 ) ) + shLuma( uv - vec2( texelSize.x, 0.0 ) );
    float detail = ( c - n * 0.25 ) / max( c, 1e-3 );
    float gain = clamp( detail * shParams.x, -shParams.y, shParams.y );
    outputColor = vec4( max( inputColor.rgb * ( 1.0 + gain ), 0.0 ), inputColor.a );
}`;function jn(e,t,n){if(!t.length)return;let r=new W;for(let e of t)e.updateWorldMatrix(!0,!1),r.expandByObject(e);let i=r.max.y-.003,a=new M(0,-1,0),o=new L(1,1,{type:ue,generateMipmaps:!0,minFilter:R,magFilter:E,samples:4}),s={cmMap:{value:o.texture},cmMatrix:{value:new z},cmOn:{value:0},cmBase:{value:n.base},cmEdge:{value:n.edge},cmPower:{value:n.power},cmLod:{value:n.blurLevel}};globalThis.__ceilMirror={u:s,rt:o,cfg:n,renders:0};let c=new Set;for(let e of t)for(let t of Array.isArray(e.material)?e.material:[e.material])c.add(t);for(let e of c){n.sheetOpacity!==void 0&&(e.opacity=n.sheetOpacity),e.transparent=!0,e.depthWrite=!1,e.premultipliedAlpha=!1,e.blending=5,e.blendSrc=201,e.blendDst=205;let t=e.onBeforeCompile,r=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,s),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCmWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCmWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCmWorld;
uniform sampler2D cmMap;
uniform mat4 cmMatrix;
uniform float cmOn, cmBase, cmEdge, cmPower, cmLod;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
gl_FragColor.rgb *= gl_FragColor.a;
if ( cmOn > 0.5 ) {
    vec4 cmP = cmMatrix * vec4( vCmWorld, 1.0 );
    vec2 cmUv = cmP.xy / cmP.w;
    vec3 cmV = normalize( cameraPosition - vCmWorld );
    float cmF = cmBase + ( cmEdge - cmBase ) * pow( 1.0 - clamp( abs( cmV.y ), 0.0, 1.0 ), cmPower );
    float cmIn = step( 0.0, cmUv.x ) * step( cmUv.x, 1.0 ) * step( 0.0, cmUv.y ) * step( cmUv.y, 1.0 );
    gl_FragColor.rgb += textureLod( cmMap, cmUv, cmLod ).rgb * cmF * cmIn;
}`)},e.customProgramCacheKey=()=>(r?.()??``)+`|ceilMirror`,e.needsUpdate=!0}let l=new me,u=new Ee,d=new z,f=new oe,p=new F,m=new F,h=new M,g=new M,_=new M,v=new M,y=new M,b=new z,x=new Float64Array(34),S=-1,C=new M,w=[],T=0,D=()=>{let r=new W;w=[];let a=0;e.scene.traverse(e=>{if(e.isLight){e.layers.enable(30);return}if(!e.isMesh||(e.layers.disable(30),!e.visible||t.includes(e)))return;if(n.skipObjects?.some(t=>e.name===t||e.name.startsWith(t+`_`))){w.push(e);return}if(r.setFromObject(e),r.isEmpty())return;let o=n.area;r.min.y>=i-.01||o&&(r.max.x<o[0]||r.min.x>o[2]||r.max.z<o[1]||r.min.z>o[3])?w.push(e):(e.layers.enable(30),a++)}),globalThis.__ceilMirror.left=w.length,globalThis.__ceilMirror.inMirror=a},O=!1;return()=>{let t=e.renderer,c=e.mainCamera;if(s.cmOn.value=0,!c||t.xr.isPresenting||(c.updateMatrixWorld(),h.setFromMatrixPosition(c.matrixWorld),h.y>=i)||(d.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),u.setFromProjectionMatrix(d),!u.intersectsBox(r)))return;s.cmOn.value=1,t.getDrawingBufferSize(C);let w=Math.max(1,Math.round(C.x*n.resolutionScale)),E=Math.max(1,Math.round(C.y*n.resolutionScale)),k=o.width===w&&o.height===E;k||o.setSize(w,E);let A=c.matrixWorld.elements,j=c.projectionMatrix.elements;for(let e=0;e<16;e++)x[e]!==A[e]&&(x[e]=A[e],k=!1),x[16+e]!==j[e]&&(x[16+e]=j[e],k=!1);let M=e.time.realtimeSinceStartup;if(k&&M-S<.25)return;if(!k&&O){O=!1;return}O=!k,S=M,g.set(h.x,i,h.z),l.position.copy(_.subVectors(g,h).reflect(a).negate().add(g)),b.extractRotation(c.matrixWorld),v.set(0,0,-1).applyMatrix4(b).add(h),y.subVectors(g,v).reflect(a).negate().add(g),l.up.set(0,1,0).applyMatrix4(b).reflect(a),l.lookAt(y),l.far=c.far??1e3,l.layers.set(30),l.updateMatrixWorld(),l.projectionMatrix.copy(c.projectionMatrix),s.cmMatrix.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),f.setFromNormalAndCoplanarPoint(a,g).applyMatrix4(l.matrixWorldInverse),p.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let N=l.projectionMatrix.elements;m.set((Math.sign(p.x)+N[8])/N[0],(Math.sign(p.y)+N[9])/N[5],-1,(1+N[10])/N[14]),p.multiplyScalar(2/p.dot(m)),N[2]=p.x,N[6]=p.y,N[10]=p.z+1,N[14]=p.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),M>=T&&(T=M+(M<30?5:60),D());let P=t.getRenderTarget(),F=t.xr.enabled,I=t.shadowMap.autoUpdate;t.xr.enabled=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(o),t.state.buffers.depth.setMask(!0),t.autoClear===!1&&t.clear();let L=performance.now();try{t.render(e.scene,l),globalThis.__ceilMirror.ms=performance.now()-L}finally{t.xr.enabled=F,t.shadowMap.autoUpdate=I,t.setRenderTarget(P)}globalThis.__ceilMirror.renders++}}var Mn={print:`611:117376:-9421`,list:[[19.1151,8.9474,.1551,.3553,.3836,3.2747,3,.6622],[20.0621,8.7631,.1551,.6174,.6294,5.1403,3,.5023],[19.2987,-10.0174,.1551,.4906,.3972,5.9245,3,.8333],[19.8233,8.5256,.1551,.6242,.6215,1.443,3,.7336],[19.519,8.9983,.1551,.3759,.3131,.5366,3,.6525],[19.0823,-9.5446,.1551,.7462,.8776,5.7844,3,.6935],[19.9375,-8.8329,.1551,.6747,.6936,2.3261,3,.5223],[20.1696,-8.9651,.1551,.35,.35,4.7894,5,.6786],[20.1996,.2776,.1551,.35,.35,5.9331,5,.5666],[20.1928,-6.2136,.1551,.35,.35,5.6893,5,.5151],[19.5848,8.841,.1551,.35,.35,3.8243,5,.6544],[20.1207,3.4188,.1551,.35,.35,4.4324,5,.6283],[19.096,-9.2166,.1551,1.2325,1.1603,1.1497,6,.6067],[19.2712,-9.2917,.1551,1.5154,1.7972,1.7462,4,.5332],[19.7209,-9.9414,.1551,1.0101,.7615,3.312,4,.4228],[-22.5779,-7.3484,.1551,1.6975,1.35,.7813,6,.4709],[11.3226,-6.3856,.1551,1.9958,1.8657,3.0408,4,.4805],[6.8659,-6.7001,.1551,1.5779,1.6114,5.8665,6,.3],[-16.5771,3.7736,.1551,2.7557,3.1636,.9396,4,.4142],[22.6809,-3.6307,.1551,2.4795,1.8144,4.2995,6,.3558],[-15.022,.038,.1551,1.7183,1.6307,3.4372,6,.3442],[-23.9751,6.3142,.1551,2.29,2.1266,.0041,4,.4714],[2.7384,-2.9377,.1551,2.1609,2.2121,5.6037,6,.327],[10.8472,-9.1817,.1551,1.7878,2.2714,.5001,4,.2899],[-23.0211,2.3301,.1551,2.0844,1.572,.811,4,.3566],[.467,8.1874,.1551,2.312,1.9762,.3121,6,.2745],[6.7877,-4.361,.1551,2.2761,2.1345,2.6548,6,.4071],[-25.5444,.2062,.1551,1.9385,1.5374,2.3249,6,.4375],[.7637,-2.2814,.1551,2.0537,2.3529,3.3267,4,.4315],[-22.0919,8.3899,.1551,1.4013,1.3439,1.12,4,.3443],[1.1793,-1.7697,.1551,1.8567,2.1775,3.8169,4,.4659],[11.724,6.7425,.1551,1.844,2.007,4.5217,6,.5094],[-21.4657,-1.8543,.1551,1.5907,2.0659,4.0178,4,.3103],[.7915,-8.6659,.1551,2.4,2.8876,2.5808,4,.2583],[-4.1537,5.9749,.1551,1.5574,1.1335,5.2974,4,.262],[-23.1588,3.0989,.1551,2.9765,3.0159,1.1678,4,.2694],[-20.198,8.0491,.1551,2.4549,2.6891,4.2042,4,.4342],[3.8161,3.6912,.1551,1.6535,2.0447,.6333,4,.3954],[-22.1886,1.6702,.1551,1.4315,1.7158,2.9789,4,.5062],[-6.6057,-8.4215,.1551,2.0637,2.3879,2.6414,6,.4933],[-24.0048,7.9929,.1551,1.5768,1.6665,.6108,6,.5345],[16.0523,-2.2465,.1551,.5,.5,6.2085,3,.4687],[22.6857,6.0124,.1551,.5,.5,6.2428,3,.5718],[-18.0536,-7.6343,.1551,.5,.5,5.6129,3,.4018],[13.3848,.2548,.1551,.5,.5,.0506,3,.7123],[-3.1958,7.6814,.1551,.5,.5,5.4831,3,.4691],[17.8163,-1.1912,.1551,.5,.5,4.2481,3,.7372],[5.9565,.0953,.1551,.5,.5,3.7281,3,.7934],[2.5684,-8.8735,.1551,.5,.5,.3535,3,.425],[10.6693,-1.8307,.1551,.5,.5,1.2109,3,.4817],[-18.0123,2.1788,.1551,.5,.5,.6617,3,.7712]]},Nn=4,Pn=class extends u{materials=/^$/;ground=/^$/;amount=1;variation=.15;fade=.35;dirt=.6;dirtColor=new N(0xd6cfc4);stains=.3;stainCover=.4;stainEdge=.08;streaks=.3;streakLength=20;flatBelow=.03;pitchedFrom=.12;gloss=.25;wallVariation=.06;wallStreaks=.45;wallBase=.8;wallBaseHeight=.15;panels=[];panelDust=.05;panelDustColor=new N(0xb5aa98);panelEdge=.12;panelStreaks=.05;panelSpots=.3;panelMatte=.5;patchSize=5;stainSize=1.6;grainSize=.45;streakSize=.6;groundCell=Fn;uniforms={weatherNoise:{value:null},weatherA:{value:new F},weatherB:{value:new F},weatherScale:{value:new F},weatherSlope:{value:new F},weatherDirtColor:{value:new N},weatherWall:{value:new F},weatherGround:{value:null},weatherGroundRect:{value:new F(0,0,0,0)},weatherFootReach:{value:Fn*2.5},weatherPanelAmount:{value:new F},weatherPanelColor:{value:new N},weatherPanelMatte:{value:0}};groundKey=``;groundJob=null;done=new Set;nextScan=0;awake(){this.uniforms.weatherNoise.value=Rn(256),this.uniforms.weatherGround.value=Ln(new Uint16Array([T.toHalfFloat(In)]),1)}onDestroy(){this.uniforms.weatherNoise.value?.dispose(),this.uniforms.weatherGround.value?.dispose()}update(){let e=this.uniforms;if(e.weatherA.value.set(this.variation,this.fade,this.dirt,this.stains),e.weatherB.value.set(this.streaks,this.gloss,this.stainCover,this.amount),e.weatherScale.value.set(1/this.patchSize,1/this.stainSize,1/this.grainSize,1/this.streakSize),e.weatherSlope.value.set(this.flatBelow,Math.max(this.flatBelow+.001,this.pitchedFrom),1/Math.max(1,this.streakLength),Math.max(.005,this.stainEdge)),e.weatherDirtColor.value.copy(this.dirtColor),e.weatherWall.value.set(this.wallVariation,this.wallStreaks,this.wallBase,Math.max(.001,this.wallBaseHeight)),e.weatherPanelAmount.value.set(this.panelDust,this.panelEdge,this.panelStreaks,this.panelSpots),e.weatherPanelColor.value.copy(this.panelDustColor),e.weatherPanelMatte.value=this.panelMatte,this.groundJob){let e=performance.now()+Nn;for(;performance.now()<e;)if(this.groundJob.next().done){this.groundJob=null;break}}let t=this.context.time.time;if(t<this.nextScan)return;this.nextScan=t+(t<60?2:20);let n=new W,r=new W,i=[],a=[];this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||!t.geometry||at(e))return;this.ground.test(t.name)&&i.push(t);let o=!1;for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&this.materials.test(e.name)&&(o=!0,this.done.has(e)||this.patch(e));o&&(a.push(t),t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&n.union(r.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld)))}),this.updateGround(n,i,a)}updateGround(e,t,n){if(e.isEmpty()||!t.length)return;let r=`${e.min.x.toFixed(1)},${e.min.z.toFixed(1)},${e.max.x.toFixed(1)},${e.max.z.toFixed(1)},${t.length},${n.length}`;if(this.context.time.time<60)for(let e of[...t,...n])r+=`,`+e.geometry.attributes.position?.count;r!==this.groundKey&&(this.groundKey=r,this.groundJob=this.makeGround(e.clone(),t,n))}*makeGround(e,t,n){let r=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)+2,i=(e.min.x+e.max.x)/2-r/2,a=(e.min.z+e.max.z)/2+r/2,o=Math.max(64,Math.min(1024,Math.ceil(r/this.groundCell))),s=r/o;this.uniforms.weatherFootReach.value=Math.max(Fn,this.groundCell)*2.5;let c=new Float32Array(o*o).fill(-1/0),l=new M,u=new M,d=new M,f=new M,p=new M,m=function*(e,t){let n=e.geometry.attributes.position,r=e.geometry.index;if(!n)return;let m=r?r.count:n.count;for(let h=0;h+2<m;h+=3){if(h%6e3==0&&(yield),l.fromBufferAttribute(n,r?r.getX(h):h).applyMatrix4(e.matrixWorld),u.fromBufferAttribute(n,r?r.getX(h+1):h+1).applyMatrix4(e.matrixWorld),d.fromBufferAttribute(n,r?r.getX(h+2):h+2).applyMatrix4(e.matrixWorld),t&&(f.subVectors(u,l).cross(p.subVectors(d,l)),Math.abs(f.y)<.5*f.length()))continue;let m=(l.x-i)/s,g=(a-l.z)/s,_=(u.x-i)/s,v=(a-u.z)/s,y=(d.x-i)/s,b=(a-d.z)/s,x=Math.max(0,Math.floor(Math.min(m,_,y)-.5)),S=Math.min(o-1,Math.ceil(Math.max(m,_,y)-.5)),C=Math.max(0,Math.floor(Math.min(g,v,b)-.5)),w=Math.min(o-1,Math.ceil(Math.max(g,v,b)-.5)),T=(v-b)*(m-y)+(y-_)*(g-b);if(x>S||C>w||Math.abs(T)<1e-9)continue;let E=!1;for(let e=C;e<=w;e++)for(let t=x;t<=S;t++){let n=t+.5-y,r=e+.5-b,i=((v-b)*n+(y-_)*r)/T,a=((b-g)*n+(m-y)*r)/T;if(i<-.001||a<-.001||i+a>1.001)continue;E=!0;let s=i*l.y+a*u.y+(1-i-a)*d.y;s>c[e*o+t]&&(c[e*o+t]=s)}if(!E){let e=Math.floor((m+_+y)/3),t=Math.floor((g+v+b)/3);e>=0&&t>=0&&e<o&&t<o&&(c[t*o+e]=Math.max(c[t*o+e],(l.y+u.y+d.y)/3))}}};for(let e of t)yield*m(e,!1);for(let e of n)yield*m(e,!0);let h=1/0;for(let e of c)e>-1/0&&e<h&&(h=e);if(h===1/0)return;yield;let g=new Uint16Array(o*o);for(let e=0;e<o*o;e++)e%65536==0&&(yield),g[e]=T.toHalfFloat(c[e]>-1/0?c[e]-h:In);this.uniforms.weatherGround.value?.dispose(),this.uniforms.weatherGround.value=Ln(g,o),this.uniforms.weatherGroundRect.value.set(i,a,1/r,h)}patch(e){this.done.add(e);let t=this.panels.find(t=>t.materials.test(e.name)),n={...this.uniforms,weatherPanelRect:{value:new F(...t?t.rect:[0,0,0,0])},weatherPanelModules:{value:new j(...t?t.modules:[1,1])}},r=e.onBeforeCompile;e.onBeforeCompile=(t,i)=>{r?.call(e,t,i),Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWeatherWorld;
varying vec3 vWeatherNormal;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 weatherPos = vec4( transformed, 1.0 );
    #ifdef USE_BATCHING
        weatherPos = batchingMatrix * weatherPos;
    #endif
    #ifdef USE_INSTANCING
        weatherPos = instanceMatrix * weatherPos;
    #endif
    vWeatherWorld = ( modelMatrix * weatherPos ).xyz;
    vWeatherNormal = inverseTransformDirection( transformedNormal, viewMatrix );
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D weatherNoise;
uniform vec4 weatherA;
uniform vec4 weatherB;
uniform vec4 weatherScale;
uniform vec4 weatherSlope;
uniform vec3 weatherDirtColor;
uniform vec4 weatherWall;
uniform sampler2D weatherGround;
uniform vec4 weatherGroundRect;
uniform float weatherFootReach;
uniform vec4 weatherPanelRect;
uniform vec2 weatherPanelModules;
uniform vec4 weatherPanelAmount;
uniform vec3 weatherPanelColor;
uniform float weatherPanelMatte;
varying vec3 vWeatherWorld;
varying vec3 vWeatherNormal;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float weatherGloss = 0.0;
float weatherPanelDust = 0.0;
{
    // roofs only: what faces up (the geometry, not the normal map)
    vec3 weatherN = normalize( vWeatherNormal );
    float weatherUp = smoothstep( 0.3, 0.7, weatherN.y ) * weatherB.w;
    float weatherFlat = 1.0 - smoothstep( weatherSlope.x, weatherSlope.y, length( weatherN.xz ) );
    vec2 weatherP = vWeatherWorld.xz;
    // every lookup outside of the branches: inside one the texture detail level is undefined
    vec4 weatherLow = texture2D( weatherNoise, weatherP * weatherScale.x );
    vec4 weatherMid = texture2D( weatherNoise, vec2( weatherP.x * 0.8 - weatherP.y * 0.6, weatherP.x * 0.6 + weatherP.y * 0.8 ) * weatherScale.y );
    vec4 weatherFine = texture2D( weatherNoise, weatherP.yx * weatherScale.z );
    vec2 weatherDir = normalize( weatherN.xz + vec2( 1e-4 ) );      // down the slope
    vec2 weatherRun = vec2( dot( weatherP, vec2( - weatherDir.y, weatherDir.x ) ), dot( weatherP, weatherDir ) * weatherSlope.z ) * weatherScale.w;
    float weatherLine = texture2D( weatherNoise, weatherRun ).a;
    // walls: what stands upright. Pattern coordinates: along the wall and up
    float weatherSide = ( 1.0 - smoothstep( 0.15, 0.4, abs( weatherN.y ) ) ) * weatherB.w;
    float weatherAlong = dot( weatherP, normalize( vec2( - weatherN.z, weatherN.x ) + vec2( 1e-4 ) ) );
    vec4 weatherFace = texture2D( weatherNoise, vec2( weatherAlong, vWeatherWorld.y ) * weatherScale.y );
    float weatherDrip = texture2D( weatherNoise, vec2( weatherAlong, vWeatherWorld.y * weatherSlope.z ) * weatherScale.w ).a;
    // what the wall stands on: looked up a little way out in front of it (at the wall itself the map already has the roof)
    vec2 weatherOut = weatherP + weatherDir * weatherFootReach;
    float weatherFloor = texture2D( weatherGround, vec2( weatherOut.x - weatherGroundRect.x, weatherGroundRect.y - weatherOut.y ) * weatherGroundRect.z ).r + weatherGroundRect.w;
    // solar panels: a part of the texture sheet. Position inside the grid of modules, and which way is down
    // in that grid (from how height and texture coordinates change across the picture: outside of the branches too)
    float weatherIsPanel = 0.0;
    vec2 weatherCell = vec2( 0.0 );
    #ifdef USE_MAP
        vec2 weatherUv = fract( vMapUv - 0.0005 );
        weatherIsPanel = step( weatherPanelRect.x, weatherUv.x ) * step( weatherUv.x, weatherPanelRect.z ) * step( weatherPanelRect.y, weatherUv.y ) * step( weatherUv.y, weatherPanelRect.w );
        weatherCell = ( vMapUv - weatherPanelRect.xy ) / max( weatherPanelRect.zw - weatherPanelRect.xy, vec2( 1e-6 ) ) * weatherPanelModules;
    #endif
    vec2 weatherCx = dFdx( weatherCell ), weatherCy = dFdy( weatherCell );
    float weatherHx = dFdx( vWeatherWorld.y ), weatherHy = dFdy( vWeatherWorld.y );
    float weatherDet = weatherCx.x * weatherCy.y - weatherCx.y * weatherCy.x;
    vec2 weatherRise = abs( weatherDet ) > 1e-12 ? vec2( weatherHx * weatherCy.y - weatherHy * weatherCx.y, weatherHy * weatherCx.x - weatherHx * weatherCy.x ) / weatherDet : vec2( 0.0 );
    // from far away a module is smaller than a pixel: then every module counts as an average one
    float weatherModules = 1.0 - smoothstep( 0.25, 0.6, max( length( weatherCx ), length( weatherCy ) ) );
    weatherUp *= 1.0 - weatherIsPanel;
    if ( weatherIsPanel * weatherB.w > 0.0 ) {
        vec3 weatherColor = diffuseColor.rgb;
        vec2 weatherIn = fract( weatherCell );
        float weatherModule = mix( 0.5, fract( sin( dot( floor( weatherCell ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ), weatherModules );
        float weatherTilt = smoothstep( 0.03, 0.15, length( weatherN.xz ) );
        // a film of dust over everything, thicker in places, and not the same on every module
        float weatherFilm = ( 0.4 + 0.6 * smoothstep( 0.25, 0.75, weatherLow.g * 0.5 + weatherMid.r * 0.5 ) ) * ( 0.7 + 0.6 * weatherModule );
        // rain washes the dust down a module: it stays in a band above the lower frame
        float weatherLowEdge = abs( weatherRise.x ) > abs( weatherRise.y )
            ? ( weatherRise.x > 0.0 ? weatherIn.x : 1.0 - weatherIn.x )
            : ( weatherRise.y > 0.0 ? weatherIn.y : 1.0 - weatherIn.y );
        float weatherBand = ( 1.0 - smoothstep( 0.05, 0.15 + 0.45 * weatherMid.g, weatherLowEdge ) ) * ( 0.5 + 0.5 * weatherModule );
        weatherBand = mix( 0.3, weatherBand, weatherModules ) * weatherTilt;
        // dried runs down the slope, pale spots
        float weatherTrail = smoothstep( 0.55, 0.9, weatherLine ) * ( 0.4 + 0.6 * weatherMid.b ) * weatherTilt;
        float weatherSpot = smoothstep( 0.8, 0.86, weatherFine.a * 0.7 + weatherLow.b * 0.3 ) * weatherPanelAmount.w * weatherB.w;
        float weatherDust = clamp( weatherPanelAmount.x * weatherFilm + weatherPanelAmount.y * weatherBand + weatherPanelAmount.z * weatherTrail, 0.0, 1.0 ) * weatherB.w;
        weatherColor = mix( weatherColor, weatherPanelColor, weatherDust );
        weatherColor = mix( weatherColor, vec3( 0.7 ), weatherSpot );
        diffuseColor.rgb = weatherColor;
        weatherPanelDust = clamp( weatherDust * 3.0 + weatherSpot, 0.0, 1.0 );
    }
    if ( weatherSide > 0.0 ) {
        vec3 weatherColor = diffuseColor.rgb;
        weatherColor *= 1.0 + weatherWall.x * ( weatherFace.r * 2.0 - 1.0 ) * weatherSide;
        // rain streaks, stronger in some places than in others
        float weatherRunoff = smoothstep( 0.5, 0.85, weatherDrip ) * ( 0.3 + 0.7 * weatherFace.g );
        weatherColor = mix( weatherColor, weatherColor * weatherDirtColor, weatherRunoff * weatherWall.y * weatherSide );
        // grime splashed up from the ground, with a ragged upper edge
        float weatherFoot = 1.0 - smoothstep( 0.0, weatherWall.w * ( 0.4 + 1.2 * weatherFace.b ), vWeatherWorld.y - weatherFloor );
        weatherColor = mix( weatherColor, weatherColor * weatherDirtColor, weatherFoot * weatherWall.z * weatherSide );
        diffuseColor.rgb = weatherColor;
    }
    if ( weatherUp > 0.0 ) {
        vec3 weatherColor = diffuseColor.rgb;
        // sun-bleached paint, in large slow patches
        float weatherPatch = ( weatherLow.r * 0.65 + weatherMid.g * 0.35 ) * 2.0 - 1.0;
        float weatherLuma = dot( weatherColor, vec3( 0.2126, 0.7152, 0.0722 ) );
        weatherColor = mix( weatherColor, vec3( weatherLuma ), weatherA.y * ( 0.6 + 0.4 * weatherPatch ) * weatherUp );
        weatherColor *= 1.0 + weatherA.x * weatherPatch * weatherUp;
        // dust and grime
        float weatherDirt = smoothstep( 0.35, 0.8, weatherMid.r * 0.55 + weatherFine.a * 0.25 + weatherLow.g * 0.2 );
        weatherColor = mix( weatherColor, weatherColor * weatherDirtColor, weatherDirt * weatherA.z * weatherUp );
        // flat roofs: stains where water stood
        float weatherEdge = 1.0 - weatherB.z;
        float weatherStain = smoothstep( weatherEdge, weatherEdge + weatherSlope.w, weatherMid.b * 0.6 + weatherLow.b * 0.4 + ( weatherFine.r - 0.5 ) * 0.15 ) * weatherFlat;
        weatherColor *= 1.0 - weatherA.w * weatherStain * weatherUp;
        // pitched roofs: streaks down the slope, stronger in some places than in others
        float weatherStreak = smoothstep( 0.55, 0.9, weatherLine ) * ( 0.4 + 0.6 * weatherMid.r ) * ( 1.0 - weatherFlat );
        weatherColor *= 1.0 - weatherB.x * weatherStreak * weatherUp;
        diffuseColor.rgb = weatherColor;
        weatherGloss = ( weatherPatch * 0.6 - weatherStain - weatherDirt * 0.4 ) * weatherB.y * weatherUp;
    }
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp( roughnessFactor * ( 1.0 - weatherGloss ), 0.04, 1.0 );
roughnessFactor = mix( roughnessFactor, max( roughnessFactor, 0.9 ), weatherPanelDust * weatherPanelMatte );`)};let i=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>i()+`|weather4`,e.needsUpdate=!0}},Fn=.125,In=-100;function Ln(e,t){let n=new v(e,t,t,re,ue);return n.name=`WeatherGround`,n.wrapS=n.wrapT=S,n.magFilter=n.minFilter=E,n.generateMipmaps=!1,n.colorSpace=``,n.needsUpdate=!0,n}function Rn(e){let t=625341585,n=()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296),r=(t,r)=>{let i=new Float32Array(e*e),a=1;for(let o=0;o<r;o++,t*=2,a*=.5){let r=new Float32Array(t*t);for(let e=0;e<r.length;e++)r[e]=n();for(let n=0;n<e;n++){let o=n/e*t,s=Math.floor(o),c=o-s,l=c*c*(3-2*c),u=s%t*t,d=(s+1)%t*t;for(let o=0;o<e;o++){let s=o/e*t,c=Math.floor(s),f=s-c,p=f*f*(3-2*f),m=c%t,h=(c+1)%t,g=r[u+m]+(r[u+h]-r[u+m])*p,_=r[d+m]+(r[d+h]-r[d+m])*p;i[n*e+o]+=(g+(_-g)*l)*a}}}let o=1/0,s=-1/0;for(let e of i)o=Math.min(o,e),s=Math.max(s,e);for(let e=0;e<i.length;e++)i[e]=(i[e]-o)/(s-o);return i},i=[r(2,5),r(3,4),r(5,4),r(16,3)],a=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)for(let e=0;e<4;e++)a[t*4+e]=Math.round(i[e][t]*255);let o=new v(a,e,e,P,x);return o.name=`WeatherNoise`,o.wrapS=o.wrapT=B,o.magFilter=E,o.minFilter=R,o.generateMipmaps=!0,o.anisotropy=8,o.colorSpace=``,o.needsUpdate=!0,o}var zn=4,Bn=1024,Vn=class{settings;uniforms={glassParams:{value:new F},glassTilt:{value:0},glassProbeCount:{value:0},glassBoxMin:{value:[]},glassBoxMax:{value:[]},glassProbePos:{value:[]},glassFaceSize:{value:256},glassEnv0:{value:null},glassEnv1:{value:null},glassEnv2:{value:null},glassEnv3:{value:null},glassGlow:{value:new F(0,0,0,0)}};captures=[];patched=new Map;noPanes=Hn(new Uint8Array([128,128,0,0]),1);meshes=[];startTime=-1;nextCapture=0;queue=[];constructor(e){this.settings=e;let t=this.uniforms;for(let e=0;e<zn;e++)t.glassBoxMin.value.push(new M),t.glassBoxMax.value.push(new M),t.glassProbePos.value.push(new M);this.update()}update(){let e=this.settings;this.uniforms.glassParams.value.set(e.roughness,e.reflectivity,e.tint,e.skyLift),this.uniforms.glassTilt.value=e.paneTilt*Math.PI/180;for(let[t,n]of this.patched){n.panes.value=e.panes[t.name]??e.panes[``]??64;let r=e.rules[t.name]??{};n.rule.value.set(r.blueMax??10,r.greenMin??.015,0,0),n.ranges.value.set(r.metal?.[0]??-1,r.metal?.[1]??2,r.rough?.[0]??-1,r.rough?.[1]??2),n.source=null}}apply(e){return e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=!1;for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e;if(!t?.isMeshStandardMaterial||!t.map||!this.settings.materials.test(t.name)||(n=!0,this.patched.has(t)))continue;let r={panes:{value:64},rule:{value:new F(10,.015,0,0)},ranges:{value:new F(-1,2,-1,2)},paneMap:{value:this.noPanes},source:null,sourceMR:null,sourceWidth:0};this.patched.set(t,r),this.patch(t,r)}n&&!this.meshes.includes(t)&&this.meshes.push(t)}),this.update(),this.patched.size}tick(e){let t=this.settings;if(e.renderer.xr.isPresenting||(this.updatePaneMaps(e.renderer),t.captureSize<=0)||(this.startTime<0&&(this.startTime=e.time.time,this.setupCaptures(e)),!this.captures.length))return;let n=e.time.time-this.startTime;!this.queue.length&&this.nextCapture<t.captureAt.length&&n>=t.captureAt[this.nextCapture]&&(this.nextCapture++,this.queue=[...this.captures]);let r=this.queue.shift();r&&this.capture(e,r)}recapture(){this.queue=[...this.captures]}setupCaptures(e){let t=e.scene.getComponentsInChildren(Y).filter(e=>e.enabled&&e.size&&e.center).map(e=>{let t=e.gameObject.worldPosition.clone(),n=t.clone().add(e.center),r=e.size.clone().multiplyScalar(.5);return{name:e.gameObject.name,pos:t,min:n.clone().sub(r),max:n.clone().add(r),volume:r.x*r.y*r.z}}).sort((e,t)=>e.volume-t.volume).slice(0,zn),n=new O,r=new M(0,-1,0),i=new W,a=new M,o=this.uniforms,s=new Set;for(let c of t){n.set(c.pos,r),n.far=Math.max(.01,c.pos.y-c.min.y);let t=n.intersectObjects(e.scene.children,!0).find(e=>e.object.isMesh&&e.object.visible&&!this.meshes.includes(e.object));t&&(c.min.y=Math.max(c.min.y,t.point.y));let l=new A(this.settings.captureSize,{type:ue,generateMipmaps:!0,minFilter:R,magFilter:E});l.texture.name=`GlassSurroundings `+c.name;let u=new w(.02,5e3,l);u.position.copy(c.pos),u.updateMatrixWorld(!0);let d=this.meshes.filter(e=>{if(s.has(e))return!1;i.setFromObject(e).getCenter(a);let t=a.x>c.min.x&&a.x<c.max.x&&a.z>c.min.z&&a.z<c.max.z&&a.y<c.max.y;return t&&s.add(e),t}),f=this.captures.length;this.captures.push({name:c.name,pos:c.pos,min:c.min,max:c.max,target:l,camera:u,hide:d}),o.glassBoxMin.value[f].copy(c.min),o.glassBoxMax.value[f].copy(c.max),o.glassProbePos.value[f].copy(c.pos)}o.glassFaceSize.value=this.settings.captureSize}capture(e,t){let n=e.renderer,r=[...t.hide];e.scene.traverse(e=>{e.name===`SteamPlumes`&&r.push(e)});let i=r.map(e=>e.visible);for(let e of r)e.visible=!1;let a=n.getRenderTarget(),o=n.xr.enabled,s=n.shadowMap.autoUpdate,c=n.autoClear;n.xr.enabled=!1,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.state.buffers.depth.setMask(!0);let l=this.captures.indexOf(t),u=this.uniforms[`glassEnv`+l];u.value=null;try{t.camera.update(n,e.scene)}finally{n.xr.enabled=o,n.shadowMap.autoUpdate=s,n.autoClear=c,n.setRenderTarget(a);for(let e=0;e<r.length;e++)r[e].visible=i[e]}let d=this.captures.indexOf(t),f=this.uniforms;f[`glassEnv`+d].value=t.target.texture,f.glassProbeCount.value=Math.max(f.glassProbeCount.value,d+1)}updatePaneMaps(e){for(let[t,n]of this.patched){let r=t.map,i=r?.image?.width??0,a=n.ranges.value.x>=0||n.ranges.value.z>=0?t.metalnessMap??t.roughnessMap:null;if(!r||r===n.source&&i===n.sourceWidth&&a===n.sourceMR||(n.source=r,n.sourceMR=a,n.sourceWidth=i,i<512))continue;let o=Wn(e,r,a,n.rule.value,n.ranges.value);n.paneMap.value!==this.noPanes&&n.paneMap.value.dispose(),n.paneMap.value=o}}patch(e,t){let n={...this.uniforms,glassPanes:t.panes,glassPaneMap:t.paneMap,glassRule:t.rule,glassRanges:t.ranges},r=e.onBeforeCompile;e.onBeforeCompile=(t,i)=>{r?.call(e,t,i),Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGlassWorldPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vGlassWorldPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 glassParams;
uniform vec4 glassGlow;
uniform float glassTilt;
uniform float glassPanes;
uniform vec4 glassRule;
uniform vec4 glassRanges;
uniform sampler2D glassPaneMap;
uniform int glassProbeCount;
uniform vec3 glassBoxMin[ ${zn} ];
uniform vec3 glassBoxMax[ ${zn} ];
uniform vec3 glassProbePos[ ${zn} ];
uniform float glassFaceSize;
uniform samplerCube glassEnv0;
uniform samplerCube glassEnv1;
uniform samplerCube glassEnv2;
uniform samplerCube glassEnv3;
varying vec3 vGlassWorldPos;
float glassMask = 0.0;

vec2 glassHash( vec2 p ) {
    vec3 p3 = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) );
    p3 += dot( p3, p3.yzx + 33.33 );
    return fract( ( p3.xx + p3.yz ) * p3.zy );
}

// the captured surroundings as seen in direction "dir" from the point "p" on the glass. a = 0 outside every box
vec4 glassSurroundings( vec3 p, vec3 dir, float lod ) {
    for ( int i = 0; i < ${zn}; i ++ ) {
        if ( i >= glassProbeCount ) break;
        vec3 a = p - glassBoxMin[ i ];
        vec3 b = glassBoxMax[ i ] - p;
        // inside in plan and below the top; the box is open to the sky and its bottom is the ground
        float inside = min( min( min( a.x, a.z ), min( b.x, b.z ) ), b.y );
        if ( inside <= 0.0 ) continue;
        vec3 d = dir + vec3( 1e-5 ) * ( 1.0 - abs( sign( dir ) ) );
        vec3 t = mix( a, - b, step( 0.0, d ) ) / - d;   // distance to the wall the ray leaves through, per axis
        float dist = min( t.x, t.z );
        if ( d.y < 0.0 ) dist = min( dist, max( t.y, 0.0 ) );
        vec3 q = normalize( p + dir * dist - glassProbePos[ i ] );
        vec3 c;
        if ( i == 0 ) c = textureLod( glassEnv0, q, lod ).rgb;
        else if ( i == 1 ) c = textureLod( glassEnv1, q, lod ).rgb;
        else if ( i == 2 ) c = textureLod( glassEnv2, q, lod ).rgb;
        else c = textureLod( glassEnv3, q, lod ).rgb;
        return vec4( c, smoothstep( 0.0, 0.3, inside ) );
    }
    return vec4( 0.0 );
}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
{
    // glass = the blue-green texels of the sheet (linear colour: blue clearly above red, green in between;
    // pure blue paint has less green than red and is left alone)
    // judged on the texture colour itself, not on the material tint multiplied into diffuseColor
    float glassBlue = sampledDiffuseColor.b - sampledDiffuseColor.r;
    float glass = smoothstep( 0.05, 0.10, glassBlue )
        * smoothstep( glassRule.y - 0.015, glassRule.y + 0.015, sampledDiffuseColor.g - sampledDiffuseColor.r )
        * ( 1.0 - smoothstep( glassRule.x - 0.02, glassRule.x + 0.02, glassBlue ) );
    #ifdef USE_METALNESSMAP
        glass *= step( glassRanges.x, texelMetalness.b ) * step( texelMetalness.b, glassRanges.y );
    #endif
    #ifdef USE_ROUGHNESSMAP
        glass *= step( glassRanges.z, texelRoughness.g ) * step( texelRoughness.g, glassRanges.w );
    #endif
    glassMask = glass;
    roughnessFactor = mix( roughnessFactor, min( roughnessFactor, glassParams.x ), glass );
    metalnessFactor = mix( metalnessFactor, glassParams.y, glass );
    // keep the hue of the glass, lift it to the brightness a coated pane reflects with
    vec3 hue = diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 1e-4 ) );
    hue = mix( vec3( 1.0 ), hue, 0.5 ); // half way to neutral: a pane mostly shows the colour of what it reflects
    diffuseColor.rgb = mix( diffuseColor.rgb, mix( diffuseColor.rgb, hue * glassParams.z, glassParams.y ), glass );
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
    // every pane leans a little differently. Panes smaller than a pixel would only sparkle: fade out there
    vec2 paneUv = vMapUv * glassPanes;
    float paneFade = 1.0 - smoothstep( 0.35, 1.0, max( fwidth( paneUv.x ), fwidth( paneUv.y ) ) );
    // night: light behind some of the windows (each pane on or off, and not all equally bright)
    vec4 glowPane = texture2D( glassPaneMap, vMapUv );
    vec2 glowRandom = glassHash( glowPane.rg * 255.0 + floor( vMapUv ) * 37.0 + 11.0 );
    float glowLit = step( 1.0 - glassGlow.a, glowRandom.x ) * ( 0.45 + 0.55 * glowRandom.y );
    totalEmissiveRadiance += glassGlow.rgb * glassMask * mix( 0.2, glowLit, glowPane.a );
    if ( glassMask > 0.0 && glassTilt > 0.0 ) {
        // rg = the pane's own random pair, a = 1 on a pane. The texture repeats along a wall: every repeat leans differently
        vec4 pane = texture2D( glassPaneMap, vMapUv );
        vec2 lean = glassHash( pane.rg * 255.0 + floor( vMapUv ) * 37.0 ) - 0.5;
        lean *= 2.0 * glassTilt * paneFade * glassMask * pane.a;
        vec3 wn = inverseTransformDirection( normal, viewMatrix );
        vec3 side = abs( wn.y ) > 0.99 ? vec3( 1.0, 0.0, 0.0 ) : normalize( cross( wn, vec3( 0.0, 1.0, 0.0 ) ) );
        wn = normalize( wn + side * lean.x + cross( wn, side ) * lean.y );
        normal = normalize( ( viewMatrix * vec4( wn, 0.0 ) ).xyz );
    }
}`),t.fragmentShader.includes(`#include <envmap_physical_pars_fragment>`)&&(t.fragmentShader=t.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,K.envmap_physical_pars_fragment));let a=`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );`,o=`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`;t.fragmentShader.includes(a)&&t.fragmentShader.includes(o)?t.fragmentShader=t.fragmentShader.replace(a,`${a}
			vec3 glassDir = reflectVec;
			// blur for the roughness, and for panes that cover less than a texel of the picture
			vec3 glassDx = dFdx( glassDir ), glassDy = dFdy( glassDir );
			float glassLod = max( roughness * 6.0, log2( max( sqrt( max( dot( glassDx, glassDx ), dot( glassDy, glassDy ) ) ) * glassFaceSize * 0.64, 1e-4 ) ) );
			// without surroundings: fold downward reflections up into the sky
			reflectVec.y = mix( reflectVec.y, abs( reflectVec.y ) + 0.04, glassMask * glassParams.w );
			reflectVec = normalize( reflectVec );`).replace(o,`${o}
			if ( glassMask > 0.0 && glassProbeCount > 0 ) {
				vec4 around = glassSurroundings( vGlassWorldPos, glassDir, glassLod );
				envMapColor.rgb = mix( envMapColor.rgb, around.rgb / max( envMapIntensity, 1e-3 ), around.a * glassMask );
			}`):console.warn(`GlassReflection: reflection lookup not patched on`,e.name)};let i=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(i?.()??``)+`|glass3`,e.needsUpdate=!0}};function Hn(e,t){let n=new v(e,t,t,P,x);return n.name=`GlassPanes`,n.minFilter=n.magFilter=xe,n.wrapS=n.wrapT=B,n.needsUpdate=!0,n}function Un(e,t,n){let r=new L(n,n,{depthBuffer:!1}),i=new G({uniforms:{t:{value:t}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D t; varying vec2 vUv; void main() { gl_FragColor = texture2D( t, vUv ); }`,depthTest:!1,depthWrite:!1}),a=new V(new Ae(2,2),i);a.frustumCulled=!1;let o=new De;o.add(a);let s=new Uint8Array(n*n*4),c=e.getRenderTarget(),l=e.xr.enabled,u=e.autoClear;return e.xr.enabled=!1,e.autoClear=!0,e.setRenderTarget(r),e.render(o,new be(-1,1,1,-1,0,1)),e.readRenderTargetPixels(r,0,0,n,n,s),e.setRenderTarget(c),e.xr.enabled=l,e.autoClear=u,r.dispose(),i.dispose(),a.geometry.dispose(),s}function Wn(e,t,n,r,i){let a=Bn,o=Un(e,t,a),s=n?Un(e,n,a):null,c=new Uint8Array(a*a);for(let e=0;e<a*a;e++){let t=o[e*4],n=o[e*4+1],a=o[e*4+2],l=a-t>19.125&&a-t<r.x*255&&n-t>r.y*255;if(l&&s){let t=s[e*4+1]/255,n=s[e*4+2]/255;l=n>=i.x&&n<=i.y&&t>=i.z&&t<=i.w}c[e]=+!!l}let l=new Uint8Array(a*a*4);for(let e=0;e<a*a;e++)l[e*4]=128,l[e*4+1]=128;let u=new Int32Array(a*a),d=12345,f=()=>(d=d*1664525+0x3c6ef35f>>>0)>>>24;for(let e=0;e<a*a;e++){if(c[e]!==1)continue;let t=f(),n=f(),r=0;for(u[r++]=e,c[e]=2;r;){let e=u[--r];l[e*4]=t,l[e*4+1]=n,l[e*4+3]=255;let i=e%a;i>0&&c[e-1]===1&&(c[e-1]=2,u[r++]=e-1),i<1023&&c[e+1]===1&&(c[e+1]=2,u[r++]=e+1),e>=a&&c[e-a]===1&&(c[e-a]=2,u[r++]=e-a),e<a*a-a&&c[e+a]===1&&(c[e+a]=2,u[r++]=e+a)}}return Hn(l,a)}var Gn=`position:fixed;top:14px;z-index:1000;width:230px;padding:5px 12px 4px;border-radius:9px;box-sizing:content-box;background:rgba(255,255,255,0.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#1f2329;font:500 11px/1.15 'Pretendard',system-ui,'Malgun Gothic',sans-serif;user-select:none;box-shadow:0 2px 12px rgba(0,0,0,0.16),0 0 0 1px rgba(0,0,0,0.05);`,Kn=!1;function qn(e,t){if(!Kn){Kn=!0;let e=document.createElement(`style`);e.textContent=`
.ui-range{-webkit-appearance:none;appearance:none;display:block;width:100%;height:16px;margin:0;background:transparent;cursor:pointer;}
.ui-range::-webkit-slider-runnable-track{height:4px;border-radius:2px;
  background:linear-gradient(to right,var(--c) 0,var(--c) var(--fill),#d5dae1 var(--fill),#d5dae1 100%);}
.ui-range::-moz-range-track{height:4px;border-radius:2px;
  background:linear-gradient(to right,var(--c) 0,var(--c) var(--fill),#d5dae1 var(--fill),#d5dae1 100%);}
.ui-range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-5px;border-radius:50%;
  background:#fff;border:2px solid var(--c);box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,0.25);}
.ui-range::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid var(--c);
  box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,0.25);}
.ui-range:focus{outline:none;}`,document.head.appendChild(e)}e.classList.add(`ui-range`),e.style.setProperty(`--c`,t),e.addEventListener(`input`,()=>Jn(e)),Jn(e)}function Jn(e){let t=Number(e.min)||0,n=Number(e.max)||100,r=(Number(e.value)-t)/(n-t||1);e.style.setProperty(`--fill`,`${(Math.min(1,Math.max(0,r))*100).toFixed(2)}%`)}function Yn(e){for(let t of[`pointerdown`,`mousedown`,`touchstart`,`wheel`,`dblclick`,`contextmenu`])e.addEventListener(t,e=>e.stopPropagation())}var Xn=class{onChange;panel=document.createElement(`div`);input=document.createElement(`input`);shown=document.createElement(`span`);_value;constructor(e,t,n=276){this.onChange=t,this._value=e;let r=this.panel,i=this.input;r.style.cssText=`position:fixed;top:14px;z-index:1000;width:230px;padding:5px 12px 4px;border-radius:9px;box-sizing:content-box;background:rgba(255,255,255,0.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#1f2329;font:500 11px/1.15 'Pretendard',system-ui,'Malgun Gothic',sans-serif;user-select:none;box-shadow:0 2px 12px rgba(0,0,0,0.16),0 0 0 1px rgba(0,0,0,0.05);left:${n}px;`,i.type=`range`,i.min=`0`,i.max=`30`,i.step=`0.1`,i.value=String(e),i.setAttribute(`aria-label`,`바람 세기`),qn(i,`#2f6be0`);let a=document.createElement(`div`);a.style.cssText=`display:flex;justify-content:space-between;letter-spacing:0.02em;`;let o=document.createElement(`span`),s=document.createElement(`span`);o.textContent=`0`,s.textContent=`30`;for(let[e,t]of[[o,0],[s,30]])e.style.cursor=`pointer`,e.addEventListener(`click`,()=>this.set(t));a.append(o,this.shown,s),this.showValue(),i.addEventListener(`input`,()=>this.set(Number(i.value))),i.addEventListener(`change`,()=>i.blur()),Yn(r),r.append(i,a),document.body.appendChild(r),t(e)}get value(){return this._value}set value(e){this.set(e)}get visible(){return this.panel.style.display!==`none`}set visible(e){this.panel.style.display=e?``:`none`}set(e){e=Math.min(30,Math.max(0,e)),this._value=e,Number(this.input.value)!==e&&(this.input.value=String(e)),Jn(this.input),this.showValue(),this.onChange(e)}showValue(){this.shown.textContent=`바람 세기 ${this._value.toFixed(1).replace(/\.0$/,``)}`}},Zn=.5,Qn=4,$n=class extends u{value=0;looks=[{at:0,sun:[1,1,1],sky:[1,1,1],bake:[1,1,1],flat:0,skyLow:[1,1,1],skyHigh:[1,1,1],glow:[0,0,0],fog:[1,1,1],steamLit:[1,1,1],steamShade:[1,1,1],sunDisc:0,sea:0,contrast:0,colour:0,moon:0,exposure:1,stars:0,lights:0},{at:.28,sun:[1,.8,.58],sky:[.82,.82,.92],bake:[.95,.78,.6],flat:.1,skyLow:[1,.86,.68],skyHigh:[.7,.76,.95],glow:[.3,.14,.04],fog:[.98,.84,.7],steamLit:[1,.86,.68],steamShade:[.85,.8,.85],sunDisc:0,sea:.1,contrast:0,colour:0,moon:0,exposure:1,stars:0,lights:0},{at:.5,sun:[.5,.22,.07],sky:[.22,.14,.16],bake:[.24,.13,.095],flat:.25,skyLow:[1,.16,.03],skyHigh:[.03,.022,.06],glow:[1.6,.26,.025],fog:[.48,.15,.075],steamLit:[.8,.27,.075],steamShade:[.6,.18,.13],sunDisc:1,sea:.5,contrast:.55,colour:.12,moon:0,exposure:1,stars:0,lights:.15},{at:.72,sun:[.12,.1,.16],sky:[.14,.16,.28],bake:[.13,.15,.26],flat:.5,skyLow:[.42,.22,.22],skyHigh:[.05,.07,.18],glow:[.22,.06,.03],fog:[.16,.16,.26],steamLit:[.16,.12,.16],steamShade:[.2,.2,.32],sunDisc:0,sea:.3,contrast:0,colour:0,moon:.35,exposure:1.2,stars:.3,lights:.9},{at:1,sun:[.02,.03,.06],sky:[.02,.03,.06],bake:[.022,.032,.065],flat:.5,skyLow:[.03,.04,.075],skyHigh:[.006,.009,.022],glow:[0,0,0],fog:[.02,.028,.055],steamLit:[.03,.04,.07],steamShade:[.03,.04,.07],sunDisc:0,sea:.15,contrast:0,colour:0,moon:1,exposure:1.4,stars:1,lights:1}];skyBand=15;glowWide=.05;sunDiscHeight=2.5;sunDiscColor=new N(1,.5,.16);moonAzimuth=-28;moonHeight=6;moonColor=new N(.78,.85,1);moonDisc=3;moonGlitter=.05;bakeMid=2;lampMaterials=/^$/;lampHeights=[0,1];lampSpacing=1.3;lampDensity=.3;lampGlow=7;lampSize=.07;lampPool=2.2;lampReach=.55;stacks=[];stackRise=2.7;stackAbove=1.2;stackLight=3.3;stackMiddle=!0;windowGlow=2.2;windowsLit=.22;windowColor=new N(1,.7,.4);floodColor=new N(1.1,.75,.44);floodStrength=.9;floodHeight=1.6;floodSpacing=1.1;floodSpread=.35;floodShare=.65;sodiumBelow=.4;steamGlow=new N(.035,.025,.014);haze;steam;foliage;glass;water;grade;slider=!0;exposure=1;white={value:new N(1,1,1)};uniforms={todSun:{value:new N(1,1,1)},todSky:{value:new N(1,1,1)},todBake:{value:new N(1,1,1)},todSpecular:{value:new N(1,1,1)},todFlat:{value:new j(0,2)},todLampMap:{value:null},todLampRect:{value:new F(0,0,0,0)},todLights:{value:0},todFlood:{value:new N(0,0,0)},todFloodShape:{value:new F(0,1,1,.3)},todFloodShare:{value:.65}};skyUniforms={todSkyLow:{value:new N(1,1,1)},todSkyHigh:{value:new N(1,1,1)},todGlow:{value:new N(0,0,0)},todSunAz:{value:new M(1,0,0)},todSunDir:{value:new M(1,0,0)},todSunDisc:{value:new N(0,0,0)},todMoonDir:{value:new M(0,1,0)},todMoon:{value:new N(0,0,0)},todStars:{value:0},todSkyShape:{value:new j(.26,.05)}};lampUniforms={lampScale:{value:700},lampTime:{value:0},lampOn:{value:0},lampGlow:{value:1},lampFog:{value:0}};done=new Set;look={at:0,sun:[1,1,1],sky:[1,1,1],bake:[1,1,1],flat:0,skyLow:[1,1,1],skyHigh:[1,1,1],glow:[0,0,0],fog:[1,1,1],steamLit:[1,1,1],steamShade:[1,1,1],sunDisc:0,sea:0,contrast:0,colour:0,moon:0,exposure:1,stars:0,lights:0};tintDome;glowDome;lamps=null;lampKey=``;lampJob=null;glassValue=NaN;stillValue=NaN;stillSince=0;nextScan=0;panel=null;input=null;v0=new M;v1=new M;size=new j;awake(){this.uniforms.todLampMap.value=tr(new Uint16Array(4),1);let e=(this.context.mainCamera?.far??1e3)*.8,t=new Ce(e,48,32),n=`
varying vec3 vDir;
void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;this.tintDome=new V(t,new G({name:`TimeOfDaySkyTint`,uniforms:this.skyUniforms,vertexShader:n,fragmentShader:`
uniform vec3 todSkyLow;
uniform vec3 todSkyHigh;
uniform vec2 todSkyShape;
varying vec3 vDir;
void main() {
    float up = clamp( normalize( vDir ).y, 0.0, 1.0 );
    gl_FragColor = vec4( mix( todSkyLow, todSkyHigh, smoothstep( 0.0, todSkyShape.x, up ) ), 1.0 );
}`,side:1,transparent:!0,depthWrite:!1,fog:!1,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201})),this.glowDome=new V(t,new G({name:`TimeOfDaySkyGlow`,uniforms:this.skyUniforms,vertexShader:n,fragmentShader:`
uniform vec3 todGlow;
uniform vec3 todSunAz;
uniform vec3 todSunDir;
uniform vec3 todSunDisc;
uniform vec3 todMoonDir;
uniform vec3 todMoon;
uniform vec2 todSkyShape;
uniform float todStars;
varying vec3 vDir;
vec3 todHash( vec3 p ) {
    p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
    p += dot( p, p.yxz + 33.33 );
    return fract( ( p.xxy + p.yxx ) * p.zyx );
}
void main() {
    vec3 d = normalize( vDir );
    float up = max( d.y, 0.0 );
    // towards the sun: a bright band at the horizon and a wider, fainter glow above it
    float towards = dot( normalize( d.xz + vec2( 1e-5 ) ), todSunAz.xz ) * 0.5 + 0.5;
    vec3 c = todGlow * ( exp( - up * 7.0 ) * ( 0.15 + 0.85 * pow( towards, 4.0 ) ) + todSkyShape.y * exp( - up * 2.5 ) * towards * towards );
    // the setting sun: a disc, and the light around it
    float sunCos = max( dot( d, todSunDir ), 0.0 );
    c += todSunDisc * ( 6.0 * smoothstep( 0.99972, 0.99988, sunCos ) + 0.9 * pow( sunCos, 600.0 ) + 0.22 * pow( sunCos, 40.0 ) );
    // the moon: a disc with a little shading at one side, a bright halo close to it and a faint wide one
    float moonCos = max( dot( d, todMoonDir ), 0.0 );
    float moonIn = smoothstep( 0.99994, 0.999965, moonCos );
    vec3 moonSide = normalize( cross( todMoonDir, vec3( 0.0, 1.0, 0.0 ) ) + vec3( 0.0, 0.3, 0.0 ) );
    float moonShade = 0.75 + 0.25 * smoothstep( -0.01, 0.01, dot( d - todMoonDir, moonSide ) );
    c += todMoon * ( 4.0 * moonIn * moonShade + 0.35 * pow( moonCos, 3000.0 ) + 0.06 * pow( moonCos, 120.0 ) );
    // stars: one in some of the cells of a grid on the sky, fewer and fainter towards the horizon
    vec3 p = d * 130.0;
    vec3 r = todHash( floor( p ) );
    float star = step( 0.972, r.x ) * smoothstep( 0.16, 0.02, length( fract( p ) - 0.5 - ( r - 0.5 ) * 0.5 ) );
    c += vec3( 0.8, 0.86, 1.0 ) * star * ( 0.25 + 2.0 * r.y * r.y ) * todStars * smoothstep( 0.02, 0.3, d.y );
    gl_FragColor = vec4( c, 1.0 );
}`,side:1,transparent:!0,depthWrite:!1,fog:!1,blending:2}));for(let[e,t]of[[this.tintDome,-1002],[this.glowDome,-1001]])e.name=e.material.name,e.renderOrder=t,e.frustumCulled=!1,e.raycast=()=>{},e.visible=!1,this.context.scene.add(e)}start(){this.slider&&this.makeSlider()}get panelVisible(){return this.panel?this.panel.style.display!==`none`:!1}set panelVisible(e){this.panel&&(this.panel.style.display=e?``:`none`)}onDestroy(){this.panel?.remove(),this.tintDome?.removeFromParent(),this.glowDome?.removeFromParent(),this.lamps?.removeFromParent(),this.uniforms.todLampMap.value?.dispose()}update(){let e=this.blend(Math.min(1,Math.max(0,this.value))),t=this.uniforms,n=this.skyUniforms;t.todSun.value.fromArray(e.sun),t.todSky.value.fromArray(e.sky),t.todBake.value.fromArray(e.bake),t.todSpecular.value.fromArray(e.sky),t.todFlat.value.set(e.flat,Math.max(.01,this.bakeMid)),t.todLights.value=e.lights*this.lampPool,t.todFlood.value.copy(this.floodColor).multiplyScalar(this.floodStrength*e.lights),t.todFloodShape.value.set(this.lampHeights[0]-.3,Math.max(.05,this.floodHeight),Math.max(.1,this.floodSpacing),Math.max(.02,this.floodSpread)),t.todFloodShare.value=this.floodShare,n.todSkyLow.value.fromArray(e.skyLow),n.todSkyHigh.value.fromArray(e.skyHigh),n.todGlow.value.fromArray(e.glow),n.todStars.value=e.stars,n.todSkyShape.value.set(Math.sin(Math.min(90,Math.max(1,this.skyBand))*Math.PI/180),this.glowWide),this.grade&&(this.grade.contrastExtra=it.inside?0:e.contrast,this.grade.saturationExtra=it.inside?0:e.colour),this.exposure=it.inside?1:e.exposure;let r=this.context.scene.getObjectByProperty(`isDirectionalLight`,!0);r?.target&&(this.v0.copy(r.getWorldPosition(this.v0)).sub(r.target.getWorldPosition(this.v1)),this.v0.y=0,this.v0.lengthSq()>1e-8&&n.todSunAz.value.copy(this.v0.normalize()));let i=this.sunDiscHeight*Math.PI/180;n.todSunDir.value.copy(n.todSunAz.value).multiplyScalar(Math.cos(i)).setY(Math.sin(i)),n.todSunDisc.value.copy(this.sunDiscColor).multiplyScalar(e.sunDisc);let a=this.moonAzimuth*Math.PI/180,o=this.moonHeight*Math.PI/180;n.todMoonDir.value.set(Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)),n.todMoon.value.copy(this.moonColor).multiplyScalar(e.moon*this.moonDisc/4);let s=this.context.mainCamera,c=this.value>5e-4;if(this.tintDome.visible=this.glowDome.visible=c,s&&(s.getWorldPosition(this.tintDome.position),this.glowDome.position.copy(this.tintDome.position)),this.haze?.tint.fromArray(e.fog),this.steam&&(this.steam.dayLit.fromArray(e.steamLit),this.steam.dayShade.fromArray(e.steamShade),this.steam.glow.copy(this.steamGlow).multiplyScalar(e.lights)),this.foliage&&(this.foliage.daylight=Math.min(1,.2126*e.sky[0]+.7152*e.sky[1]+.0722*e.sky[2])),this.water&&(this.water.skyReflectionExtra=e.sea,this.water.moonDirection.copy(n.todMoonDir.value),this.water.moonLight.copy(this.moonColor).multiplyScalar(e.moon*this.moonGlitter)),this.glass){let t=this.windowGlow*e.lights;this.glass.uniforms.glassGlow.value.set(this.windowColor.r*t,this.windowColor.g*t,this.windowColor.b*t,this.windowsLit);let n=this.context.time.time;this.value!==this.stillValue&&(this.stillValue=this.value,this.stillSince=n),Number.isNaN(this.glassValue)?this.glassValue=this.value:Math.abs(this.value-this.glassValue)>.005&&n-this.stillSince>.3&&(this.glassValue=this.value,this.glass.recapture())}let l=this.lampUniforms;if(this.lights=e.lights,l.lampOn.value=e.lights,l.lampGlow.value=this.lampGlow,l.lampTime.value=this.context.time.time,l.lampFog.value=this.context.scene.fog?.density??0,s&&(l.lampScale.value=this.context.renderer.getDrawingBufferSize(this.size).y/(2*Math.tan((s.fov??45)*Math.PI/360))),this.lamps&&(this.lamps.visible=e.lights>.001),this.input&&document.activeElement!==this.input){let e=String(Math.round(this.value*1e3));this.input.value!==e&&(this.input.value=e,Jn(this.input))}if(this.lampJob){let e=performance.now()+Qn;for(;performance.now()<e;)if(this.lampJob.next().done){this.lampJob=null;break}}let u=this.context.time.time;if(u<this.nextScan)return;this.nextScan=u+(u<60?2:20);let d=[];this.context.scene.traverse(e=>{let t=e;if(!t.isMesh||at(e))return;let n=!1;for(let e of Array.isArray(t.material)?t.material:[t.material])e&&e.isMeshStandardMaterial&&(this.done.has(e)||this.patch(e),this.lampMaterials.test(e.name)&&(n=!0));n&&t.geometry?.attributes.position&&!t.isBatchedMesh&&d.push(t)});let f=d.length+`,`+this.stacks.length+`,`+this.stackRise+`,`+this.stackAbove+`,`+this.lampSpacing+`,`+this.lampDensity+`,`+this.lampReach;u>4&&d.length&&f!==this.lampKey&&(this.lampKey=f,this.lampJob=this.placeLamps(d))}blend(e){let t=this.looks,n=this.look,r=0;for(;r<t.length-2&&e>t[r+1].at;)r++;let i=t[r],a=t[Math.min(r+1,t.length-1)],o=a.at>i.at?Math.min(1,Math.max(0,(e-i.at)/(a.at-i.at))):0;for(let e of[`sun`,`sky`,`bake`,`skyLow`,`skyHigh`,`glow`,`fog`,`steamLit`,`steamShade`])for(let t=0;t<3;t++)n[e][t]=i[e][t]+(a[e][t]-i[e][t])*o;for(let e of[`flat`,`sunDisc`,`sea`,`contrast`,`colour`,`moon`,`exposure`,`stars`,`lights`])n[e]=i[e]+(a[e]-i[e])*o;return n.at=e,n}patch(e){this.done.add(e);let t=e.__floorReflection?{...this.uniforms,todSpecular:this.white}:this.uniforms,n=this.lampMaterials.test(e.name),r=e.onBeforeCompile;e.onBeforeCompile=(i,a)=>{r?.call(e,i,a),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTodWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec4 todPos = vec4( transformed, 1.0 );
    #ifdef USE_BATCHING
        todPos = batchingMatrix * todPos;
    #endif
    #ifdef USE_INSTANCING
        todPos = instanceMatrix * todPos;
    #endif
    vTodWorld = ( modelMatrix * todPos ).xyz;
}`),i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 todSun;
uniform vec3 todSky;
uniform vec3 todBake;
uniform vec3 todSpecular;
uniform vec2 todFlat;
uniform sampler2D todLampMap;
uniform vec4 todLampRect;
uniform float todLights;
uniform vec3 todFlood;
uniform vec4 todFloodShape;
uniform float todFloodShare;
varying vec3 vTodWorld;`).replace(`#include <lights_fragment_end>`,`#if defined( RE_IndirectDiffuse ) && defined( USE_LIGHTMAP )
{
    // baked light at this time of day: less difference between sun and shade, then the colour of the light
    float todLuma = max( dot( irradiance, vec3( 0.2126, 0.7152, 0.0722 ) ), 1e-4 );
    irradiance *= pow( todLuma / todFlat.y, - todFlat.x ) * todBake;
}
#endif
#include <lights_fragment_end>`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{
    reflectedLight.directDiffuse *= todSun;
    reflectedLight.directSpecular *= todSun;
    #ifndef USE_LIGHTMAP
        reflectedLight.indirectDiffuse *= todSky;
    #endif
    reflectedLight.indirectSpecular *= todSpecular;
    // lamps: a map of their light seen from above, and how high they hang (what is above a lamp stays dark)
    vec4 todLamp = texture2D( todLampMap, vec2( vTodWorld.x - todLampRect.x, todLampRect.y - vTodWorld.z ) * todLampRect.z );
    float todBelow = 1.0 - smoothstep( - 0.05, 0.2, vTodWorld.y - ( todLamp.a + todLampRect.w ) );
    reflectedLight.indirectDiffuse += todLamp.rgb * ( todBelow * todLights ) * material.diffuseColor;
    #ifdef TOD_FLOOD
    // floodlights at the foot of the walls: a cone of light per lamp, wider and weaker higher up
    // (skipped by day, and where a mesh has no usable normal: one NaN pixel would spread over the whole picture
    // through the bloom and the frame blending)
    // the normal of the surface itself, not the one of the normal map: with the bumps of corrugated panels the
    // wall, the lamp and the side would change from texel to texel (white grain on the walls at night)
    vec3 todNw = ( vec4( nonPerturbedNormal, 0.0 ) * viewMatrix ).xyz;
    if ( todFlood.r + todFlood.g + todFlood.b > 0.0 && dot( todNw, todNw ) > 1e-6 ) {
        vec3 todN = normalize( todNw );
        float todWall = smoothstep( 0.35, 0.8, 1.0 - abs( todN.y ) );
        float todH = max( vTodWorld.y - todFloodShape.x, 0.0 );
        float todFade = exp( - todH / todFloodShape.y ) * smoothstep( 0.0, 0.1, todH );
        if ( todWall * todFade > 0.002 ) {
            // the lamps stand on a fixed grid on the ground (some places empty), each lighting the wall in front
            // of it: the light depends only on where the point is, so round tanks and chimneys get no stripes,
            // and nothing jumps when the camera moves
            float todS = todFloodShape.z;
            float todWidth = todFloodShape.w * ( 0.3 + todH * 0.6 );
            vec2 todNh = normalize( todN.xz + 1e-5 );
            vec2 todG = floor( vTodWorld.xz / todS );
            float todSum = 0.0;
            for ( int todJ = - 2; todJ <= 2; todJ ++ ) {
                for ( int todI = - 2; todI <= 2; todI ++ ) {
                    vec2 todC = todG + vec2( float( todI ), float( todJ ) );
                    float todHas = step( fract( sin( dot( todC, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ), todFloodShare );
                    vec2 todV = ( todC + 0.5 ) * todS - vTodWorld.xz;
                    float todPerp = dot( todV, todNh );
                    float todAlong2 = max( dot( todV, todV ) - todPerp * todPerp, 0.0 );
                    float todFront = smoothstep( - 0.1 * todS, 0.15 * todS, todPerp ) * ( 1.0 - smoothstep( 0.7 * todS, 1.2 * todS, todPerp ) );
                    todSum += todHas * todFront * exp( - todAlong2 / ( todWidth * todWidth ) );
                }
            }
            // where a cone is smaller than a few pixels (far away), or the surface turns faster than the pixels
            // (fins, grilles), the cones would flicker: use their average there
            float todAvg = todFloodShare * 0.85 * 1.77 * todWidth / todS;
            float todPx = length( fwidth( vTodWorld ) );
            float todBusy = max( smoothstep( 0.15, 0.6, todPx / todWidth ), smoothstep( 0.03, 0.25, length( fwidth( todN ) ) ) );
            float todLit = todWall * mix( min( todSum, 1.5 ), min( todAvg, 1.0 ), todBusy );
            reflectedLight.indirectDiffuse += todFlood * ( todLit * todFade ) * material.diffuseColor;
        }
    }
    #endif
}`),n&&(i.defines={...i.defines,TOD_FLOOD:``})};let i=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>i()+(n?`|time7f`:`|time7`),e.needsUpdate=!0}*placeLamps(e){let t=Math.max(.2,this.lampSpacing),[n,r]=this.lampHeights,i=new Map,a=new M,o=new M,s=new M,c=new M,l=new M;for(let u of e){let e=u.geometry.attributes.position,d=u.geometry.index,f=d?d.count:e.count;for(let p=0;p+2<f;p+=3){if(p%6e3==0&&(yield),a.fromBufferAttribute(e,d?d.getX(p):p).applyMatrix4(u.matrixWorld),o.fromBufferAttribute(e,d?d.getX(p+1):p+1).applyMatrix4(u.matrixWorld),s.fromBufferAttribute(e,d?d.getX(p+2):p+2).applyMatrix4(u.matrixWorld),Math.max(a.y,o.y,s.y)<n||Math.min(a.y,o.y,s.y)>r)continue;c.subVectors(o,a).cross(l.subVectors(s,a));let f=c.length();if(f<.004||Math.abs(c.y)>.25*f)continue;let m=Math.hypot(c.x,c.z),h=Math.min(8,Math.max(1,Math.round(f/(t*t))));for(let e=0;e<h;e++){let l=er(p,e,1),u=er(p,e,2);l+u>1&&(l=1-l,u=1-u);let d=a.x+(o.x-a.x)*l+(s.x-a.x)*u,f=a.y+(o.y-a.y)*l+(s.y-a.y)*u,h=a.z+(o.z-a.z)*l+(s.z-a.z)*u;if(f<n||f>r)continue;let g=Math.floor(d/t),_=Math.floor(h/t),v=(g+4096)*8192+(_+4096),y=er(Math.round(d*50),Math.round(h*50),Math.round(f*50)),b=i.get(v);(!b||y>b.score)&&i.set(v,{score:y,x:d,y:f,z:h,nx:c.x/m,nz:c.z/m})}}}let u=[];for(let[e,t]of i){let i=Math.floor(e/8192),a=e%8192;if(er(i,a,7)>this.lampDensity)continue;let o=er(i,a,3),s=(t.y-n)/Math.max(.001,r-n)<this.sodiumBelow?o<.85?[1,.58,.24]:[1,.84,.62]:o<.6?[1,.72,.44]:o<.9?[1,.82,.6]:[1,.58,.26];u.push({x:t.x+t.nx*.04,y:t.y,z:t.z+t.nz*.04,nx:t.nx,nz:t.nz,color:s,power:.6+.8*er(i,a,9),blink:-1,order:er(i,a,5)})}let d=u.length,f=[...this.stacks],p=yield*this.findStacks(e);for(let e of p)f.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<.8)||f.push(e);this.foundStacks=f.length;let m=this.stackMiddle?yield*this.findColourBreaks(f,e):[];this.middleLights=0;for(let e=0;e<f.length;e++){let t=f[e];for(let n of[-1,1])u.push({x:t.x+n*t.diameter*.5,y:t.y+.03,z:t.z,nx:0,nz:0,color:[1,.05,.03],power:this.stackLight,blink:er(e,0,4),order:0});let n=m[e];if(n){for(let r of[-1,1])u.push({x:t.x+r*(n.radius+.03),y:n.y,z:t.z,nx:0,nz:0,color:[1,.05,.03],power:this.stackLight,blink:er(e,0,4),order:0});this.middleLights+=2}}let h=new Float32Array(u.length*3),g=new Float32Array(u.length*3),_=new Float32Array(u.length*3);u.forEach((e,t)=>{h.set([e.x,e.y,e.z],t*3),g.set([e.color[0]*e.power,e.color[1]*e.power,e.color[2]*e.power],t*3),_.set([this.lampSize*(e.blink>=0?1.4:1),e.blink,e.order],t*3)});let v=new H;if(v.setAttribute(`position`,new Te(h,3)),v.setAttribute(`lampColor`,new Te(g,3)),v.setAttribute(`lampData`,new Te(_,3)),this.lamps?(this.lamps.geometry.dispose(),this.lamps.geometry=v):(this.lamps=new ce(v,new G({name:`TimeOfDayLamps`,uniforms:this.lampUniforms,vertexShader:`
attribute vec3 lampColor;
attribute vec3 lampData;      // size, place in the blinking (-1 = steady), order of switching on
uniform float lampScale;
uniform float lampTime;
uniform float lampOn;
uniform float lampGlow;
uniform float lampFog;
varying vec3 vLamp;
void main() {
    vec4 mv = modelViewMatrix * vec4( position, 1.0 );
    gl_Position = projectionMatrix * mv;
    float dist = max( - mv.z, 0.01 );
    // never smaller than two pixels (it would flicker): fainter instead
    float size = lampData.x * lampScale / dist;
    float shown = max( size, 2.0 );
    gl_PointSize = shown;
    // the lamps do not all come on at the same moment
    float on = smoothstep( lampData.z * 0.7, lampData.z * 0.7 + 0.15, lampOn );
    if ( lampData.y >= 0.0 ) on *= 0.25 + 0.75 * smoothstep( 0.0, 0.2, sin( lampTime * 2.2 + lampData.y * 6.2832 ) );
    float haze = exp( - lampFog * lampFog * dist * dist );
    vLamp = lampColor * ( lampGlow * on * haze * size * size / ( shown * shown ) );
}`,fragmentShader:`
varying vec3 vLamp;
void main() {
    float d = length( gl_PointCoord - 0.5 ) * 2.0;
    float a = max( 1.0 - d, 0.0 );
    gl_FragColor = vec4( vLamp * a * a, 1.0 );
}`,transparent:!0,depthWrite:!1,fog:!1,blending:2})),this.lamps.name=`TimeOfDayLamps`,this.lamps.frustumCulled=!1,this.lamps.renderOrder=10,this.lamps.raycast=()=>{},this.lamps.visible=!1,this.context.scene.add(this.lamps)),!d)return;let y=1/0,b=-1/0,x=1/0,S=-1/0;for(let e=0;e<d;e++)y=Math.min(y,u[e].x),b=Math.max(b,u[e].x),x=Math.min(x,u[e].z),S=Math.max(S,u[e].z);let C=Math.max(.05,this.lampReach),w=Math.max(b-y,S-x)+C*8,E=(y+b)/2-w/2,D=(x+S)/2+w/2,O=Math.max(64,Math.min(768,Math.ceil(w/.12))),k=w/O,A=new Float32Array(O*O*3),j=new Float32Array(O*O),N=new Float32Array(O*O),P=Math.ceil(C*3.5/k);for(let e=0;e<d;e++){let t=u[e],n=(t.x+t.nx*.2-E)/k,r=(D-(t.z+t.nz*.2))/k,i=Math.max(0,Math.floor(n-P)),a=Math.min(O-1,Math.ceil(n+P)),o=Math.max(0,Math.floor(r-P)),s=Math.min(O-1,Math.ceil(r+P));for(let e=o;e<=s;e++)for(let o=i;o<=a;o++){let i=Math.hypot(o+.5-n,e+.5-r)*k/C;if(i>3.5)continue;let a=1/(1+i*i),s=t.power*a*a*(1-i/3.5),c=e*O+o;A[c*3]+=t.color[0]*s,A[c*3+1]+=t.color[1]*s,A[c*3+2]+=t.color[2]*s,j[c]+=s,N[c]+=t.y*s}}let F=new Uint16Array(O*O*4);for(let e=0;e<O*O;e++)F[e*4]=T.toHalfFloat(A[e*3]),F[e*4+1]=T.toHalfFloat(A[e*3+1]),F[e*4+2]=T.toHalfFloat(A[e*3+2]),F[e*4+3]=T.toHalfFloat(j[e]>1e-5?N[e]/j[e]-n:(r-n)/2);this.uniforms.todLampMap.value?.dispose(),this.uniforms.todLampMap.value=tr(F,O),this.uniforms.todLampRect.value.set(E,D,1/w,n)}foundStacks=0;lights=0;*findStacks(e){if(!(this.stackRise>0))return[];let t=.15,n=65536,r=32768,i=new Map,a=new M;for(let o of e){let e=o.geometry.attributes.position;for(let s=0;s<e.count;s++){s%8192==0&&(yield),a.fromBufferAttribute(e,s).applyMatrix4(o.matrixWorld);let c=(Math.floor(a.x/t)+r)*n+(Math.floor(a.z/t)+r),l=i.get(c);(l===void 0||a.y>l)&&i.set(c,a.y)}}let o=this.lampHeights[0]+this.stackRise,s=[],c=0;for(let[e,a]of i){if(++c%4096==0&&(yield),a<o)continue;let l=Math.floor(e/n),u=e%n,d=-1/0,f=!1,p=0,m=0,h=0;for(let e=-10;e<=10&&!f;e++)for(let t=-10;t<=10;t++){let r=i.get((l+e)*n+(u+t));if(r!==void 0){if(Math.hypot(e,t)>=6.5)d=Math.max(d,r);else if(r>a+1e-4){f=!0;break}else r>a-.12&&(p+=e,m+=t,h++)}}if(f||a-d<this.stackAbove)continue;let g=(l-r+.5+p/h)*t,_=(u-r+.5+m/h)*t;if(s.some(e=>Math.hypot(e.x-g,e.z-_)<.9))continue;let v=0;for(let e=-6;e<=6;e++)for(let o=-6;o<=6;o++){let s=i.get((l+e)*n+(u+o));s!==void 0&&s>a-.12&&(v=Math.max(v,Math.hypot((l+e-r+.5)*t-g,(u+o-r+.5)*t-_)))}s.push({x:g,y:a,z:_,diameter:Math.max(.3,Math.min(1.6,2*v+t))})}return s}middleLights=0;*findColourBreaks(e,t){let n=e.map(()=>[]),r=new Map,i=(e,t)=>(Math.floor(e/2)+4096)*8192+(Math.floor(t/2)+4096);e.forEach((e,t)=>{for(let n of[-1,0,1])for(let a of[-1,0,1]){let o=i(e.x+n*2,e.z+a*2);r.has(o)||r.set(o,[]);let s=r.get(o);s.includes(t)||s.push(t)}});let a=new M,o=new M,s=new M;for(let c of t){let t=c.geometry,l=t.attributes.position,u=t.attributes.uv;if(!u)continue;let d=[].concat(c.material),f=t.index,p=f?f.count:l.count,m=t.groups.length?t.groups:[{start:0,count:p,materialIndex:0}];for(let t of m){let p=d[t.materialIndex??0]?.map;if(p&&p.image?.width)for(let d=t.start;d<t.start+t.count;d+=3){(d-t.start)%6e3==0&&(yield);let m=f?f.getX(d):d,h=f?f.getX(d+1):d+1,g=f?f.getX(d+2):d+2;a.fromBufferAttribute(l,m).applyMatrix4(c.matrixWorld);let _=r.get(i(a.x,a.z));if(!_)continue;o.fromBufferAttribute(l,h).applyMatrix4(c.matrixWorld),s.fromBufferAttribute(l,g).applyMatrix4(c.matrixWorld);let v=(a.x+o.x+s.x)/3,y=(a.y+o.y+s.y)/3,b=(a.z+o.z+s.z)/3;for(let t of _){let r=e[t];Math.hypot(v-r.x,b-r.z)>r.diameter*.5+.4||y>r.y+.2||y<r.y-8-1||n[t].push({a:a.clone(),b:o.clone(),c:s.clone(),ua:new j(u.getX(m),u.getY(m)),ub:new j(u.getX(h),u.getY(h)),uc:new j(u.getX(g),u.getY(g)),map:p})}}}}let c=new Map,l=this.context.renderer,u=e=>{if(c.has(e))return c.get(e);let t=null;try{let n=e.image,r=Math.min(1024,n.width),i=Math.max(1,Math.round(r*n.height/n.width)),a=new L(r,i,{type:x,format:P,depthBuffer:!1}),o=e.colorSpace===U,s=new V(new Ae(2,2),new G({uniforms:{map:{value:e}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv;
                        void main() {
                            vec3 c = texture2D( map, vec2( vUv.x, ${e.flipY?`vUv.y`:`1.0 - vUv.y`} ) ).rgb;
                            ${o?`c = pow( c, vec3( 1.0 / 2.2 ) );`:``}
                            gl_FragColor = vec4( c, 1.0 );
                        }`,depthTest:!1,depthWrite:!1}));s.frustumCulled=!1;let c=new De;c.add(s);let u=l.getRenderTarget(),d=l.xr.enabled;l.xr.enabled=!1,l.setRenderTarget(a),l.render(c,new be(-1,1,1,-1,0,1));let f=new Uint8Array(r*i*4);l.readRenderTargetPixels(a,0,0,r,i,f),l.setRenderTarget(u),l.xr.enabled=d;let p=new Uint8Array(f.length),m=r*4;for(let e=0;e<i;e++)p.set(f.subarray((i-1-e)*m,(i-e)*m),e*m);t={data:p,w:r,h:i},a.dispose(),s.geometry.dispose(),s.material.dispose()}catch(e){console.warn(`[TimeOfDay] could not read a chimney texture`,e),t=null}return c.set(e,t),t},d=new we,f=new M,p=new M,m=new j,h=new M,g=new M,_=new M,v=[[1,0],[-1,0],[0,1],[0,-1]],y=(e,t)=>{let r=n[t];if(!r.length)return null;let i=t=>{let n=0,i=0,a=0;for(let[o,s]of v){d.origin.set(e.x+o*3,t,e.z+s*3),d.direction.set(-o,0,-s);let c=1/0,l=null;for(let e of r)if(d.intersectTriangle(e.a,e.b,e.c,!1,f)){let t=f.distanceTo(d.origin);t<c&&(c=t,l=e)}if(!l)continue;d.at(c,f),h.subVectors(l.b,l.a),g.subVectors(l.c,l.a),_.subVectors(f,l.a);let v=h.dot(h),y=h.dot(g),b=g.dot(g),x=_.dot(h),S=_.dot(g),C=v*b-y*y;if(Math.abs(C)<1e-12)continue;p.y=(b*x-y*S)/C,p.z=(v*S-y*x)/C,p.x=1-p.y-p.z,m.set(0,0).addScaledVector(l.ua,p.x).addScaledVector(l.ub,p.y).addScaledVector(l.uc,p.z),l.map.updateMatrix(),l.map.transformUv(m);let w=u(l.map);if(!w)continue;let T=Math.min(w.w-1,Math.max(0,Math.floor(m.x*w.w))),E=(Math.min(w.h-1,Math.max(0,Math.floor(m.y*w.h)))*w.w+T)*4,D=w.data[E],O=w.data[E+1],k=w.data[E+2],A=Math.max(D,O,k);A>150&&(A-Math.min(D,O,k))/A<.18?n++:i++,a=Math.max(a,Math.hypot(f.x-e.x,f.z-e.z))}return{v:n+i===0?-1:+(n>=i),radius:a}},a=0,o=0,s=0,c=0;for(let t=e.y-.1;t>e.y-8;t-=.05){let e=i(t);if(e.v===1)a++,o=0;else if(e.v===0&&a>=6){if(o===0&&(s=t,c=e.radius),++o>=4)return{y:s+.025,radius:Math.max(.1,c)}}else{if(e.v===-1&&a>=6)break;o=0,e.v===0&&(a=0)}}return null},b=[];for(let t=0;t<e.length;t++)yield,b.push(y(e[t],t));return b}get lampCount(){return this.lamps?.geometry.attributes.position.count??0}makeSlider(){let e=document.createElement(`div`);e.style.cssText=Gn+`left:14px;`;let t=document.createElement(`input`);t.type=`range`,t.min=`0`,t.max=`1000`,t.step=`1`,t.value=String(Math.round(this.value*1e3)),t.setAttribute(`aria-label`,`시간대`),qn(t,`#f0962e`);let n=document.createElement(`div`);n.style.cssText=`display:flex;justify-content:space-between;letter-spacing:0.02em;`;let r=[[`낮`,0],[`해질녘`,Zn],[`밤`,1]];for(let[e,i]of r){let r=document.createElement(`span`);r.textContent=e,r.style.cursor=`pointer`,r.addEventListener(`click`,()=>{this.value=i,t.value=String(Math.round(i*1e3)),Jn(t)}),n.appendChild(r)}t.addEventListener(`input`,()=>{this.value=Number(t.value)/1e3}),t.addEventListener(`change`,()=>t.blur()),Yn(e),e.append(t,n),document.body.appendChild(e),this.panel=e,this.input=t}};function er(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function tr(e,t){let n=new v(e,t,t,P,ue);return n.name=`TimeOfDayLamps`,n.wrapS=n.wrapT=S,n.magFilter=n.minFilter=E,n.generateMipmaps=!1,n.colorSpace=``,n.needsUpdate=!0,n}var nr=4,rr=8;function ir(e,t,n){let r=e*.6180339887+t;return r-Math.floor(r)<n}var ar=class extends u{bridges=[];mesh=/^LandSub$/;time=null;waterLevel=-7.6;lampSpacing=2.2;lampHeight=.55;lampColor=new N(1,.78,.5);lampGlow=3;lampSize=.4;lampShare=.3;roadPool=.9;poolSize=.9;towerColor=new N(.72,.84,1);towerWash=.55;beaconColor=new N(1,.06,.03);beaconGlow=5;reflection=.2;found={lamps:0,towers:0,decks:[]};points=null;mirror=null;placed=!1;nextTry=0;size=new j;pointUniforms={blScale:{value:700},blTime:{value:0},blOn:{value:0},blWater:{value:-7.6},blReflect:{value:0},blViewH:{value:600}};meshUniforms={blDeckA:{value:Array.from({length:nr},()=>new F)},blDeckB:{value:Array.from({length:nr},()=>new F)},blTower:{value:Array.from({length:rr},()=>new F)},blTowerSize:{value:Array.from({length:rr},()=>0)},blLamp:{value:new F},blPool:{value:new j},blWash:{value:new M},blCounts:{value:new j}};onDestroy(){this.points?.removeFromParent(),this.mirror?.removeFromParent()}update(){let e=this.context.time.time;!this.placed&&e>this.nextTry&&(this.nextTry=e+2,this.place());let t=this.time?.lights??0,n=this.pointUniforms,r=this.meshUniforms;n.blOn.value=t,n.blTime.value=e,n.blWater.value=this.waterLevel,n.blReflect.value=this.reflection;let i=this.context.mainCamera;n.blViewH.value=this.context.renderer.getDrawingBufferSize(this.size).y,i&&(n.blScale.value=this.size.y/(2*Math.tan((i.fov??45)*Math.PI/360))),this.points&&(this.points.visible=t>.001),this.mirror&&(this.mirror.visible=t>.001&&this.reflection>0),r.blLamp.value.set(this.lampColor.r*this.roadPool*t,this.lampColor.g*this.roadPool*t,this.lampColor.b*this.roadPool*t,this.lampSpacing),r.blPool.value.set(Math.max(.05,this.poolSize),this.lampShare),r.blWash.value.set(this.towerColor.r,this.towerColor.g,this.towerColor.b).multiplyScalar(this.towerWash*t)}place(){let e=null;if(this.context.scene.traverse(t=>{!e&&t.isMesh&&this.mesh.test(t.name)&&(e=t)}),!e||!this.bridges.length)return;let t=e;if(!t.geometry?.attributes.position)return;this.placed=!0,t.updateMatrixWorld(!0);let n=t.geometry.attributes.position,r=t.geometry.index,i=r?r.count:n.count,a=new Float32Array(i*3),o=new M;for(let e=0;e<i;e++)o.fromBufferAttribute(n,r?r.getX(e):e).applyMatrix4(t.matrixWorld),a.set([o.x,o.y,o.z],e*3);let s=[],c=this.meshUniforms,l=0;this.found={lamps:0,towers:0,decks:[]},this.bridges.slice(0,nr).forEach((e,t)=>{let n=e.towers.map(([e,t])=>this.towerTop(a,e,t)),r=n[0],i=n[n.length-1],o=Math.hypot(i.x-r.x,i.z-r.z)||1,u=(i.x-r.x)/o,d=(i.z-r.z)/o,f=(e,t)=>[(e-r.x)*u+(t-r.z)*d,-(e-r.x)*d+(t-r.z)*u],p=[];for(let e=0;e+8<a.length;e+=9){let t=a[e],n=a[e+1],i=a[e+2],o=a[e+3],s=a[e+4],c=a[e+5],l=a[e+6],u=a[e+7],d=a[e+8],m=(s-n)*(d-i)-(c-i)*(u-n),h=(c-i)*(l-t)-(o-t)*(d-i),g=(o-t)*(u-n)-(s-n)*(l-t),_=Math.hypot(m,h,g);if(_<1e-8||Math.abs(h)<.85*_||Math.max(n,s,u)<this.waterLevel+1.2||Math.max(n,s,u)>r.y-3)continue;let[v,y]=f(t,i),[b,x]=f(o,c),[S,C]=f(l,d);Math.max(y,x,C)<-9||Math.min(y,x,C)>9||p.push([v,y,n,b,x,s,S,C,u])}let m=(e,t)=>{let n=-1/0;for(let r of p){let i=(r[4]-r[7])*(r[0]-r[6])+(r[6]-r[3])*(r[1]-r[7]);if(Math.abs(i)<1e-9)continue;let a=((r[4]-r[7])*(e-r[6])+(r[6]-r[3])*(t-r[7]))/i,o=((r[7]-r[1])*(e-r[6])+(r[0]-r[6])*(t-r[7]))/i,s=1-a-o;if(a<-1e-4||o<-1e-4||s<-1e-4)continue;let c=a*r[2]+o*r[5]+s*r[8];c>this.waterLevel+1.2&&(n=Math.max(n,c))}return n},h=e=>{let t=.2,n=1/0,r=-1/0,i=1/0,a=[];for(let n=-8;n<=8.000001;n+=t)a.push(m(e,n)>-1/0);for(let e=0;e<a.length;e++)a[e]&&Math.abs(e-40)<Math.abs(i-40)&&(i=e);if(!isFinite(i))return null;let o=i,s=i;for(;o>0&&a[o-1];)o--;for(;s<a.length-1&&a[s+1];)s++;return o===0||s===a.length-1?null:(n=-8+o*t,r=-8+s*t,{lo:n,hi:r})},g=Math.max(.5,this.lampSpacing),_=o/2,v=[];for(let e of[-1,1]){let t=0;for(let n=e>0?0:1;n<400;n++){let r=_+e*n*g,i=h(r);if(i)t=0,v.push({t:r,...i});else if(++t>1)break}}if(!v.length)return;v.sort((e,t)=>e.t-t.t);let y=v[0].t,b=v[v.length-1].t,x=v.reduce((e,t)=>e+(t.hi-t.lo)/2,0)/v.length,S=n.map(e=>f(e.x,e.z)[0]);for(let e of v){if(S.some(t=>Math.abs(t-e.t)<.8))continue;let t=Math.round((e.t-_)/g);for(let[n,i]of[[e.lo+.15,0],[e.hi-.15,.5]]){if(!ir(t,i,this.lampShare))continue;let a=m(e.t,n);a>-1/0&&s.push({x:r.x+u*e.t-d*n,y:a+this.lampHeight,z:r.z+d*e.t+u*n,color:[this.lampColor.r,this.lampColor.g,this.lampColor.b],size:this.lampSize,blink:-1})}}c.blDeckA.value[t].set(r.x,r.z,u,d),c.blDeckB.value[t].set(y-g/2,b+g/2,x,_),this.found.decks.push({from:+y.toFixed(1),to:+b.toFixed(1),width:+(x*2).toFixed(2)});for(let e=0;e<n.length&&l<rr;e++){let r=n[e],i=m(S[e],0),a=i>-1/0?i:this.waterLevel+3;c.blTower.value[l].set(r.x,r.z,a,r.y),c.blTowerSize.value[l]=Math.max(1.5,x*1.6),l++,s.push({x:r.x,y:r.y+.15,z:r.z,color:[this.beaconColor.r*this.beaconGlow/this.lampGlow,this.beaconColor.g*this.beaconGlow/this.lampGlow,this.beaconColor.b*this.beaconGlow/this.lampGlow],size:this.lampSize*1.2,blink:(e*.37+t*.21)%1})}}),c.blCounts.value.set(this.found.decks.length,l),this.found.lamps=s.length,this.found.towers=l,this.patchMaterials(t),this.makePoints(s)}towerTop(e,t,n){let r=-1/0;for(let i=0;i<e.length;i+=3)Math.hypot(e[i]-t,e[i+2]-n)<5&&e[i+1]>r&&(r=e[i+1]);let i=0,a=0,o=0;for(let s=0;s<e.length;s+=3)Math.hypot(e[s]-t,e[s+2]-n)<5&&e[s+1]>r-.5&&(i+=e[s],a+=e[s+2],o++);return o?{x:i/o,y:r,z:a/o}:{x:t,y:0,z:n}}patchMaterials(e){let t=this.meshUniforms;for(let n of Array.isArray(e.material)?e.material:[e.material]){if(!n||!n.isMeshStandardMaterial||n.__bridgeLights)continue;n.__bridgeLights=!0;let e=n.onBeforeCompile;n.onBeforeCompile=(r,i)=>{e?.call(n,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBlWorld;
varying vec3 vBlNormal;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vBlWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
vBlNormal = normalize( mat3( modelMatrix ) * objectNormal );`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBlWorld;
varying vec3 vBlNormal;
uniform vec4 blDeckA[ ${nr} ];
uniform vec4 blDeckB[ ${nr} ];
uniform vec4 blTower[ ${rr} ];
uniform float blTowerSize[ ${rr} ];
uniform vec4 blLamp;
uniform vec2 blPool;      // pool size, share of the lamp places that have a lamp
uniform vec3 blWash;
uniform vec2 blCounts;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
    vec3 blLight = vec3( 0.0 );
    // pools of the street lamps on the road (the lamps stand at the edges, one every blLamp.w along)
    if ( blLamp.r + blLamp.g + blLamp.b > 0.0 && vBlNormal.y > 0.6 ) {
        for ( int i = 0; i < ${nr}; i++ ) {
            if ( float( i ) >= blCounts.x ) break;
            vec2 r = vBlWorld.xz - blDeckA[ i ].xy;
            float t = dot( r, blDeckA[ i ].zw ), s = - r.x * blDeckA[ i ].w + r.y * blDeckA[ i ].z;
            if ( t < blDeckB[ i ].x || t > blDeckB[ i ].y || abs( s ) > blDeckB[ i ].z + 0.4 ) continue;
            float dt = t - blDeckB[ i ].w;
            float cell = floor( dt / blLamp.w + 0.5 );
            dt -= blLamp.w * cell;
            // only where there is a lamp (the same choice as keepLamp in the script)
            if ( fract( cell * 0.6180339887 + ( s > 0.0 ? 0.5 : 0.0 ) ) >= blPool.y ) continue;
            float edge = blDeckB[ i ].z - abs( s );
            float d2 = ( dt * dt + edge * edge ) / ( blPool.x * blPool.x );
            blLight += blLamp.rgb * ( 0.15 + exp( - d2 * 1.5 ) );
        }
    }
    // the towers, lit from below: strongest near the deck, fading upward, a little light again at the top
    if ( blWash.r + blWash.g + blWash.b > 0.0 ) {
        for ( int i = 0; i < ${rr}; i++ ) {
            if ( float( i ) >= blCounts.y ) break;
            vec4 tw = blTower[ i ];
            float d = length( vBlWorld.xz - tw.xy );
            float r = blTowerSize[ i ];
            if ( d > r || vBlWorld.y < tw.z - 0.3 ) continue;
            float h = clamp( ( vBlWorld.y - tw.z ) / max( 0.5, tw.w - tw.z ), 0.0, 1.0 );
            float side = 1.0 - smoothstep( r * 0.55, r, d );
            float up = 1.0 - abs( vBlNormal.y ) * 0.6;
            blLight += blWash * side * up * ( 0.3 + 0.7 * exp( - h * 2.2 ) + 0.35 * smoothstep( 0.85, 1.0, h ) );
        }
    }
    totalEmissiveRadiance += blLight * diffuseColor.rgb;
}`)};let r=n.customProgramCacheKey.bind(n);n.customProgramCacheKey=()=>r()+`|bridge2`,n.needsUpdate=!0}}makePoints(e){let t=new Float32Array(e.length*3),n=new Float32Array(e.length*3),r=new Float32Array(e.length*3);e.forEach((e,i)=>{t.set([e.x,e.y,e.z],i*3),n.set([e.color[0]*this.lampGlow,e.color[1]*this.lampGlow,e.color[2]*this.lampGlow],i*3),r.set([e.size,e.blink,i*.6180339%1],i*3)});let i=new H;i.setAttribute(`position`,new Te(t,3)),i.setAttribute(`blColor`,new Te(n,3)),i.setAttribute(`blData`,new Te(r,3));let a=e=>{let t=new ce(i,new G({name:e?`BridgeLightsMirror`:`BridgeLights`,uniforms:this.pointUniforms,defines:e?{BL_MIRROR:``}:{},vertexShader:`
attribute vec3 blColor;
attribute vec3 blData;      // size, place in the blinking (-1 = steady), random
uniform float blScale;
uniform float blTime;
uniform float blOn;
uniform float blWater;
uniform float blReflect;
uniform float blViewH;
varying vec3 vColor;
varying float vSeed;
varying float vWidth;
varying vec2 vDepth;
varying float vStart;
varying float vLen;      // length of the reflection on screen (pixels)
void main() {
    vec4 mv = modelViewMatrix * vec4( position, 1.0 );
    float dist = max( - mv.z, 0.01 );
    float size = blData.x * blScale / dist;
    float on = smoothstep( blData.z * 0.5, blData.z * 0.5 + 0.2, blOn );
    if ( blData.y >= 0.0 ) on *= 0.15 + 0.85 * smoothstep( 0.55, 0.75, fract( blTime * 0.5 + blData.y ) );
    vSeed = blData.z;
    vWidth = 0.0;
    vDepth = vec2( 0.0 );
    vStart = 0.2;
    vLen = 1.0;
    #ifdef BL_MIRROR
        // the reflection: a soft column on the water that starts at the water line under the lamp and runs down
        // the picture (towards the eye), fading out. Its top is the water under the lamp (that also gives the
        // depth, a little nearer, so the water does not hide it but what stands in front does). It covers a stretch
        // of water from under the lamp towards the eye, longer for higher lamps; its length on the screen is that
        // stretch seen from here (short when looked at from low and near, it lies flat on the water).
        vec3 lamp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;
        vec3 under = vec3( lamp.x, blWater, lamp.z );
        vec2 toEye = cameraPosition.xz - under.xz;
        float across0 = max( length( toEye ), 1e-3 );
        float reach = min( min( lamp.y - blWater, 6.0 ) * ( 2.2 + 0.8 * fract( blData.z * 7.31 ) ), across0 * 0.85 );
        vec4 mw = viewMatrix * vec4( under, 1.0 );
        vec4 ct = projectionMatrix * mw;
        vec4 ce = projectionMatrix * viewMatrix * vec4( under + vec3( toEye.x, 0.0, toEye.y ) / across0 * reach, 1.0 );
        float wdist = max( - mw.z, 0.01 );
        // (the stretch seen from here came out too flat from afar: the length is taken as if it stood upright)
        float lengthPx = min( lamp.y - blWater, 6.0 ) * ( 2.2 + 0.8 * fract( blData.z * 7.31 ) ) * blScale / wdist;
        float shown = clamp( lengthPx, 4.0, 900.0 );
        vStart = min( 0.2, 10.0 / shown );     // the soft start under the lamp: a few pixels
        float widthPx = max( 5.0, blData.x * blScale / wdist * 3.6 );
        gl_Position = projectionMatrix * mw;
        vec2 top = gl_Position.xy / gl_Position.w;
        // the point is drawn around its centre: move it down by half its size so that its top is the water line
        gl_Position.y -= shown / blViewH * gl_Position.w;
        // each pixel of the column gets the depth of the water it lies on (depth is linear on the screen for a
        // plane), from the place under the lamp to the place on the water at the bottom end of the column; both
        // pulled 1 % towards the eye (that keeps them at the same place on the screen) so the water does not hide it
        vec3 ray = vec3( top.x / projectionMatrix[ 0 ][ 0 ], ( top.y - 2.0 * shown / blViewH ) / projectionMatrix[ 1 ][ 1 ], - 1.0 );
        vec3 rayWorld = transpose( mat3( viewMatrix ) ) * ray;
        vec4 nearTop = projectionMatrix * vec4( mw.xyz * 0.99, 1.0 );
        float depthTop = nearTop.z / nearTop.w, depthEnd = depthTop;
        if ( rayWorld.y < -1e-5 ) {
            vec3 end = cameraPosition + rayWorld * ( ( blWater - cameraPosition.y ) / rayWorld.y );
            vec4 nearEnd = projectionMatrix * vec4( ( viewMatrix * vec4( end, 1.0 ) ).xyz * 0.99, 1.0 );
            depthEnd = nearEnd.z / nearEnd.w;
        }
        vDepth = vec2( depthTop, depthEnd );
        vLen = shown;
        gl_PointSize = shown;
        vWidth = min( 0.5, widthPx / shown );
        vColor = blColor * on * blReflect * min( 1.0, size * size / 4.0 ) * ( blData.y >= 0.0 ? 0.35 : 1.0 );   // the red tower lights: fainter
    #else
        gl_Position = projectionMatrix * mv;
        float shown = clamp( size, 2.0, 48.0 );
        gl_PointSize = shown;
        float fade = size < 2.0 ? size * size / 4.0 : 1.0;      // never smaller than two pixels (it would flicker): fainter instead
        vColor = blColor * on * fade;
    #endif
}`,fragmentShader:`
uniform float blTime;
varying vec3 vColor;
varying float vSeed;
varying float vWidth;
varying vec2 vDepth;
varying float vStart;
varying float vLen;      // length of the reflection on screen (pixels)
// smooth 1D value noise, 0..1
float blHash( float n ) { return fract( sin( n * 127.1 ) * 43758.5453 ); }
float blNoise( float x ) {
    float i = floor( x ), f = fract( x );
    return mix( blHash( i ), blHash( i + 1.0 ), f * f * ( 3.0 - 2.0 * f ) );
}
void main() {
    vec2 q = gl_PointCoord - 0.5;
    #ifdef BL_MIRROR
        // y: 0 at the water line under the lamp, 1 at the far end towards the eye
        float y = clamp( gl_PointCoord.y, 0.0, 1.0 );     // (a hair outside 0..1 happens; pow of a negative would be NaN and blacken the picture through the bloom)
        gl_FragDepth = clamp( mix( vDepth.x, vDepth.y, y ) * 0.5 + 0.5, 0.0, 1.0 );
        // the waves: the reflection breaks into short bright dashes, one per ripple, each pushed sideways
        // by the slope of its ripple; nearer the eye (further down) the ripples look bigger, the dashes
        // wander further and more gaps open between them. All of it moves slowly with the waves.
        float yPx = y * vLen;
        float rip = yPx / ( 2.0 + 3.5 * y );                       // ripple number along the reflection
        float t = blTime;
        float sway = blNoise( rip * 0.35 + t * 0.5 + vSeed * 17.0 ) * 0.45 + blNoise( rip * 2.9 - t * 1.3 + vSeed * 5.0 ) * 0.55;
        float w = max( 1e-3, vWidth * ( 0.45 + 0.3 * y ) * ( 0.7 + 0.6 * blNoise( rip * 1.7 + t * 0.5 + vSeed * 3.0 ) ) );
        float reach = min( vWidth * ( 0.3 + 1.1 * y ), max( 0.5 - w, 0.0 ) );   // how far a dash may wander (stays inside the sprite)
        float dx = q.x - ( sway * 2.0 - 1.0 ) * reach;
        float across = exp( - dx * dx / ( w * w ) * 3.0 );
        // dash or gap: each ripple faces the lamp or not; fewer face it further down
        float face = blNoise( rip * 1.3 - t * 1.4 + vSeed * 29.0 );
        float dash = smoothstep( 0.12 + 0.3 * y, 0.32 + 0.3 * y, face );
        // inside a ripple: brightest at its crest, soft edges
        float crest = 0.55 + 0.45 * sin( fract( rip ) * 6.2832 );
        // soft start under the lamp (a solid glow there), then fading away downwards
        float along = smoothstep( 0.0, vStart, y ) * exp( - y * 2.2 ) * pow( max( 1.0 - y, 0.0 ), 1.2 );
        float near = 1.0 - smoothstep( 0.0, 0.12, y );                 // right under the lamp the water is not broken up yet
        float shimmer = mix( dash * crest * 1.5, 1.0, near );
        gl_FragColor = vec4( vColor * ( across * along * shimmer ), 1.0 );
    #else
        float d = length( q ) * 2.0;
        float a = max( 1.0 - d, 0.0 );
        gl_FragColor = vec4( vColor * ( a * a + 2.0 * pow( a, 8.0 ) ), 1.0 );
    #endif
}`,transparent:!0,depthWrite:!1,fog:!1,blending:2}));return t.name=e?`BridgeLightsMirror`:`BridgeLights`,t.frustumCulled=!1,t.renderOrder=10,t.raycast=()=>{},t.visible=!1,this.context.scene.add(t),t};this.points?.removeFromParent(),this.mirror?.removeFromParent(),this.points=a(!1),this.mirror=a(!0)}},or=class extends Qe{get typeName(){return`ContactShadows`}order=Ze.SSAO+1;length=.2;thickness=.12;strength=.4;on=!0;_effect;sun=new M;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`ContactShadows`,sr,{attributes:e.EffectAttribute.DEPTH,blendFunction:e.BlendFunction.NORMAL,defines:new Map([[`CS_STEPS`,`24`]]),uniforms:new Map([[`csProjection`,new J(new z)],[`csProjectionInverse`,new J(new z)],[`csSun`,new J(new M(0,1,0))],[`csParams`,new J(new F(.2,.12,0,0))]])}),this._effect}updateView(e,t){if(!this._effect)return;let n=this._effect.uniforms;n.get(`csProjection`).value.copy(e.projectionMatrix),n.get(`csProjectionInverse`).value.copy(e.projectionMatrixInverse),n.get(`csSun`).value.copy(this.sun.copy(t).transformDirection(e.matrixWorldInverse));let r=e.isPerspectiveCamera;n.get(`csParams`).value.set(this.length,this.thickness,this.on&&r?this.strength:0,0)}},sr=`
uniform mat4 csProjection;
uniform mat4 csProjectionInverse;
uniform vec3 csSun;     // view space, towards the sun
uniform vec4 csParams;  // length, thickness, strength, -

vec3 csViewPos( const in vec2 uv ) {
    float depth = readDepth( uv );
    float viewZ = getViewZ( depth );
    float clipW = csProjection[ 2 ][ 3 ] * viewZ + csProjection[ 3 ][ 3 ];
    vec4 clip = vec4( ( vec3( uv, depth ) - 0.5 ) * 2.0, 1.0 ) * clipW;
    return ( csProjectionInverse * clip ).xyz;
}

float csNoise( const in vec2 p ) {
    return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) );
}

void mainImage( const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor ) {
    outputColor = inputColor;
    if ( csParams.z <= 0.0 || depth >= 0.99999 ) return; // off, or sky

    vec3 P = csViewPos( uv );
    float dist = - P.z;
    // size of one pixel at this distance; too far away to show a shadow this short
    float px = dist * 2.0 / ( csProjection[ 1 ][ 1 ] * resolution.y );
    float len = csParams.x;
    if ( len < px * 3.0 ) return;

    // surface direction from the depth of the neighbours (the nearer neighbour on each axis, so edges stay clean)
    vec3 Pl = csViewPos( uv - vec2( texelSize.x, 0.0 ) ), Pr = csViewPos( uv + vec2( texelSize.x, 0.0 ) );
    vec3 Pd = csViewPos( uv - vec2( 0.0, texelSize.y ) ), Pu = csViewPos( uv + vec2( 0.0, texelSize.y ) );
    vec3 dx = abs( Pl.z - P.z ) < abs( Pr.z - P.z ) ? P - Pl : Pr - P;
    vec3 dy = abs( Pd.z - P.z ) < abs( Pu.z - P.z ) ? P - Pd : Pu - P;
    vec3 N = normalize( cross( dx, dy ) );
    float facing = dot( N, csSun );
    if ( facing <= 0.0 ) return; // faces away from the sun: already dark

    // walk towards the sun
    vec3 origin = P + N * px * 1.5;
    float jitter = csNoise( gl_FragCoord.xy );
    float hit = 0.0;
    for ( int i = 0; i < CS_STEPS; i ++ ) {
        float t = ( float( i ) + jitter ) / float( CS_STEPS );
        vec3 S = origin + csSun * ( t * len );
        vec4 c = csProjection * vec4( S, 1.0 );
        vec2 suv = c.xy / c.w * 0.5 + 0.5;
        if ( suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0 ) break;
        float inFront = getViewZ( readDepth( suv ) ) - S.z; // > 0: something on screen is in front of this point
        if ( inFront > px && inFront < csParams.y ) {
            hit = 1.0 - t * t * 0.5; // softer towards the end of the reach
            break;
        }
    }
    if ( hit <= 0.0 ) return;

    // not on top of what is already in shadow (baked ground shadows, the big sun shadow)
    float lum = dot( inputColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    float sunlit = smoothstep( 0.03, 0.15, lum );
    float fade = 1.0 - smoothstep( 0.5, 1.0, px * 3.0 / len ); // fades out with distance instead of popping
    float shadow = hit * csParams.z * smoothstep( 0.0, 0.2, facing ) * sunlit * fade;
    outputColor = vec4( inputColor.rgb * ( 1.0 - shadow ), inputColor.a );
}`;function cr(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function lr(e){let t=new Float32Array(65536);for(let n=0;n<t.length;n++)t[n]=e();let n=(e,n)=>t[(n&255)*256+(e&255)],r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=n(r,i),c=n(r+1,i),l=n(r,i+1),u=n(r+1,i+1);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o};return(e,t,n=4)=>{let i=0,a=.5,o=1,s=0;for(let c=0;c<n;c++)i+=a*r(e*o+c*17,t*o+c*31),s+=a,a*=.5,o*=2.03;return i/s}}var ur=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function dr(e,t){let n=lr(t),r=new Float32Array(262144),i=e=>{for(let t=0;t<512;t++)for(let n=0;n<512;n++)r[t*512+n]=Math.min(1,Math.max(0,e((n+.5)/512,(t+.5)/512)))},a=(e,t,n=.12)=>ur(0,n,e)*ur(0,n,1-e)*ur(0,n,t)*ur(0,n,1-t);if(e===0)return i((e,t)=>{let r=Math.exp(-(((e-.5-.06*(n(t*3,1)-.5))/.22)**2)),i=.6+.4*n(e*40,t*2.5,3),o=ur(.35,.75,n(e*3,t*6));return r*i*(.35+.65*o)*a(e,t,.2)}),{dark:r,tint:[.62,.6,.56]};if(e===1)return i((e,t)=>{let r=0;for(let i of[.32,.68]){let a=i+.02*Math.sin(t*7+i*9)+.01*(n(t*8,i*50)-.5);r+=Math.exp(-(((e-a)/.018)**2))}let i=ur(.3,.6,n(t*5,3.3));return r*i*(.7+.3*n(e*80,t*80,2))*a(e,t,.15)}),{dark:r,tint:[.42,.41,.4]};if(e===2){let e=[];for(let n=0;n<9;n++){let n=.2+.6*t(),r=.2+.6*t(),i=t()*Math.PI,a=.05+.18*t(),o=(t()-.5)*3,s=.004+.01*t();e.push([n,r,i,a,o,s,.5+.5*t()])}return i((t,r)=>{let i=0;for(let[n,a,o,s,c,l,u]of e){let e=t-n,d=r-a,f=Math.cos(o),p=Math.sin(o),m=e*f+d*p,h=-e*p+d*f-c*m*m;if(Math.abs(m)>s)continue;let g=1-(Math.abs(m)/s)**2;i+=u*g*Math.exp(-((h/(l*(.4+g)))**2))}return i*(.7+.3*n(t*60,r*60,2))*a(t,r)}),{dark:r,tint:[.12,.12,.12]}}if(e===3)return i((e,t)=>{let r=e-.5,i=t-.5,o=Math.atan2(i,r),s=.33+.07*(n(Math.cos(o)*2+3,Math.sin(o)*2+3)-.5)*2,c=Math.hypot(r,i);return(Math.exp(-(((c-s)/.012)**2))*(.5+.5*n(o*3,1))+ur(s,s-.08,c)*.25*n(e*6,t*6))*a(e,t)}),{dark:r,tint:[.7,.66,.58]};if(e===4||e===6){let t=e===4?3:5;return i((e,r)=>{let i=ur(.5,.15,Math.hypot(e-.5,r-.5));return ur(.35,.8,n(e*t,r*t,5))*i*(.6+.4*n(e*30,r*30,2))}),{dark:r,tint:[.58,.57,.55]}}if(e===5){let e=[];for(let n=0;n<14;n++)e.push([.18+.64*t(),.18+.64*t(),.008+.03*t()*t()]);return i((t,n)=>{let r=0;for(let[i,a,o]of e){let e=Math.hypot(t-i,n-a);r+=ur(o,o*.6,e)*.35+Math.exp(-(((e-o)/(o*.25))**2))*.6}return r*a(t,n)}),{dark:r,tint:[.5,.47,.42]}}return i((e,t)=>{let r=e-.5,i=t-.62,o=Math.hypot(r,i),s=Math.atan2(i,r);return Math.exp(-(((o-.3)/.07)**2))*ur(.2,1.2,-s+.2)*(.5+.5*n(o*60,s*3,3))*a(e,t)}),{dark:r,tint:[.55,.54,.52]}}function fr(e){let t=2048,n=new Uint8Array(t*1024*4);for(let r=0;r<8;r++){let{dark:i,tint:a}=dr(r,cr(e*101+r*7919)),o=r%4*512,s=Math.floor(r/4)*512;for(let e=0;e<512;e++)for(let r=0;r<512;r++){let c=i[e*512+r],l=((1023-(s+e))*t+o+r)*4;n[l]=Math.round(255*(1-c*(1-a[0]))),n[l+1]=Math.round(255*(1-c*(1-a[1]))),n[l+2]=Math.round(255*(1-c*(1-a[2]))),n[l+3]=255}}return n}function pr(e,t){let n=new v(new Uint8Array([255,255,255,255]),1,1,P);n.colorSpace=``,n.needsUpdate=!0;let r=e=>{let r=new v(e,2048,1024,P);r.colorSpace=``,r.minFilter=R,r.magFilter=E,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,t(r),n.dispose()};try{let t=new Worker(new URL(new URL(`DecalAtlasWorker-C69_Tu59.js`,import.meta.url).href,``+import.meta.url),{type:`module`});t.onmessage=e=>{r(new Uint8Array(e.data)),t.terminate()},t.onerror=()=>{t.terminate(),r(fr(e))},t.postMessage({seed:e})}catch{r(fr(e))}return n}function mr(e,t,n){let r=cr(t.seed??7),i=e=>(Array.isArray(e.material)?e.material:[e.material]).some(e=>e?.name===t.material),a=new M(0,-1,0),o=new M,s=(e,t)=>{o.set(e,.6,t);let r=n(o,a);return r&&i(r.object)?r.point.y:null},c=[],l=e=>{let t=Math.cos(e.rot),n=Math.sin(e.rot),r=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]],i=-1e9;for(let[a,o]of r){let r=e.x+a*e.w/2*.8*t-o*e.l/2*.8*n,c=e.z+a*e.w/2*.8*n+o*e.l/2*.8*t,l=s(r,c);if(l===null)return!1;i=Math.max(i,l)}return e.y=i,c.push(e),!0};if(t.cached)for(let[e,n,r,i,a,o,s,l]of t.cached)c.push({x:e,z:n,y:r,w:i,l:a,rot:o,cell:s,k:l});let[u,d,f,p]=t.aisle,[m,h,g,_]=t.room,v=(e,t,n)=>e+(t-e)*n,y=(u+f)/2,b=(e,t)=>{let n=0;for(let r=0;r<e*6&&n<e;r++)l(t())&&n++};if(!t.cached){if(t.lines)for(let e=d+1.2;e<p-1;e+=2.2+r()*.8)l({x:y+(r()-.5)*.25,z:e,w:1+r()*.3,l:2.6+r()*1.2,rot:(r()-.5)*.06,cell:0,k:.55+r()*.25});t.lines&&b(4,()=>({x:y+(r()-.5)*.7,z:v(d+1.5,p-1.5,r()),w:.55,l:2.2+r()*1.5,rot:(r()-.5)*.08,cell:1,k:.5+r()*.3})),t.lines&&b(9,()=>({x:v(u+.2,f-.2,r()),z:v(d,p,r()),w:.45,l:.45,rot:r()*6.28,cell:2,k:.55+r()*.4})),t.lines&&b(3,()=>({x:v(u+.4,f-.4,r()),z:v(d,p,r()),w:.9,l:.9,rot:r()*6.28,cell:7,k:.4+r()*.3})),b(t.lines?4:9,()=>{let e=.35+r()*.45;return{x:v(u+.3,f-.3,r()),z:v(d,p,r()),w:e,l:e*(.8+r()*.4),rot:r()*6.28,cell:3,k:.5+r()*.4}}),b(t.lines?4:7,()=>({x:v(u+.2,f-.2,r()),z:v(d,p,r()),w:.35,l:.35,rot:r()*6.28,cell:5,k:.5+r()*.4})),b(t.lines?8:16,()=>{let e=.8+r()*.9;return{x:v(u+.3,f-.3,r()),z:v(d,p,r()),w:e,l:e*(.7+r()*.6),rot:r()*6.28,cell:r()<.5?4:6,k:.35+r()*.35}}),b(26,()=>{let e=1.2+r()*1.8;return{x:v(m+1,g-1,r()),z:v(h+1,_-1,r()),w:e,l:e*(.7+r()*.6),rot:r()*6.28,cell:r()<.5?4:6,k:.25+r()*.3}}),b(10,()=>({x:v(m+1,g-1,r()),z:v(h+1,_-1,r()),w:.5,l:.5,rot:r()*6.28,cell:t.lines&&r()<.5?2:3,k:.4+r()*.4})),t.lines&&b(5,()=>({x:v(m+2,g-2,r()),z:v(h+2,_-2,r()),w:.55,l:3+r()*2,rot:r()*6.28,cell:1,k:.35+r()*.3}))}let x=new Ae(1,1).rotateX(-Math.PI/2),S=new G({uniforms:{map:{value:pr(t.seed??7,e=>S.uniforms.map.value=e)},strength:{value:t.strength}},vertexShader:`attribute float aCell; attribute float aK; varying vec2 vUv; varying float vK;
void main() {
    float c = aCell; vUv = vec2( ( mod( c, 4.0 ) + uv.x ) / 4.0, ( 1.0 - floor( c / 4.0 ) + uv.y ) / 2.0 );
    vK = aK;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D map; uniform float strength; varying vec2 vUv; varying float vK;
void main() { vec3 m = texture2D( map, vUv ).rgb; gl_FragColor = vec4( mix( vec3( 1.0 ), m, clamp( vK * strength, 0.0, 1.0 ) ), 1.0 ); }`,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,blending:5,blendEquation:100,blendSrc:200,blendDst:202,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),C=new Ne(x,S,c.length);C.name=`FloorDecals`;let w=new z,T=new q,E=new M(0,1,0),D=new M,O=new M,k=new Float32Array(c.length),A=new Float32Array(c.length);c.forEach((e,t)=>{T.setFromAxisAngle(E,e.rot),w.compose(D.set(e.x,e.y+.002,e.z),T,O.set(e.w,1,e.l)),C.setMatrixAt(t,w),k[t]=e.cell,A[t]=e.k}),x.setAttribute(`aCell`,new he(k,1)),x.setAttribute(`aK`,new he(A,1)),C.frustumCulled=!1,C.renderOrder=-1,C.raycast=()=>{},e.add(C);let j=e=>Math.round(e*1e4)/1e4;return{mesh:C,count:c.length,material:S,list:c.map(e=>[e.x,e.z,e.y,e.w,e.l,e.rot,e.cell,e.k].map(j))}}var hr=class extends Qe{get typeName(){return`CloudShadows`}order=Ze.SSAO+2;coverage=.34;strength=.5;softness=.11;size=170;speed=1.2;direction=25;tint=new N(.9,.97,1.1);on=!0;_effect;offset=new M;lastTime=-1;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`CloudShadows`,gr,{attributes:e.EffectAttribute.DEPTH,blendFunction:e.BlendFunction.NORMAL,uniforms:new Map([[`clProjection`,new J(new z)],[`clProjectionInverse`,new J(new z)],[`clCameraWorld`,new J(new z)],[`clSun`,new J(new M(0,1,0))],[`clNoise`,new J(_r(256))],[`clParams`,new J(new F(0,.3,.1,0))],[`clMove`,new J(new F(0,0,170,1))],[`clTint`,new J(new M(1,1,1))]])}),this._effect}updateView(e,t,n,r){if(!this._effect)return;let i=this.lastTime<0?0:Math.min(.25,Math.max(0,n-this.lastTime));this.lastTime=n;let a=this.direction*Math.PI/180;this.offset.x-=Math.cos(a)*this.speed*i,this.offset.z-=Math.sin(a)*this.speed*i;let o=this._effect.uniforms;o.get(`clProjection`).value.copy(e.projectionMatrix),o.get(`clProjectionInverse`).value.copy(e.projectionMatrixInverse),o.get(`clCameraWorld`).value.copy(e.matrixWorld),o.get(`clSun`).value.copy(t),o.get(`clParams`).value.set(this.on?this.strength:0,this.coverage,Math.max(.005,this.softness),r),o.get(`clMove`).value.set(this.offset.x,this.offset.z,this.size,0),o.get(`clTint`).value.set(this.tint.r,this.tint.g,this.tint.b)}},gr=`
uniform mat4 clProjection;
uniform mat4 clProjectionInverse;
uniform mat4 clCameraWorld;
uniform vec3 clSun;       // world space, towards the sun
uniform sampler2D clNoise;
uniform vec4 clParams;    // strength, coverage, softness, fog density
uniform vec4 clMove;      // offset x, z, size, -
uniform vec3 clTint;

vec3 clViewPos( const in vec2 uv, const in float depth ) {
    float viewZ = getViewZ( depth );
    float clipW = clProjection[ 2 ][ 3 ] * viewZ + clProjection[ 3 ][ 3 ];
    vec4 clip = vec4( ( vec3( uv, depth ) - 0.5 ) * 2.0, 1.0 ) * clipW;
    return ( clProjectionInverse * clip ).xyz;
}

void mainImage( const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor ) {
    outputColor = inputColor;
    if ( clParams.x <= 0.0 || depth >= 0.99999 ) return; // off, or sky

    vec3 P = clViewPos( uv, depth );
    vec3 W = ( clCameraWorld * vec4( P, 1.0 ) ).xyz;
    // where the ray from this point towards the sun passes the cloud layer (the height of the layer only
    // shifts the whole pattern, so the ground level is used)
    vec2 g = W.xz - clSun.xz * ( W.y / max( clSun.y, 0.2 ) ) + clMove.xy;

    // two layers of the same pattern at different sizes; the smaller one moves a little faster and
    // sideways, so the shapes change slowly instead of only sliding along
    float big = texture2D( clNoise, g / clMove.z ).r;
    float small = texture2D( clNoise, ( g.yx + clMove.yx * 0.35 ) / ( clMove.z * 0.43 ) + 0.37 ).r;
    float n = big * 0.72 + small * 0.28;
    float edge = 1.0 - clParams.y;
    float cloud = smoothstep( edge - clParams.z, edge + clParams.z, n );
    if ( cloud <= 0.0 ) return;

    // places that are in shadow already only lose a little (they never had the sun)
    float lum = dot( inputColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    float sunlit = mix( 0.35, 1.0, smoothstep( 0.03, 0.22, lum ) );
    // behind the fog and far away there is nothing left to shade
    float dist = length( P );
    float fog = clParams.w * dist;
    float clear = exp( - fog * fog ) * ( 1.0 - smoothstep( 400.0, 800.0, dist ) );

    float shade = cloud * sunlit * clear;
    vec3 k = mix( vec3( 1.0 ), clTint * ( 1.0 - clParams.x ), shade );
    outputColor = vec4( inputColor.rgb * k, inputColor.a );
}`;function _r(e){let t=49734321,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=new Float32Array(e*e),i=1;for(let t of[3,6,12,24,48]){let a=new Float32Array(t*t);for(let e=0;e<a.length;e++)a[e]=n();for(let n=0;n<e;n++){let o=n/e*t,s=Math.floor(o),c=(s+1)%t,l=o-s;l=l*l*(3-2*l);for(let o=0;o<e;o++){let u=o/e*t,d=Math.floor(u),f=(d+1)%t,p=u-d;p=p*p*(3-2*p);let m=a[s*t+d]+(a[s*t+f]-a[s*t+d])*p,h=a[c*t+d]+(a[c*t+f]-a[c*t+d])*p;r[n*e+o]+=(m+(h-m)*l)*i}}i*=.5}let a=new Uint32Array(e*e);for(let e=0;e<a.length;e++)a[e]=e;a.sort((e,t)=>r[e]-r[t]);let o=new Uint8Array(e*e*4);for(let e=0;e<a.length;e++){let t=a[e]*4;o[t]=o[t+1]=o[t+2]=Math.round(e/(a.length-1)*255),o[t+3]=255}let s=new v(o,e,e,P,x);return s.name=`CloudShadowPattern`,s.wrapS=s.wrapT=B,s.magFilter=E,s.minFilter=R,s.generateMipmaps=!0,s.colorSpace=``,s.needsUpdate=!0,s}var vr=class extends Qe{get typeName(){return`FilmGrade`}order=Ze.BrightnessContrast+5;contrast=.12;saturation=1.08;shadowTint=new N(.44,.5,.58);highlightTint=new N(.56,.51,.43);splitTone=0;vignette=.08;grain=.015;grainOn=!0;grainColour=.06;grainTint=new N(1,.9,.62);grainSize=1;grainRate=10;grainBlend=`screen`;grainLift=.05;on=!0;contrastExtra=0;saturationExtra=0;_effect;onCreateEffect(){let e=i.POSTPROCESSING.MODULE;return this._effect??=new e.Effect(`FilmGrade`,yr,{blendFunction:e.BlendFunction.NORMAL,uniforms:new Map([[`fgParams`,new J(new F(0,1,0,0))],[`fgGrain`,new J(new F(0,0,0,1))],[`fgGrainTint`,new J(new M(1,1,1))],[`fgGrainLayer`,new J(new j(0,0))],[`fgShadow`,new J(new M(.5,.5,.5))],[`fgHighlight`,new J(new M(.5,.5,.5))]])}),this._effect}updateLook(e){if(!this._effect)return;let t=this._effect.uniforms,n=+!!this.on;t.get(`fgParams`).value.set(this.contrast*n+this.contrastExtra,1+(this.saturation-1)*n+this.saturationExtra,this.splitTone*n,this.vignette*n),t.get(`fgGrain`).value.set(this.grainOn?this.grain:0,e*this.grainRate%1e3,this.grainColour,Math.max(.5,this.grainSize));let r=this.grainTint,i=.2126*r.r+.7152*r.g+.0722*r.b||1;t.get(`fgGrainTint`).value.set(r.r/i,r.g/i,r.b/i);let a=this.grainBlend===`screen`?2:+(this.grainBlend===`add`);t.get(`fgGrainLayer`).value.set(this.grainOn?a:0,this.grainLift),t.get(`fgShadow`).value.set(this.shadowTint.r,this.shadowTint.g,this.shadowTint.b),t.get(`fgHighlight`).value.set(this.highlightTint.r,this.highlightTint.g,this.highlightTint.b)}},yr=`
uniform vec4 fgParams;   // contrast, saturation, split tone, vignette
uniform vec4 fgGrain;    // amount, time in patterns, colour share, size in pixels
uniform vec3 fgGrainTint;
uniform vec2 fgGrainLayer;   // blend (0 none, 1 add, 2 screen), strength
uniform vec3 fgShadow;
uniform vec3 fgHighlight;

float fgHash( vec2 p ) {
    vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
    p3 += dot( p3, p3.yzx + 33.33 );
    return fract( ( p3.x + p3.y ) * p3.z );
}

// soft noise between -1 and 1: random values at the corners of cells of the grain size, blended
float fgSoft( vec2 p, vec2 seed ) {
    vec2 i = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    float a = fgHash( i + seed ), b = fgHash( i + vec2( 1.0, 0.0 ) + seed );
    float c = fgHash( i + vec2( 0.0, 1.0 ) + seed ), d = fgHash( i + vec2( 1.0, 1.0 ) + seed );
    return mix( mix( a, b, f.x ), mix( c, d, f.x ), f.y ) * 2.0 - 1.0;
}

void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
    // work on the picture the way the eye sees it (display curve), not on light amounts
    vec3 c = pow( clamp( inputColor.rgb, 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );

    c = mix( c, c * c * ( 3.0 - 2.0 * c ), fgParams.x );                 // contrast
    float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    c = mix( vec3( l ), c, fgParams.y );                                 // saturation
    float dark = ( 1.0 - l ) * ( 1.0 - l ), bright = l * l;
    c += ( ( fgShadow - 0.5 ) * dark + ( fgHighlight - 0.5 ) * bright ) * 2.0 * fgParams.z;

    vec2 q = ( uv - 0.5 ) * 2.0;
    c *= 1.0 - fgParams.w * smoothstep( 0.3, 1.0, dot( q, q ) * 0.5 );   // vignette

    // grain, following the light like light scattered in the air: fine soft grains, warm, strong where it is
    // lit, faint in the shadows, a slight sparkle at the top. Two patterns fade into each other over time
    // (divided by the length of the blend so the strength does not pulse).
    if ( fgGrain.x > 0.0 ) {
        vec2 px = uv * resolution / fgGrain.w;
        float frame = floor( fgGrain.y ), k = fgGrain.y - frame;
        k = k * k * ( 3.0 - 2.0 * k );
        vec2 sa = frame * vec2( 17.13, 31.71 ), sb = ( frame + 1.0 ) * vec2( 17.13, 31.71 );
        float g = ( fgSoft( px, sa ) * ( 1.0 - k ) + fgSoft( px, sb ) * k ) / sqrt( ( 1.0 - k ) * ( 1.0 - k ) + k * k );
        vec3 gc = vec3( fgSoft( px, sa + 11.1 ), fgSoft( px, sa + 23.7 ), fgSoft( px, sa + 41.9 ) ) * ( 1.0 - k )
                + vec3( fgSoft( px, sb + 11.1 ), fgSoft( px, sb + 23.7 ), fgSoft( px, sb + 41.9 ) ) * k;
        float lit = 0.3 + 0.9 * smoothstep( 0.04, 0.6, l );
        float top = 1.0 - smoothstep( 0.85, 1.0, l ) * 0.5;
        float sparkle = 1.0 + max( g, 0.0 ) * smoothstep( 0.5, 0.9, l ) * 0.6;
        // the light grains carry the warm tint, the dark ones stay grey (so dark grains do not turn blue)
        vec3 tinted = g > 0.0 ? g * fgGrainTint : vec3( g );
        c += ( tinted + gc * fgGrain.z ) * fgGrain.x * lit * top * sparkle;

        // the same grain as a warm light layer over the picture (0 .. strength), laid on by "add" or "screen"
        if ( fgGrainLayer.x > 0.5 ) {
            vec3 layer = clamp( 0.5 + 0.5 * g, 0.0, 1.0 ) * fgGrainLayer.y * fgGrainTint;
            c = fgGrainLayer.x > 1.5 ? 1.0 - ( 1.0 - clamp( c, 0.0, 1.0 ) ) * ( 1.0 - layer ) : c + layer;
        }
    }

    outputColor = vec4( pow( clamp( c, 0.0, 1.0 ), vec3( 2.2 ) ), inputColor.a );
}`,br=.25,xr={x:-90,y:-66},Sr=26,Cr=8,wr=.04,Tr=class extends Qe{get typeName(){return`OutlineGlow`}order=Ze.BrightnessContrast+6;strokeWidth=3;strokeColor=new N(.24,.65,1);coreColor=new N(.78,.94,1);coreWidth=.4;glowRadius=18;glowColor=new N(.16,.53,1);glowStrength=2.2;meshes=[];amount=0;clip=null;occluders=[];_effect;mask=null;white=new I({color:0xffffff,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1});clipBelow=new oe(new M(0,1,0),0);clipAbove=new oe(new M(0,-1,0),0);whiteClipped=new I({color:0xffffff,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,clippingPlanes:[this.clipBelow,this.clipAbove]});depthOnly=new I({colorWrite:!1,side:2});whiteVisible=new I({color:0xffffff,depthTest:!0,depthWrite:!1,depthFunc:3,side:2,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});whiteVisibleClipped=this.whiteVisible.clone();onCreateEffect(){let e=i.POSTPROCESSING.MODULE;if(this._effect)return this._effect;let t=new e.Effect(`OutlineGlow`,Er,{blendFunction:e.BlendFunction.NORMAL,uniforms:new Map([[`olMask`,new J(null)],[`olTexel`,new J(new j(1,1))],[`olShape`,new J(new M(0,1.6,11))],[`olStroke`,new J(new M(1,1,1))],[`olCore`,new J(new F(1,1,1,.4))],[`olGlow`,new J(new F(.4,.7,1,.75))]])}),n=t.update?.bind(t);return t.update=(e,t,r)=>{n?.(e,t,r),this.drawMask(e,t)},this._effect=t,t}onDestroy(){this.mask?.dispose(),this.white.dispose(),this.whiteClipped.dispose(),this.depthOnly.dispose(),this.whiteVisible.dispose(),this.whiteVisibleClipped.dispose()}drawMask(e,t){let n=this._effect.uniforms,r=n.get(`olShape`).value,i=this.context,a=i?.mainCamera;if(this.amount<=.001||!this.meshes.length||!a){r.x=0;return}let o=t.width,s=t.height;this.mask&&this.mask.width===o&&this.mask.height===s||(this.mask?.dispose(),this.mask=new L(o,s,{samples:4,depthBuffer:!0}),this.mask.texture.name=`OutlineGlowMask`);let c={target:e.getRenderTarget(),autoClear:e.autoClear,alpha:e.getClearAlpha(),color:e.getClearColor(new N),localClipping:e.localClippingEnabled},l=this.occluders.length>0,u=l?this.whiteVisible:this.white;this.clip&&(this.clipBelow.constant=Number.isFinite(this.clip[0])?-this.clip[0]:1e9,this.clipAbove.constant=Number.isFinite(this.clip[1])?this.clip[1]:1e9,this.whiteVisibleClipped.clippingPlanes=this.whiteClipped.clippingPlanes,e.localClippingEnabled=!0,u=l?this.whiteVisibleClipped:this.whiteClipped),e.setRenderTarget(this.mask),e.setClearColor(0,0),e.autoClear=!1,e.clear(!0,l,!1);let d=(t,n)=>{for(let r of t){if(!r.visible||!r.parent)continue;let t=r.material,i=r.children;r.material=n,r.children=[];try{e.render(r,a)}finally{r.material=t,r.children=i}}};l&&d(this.occluders,this.depthOnly),d(this.meshes,u),e.setClearColor(c.color,c.alpha),e.autoClear=c.autoClear,e.localClippingEnabled=c.localClipping,e.setRenderTarget(c.target);let f=o/Math.max(1,i.renderer.domElement.clientWidth);n.get(`olMask`).value=this.mask.texture,n.get(`olTexel`).value.set(1/o,1/s),r.set(this.amount,this.strokeWidth*f,this.glowRadius*f),n.get(`olStroke`).value.set(this.strokeColor.r,this.strokeColor.g,this.strokeColor.b),n.get(`olCore`).value.set(this.coreColor.r,this.coreColor.g,this.coreColor.b,this.coreWidth),n.get(`olGlow`).value.set(this.glowColor.r,this.glowColor.g,this.glowColor.b,this.glowStrength)}},Er=`
uniform sampler2D olMask;
uniform vec2 olTexel;
uniform vec3 olShape;    // amount, stroke width, glow radius (drawing-buffer pixels)
uniform vec3 olStroke;
uniform vec4 olCore;     // colour, share of the line width
uniform vec4 olGlow;     // colour, strength

void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
    if ( olShape.x <= 0.0 ) { outputColor = inputColor; return; }
    float inside = texture2D( olMask, uv ).a;
    float stroke = 0.0, core = 0.0, glow = 0.0;
    // 16 directions; the line looks at two distances inside its width, the glow at three further out
    for ( int i = 0; i < 16; i++ ) {
        float a = float( i ) * 0.3926991;
        vec2 d = vec2( cos( a ), sin( a ) ) * olTexel;
        stroke = max( stroke, texture2D( olMask, uv + d * olShape.y ).a );
        stroke = max( stroke, texture2D( olMask, uv + d * olShape.y * 0.5 ).a );
        core = max( core, texture2D( olMask, uv + d * olShape.y * olCore.a ).a );
        glow += texture2D( olMask, uv + d * olShape.z * 0.3 ).a * 0.5
              + texture2D( olMask, uv + d * olShape.z * 0.62 ).a * 0.32
              + texture2D( olMask, uv + d * olShape.z ).a * 0.18;
    }
    glow /= 16.0;
    float outside = 1.0 - inside;
    stroke *= outside;
    core *= outside;
    glow = glow * glow * ( 3.0 - 2.0 * glow ) * outside;

    // laid over the picture as the eye sees it (display curve), then back to light amounts
    vec3 c = pow( clamp( inputColor.rgb, 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );
    c = clamp( c + olGlow.rgb * glow * olGlow.a * olShape.x, 0.0, 1.0 );   // glow: added light
    c = mix( c, olStroke, stroke * olShape.x );
    c = mix( c, olCore.rgb, core * olShape.x );                         // bright inner part of the line
    outputColor = vec4( pow( c, vec3( 2.2 ) ), inputColor.a );
}
`,Dr=class{ctx;outline;highlighted=null;hideLabelsWhenSelected=!0;labelsOn=!0;paused=!1;fadeSpeed=9;flySeconds=1.8;get hoveredFloor(){return this.overFloor?.name??null}get selectedFloor(){return this.selFloor?.name??null}selectFloor(e){this.selFloor=this.floorAt(e)}previewFloor(e){this.panelFloor=this.floorAt(e)}floorAt(e){let t=this.path[this.path.length-1];return e&&t?.floors.find(t=>t.name===e)||null}get atBuilding(){return this.path[this.path.length-1]?.spec.title??null}path=[];fresh=new Set;mainView=null;returning=!1;down=null;buildings=[];layer;svg;pointer=new j;pointerInside=!1;pointerMoved=!1;overLabel=null;overScene=null;overFloor=null;selFloor=null;panelFloor=null;raycaster=new O;tmp=new M;origin=new M;dir=new M;get names(){return this.buildings.map(e=>`${e.spec.title}: ${e.meshes.length} meshes`)}constructor(e,t,n){this.ctx=e,this.outline=n,this.layer=document.createElement(`div`),this.layer.className=`bl-layer`,this.layer.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:900;overflow:hidden;font:600 14px/1.2 'Pretendard',system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;user-select:none;`,this.svg=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),this.svg.setAttribute(`width`,`100%`),this.svg.setAttribute(`height`,`100%`),this.svg.style.cssText=`position:absolute;inset:0;overflow:visible;filter:drop-shadow(0 0 1.5px rgba(0,0,0,0.45));`,this.layer.appendChild(this.svg),document.body.appendChild(this.layer);for(let n of t){let t=[],r=new W,i=null;if(n.point){let t=e.scene.getObjectByName(n.point);if(!t){console.warn(`[BuildingLabels] spot not found:`,n.point);continue}t.updateWorldMatrix(!0,!1),i=t.getWorldPosition(new M)}else if(n.objects){let i=n.objects,a=e=>Array.isArray(i)?i.includes(e.name):i.test(e.name);e.scene.traverse(e=>{let n=e,r=!1;for(;n;n=n.parent)if(a(n)){r=!0;break}r&&e.isMesh&&t.push(e)});for(let e of t)r.expandByObject(e)}if(!i&&!t.length){console.warn(`[BuildingLabels] no objects found for`,n.title);continue}let a={spec:n,meshes:t,box:r,anchor:new M,heights:null,cols:0,rows:0,label:this.makeLabel(n),dot:this.makeDot(n),line:this.makeLine(),shot:this.findShot(n),parent:null,hasChildren:!1,floors:[],floorMeshes:[]};for(let e of n.floors??[]){let r=t.filter(t=>{for(let n=t;n;n=n.parent)if(e.objects.includes(n.name))return!0;return!1});r.length?(a.floors.push({name:e.name,meshes:r,clip:[-1/0,1/0]}),a.floorMeshes.push(...r)):console.warn(`[BuildingLabels] no objects found for`,n.title,e.name)}let o=a.floors.map(e=>kr(e.meshes[0]));if(a.floors.forEach((e,t)=>{e.clip=[t===0?-1/0:o[t]-wr,t===a.floors.length-1?1/0:o[t+1]+wr]}),i)a.anchor.copy(i);else{this.buildHeights(a);let[e,t]=n.anchor??[.5,.5],i=Or(r.min.x,r.max.x,e),o=Or(r.min.z,r.max.z,t);a.anchor.set(i,this.heightAt(a,i,o)??r.max.y,o)}a.label.addEventListener(`pointerenter`,()=>{this.overLabel=a}),a.label.addEventListener(`pointerleave`,()=>{this.overLabel===a&&(this.overLabel=null)}),a.label.addEventListener(`click`,()=>this.onClick(a)),a.label.addEventListener(`wheel`,t=>{t.preventDefault(),e.renderer.domElement.dispatchEvent(new WheelEvent(`wheel`,t))},{passive:!1}),this.buildings.push(a)}for(let e of this.buildings)e.spec.under&&(e.parent=this.buildings.find(t=>t.spec.title===e.spec.under)??null,e.parent?e.parent.hasChildren=!0:console.warn(`[BuildingLabels] label not found:`,e.spec.under));let r=e.renderer.domElement;r.addEventListener(`pointermove`,this.onMove),r.addEventListener(`pointerleave`,()=>{this.pointerInside=!1,this.overScene=null,this.overFloor=null}),r.addEventListener(`pointerdown`,e=>{this.down=!this.paused&&e.isPrimary&&e.button===0&&!e.altKey&&!e.ctrlKey?{x:e.clientX,y:e.clientY,id:e.pointerId}:null}),r.addEventListener(`pointerup`,e=>{let t=this.down;if(this.down=null,!t||e.pointerId!==t.id||e.button!==0||Math.hypot(e.clientX-t.x,e.clientY-t.y)>=dt(e))return;this.setPointer(e);let n=this.pick(),r=this.path[this.path.length-1];if(r?.floors.length&&this.ctx.mainCamera){let e=n===r?this.pickFloor(r,this.ctx.mainCamera):null;if(e){this.selFloor=e;return}if(this.selFloor&&!(n?.spec.hover&&n!==r)){this.selFloor=null;return}}this.onClick(n?.spec.hover?n:null)})}findShot(e){if(!e.camera)return null;let t=this.ctx.scene.getObjectByName(e.camera);if(!t)return console.warn(`[BuildingLabels] camera not found:`,e.camera),null;let n=(t.userData?.components??[]).find(e=>e instanceof ot);return n?n.exportedPose:(t.updateWorldMatrix(!0,!1),{pos:t.getWorldPosition(new M),quat:t.getWorldQuaternion(new q)})}onClick(e){let t=this.ctx.mainCamera?.getComponent?.(ot);if(t&&!(this.returning&&t.locked)){if(e?.shot){if(this.path[this.path.length-1]===e)return;!this.path.length&&!(this.returning&&t.moving)&&(this.mainView=t.view);let n=[];for(let t=e;t;t=t.parent)n.unshift(t);this.fresh=new Set(n.filter(e=>!this.path.includes(e))),this.path=n,this.selFloor=this.panelFloor=null,this.returning=!1,t.flyTo(e.shot.pos,e.shot.quat,this.flySeconds)}else if(this.path.length){for(this.path.pop(),this.selFloor=this.panelFloor=null;this.path.length&&!this.path[this.path.length-1].shot;)this.path.pop();this.fresh.clear();let e=this.path[this.path.length-1];e?.shot?t.flyTo(e.shot.pos,e.shot.quat,this.flySeconds):this.mainView&&(this.returning=!0,t.flyTo(this.mainView.pos,this.mainView.quat,this.flySeconds,!0))}}}shown(e,t){return e.parent?this.path.includes(e.parent)&&!this.fresh.has(e.parent):!this.hideLabelsWhenSelected||this.path.length===0&&!(this.returning&&t)}setPointer(e){let t=this.ctx.renderer.domElement.getBoundingClientRect();this.pointer.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}onMove=e=>{this.setPointer(e),this.pointerInside=!0,this.pointerMoved=e.buttons===0,e.buttons!==0&&(this.overScene=null,this.overFloor=null)};update(e){let t=this.ctx.mainCamera;if(!t)return;let n=this.path[this.path.length-1];this.pointerMoved&&this.pointerInside&&!this.paused&&(this.pointerMoved=!1,this.overScene=this.pick(),this.overFloor=this.overScene&&this.overScene===n&&this.overScene.floors.length?this.pickFloor(this.overScene,t):null);let r=!!t.getComponent?.(ot)?.moving;r||this.fresh.clear();let i=!this.labelsOn||this.paused;this.layer.classList.contains(`bl-hidden`)!==i&&(this.layer.classList.toggle(`bl-hidden`,i),i&&(this.overLabel=null));for(let e of this.buildings){let t=!this.shown(e,r);e.label.classList.contains(`bl-off`)!==t&&(e.label.classList.toggle(`bl-off`,t),e.dot.classList.toggle(`bl-off`,t),e.line.classList.toggle(`bl-off`,t),t&&this.overLabel===e&&(this.overLabel=null))}if(this.paused){this.overLabel=this.overScene=this.overFloor=null,this.pointerMoved=!0,this.highlighted=null,this.ctx.renderer.domElement.style.cursor=``,this.outline&&(this.outline.amount=0,this.outline.meshes=[]);return}let a=this.overLabel??this.overScene,o=a&&a.spec.hover?a:null,s=!!n?.floors.length&&(!o||o===n);s&&o===n||(this.overFloor=null);let c=s?this.overFloor??this.panelFloor??this.selFloor:null,l=s?c?.meshes??null:o?.meshes??null;if(this.highlighted=s?c?n.spec.title+` `+c.name:null:o?.spec.title??null,this.ctx.renderer.domElement.style.cursor=(s?this.overFloor:o)?`pointer`:``,this.outline){l&&this.outline.meshes!==l&&(this.outline.meshes.length&&this.outline.amount>.05&&(this.outline.amount=0),this.outline.meshes=l,this.outline.clip=c?.clip??null,this.outline.occluders=c?n.meshes:[]);let t=+!!l,r=1-Math.exp(-this.fadeSpeed*e);this.outline.amount+=(t-this.outline.amount)*r,!l&&this.outline.amount<.01&&(this.outline.amount=0,this.outline.meshes=[])}let u=this.ctx.renderer.domElement.getBoundingClientRect();for(let e of this.buildings){let n=this.tmp.copy(e.anchor).project(t),r=n.z>-1&&n.z<1&&Math.abs(n.x)<1.3&&Math.abs(n.y)<1.3,i=r?``:`none`;if(e.label.style.display=e.dot.style.display=i,e.line.style.display=i,!r)continue;let s=u.left+(n.x*.5+.5)*u.width,c=u.top+(-n.y*.5+.5)*u.height,l=e.label.offsetWidth,d=e.label.offsetHeight,[f,p]=e.spec.offset??[xr.x,xr.y],m=s+f,h=c+p,g=Math.max(Cr,Math.min(m-l,u.right-Cr-l)),_=Math.max(Cr,h-d);e.label.style.transform=`translate(${Math.round(g)}px, ${Math.round(_)}px)`,e.dot.style.transform=`translate(${s-4.5}px, ${c-4.5}px)`;let v=g+l,y=_+d/2,b=Math.min(v+Sr,Math.max(v,s));e.line.setAttribute(`points`,`${v},${y} ${b},${y} ${s},${c}`);let x=!!e.parent&&e===this.path[this.path.length-1];e.label.classList.toggle(`bl-active`,e===o||x||!!e.spec.camera&&e===this.overLabel),e.label.style.zIndex=e===a?`2`:`1`}}pick(){let e=this.ctx.mainCamera;if(!e)return null;this.origin.setFromMatrixPosition(e.matrixWorld),this.dir.set(this.pointer.x,this.pointer.y,.5).unproject(e).sub(this.origin).normalize();let t=null,n=1/0;if(this.path.some(e=>e.hasChildren))return null;for(let e of this.buildings){if(!e.meshes.length||e.parent)continue;let r=this.hitBuilding(e,n);r<n&&(n=r,t=e)}return t}pickFloor(e,t){this.raycaster.setFromCamera(this.pointer,t),this.raycaster.layers.enableAll();let n=this.raycaster.intersectObjects(e.floorMeshes,!1)[0];return n?e.floors.find(e=>e.meshes.includes(n.object))??null:null}hitBuilding(e,t){let n=this.origin,r=this.dir,i=e.box,a=0,o=t;for(let e of[`x`,`y`,`z`]){let t=1/(r[e]||1e-9),s=(i.min[e]-n[e])*t,c=(i.max[e]-n[e])*t;if(s>c){let e=s;s=c,c=e}if(a=Math.max(a,s),o=Math.min(o,c),a>o)return 1/0}if(!e.heights)return a;let s=br*.5;for(let t=a;t<=o;t+=s){let i=n.x+r.x*t,a=n.y+r.y*t,o=n.z+r.z*t,s=this.heightAt(e,i,o);if(s!==null&&a<=s)return t}return 1/0}heightAt(e,t,n){if(!e.heights)return null;let r=Math.floor((t-e.box.min.x)/br),i=Math.floor((n-e.box.min.z)/br);if(r<0||i<0||r>=e.cols||i>=e.rows)return null;let a=e.heights[i*e.cols+r];return a>-1e8?a:null}buildHeights(e){let t=Math.max(1,Math.ceil((e.box.max.x-e.box.min.x)/br)),n=Math.max(1,Math.ceil((e.box.max.z-e.box.min.z)/br));if(t*n>4e6)return;let r=new Float32Array(t*n).fill(-1e9),i=new M,a=new M,o=new M,s=e.box.min.x,c=e.box.min.z;for(let l of e.meshes){let e=l.geometry,u=e.attributes.position;if(!u)continue;l.updateWorldMatrix(!0,!1);let d=e.index,f=d?d.count:u.count;for(let e=0;e+2<f;e+=3){let f=d?d.getX(e):e,p=d?d.getX(e+1):e+1,m=d?d.getX(e+2):e+2;i.fromBufferAttribute(u,f).applyMatrix4(l.matrixWorld),a.fromBufferAttribute(u,p).applyMatrix4(l.matrixWorld),o.fromBufferAttribute(u,m).applyMatrix4(l.matrixWorld);let h=Math.max(i.y,a.y,o.y),g=Math.max(0,Math.floor((Math.min(i.x,a.x,o.x)-s)/br)),_=Math.min(t-1,Math.floor((Math.max(i.x,a.x,o.x)-s)/br)),v=Math.max(0,Math.floor((Math.min(i.z,a.z,o.z)-c)/br)),y=Math.min(n-1,Math.floor((Math.max(i.z,a.z,o.z)-c)/br));for(let e=v;e<=y;e++)for(let n=g;n<=_;n++){let i=e*t+n;r[i]<h&&(r[i]=h)}}}e.heights=r,e.cols=t,e.rows=n}makeLabel(e){jr();let t=document.createElement(`div`);t.className=e.status===`warn`?`bl-label bl-label-warn`:`bl-label`;let n=document.createElement(`span`);if(n.textContent=e.title,t.appendChild(n),e.status===`ok`){let e=document.createElement(`span`);e.className=`bl-ok`,e.textContent=`정상`,t.appendChild(e)}else{let e=document.createElement(`span`);e.className=`bl-warn`,e.innerHTML=`<svg width="18" height="16" viewBox="0 0 18 16" aria-label="경고"><path d="M9 1.6 L16.9 15 H1.1 Z" fill="none" stroke="#e5383b" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 6 V10.2" stroke="#e5383b" stroke-width="1.7" stroke-linecap="round"/><circle cx="9" cy="12.6" r="1" fill="#e5383b"/></svg>`,t.appendChild(e)}return(e.hover||e.camera)&&(t.style.cursor=`pointer`),this.layer.appendChild(t),t}makeDot(e){let t=document.createElement(`div`);return t.className=e.status===`warn`?`bl-dot bl-dot-warn`:`bl-dot`,this.layer.appendChild(t),t}makeLine(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`polyline`);return e.setAttribute(`fill`,`none`),e.setAttribute(`stroke`,`rgba(255,255,255,0.92)`),e.setAttribute(`stroke-width`,`1.2`),e.setAttribute(`stroke-linejoin`,`round`),e.setAttribute(`class`,`bl-line`),this.svg.appendChild(e),e}};function Or(e,t,n){return e+(t-e)*n}function kr(e){let t=e.geometry.attributes.position;e.updateWorldMatrix(!0,!1);let n=new M,r=new Float32Array(t.count);for(let i=0;i<t.count;i++)r[i]=n.fromBufferAttribute(t,i).applyMatrix4(e.matrixWorld).y;return r.sort(),r[Math.floor(r.length*.02)]??0}var Ar=!1;function jr(){if(Ar)return;Ar=!0;let e=document.createElement(`style`);e.textContent=`
.bl-label{position:absolute;left:0;top:0;touch-action:none;display:flex;align-items:center;gap:22px;padding:6px 8px 6px 12px;
  background:rgba(255,255,255,0.96);color:#1f2329;border-radius:6px;white-space:nowrap;pointer-events:auto;
  box-shadow:0 2px 10px rgba(0,0,0,0.22),0 0 0 1px rgba(0,0,0,0.06);transition:box-shadow .15s ease,opacity .35s ease;}
.bl-label.bl-active{box-shadow:0 2px 12px rgba(0,0,0,0.25),0 0 0 2px #2f6be0;}
.bl-layer{opacity:1;transition:opacity .35s ease;}
.bl-layer.bl-hidden{opacity:0;}
.bl-layer.bl-hidden .bl-label{pointer-events:none;}
.bl-dot,.bl-line{transition:opacity .35s ease;}
.bl-label.bl-off,.bl-dot.bl-off,.bl-line.bl-off{opacity:0;pointer-events:none;}
.bl-label-warn{gap:12px;padding-right:9px;}
/* Pretendard sits a little high in its line: 1.3 px more room above than below puts the letters in the middle */
.bl-ok{display:inline-block;padding:3.3px 9px 0.7px;border-radius:999px;background:#1fa64c;color:#fff;font-size:11px;font-weight:700;line-height:1.35;}
.bl-ok.bl-idle{background:#4a5160;}
.bl-warn{display:inline-flex;align-items:center;}
.bl-dot{position:absolute;left:0;top:0;width:9px;height:9px;box-sizing:border-box;border-radius:50%;
  background:#fff;border:2px solid #3b7ee8;box-shadow:0 0 3px rgba(0,0,0,0.4);}
.bl-dot-warn{border-color:#e5383b;}
`,document.head.appendChild(e)}var Mr={w:1600,h:855},Nr=(e,t,n,r)=>[{label:`현재 유효전력`,value:e,unit:`kW`},{label:`일간 전력사용량`,value:t,unit:`kWh`},{label:`현재 역률`,value:n,unit:`%`},{label:`전일 동시간 대비 유효전력`,value:r,unit:`%`}],Pr={"":{title:`사무동 운영 현황`,floor:!1,status:{ok:98,late:0,lost:0},cards:Nr(`106.4`,`870.5`,`91.2`,`-4.8`),max:120,act:{night:12,day:108,up:[7.3,9],down:[18,19.6],wobble:5},ai:{night:15,day:100,up:[7.6,9.3],down:[17.8,19.3],wobble:2.5,seed:1},prev:{night:10,day:94,up:[7.9,9.7],down:[17.4,19],wobble:4,seed:2},eventsTitle:`층별 이벤트 발생 빈도`,events:[{name:`1층`,count:105},{name:`2층`,count:77},{name:`3층`,count:73},{name:`4층`,count:43},{name:`사무동(공용)`,count:16}]},"1층":{title:`사무동 1층 운영 현황`,floor:!0,status:{ok:33,late:0,lost:0},cards:Nr(`31.6`,`421.6`,`91.6`,`-3.9`),max:36,act:{night:18,day:33.5,up:[8,9.2],down:[23,24],dip:10,wobble:.6},ai:{night:9,day:9.5,up:[8,9],down:[20,21],bumps:[{at:12.2,h:8,w:.35},{at:16.4,h:7,w:.3}],wobble:.8,seed:1},prev:{night:16,day:31,late:12,up:[8.2,9.4],down:[20.5,22.5],dip:6,wobble:.8,seed:2},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`기계팀 M…`,count:23},{name:`지하실 M…`,count:20},{name:`보안동 M…`,count:17},{name:`1층(총합)`,count:17},{name:`매점 냉장…`,count:6},{name:`기타`,count:22}]},"2층":{title:`사무동 2층 운영 현황`,floor:!0,status:{ok:26,late:0,lost:0},cards:Nr(`31.0`,`318.6`,`91.8`,`+2.6`),max:36,act:{night:4.5,day:31.5,up:[8.2,9.2],down:[18.4,19.4],lunch:3,wobble:.5},ai:{night:2.5,day:6,up:[8,9],down:[18,19],bumps:[{at:12.8,h:22,w:.35},{at:13.6,h:18,w:.35}],wobble:.6,seed:1},prev:{night:3,day:30,up:[8.6,9.8],down:[17.6,19.8],lunch:2,wobble:.8,seed:2},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`총무부 M…`,count:24},{name:`강당 MAIN`,count:24},{name:`2층(총합)`,count:13},{name:`CATV증…`,count:7},{name:`출렬표시…`,count:6},{name:`기타`,count:3}]},"3층":{title:`사무동 3층 운영 현황`,floor:!0,status:{ok:22,late:0,lost:0},cards:Nr(`27.4`,`295.8`,`91.2`,`+0.4`),max:32,act:{night:1.8,day:29,up:[7.6,8.8],down:[18.4,19.4],lunch:3.5,wobble:.5},ai:{night:2,day:5,up:[8,9],down:[18,19],bumps:[{at:13.6,h:22,w:.45},{at:16.9,h:12,w:.35}],wobble:.6,seed:1},prev:{night:1.2,day:24,up:[8,9.6],down:[17.8,19.6],lunch:4,wobble:1,seed:2},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`전기팀 M…`,count:24},{name:`4층 분전반`,count:23},{name:`3층(총합)`,count:14},{name:`PSDM실…`,count:5},{name:`계단 센서등`,count:4},{name:`기타`,count:3}]},"4층":{title:`사무동 4층 운영 현황`,floor:!0,status:{ok:17,late:0,lost:0},cards:Nr(`16.8`,`166.9`,`90.9`,`+3.4`),max:20,act:{night:2.6,day:16.6,up:[7.8,9],down:[18.3,19.3],wobble:.35},ai:{night:2,day:13.5,up:[8,9.5],down:[17.8,19],lunch:2,bumps:[{at:16.6,h:3,w:.5}],wobble:.5,seed:1},prev:{night:1.6,day:15,up:[8.2,9.8],down:[17.6,19.2],wobble:.6,seed:3},eventsTitle:`회로별 이벤트 발생 빈도`,events:[{name:`L-4A`,count:23},{name:`4층(총합)`,count:19},{name:`예비실 및…`,count:1}]}},Fr=[{name:`1F`,floor:`1층`,pf:`91.4%`,kw:`35.6kW`},{name:`2F`,floor:`2층`,pf:`91.9%`,kw:`31.6kW`},{name:`3F`,floor:`3층`,pf:`91.1%`,kw:`29.9kW`},{name:`4F`,floor:`4층`,pf:`89.8%`,kw:`18.2kW`}],Ir=[`#1f3f7a`,`#2f6be0`,`#5b8ff0`,`#9dbcf3`,`#d3e0f6`],Lr=[{name:`가스터빈 GT-01`,label:`안전도`,value:`-%`,on:!0},{name:`가스터빈 GT-02`,label:`안전도`,value:`-%`,on:!1}],Rr=`#b4bac4`,zr={ok:392,late:0,lost:0,alarms:2,dept:`개발본부`,user:`백용호님`},X={x0:24,x1:244,y0:12,y1:118},Br=1800,Vr=1100,Hr=450,Ur=120,Wr=class{top;legend;left;right;view;column;plant;plantButton;office=!1;plantOn=!1;plantAt=`outside`;collapsed=!1;floor=null;shown=null;onFloorClick=null;onFloorHover=null;onBack=null;onEnterPlant=null;onLeavePlant=null;raf=0;lastClock=``;constructor(){ii(),this.top=this.panel(`hud-top`,Qr()),this.legend=this.panel(`hud-legend`,$r()),this.left=this.panel(`hud-floors hud-slide-left`,ei()),this.right=this.panel(`hud-office hud-slide-right`,`<button class="hud-tab" title="패널 접기/펴기"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M2 1 L6.5 6 L2 11" fill="none" stroke="#6b7280" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="hud-view"></div>`),this.view=this.right.querySelector(`.hud-view`),this.column=document.createElement(`div`),this.column.className=`hud-col`,this.plant=this.panel(`hud-plant hud-slide-left`,ti()),this.plantButton=this.plant.querySelector(`.hud-enter`),this.plantButton.addEventListener(`click`,()=>{this.plantAt===`outside`?this.onEnterPlant?.():this.plantAt===`inside`&&this.onLeavePlant?.()});let e=document.createElement(`div`);e.className=`hud-slot`,e.append(this.left,this.plant),this.column.append(e,this.legend),document.body.appendChild(this.column),this.right.querySelector(`.hud-tab`).addEventListener(`click`,()=>{this.collapsed=!this.collapsed,this.right.classList.toggle(`hud-collapsed`,this.collapsed),this.collapsed||this.animate(Hr)});for(let e of Array.from(this.left.querySelectorAll(`.hud-floor`))){let t=e.dataset.floor;e.addEventListener(`click`,()=>this.onFloorClick?.(t)),e.addEventListener(`pointerenter`,()=>this.onFloorHover?.(t)),e.addEventListener(`pointerleave`,()=>this.onFloorHover?.(null))}let t=()=>{let e=Math.max(.7,Math.min(1.5,Math.min(innerWidth/Mr.w,innerHeight/Mr.h)));for(let t of[this.top,this.column,this.right])t.style.zoom=String(e)};t(),addEventListener(`resize`,t),this.render(Pr[``],0),this.tickClock(),setInterval(()=>this.tickClock(),1e3)}setOffice(e){e!==this.office&&(this.office=e,this.left.classList.toggle(`hud-in`,e),this.right.classList.toggle(`hud-in`,e),e&&(this.collapsed=!1,this.right.classList.remove(`hud-collapsed`),this.render(this.currentView(),Hr)))}setPlant(e){e!==this.plantOn&&(this.plantOn=e,this.plant.classList.toggle(`hud-in`,e))}setPlantPlace(e){e!==this.plantAt&&(this.plantAt=e,this.plantButton.disabled=e===`busy`,e!==`busy`&&(this.plantButton.textContent=e===`inside`?`외부로 나가기`:`내부 진입`))}setFloor(e){if(e===this.floor)return;this.floor=e;for(let t of Array.from(this.left.querySelectorAll(`.hud-floor`)))t.classList.toggle(`hud-sel`,t.dataset.floor===e);let t=this.currentView();t!==this.shown&&this.render(t,this.office?Ur:0,this.office)}currentView(){return this.floor&&Pr[this.floor]||Pr[``]}panel(e,t){let n=document.createElement(`div`);return n.className=`hud `+e,n.innerHTML=t,n.addEventListener(`wheel`,e=>e.stopPropagation(),{passive:!0}),document.body.appendChild(n),n}rangeText(){let e=new Date,t=new Date(e.getTime()-5184e5);return`${Yr(t.getMonth()+1)}-${Yr(t.getDate())} 00:00 ~ ${Yr(e.getMonth()+1)}-${Yr(e.getDate())} ${Yr(e.getHours())}:${Yr(e.getMinutes())}`}tickClock(){let e=new Date,t=`${e.getFullYear()}년 ${e.getMonth()+1}월 ${e.getDate()}일 ${`일월화수목금토`[e.getDay()]}요일 ${Yr(e.getHours())}:${Yr(e.getMinutes())}`;if(t===this.lastClock)return;this.lastClock=t,this.top.querySelector(`.hud-clock`).textContent=t;let n=this.view.querySelector(`.hud-range`);n&&(n.textContent=this.rangeText())}render(e,t,n=!1){this.shown=e,this.view.innerHTML=ni(e),this.view.querySelector(`.hud-range`).textContent=this.rangeText(),this.view.querySelector(`.hud-detail`).addEventListener(`click`,()=>console.log(`[HUD] 상세 분석`,e.title)),this.view.querySelector(`.hud-back`)?.addEventListener(`click`,()=>this.onBack?.()),this.fillChart(e),n&&(this.view.classList.remove(`hud-swap`),this.view.offsetWidth,this.view.classList.add(`hud-swap`)),this.animate(t)}fillChart(e){let t=new Date,n=t.getHours()+t.getMinutes()/60,r=this.view.querySelector(`.hud-chart`),i=Kr(e.act),a=Kr(e.ai),o=Kr(e.prev),s=t=>Jr(t,e.max),c=(e,t)=>{let n=[];for(let r=0;r<=t+1e-6;r+=.25)n.push(`${qr(r).toFixed(1)},${s(e(r)).toFixed(1)}`);return t%.25&&n.push(`${qr(t).toFixed(1)},${s(e(t)).toFixed(1)}`),n},l=c(i,n);r.querySelector(`.hud-l-act`).setAttribute(`points`,l.join(` `)),r.querySelector(`.hud-l-area`).setAttribute(`points`,`${qr(0)},${X.y1} ${l.join(` `)} ${qr(n).toFixed(1)},${X.y1}`),r.querySelector(`.hud-l-ai`).setAttribute(`points`,c(a,24).join(` `)),r.querySelector(`.hud-l-prev`).setAttribute(`points`,c(o,24).join(` `));let u=r.querySelector(`.hud-future`);u&&(u.setAttribute(`x`,qr(n).toFixed(1)),u.setAttribute(`width`,(qr(24)-qr(n)).toFixed(1)));let d=Math.floor(n),f=qr(n),p=s(i(n)),m=r.querySelector(`.hud-marker`);m.querySelector(`line`).setAttribute(`x1`,f.toFixed(1)),m.querySelector(`line`).setAttribute(`x2`,f.toFixed(1));let h=m.querySelector(`circle`);h.setAttribute(`cx`,f.toFixed(1)),h.setAttribute(`cy`,p.toFixed(1));let g=m.querySelector(`.hud-tip`),_=f+6+66>X.x1+4?f-6-66:f+6;g.setAttribute(`transform`,`translate(${_.toFixed(1)}, ${Math.max(X.y0,Math.min(X.y1-34,p+4)).toFixed(1)})`),g.querySelector(`.hud-tip-time`).textContent=`${Yr(d)}:00`,g.querySelector(`.hud-tip-val`).textContent=i(d).toFixed(1),m.__x=f}animate(e){cancelAnimationFrame(this.raf);let t=this.view.querySelector(`.hud-chart`),n=t.querySelector(`.hud-clip rect`),r=t.querySelector(`.hud-marker`),i=Array.from(this.view.querySelectorAll(`.hud-arc`)),a=r.__x??X.x1,o=X.x1-X.x0+8;n.setAttribute(`width`,`0`),r.classList.remove(`hud-on`);let s=i.length?Number(i[0].dataset.full):0,c=e=>{for(let t of i){let n=Number(t.dataset.start),r=Number(t.dataset.len);t.setAttribute(`stroke-dasharray`,`${Math.max(0,Math.min(r,e*s-n)).toFixed(2)} ${s.toFixed(2)}`)}};c(0);let l=performance.now()+e,u=e=>{let t=Math.max(0,Math.min(1,(e-l)/Br)),i=1-(1-t)**3;n.setAttribute(`width`,(o*i).toFixed(1)),X.x0-4+o*i>=a&&r.classList.add(`hud-on`);let s=Math.max(0,Math.min(1,(e-l)/Vr));c(1-(1-s)**3),(t<1||s<1)&&(this.raf=requestAnimationFrame(u))};this.raf=requestAnimationFrame(u)}};function Gr(e,t,n){let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)}function Kr(e){let t=e.late??e.night,n=e.seed??0,r=e.wobble??0;return i=>{let a=e.night+(e.day-e.night)*Gr(i,e.up[0],e.up[1])-(e.day-t)*Gr(i,e.down[0],e.down[1]);e.lunch&&(a-=e.lunch*Math.exp(-(((i-12.6)/.45)**2))),e.dip&&(a-=e.dip*Math.exp(-(((i-7.4)/.35)**2)));for(let t of e.bumps??[])a+=t.h*Math.exp(-(((i-t.at)/t.w)**2));return a+=r*(.6*Math.sin(i*2.1+n)+.4*Math.sin(i*5.3+n*2)),Math.max(0,a)}}function qr(e){return X.x0+(X.x1-X.x0)*(e/24)}function Jr(e,t){return X.y1-(X.y1-X.y0)*Math.max(0,Math.min(1,e/t))}function Yr(e){return String(e).padStart(2,`0`)}function Xr(e){let t=e===`ok`?`#22a44a`:e===`late`?`#e3a400`:`#e5383b`,n=e===`late`?2:4,r=``;for(let e=0;e<4;e++){let i=3+e*2.5;r+=`<rect x="${1+e*3.2}" y="${12-i}" width="2" height="${i}" rx="0.4" fill="${e<n?t:`#d3d7de`}"/>`}let i=e===`lost`?`<path d="M1 1.5 L13.5 12" stroke="${t}" stroke-width="1.4" stroke-linecap="round"/>`:``;return`<svg class="hud-sig" width="15" height="13" viewBox="0 0 15 13">${r}${i}</svg>`}function Zr(e){return`<span class="hud-st">${Xr(`ok`)}정상 <b>${e.ok}</b></span><span class="hud-st">${Xr(`late`)}지연 <b>${e.late}</b></span><span class="hud-st">${Xr(`lost`)}끊김 <b>${e.lost}</b></span>`}function Qr(){return`<span class="hud-clock"></span>
<span class="hud-top-status"><span class="hud-muted">데이터 수신상태</span>${Zr(zr)}</span>
<span class="hud-bell" title="알림"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2b2f36" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg><i>${zr.alarms}</i></span>
<span class="hud-user"><span class="hud-muted">${zr.dept}</span> <b>${zr.user}</b></span>`}function $r(){let e=(e,t)=>`<span class="hud-lv"><i style="background:${e}"></i>${t}</span>`,t=(e,t)=>`<span class="hud-lv"><i class="hud-lv-sig">${Xr(e)}</i>${t}</span>`;return`<div class="hud-h">이벤트 위험등급</div>
<div class="hud-lv-row">${e(`#22a44a`,`정상`)}${e(`#e3b400`,`주의`)}${e(`#ef4048`,`이상`)}</div>
<div class="hud-h">데이터 수신상태</div>
<div class="hud-lv-row">${t(`ok`,`정상`)}${t(`late`,`지연`)}${t(`lost`,`끊김`)}</div>`}function ei(){return`<div class="hud-h">사무동 운영 현황</div><div class="hud-plate">${Fr.map(e=>`<div class="hud-floor" data-floor="${e.floor}"><span class="hud-fl">${e.name}</span>
<span class="hud-fl-k">역률<br>유효전력</span><span class="hud-fl-v">${e.pf}<br>${e.kw}</span></div>`).join(``)}</div>`}function ti(){return`<div class="hud-h">발전동 운영 현황</div><div class="hud-plate">${Lr.map(e=>`<div class="hud-gt${e.on?``:` hud-off`}"><span class="hud-gt-n">${e.name}</span>
<span class="hud-gt-k">${e.label}</span><span class="hud-gt-v">${e.value}</span></div>`).join(``)}</div><button class="hud-enter">내부 진입</button>`}function ni(e){let t=e.cards.map(e=>`<div class="hud-card"><div class="hud-card-k">${e.label}</div><div class="hud-card-v">${e.value}<small>${e.unit}</small></div></div>`).join(``),n=e.events.reduce((e,t)=>e+t.count,0),r=(e,t)=>e.name===`기타`?Rr:Ir[Math.min(t,Ir.length-1)],i=2*Math.PI*30,a=e.events.length>1?1.6:0,o=0,s=``;e.events.forEach((e,t)=>{let c=e.count/n*i;s+=`<circle class="hud-arc" data-start="${o.toFixed(2)}" data-len="${Math.max(0,c-a).toFixed(2)}" data-full="${i.toFixed(2)}" cx="40" cy="40" r="30" fill="none" stroke="${r(e,t)}" stroke-width="9" stroke-dasharray="0 ${i.toFixed(2)}" stroke-dashoffset="${(-o).toFixed(2)}" transform="rotate(-90 40 40)"/>`,o+=c});let c=e.events.map((e,t)=>`<div class="hud-ev"><i style="background:${r(e,t)}"></i><span class="hud-ev-n" title="${e.name}">${e.name}</span><b>${e.count}건</b><span class="hud-ev-p">${(e.count/n*100).toFixed(1)}%</span></div>`).join(``),l=[0,1,2,3,4].map(t=>e.max*t/4).map(t=>`<line x1="${X.x0}" x2="${X.x1}" y1="${Jr(t,e.max)}" y2="${Jr(t,e.max)}" stroke="#e6e9ef" stroke-width="0.6"/><text x="${X.x0-4}" y="${Jr(t,e.max)+2}" text-anchor="end">${Math.round(t)}</text>`).join(``),u=[0,8,16,24].map(e=>`<text x="${qr(e)}" y="${X.y1+11}" text-anchor="middle">${Yr(e)}:00</text>`).join(``),d=e.floor?`<button class="hud-back" title="사무동 전체"><svg width="8" height="12" viewBox="0 0 8 12"><path d="M6 1 L1.5 6 L6 11" fill="none" stroke="#374151" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:``,f=e.floor?`<rect class="hud-future" y="${X.y0}" height="${X.y1-X.y0}" fill="#dbe8fb" fill-opacity="0.6"/>`:``;return`<div class="hud-title">${d}<span>${e.title}</span></div>
<div class="hud-plate">
  <div class="hud-status">${Zr(e.status)}</div>
  <div class="hud-sec"><div class="hud-sec-h">주요 운영 현황</div><div class="hud-cards">${t}</div></div>
  <div class="hud-sec"><div class="hud-sec-h">시간대별 전력사용량</div>
    <div class="hud-chart-box">
      <svg class="hud-chart" viewBox="0 0 250 150" width="100%">
        <defs>
          <clipPath id="hud-clip" class="hud-clip"><rect x="${X.x0-4}" y="0" width="0" height="150"/></clipPath>
          <linearGradient id="hud-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2cf" stop-opacity="0.55"/><stop offset="1" stop-color="#c9d4e4" stop-opacity="0.12"/></linearGradient>
        </defs>
        <text x="${X.x0-4}" y="7" text-anchor="start" class="hud-unit">kWh</text>
        ${l}${u}
        <g clip-path="url(#hud-clip)">
          ${f}
          <polygon class="hud-l-area" fill="url(#hud-area)"/>
          <polyline class="hud-l-prev" fill="none" stroke="#8fb0e6" stroke-width="1" stroke-dasharray="1.2 1.8"/>
          <polyline class="hud-l-ai" fill="none" stroke="#2f6be0" stroke-width="1.2" stroke-dasharray="4 2.5"/>
          <polyline class="hud-l-act" fill="none" stroke="#1f3f7a" stroke-width="1.6" stroke-linejoin="round"/>
        </g>
        <g class="hud-marker">
          <line y1="${X.y0}" y2="${X.y1}" stroke="#1f2329" stroke-width="0.8" stroke-dasharray="2 2"/>
          <circle r="2.4" fill="#1f3f7a" stroke="#fff" stroke-width="1"/>
          <g class="hud-tip">
            <rect width="66" height="32" rx="3" fill="#fff" stroke="#d6dbe3" stroke-width="0.6"/>
            <text x="5" y="10.5" class="hud-tip-k">현재</text><text x="61" y="10.5" text-anchor="end" class="hud-tip-time hud-tip-k"></text>
            <circle cx="7.5" cy="22" r="1.8" fill="#1f3f7a"/>
            <text x="12" y="25.5" class="hud-tip-v"><tspan class="hud-tip-val"></tspan><tspan class="hud-tip-u" dx="2">kWh</tspan></text>
          </g>
        </g>
      </svg>
      <div class="hud-note">단위: kWh · 집계 구간: 1시간</div>
      <div class="hud-keys"><span><i class="k-act"></i>실측 전력사용량</span><span><i class="k-ai"></i>AI 예측 전력사용량</span><span><i class="k-prev"></i>전일 동시간대</span></div>
    </div>
  </div>
  <div class="hud-sec"><div class="hud-sec-h hud-sec-h2">${e.eventsTitle}<span class="hud-range"></span></div>
    <div class="hud-donut-box">
      <div class="hud-donut"><svg viewBox="0 0 80 80" width="88" height="88"><circle cx="40" cy="40" r="30" fill="none" stroke="#eef1f5" stroke-width="9"/>${s}</svg><div class="hud-donut-c"><span>합계</span><b>${n}<small>건</small></b></div></div>
      <div class="hud-evs">${c}</div>
    </div>
  </div>
  <div class="hud-fill"></div>
  <button class="hud-detail">상세 분석</button>
</div>`}var ri=!1;function ii(){if(ri)return;ri=!0;let e=document.createElement(`style`);e.textContent=`
.hud{position:fixed;z-index:950;touch-action:none;box-sizing:border-box;color:#1f2329;user-select:none;
  font:500 12px/1.3 'Pretendard',system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;}
.hud *{box-sizing:border-box;}
.hud b{font-weight:700;}
.hud-muted{color:#6b7280;font-size:11.5px;}
.hud-sig{flex:none;}
.hud-st{display:inline-flex;align-items:center;gap:4px;color:#2f343b;font-size:12px;}
.hud-st b{font-weight:600;}

/* top status bar */
.hud-top{top:6px;right:6px;min-width:662px;height:56px;display:flex;align-items:center;gap:16px;padding:0 20px;white-space:nowrap;
  background:rgba(255,255,255,0.93);border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,0.16);}
.hud-clock{font-size:15px;font-weight:500;color:#1f2329;white-space:nowrap;}
.hud-top-status{display:inline-flex;align-items:center;gap:9px;margin-left:auto;padding:6px 10px;border-radius:6px;background:#f2f4f7;white-space:nowrap;}
.hud-bell{position:relative;display:inline-flex;margin-left:6px;cursor:pointer;}
.hud-bell i{position:absolute;top:-6px;right:-7px;min-width:14px;height:14px;padding:0 3px;border-radius:7px;background:#f0a020;color:#fff;
  font:700 9px/14px 'Pretendard',system-ui,sans-serif;text-align:center;font-style:normal;}
.hud-user{white-space:nowrap;font-size:12px;}
.hud-user b{font-size:13px;margin-left:3px;}
.hud-top .hud-st,.hud-top .hud-muted{font-size:11px;}

/* legend, bottom left */
.hud-col{position:fixed;left:6px;bottom:6px;width:232px;z-index:950;display:flex;flex-direction:column;gap:8px;pointer-events:none;}
.hud-slot{display:grid;align-items:end;}
.hud-slot > .hud{grid-area:1/1;}
.hud-col > .hud,.hud-slot > .hud{position:relative;left:auto;right:auto;top:auto;bottom:auto;width:100%;}
.hud-legend{pointer-events:auto;padding:14px 16px 12px;border-radius:8px;
  background:rgba(232,235,239,0.82);backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,0.14);}
.hud-legend .hud-h{font-size:14px;font-weight:600;margin:0 0 10px;}
.hud-legend .hud-h + .hud-lv-row{margin-bottom:18px;}
.hud-legend .hud-lv-row:last-child{margin-bottom:0;}
.hud-lv-row{display:flex;gap:14px;}
.hud-lv{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:#2f343b;}
.hud-lv i{width:20px;height:20px;border-radius:50%;border:4px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,0.22);}
.hud-lv i.hud-lv-sig{display:inline-flex;align-items:center;justify-content:center;background:#fff;border:0;width:22px;height:22px;}

/* slide in and out */
.hud-slide-left,.hud-slide-right{transition:transform .55s cubic-bezier(.22,.8,.26,1),opacity .4s ease;opacity:0;pointer-events:none;}
.hud-slide-left{transform:translateX(calc(-100% - 20px));}
.hud-slide-right{transform:translateX(calc(100% + 20px));}
.hud-slide-left.hud-in,.hud-slide-right.hud-in{transform:none;opacity:1;pointer-events:auto;}
.hud-slide-right.hud-in{transition-delay:.05s;}
.hud-slide-right.hud-in.hud-collapsed{transform:translateX(100%);}

/* floor values, left */
.hud-floors{padding:12px 10px 10px;border-radius:8px;
  background:rgba(232,235,239,0.82);backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,0.14);}
.hud-floors .hud-h{font-size:14px;font-weight:600;margin:2px 6px 10px;}
.hud-floors .hud-plate{display:flex;flex-direction:column;gap:8px;padding:8px;background:rgba(255,255,255,0.55);border-radius:6px;}
.hud-floor{display:flex;align-items:center;gap:10px;padding:8px 10px;background:#fff;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,0.06);
  border:1px solid transparent;cursor:pointer;transition:background .15s ease,border-color .15s ease;}
.hud-floor:hover{border-color:#bcd3f5;}
.hud-floor.hud-sel{background:#eef4fd;border-color:#3b7ee8;}
.hud-fl{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid #c9ced6;border-radius:4px;font-weight:700;font-size:13px;background:#fff;}
.hud-floor.hud-sel .hud-fl{border-color:#3b7ee8;color:#1c5fd0;}
.hud-fl-k{font-size:11.5px;color:#4b5563;line-height:1.5;}
.hud-fl-v{margin-left:auto;text-align:right;font-size:12.5px;font-weight:600;line-height:1.5;}

/* power plant, left */
.hud-plant{padding:12px 10px 10px;border-radius:8px;
  background:rgba(232,235,239,0.82);backdrop-filter:blur(6px);box-shadow:0 2px 12px rgba(0,0,0,0.14);}
.hud-plant .hud-h{font-size:14px;font-weight:600;margin:2px 6px 10px;}
.hud-plant .hud-plate{display:flex;flex-direction:column;gap:8px;padding:8px;background:#fff;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,0.06);}
.hud-gt{display:flex;align-items:center;gap:8px;padding:8px;background:#f1f3f6;border-radius:5px;white-space:nowrap;}
.hud-gt-n{padding:5px 8px;border:1px solid #c9ced6;border-radius:4px;background:#fff;font-size:12px;font-weight:700;}
.hud-gt-k{margin-left:auto;font-size:11.5px;color:#4b5563;}
.hud-gt-v{font-size:12.5px;font-weight:600;min-width:22px;text-align:right;}
.hud-gt.hud-off > *{opacity:.4;}
.hud-enter{display:block;width:100%;height:36px;margin-top:8px;border:1px solid #d3d8df;border-radius:6px;background:#fff;color:#1f2329;
  font:600 13px 'Pretendard',system-ui,'Malgun Gothic',sans-serif;cursor:pointer;transition:background .15s ease,border-color .15s ease;}
.hud-enter:hover{background:#eef4fd;border-color:#3b7ee8;}
.hud-enter:disabled{color:#8a919c;background:#f4f5f7;border-color:#d3d8df;cursor:default;}

/* office dashboard, right */
.hud-office{top:68px;right:6px;bottom:6px;width:306px;display:flex;flex-direction:column;padding:6px;border-radius:8px;
  background:rgba(226,229,234,0.78);backdrop-filter:blur(6px);box-shadow:0 2px 14px rgba(0,0,0,0.16);}
.hud-tab{position:absolute;left:-14px;top:50%;width:14px;height:40px;margin-top:-20px;padding:0;border:0;border-radius:6px 0 0 6px;
  background:rgba(255,255,255,0.92);box-shadow:-2px 0 6px rgba(0,0,0,0.12);cursor:pointer;display:flex;align-items:center;justify-content:center;}
.hud-collapsed .hud-tab svg{transform:scaleX(-1);}
.hud-view{flex:1;display:flex;flex-direction:column;min-height:0;}
.hud-view.hud-swap{animation:hud-swap .32s ease;}
@keyframes hud-swap{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}
.hud-title{display:flex;align-items:center;gap:8px;padding:10px 10px 9px;background:#fff;border-radius:6px 6px 0 0;font-size:14px;font-weight:700;}
.hud-back{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:-3px 0;padding:0;border:1px solid #cfd5dd;border-radius:5px;
  background:#fff;cursor:pointer;transition:background .15s ease,border-color .15s ease;}
.hud-back:hover{background:#eef4fd;border-color:#3b7ee8;}
.hud-office .hud-plate{flex:1;display:flex;flex-direction:column;gap:8px;padding:8px 6px 6px;min-height:0;}
.hud-status{display:flex;gap:16px;padding:2px 8px 4px;}
.hud-sec{background:#fff;border-radius:6px;box-shadow:0 1px 2px rgba(0,0,0,0.05);}
.hud-sec-h{padding:9px 12px;font-size:12.5px;font-weight:700;border-bottom:1px solid #eef0f3;}
.hud-sec-h2{display:flex;align-items:center;}
.hud-range{margin-left:auto;font-size:10px;font-weight:500;color:#4b5563;}
.hud-cards{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px;}
.hud-card{padding:7px 8px 6px;border-radius:5px;background:#eef4fd;border:1px solid #d5e3f7;}
.hud-card-k{font-size:10.5px;color:#374151;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.hud-card-v{font-size:21px;font-weight:700;margin-top:2px;letter-spacing:-0.01em;}
.hud-card-v small{font-size:11px;font-weight:500;margin-left:2px;color:#4b5563;}
.hud-chart-box{margin:8px;padding:6px 6px 8px;border:1px solid #e3e7ed;border-radius:5px;}
.hud-chart{display:block;font:500 7px 'Pretendard',system-ui,'Malgun Gothic',sans-serif;fill:#7a818c;overflow:visible;}
.hud-chart .hud-unit{font-size:5.5px;}
.hud-marker{opacity:0;transition:opacity .35s ease;}
.hud-marker.hud-on{opacity:1;}
.hud-tip-k{font-size:6.5px;fill:#5b616b;}
.hud-tip-v{font-size:10.5px;font-weight:700;fill:#1f2329;}
.hud-tip-u{font-size:6px;font-weight:500;fill:#5b616b;}
.hud-note{font-size:9px;color:#6b7280;margin:2px 0 6px 4px;}
.hud-keys{display:flex;justify-content:center;gap:7px;font-size:8.5px;color:#374151;white-space:nowrap;}
.hud-keys span{display:inline-flex;align-items:center;gap:3px;}
.hud-keys i{display:inline-block;width:12px;border-top:1.6px solid #1f3f7a;}
.hud-keys i.k-ai{border-top:1.4px dashed #2f6be0;}
.hud-keys i.k-prev{border-top:1.4px dotted #8fb0e6;}
.hud-donut-box{display:flex;align-items:center;gap:8px;margin:8px;padding:8px 8px 8px 6px;border:1px solid #e3e7ed;border-radius:5px;}
.hud-donut{position:relative;width:88px;height:88px;flex:none;}
.hud-donut-c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.hud-donut-c span{font-size:10px;color:#5b616b;}
.hud-donut-c b{font-size:17px;}
.hud-donut-c small{font-size:8px;font-weight:500;margin-left:1px;color:#5b616b;}
.hud-evs{flex:1;display:flex;flex-direction:column;gap:5px;padding-left:8px;border-left:1px solid #eef0f3;}
.hud-ev{display:flex;align-items:center;gap:5px;font-size:10.5px;}
.hud-ev i{width:6px;height:6px;border-radius:50%;flex:none;}
.hud-ev-n{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:66px;}
.hud-ev b{width:36px;text-align:right;font-weight:700;}
.hud-ev-p{width:32px;text-align:right;color:#5b616b;}
.hud-fill{flex:1;}
.hud-detail{height:34px;border:0;border-radius:6px;background:#1c47a8;color:#fff;font:600 13px 'Pretendard',system-ui,'Malgun Gothic',sans-serif;cursor:pointer;
  box-shadow:0 2px 6px rgba(28,71,168,0.35);transition:background .15s ease;}
.hud-detail:hover{background:#2456c4;}
`,document.head.appendChild(e)}var ai=4,oi=class extends u{static isNeeded(e){return e.trails?.enabled===!0&&e.renderer?.renderMode===ai}ps=null;mesh=null;matrix=new z;scale=new M;pos=new M;noRotation=new q;start(){let e=this.gameObject.getComponent($e);if(!e||!e.particleSystem)return;this.ps=e;let t=Math.max(1,e.main.maxParticles??1e3),n=new Ne(this.resolveGeometry(e),this.resolveMaterial(e),t);n.name=`${this.gameObject.name} (particle meshes)`,n.instanceMatrix.setUsage(ie),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1,n.count=0,n.layers.mask=this.gameObject.layers.mask,n.raycast=()=>{},e.container.add(n),this.mesh=n}onDestroy(){this.mesh?.removeFromParent(),this.mesh?.dispose(),this.mesh=null}onBeforeRender(){let e=this.ps,t=this.mesh,n=e?.particleSystem;if(!e||!t||!n||(t.visible=e.activeAndEnabled,!t.visible))return;let r=t.instanceMatrix.count,i=0;for(let e=0;e<n.particleNum&&i<r;e++){let r=n.particles[e];if(!r||r.age>=r.life)continue;let a=r.size;a.x<=0&&a.y<=0&&a.z<=0||(this.scale.set(a.x,a.y,a.z),this.pos.set(r.position.x,r.position.y,r.position.z),this.matrix.compose(this.pos,this.noRotation,this.scale),t.setMatrixAt(i++,this.matrix))}t.count=i,t.instanceMatrix.needsUpdate=!0}resolveGeometry(e){let t=e.renderer.particleMesh;return t instanceof V?t.geometry:new Ce(.5,16,12)}resolveMaterial(e){let t=e.renderer.particleMaterial,n=t?.name,r=null;if(n&&this.context.scene.traverse(e=>{r||=[].concat(e.material??[]).find(e=>e&&e.name===n&&e!==t&&e.isMeshStandardMaterial)??null}),r)return r;let i=new ve({roughness:1,metalness:0});return t?.color&&i.color.copy(t.color),i}},si=Symbol(`envBoxProjection`),ci=`
uniform float envBoxBlend;
float envBoxWeight() {
    vec3 d = min( vEnvBoxWorldPos - envBoxMin, envBoxMax - vEnvBoxWorldPos ) / envBoxBlend;
    return clamp( min( d.x, min( d.y, d.z ) ), 0.0, 1.0 );
}
vec3 envBoxSky( vec3 dir, float rough ) {
    vec3 above = vec3( 0.066, 0.1, 0.179 ) / ( max( dir.y, 0.0 ) + 0.5 * rough * rough + vec3( 0.063, 0.109, 0.334 ) );
    float w = 0.03 + rough;
    return mix( vec3( 0.072, 0.041, 0.012 ), above, smoothstep( -w, w, dir.y ) );
}`,li=class extends u{probe=null;uniforms={envBoxEnabled:{value:1},envBoxMin:{value:new M},envBoxMax:{value:new M},envBoxProbePos:{value:new M},envBoxBlend:{value:1}};frame=0;skyBlend=0;root;start(){this.probe??=this.context.scene.getComponentInChildren(Y)??null,this.probe?(this.updateBox(),this.patchScene()):(console.warn(`[EnvBoxProjection] No ReflectionProbe in the scene`),this.enabled=!1)}onEnable(){this.uniforms.envBoxEnabled.value=1}onDisable(){this.uniforms.envBoxEnabled.value=0}update(){this.frame++,(this.frame===10||this.frame===120)&&this.patchScene(),this.updateBox()}updateBox(){let e=this.probe;if(!e)return;let t=e.gameObject.worldPosition,n=t.clone().add(e.center),r=e.size.clone().multiplyScalar(.5);this.uniforms.envBoxBlend.value=Math.max(.001,this.skyBlend),this.uniforms.envBoxMin.value.copy(n).sub(r),this.uniforms.envBoxMax.value.copy(n).add(r),this.uniforms.envBoxProbePos.value.copy(t)}patchScene(){(this.root??this.context.scene).traverse(e=>{let t=e;if(!t.isMesh||!t.material||!this.root&&at(e))return;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n)this.patchMaterial(e)})}patchMaterial(e){if(!e.isMeshStandardMaterial||e[si])return;e[si]=!0;let t=this.uniforms,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vEnvBoxWorldPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 envBoxLocal = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
envBoxLocal = batchingMatrix * envBoxLocal;   // 12-22: batched racks / glass: each one's own place, not the batch origin
#endif
#ifdef USE_INSTANCING
envBoxLocal = instanceMatrix * envBoxLocal;
#endif
vEnvBoxWorldPos = ( modelMatrix * envBoxLocal ).xyz;`);let a=this.skyBlend>0,o=K.envmap_physical_pars_fragment.replace(`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );`,`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
${a?`vec3 envBoxDir = reflectVec;`:``}
			reflectVec = envBoxProject( reflectVec );`);if(a)for(let[e,t]of[[`return PI * envMapColor.rgb * envMapIntensity;`,`return PI * envBoxSky( worldNormal, 1.0 );`],[`return envMapColor.rgb * envMapIntensity;`,`return mix( envBoxSky( envBoxDir, roughness ), envMapColor.rgb * envMapIntensity, envBoxWeight() );`]])o.includes(e)||console.warn(`[EnvBoxProjection] three.js changed, not found:`,e),o=o.replace(e,t);r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float envBoxEnabled;
uniform vec3 envBoxMin;
uniform vec3 envBoxMax;
uniform vec3 envBoxProbePos;
varying vec3 vEnvBoxWorldPos;
// world-space reflection direction -> direction from the probe to where the ray hits the box
vec3 envBoxProject( vec3 dir ) {
    vec3 p = vEnvBoxWorldPos;
    if ( envBoxEnabled < 0.5
        || any( lessThan( p, envBoxMin - 0.25 ) )
        || any( greaterThan( p, envBoxMax + 0.25 ) ) ) return dir;
    vec3 d = dir + vec3( 1e-5 ) * ( 1.0 - abs( sign( dir ) ) ); // avoid division by zero
    vec3 tMax = ( envBoxMax - p ) / d;
    vec3 tMin = ( envBoxMin - p ) / d;
    vec3 t = mix( tMin, tMax, step( 0.0, d ) );              // exit plane on each axis
    float dist = max( 0.0, min( min( t.x, t.y ), t.z ) );
    return normalize( p + dir * dist - envBoxProbePos );
}
${a?ci:``}`).replace(`#include <envmap_physical_pars_fragment>`,o)};let r=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(r?.()??``)+`|envBoxProjection`+(this.skyBlend>0?`Sky`:``),e.needsUpdate=!0}},ui=new M(0,-300,0),di=450,fi=600,pi=8e3,mi=class{ctx;settings;links;root=null;at=`outside`;cover=document.createElement(`div`);text=document.createElement(`div`);ref=null;prefetched=null;view={pos:new M,quat:new q,fov:55,near:.05,far:60,box:new W,floor:0};before=null;constructor(e,t,n){this.ctx=e,this.settings=t,this.links=n,this.cover.style.cssText=`position:fixed;inset:0;z-index:940;background:#000;opacity:0;pointer-events:none;transition:opacity ${di}ms ease;display:flex;align-items:center;justify-content:center;touch-action:none;`,this.text.style.cssText=`color:#e8ecf2;font:500 15px/1.4 'Pretendard',system-ui,'Malgun Gothic',sans-serif;opacity:0;transition:opacity .3s ease;`,this.cover.appendChild(this.text),document.body.appendChild(this.cover)}get place(){return this.at}metalBoost={};metalAo={};metalDesat={};get asset(){return this.ref??=p.getOrCreateFromUrl(this.settings.url,this.ctx)}prefetch(){this.root||this.prefetched||(this.prefetched=this.asset.preload().catch(()=>{this.prefetched=null}))}async enter(){if(this.at!==`outside`)return;this.setPlace(`busy`),this.showText(``);let e=setTimeout(()=>this.showText(`발전동 내부를 불러오는 중`),700);try{let[t]=await Promise.all([this.load(),this.fade(!0)]);this.switchIn(t),await this.settled(),clearTimeout(e),this.showText(``),this.setPlace(`inside`),await this.fade(!1)}catch(t){console.error(`[PlantInterior]`,t),clearTimeout(e),it.inside&&this.switchOut(),this.prefetched=null,this.showText(`발전동 내부를 불러오지 못했습니다`),await gi(2200),this.showText(``),await this.fade(!1),this.setPlace(`outside`)}}async leave(){this.at===`inside`&&(this.setPlace(`busy`),await this.fade(!0),this.switchOut(),await gi(120),this.setPlace(`outside`),await this.fade(!1))}setPlace(e){this.at=e,this.links.onPlace(e)}async load(){if(this.root)return this.root;let e=this.asset;this.prefetched&&await this.prefetched;let t=await e.loadAssetAsync();if(!t)throw Error(`could not load `+this.settings.url);return this.prepare(t),this.root=t,t}prepare(e){let t=this.settings,r=this.view;e.position.copy(ui),e.updateMatrixWorld(!0);let i=e.getObjectByName(t.camera);i?(i.getWorldPosition(r.pos),i.getWorldQuaternion(r.quat),r.fov=hi(i).find(e=>e instanceof n)?.fieldOfView??r.fov):console.warn(`[PlantInterior] camera not found:`,t.camera);let a=null;if(e.traverse(e=>{for(let r of hi(e))r instanceof n?(r.enabled=!1,r.gameObject.userData.tag=`Untagged`):r instanceof Ve||r instanceof Be||r instanceof Ge&&r.isBaked?r.enabled=!1:r instanceof Y&&(a??=r,r.center.x*=-1,r.intensity=t.probe.intensity,r.__lightmapIntensityScale=!1)}),t.metal?.length){let n=new Set;e.traverse(e=>{if(e.isMesh)for(let r of[e.material].flat()){if(!r?.isMeshStandardMaterial||n.has(r))continue;let e=t.metal.find(e=>e.materials.test(r.name));if(!e)continue;n.add(r),r.roughness=e.roughness;let i=this.metalBoost[r.name]??={value:e.envIntensity},a=this.metalAo[r.name]??={value:e.ao??0},o=this.metalDesat[r.name]??={value:e.desaturate??0},s=r.onBeforeCompile;r.onBeforeCompile=(e,t)=>{s?.call(r,e,t),e.uniforms.envBoost=i,e.uniforms.metalAo=a,e.uniforms.metalDesat=o,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float envBoost;
uniform float metalAo;
uniform float metalDesat;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
radiance *= envBoost;
radiance = mix( radiance, vec3( dot( radiance, vec3( 0.2126, 0.7152, 0.0722 ) ) ), metalDesat );`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
#ifdef USE_AOMAP
	reflectedLight.indirectSpecular *= pow( saturate( ambientOcclusion ), metalAo );
#endif`)};let c=r.customProgramCacheKey?.bind(r);r.customProgramCacheKey=()=>(c?.()??``)+`|envBoost|metalAo|metalDesat`,r.needsUpdate=!0}})}r.box.setFromObject(e.getObjectByName(t.walls)??e),r.floor=r.box.min.y;let o=a;o&&r.box.setFromCenterAndSize(o.gameObject.getWorldPosition(new M).add(o.center),o.size),r.box.expandByVector(new M(-t.wallGap,0,-t.wallGap)),r.box.min.y=r.floor+t.heights[0],r.box.max.y=r.floor+t.heights[1],r.box.expandByPoint(r.pos),this.toLayer(e),this.ctx.scene.add(e),a?h(e,li,{probe:a,root:e,skyBlend:t.probe.blend}):console.warn(`[PlantInterior] no Reflection Probe in the scene: the metal will look dull`)}toLayer(e){e.traverse(e=>e.layers.set(29))}get controls(){return this.ctx.mainCamera?.getComponent?.(ot)}switchIn(e){let t=this.ctx,n=t.mainCamera,r=this.view,i=this.links.ao;this.before={fov:n.fov,near:n.near,far:n.far,fog:t.scene.fog,background:t.scene.background,ao:i?[i.aoRadius.value,i.falloff.value,i.intensity.value]:[0,0,0],off:this.links.off.map(e=>!!e?.on),look:{saturation:this.links.colour?.saturation.value??0,bloom:{intensity:this.links.bloom?.intensity.value??0,threshold:this.links.bloom?.threshold.value??1,scatter:this.links.bloom?.scatter.value??.7}}},this.toLayer(e),it.inside=!0,t.scene.fog=null,t.scene.background=new N(0),this.setLook(this.settings.look),this.setAo(this.settings.ao.radius,this.settings.ao.falloff,this.settings.ao.intensity);for(let e of this.links.off)e&&(e.on=!1);this.setLens(r.fov,r.near,r.far),this.controls?.enterRoom({pos:r.pos,quat:r.quat,box:r.box,floor:r.floor})}switchOut(){let e=this.before;e&&(this.before=null,it.inside=!1,this.ctx.scene.fog=e.fog,this.ctx.scene.background=e.background,this.setLook(e.look),this.setAo(...e.ao),this.links.off.forEach((t,n)=>{t&&(t.on=e.off[n])}),this.setLens(e.fov,e.near,e.far),this.controls?.leaveRoom())}setLook(e){let{bloom:t,colour:n}=this.links;n&&(n.saturation.value=e.saturation),t&&(t.intensity.value=e.bloom.intensity,t.threshold.value=e.bloom.threshold,t.scatter.value=e.bloom.scatter)}setAo(e,t,n){let r=this.links.ao;r&&(r.aoRadius.value=e,r.falloff.value=t,r.intensity.value=n)}setLens(e,t,n){let r=this.ctx.mainCameraComponent;r&&(r.fieldOfView=e,r.nearClipPlane=t,r.farClipPlane=n);let i=this.ctx.mainCamera;i.fov=e,i.near=t,i.far=n,i.updateProjectionMatrix()}async fade(e){this.cover.style.pointerEvents=e?`auto`:`none`,this.cover.style.opacity=e?`1`:`0`,await gi(480)}showText(e){e&&(this.text.textContent=e),this.text.style.opacity=e?`1`:`0`}async settled(){let e=performance.now(),t=e,n=this.ctx.lodsManager?.manager?.addEventListener?.(`changed`,()=>{t=performance.now()});for(await _i(3),t=performance.now();performance.now()-t<fi&&performance.now()-e<pi;)await gi(50);typeof n==`function`&&n()}};function hi(e){return e.userData?.components??[]}function gi(e){return new Promise(t=>setTimeout(t,e))}function _i(e){return Promise.race([gi(4e3),new Promise(t=>{let n=()=>{e--<=0?t():requestAnimationFrame(n)};n()})])}var vi=[-90,-66],yi=26,bi=8,xi=class{ctx;specs;layer=document.createElement(`div`);svg=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);items=[];root=null;tmp=new M;constructor(e,t){this.ctx=e,this.specs=t,jr(),this.layer.className=`bl-layer bl-hidden`,this.layer.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:900;overflow:hidden;font:600 14px/1.2 'Pretendard',system-ui,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;user-select:none;`,this.svg.setAttribute(`width`,`100%`),this.svg.setAttribute(`height`,`100%`),this.svg.style.cssText=`position:absolute;inset:0;overflow:visible;filter:drop-shadow(0 0 1.5px rgba(0,0,0,0.45));`,this.layer.appendChild(this.svg),document.body.appendChild(this.layer)}get names(){return this.items.map(e=>`${e.spec.title}: ${e.spec.object}`)}attach(e){if(this.root!==e){this.root=e,e.updateMatrixWorld(!0);for(let t of this.specs){let n=e.getObjectByName(t.object);if(!n){console.warn(`[TurbineLabels] object not found:`,t.object);continue}let r=new W().setFromObject(n),[i,a,o]=t.anchor??[.5,1,.5],s=new M(r.min.x+(r.max.x-r.min.x)*i,r.min.y+(r.max.y-r.min.y)*a,r.min.z+(r.max.z-r.min.z)*o);this.items.push({spec:t,anchor:s,label:this.makeLabel(t),dot:this.makeDot(),line:this.makeLine()})}}}update(e){let t=!e||!this.items.length;if(this.layer.classList.contains(`bl-hidden`)!==t&&this.layer.classList.toggle(`bl-hidden`,t),t)return;let n=this.ctx.mainCamera;if(!n)return;let r=this.ctx.renderer.domElement.getBoundingClientRect();for(let e of this.items){let t=this.tmp.copy(e.anchor).project(n),i=t.z>-1&&t.z<1&&Math.abs(t.x)<1.3&&Math.abs(t.y)<1.3,a=i?``:`none`;if(e.label.style.display=e.dot.style.display=e.line.style.display=a,!i)continue;let o=r.left+(t.x*.5+.5)*r.width,s=r.top+(-t.y*.5+.5)*r.height,c=e.label.offsetWidth,l=e.label.offsetHeight,[u,d]=e.spec.offset??vi,f=o+u,p=s+d,m=Math.max(bi,Math.min(f-c,r.right-bi-c)),h=Math.max(bi,p-l);e.label.style.transform=`translate(${Math.round(m)}px, ${Math.round(h)}px)`,e.dot.style.transform=`translate(${o-4.5}px, ${s-4.5}px)`;let g=m+c,_=h+l/2,v=Math.min(g+yi,Math.max(g,o));e.line.setAttribute(`points`,`${g},${_} ${v},${_} ${o},${s}`)}}makeLabel(e){let t=document.createElement(`div`);t.className=`bl-label`,t.style.pointerEvents=`none`;let n=document.createElement(`span`);n.textContent=e.title;let r=document.createElement(`span`);return r.className=e.status===`ok`?`bl-ok`:`bl-ok bl-idle`,r.textContent=e.status===`ok`?`정상`:`비활성`,t.append(n,r),this.layer.appendChild(t),t}makeDot(){let e=document.createElement(`div`);return e.className=`bl-dot`,this.layer.appendChild(e),e}makeLine(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`polyline`);return e.setAttribute(`fill`,`none`),e.setAttribute(`stroke`,`rgba(255,255,255,0.92)`),e.setAttribute(`stroke-width`,`1.2`),e.setAttribute(`stroke-linejoin`,`round`),e.setAttribute(`class`,`bl-line`),this.svg.appendChild(e),e}},Si=[0,.03,-.03,.06,-.06,.09,-.09,.12,-.12,.15,-.15,.18,-.18,.21,-.21,.24,-.24],Ci=[0,.04,-.04,.08,-.08],wi=.015,Ti=.13,Ei=.04,Di=.03,Oi=3;function ki(e,t={}){let n=t.merge??!0,r={vehicles:e.children.length,physicsRemoved:0,meshes:0,merged:0,triangles:0,scaled:0,moved:[],hidden:[],buildingCheck:!1};e.traverse(e=>{let t=e.userData?.components??[];for(let e of[...t]){let t=e?.constructor?.name??``;(e?.isCollider||/Rigidbody|Collider/.test(t))&&(e.enabled=!1,e.destroy?.(),r.physicsRemoved++)}}),t.sizes?.length&&Mi(e,t,r),e.updateMatrixWorld(!0);let i=e.matrixWorld.clone().invert(),a=new Map;for(let t of[...e.children])t.visible&&t.traverse(e=>{let t=e;if(!t.isMesh||!t.geometry||Array.isArray(t.material))return;r.meshes++;let i=t.geometry;if(r.triangles+=(i.index?i.index.count:i.attributes.position.count)/3,!n)return;let o=t.material,s=Object.keys(i.attributes).sort().map(e=>{let t=i.attributes[e];return`${e}:${t.itemSize}${t.normalized?`n`:``}${t.array?.constructor?.name??`?`}`}).join(`,`),c=o.uuid+`|`+s+`|`+(i.index?`i`:`n`),l=a.get(c);l||a.set(c,l={material:o,meshes:[]}),l.meshes.push(t)});if(!n)return r;for(let n of a.values()){if(n.meshes.length<2)continue;let a=null;if(!t.mergeCopies)try{a=Ai(n.meshes,n.material,i)}catch(e){console.warn(`[ParkedVehicles] parts could not be batched, merged instead`,e),a=null}if(a??=ji(n.meshes,n.material,i),a){a.name=`ParkedVehicles_`+(n.material.name||`material`),a.castShadow=n.meshes.some(e=>e.castShadow),a.receiveShadow=n.meshes.some(e=>e.receiveShadow),a.layers.mask=n.meshes[0].layers.mask,e.add(a);for(let e of n.meshes)e.visible=!1;r.merged++}}return r}function Ai(e,t,n){let r=new Map,i=0,a=0;for(let t of e){let e=t.geometry;r.has(e)||(r.set(e,-1),i+=e.attributes.position.count,a+=e.index?e.index.count:0)}let o=new de(e.length,i,a,t);o.sortObjects=!1;for(let e of r.keys())r.set(e,o.addGeometry(e));let s=new z;for(let t of e){let e=o.addInstance(r.get(t.geometry));o.setMatrixAt(e,s.multiplyMatrices(n,t.matrixWorld))}return o.computeBoundingBox(),o.computeBoundingSphere(),o.geometry.boundingBox=o.boundingBox.clone(),o.geometry.boundingSphere=o.boundingSphere.clone(),o}function ji(e,t,n){let r=[];for(let t of e){let e=t.geometry.clone();for(let t of Object.keys(e.morphAttributes))delete e.morphAttributes[t];e.applyMatrix4(new z().multiplyMatrices(n,t.matrixWorld)),r.push(e)}let i=Fe(r,!1);for(let e of r)e.dispose();return i?(i.computeBoundingBox(),i.computeBoundingSphere(),new V(i,t)):null}function Mi(e,t,n){e.updateMatrixWorld(!0);let r=[];for(let n of e.children){if(!n.visible)continue;let e=t.sizes.find(e=>e.name.test(n.name)),i=n.matrixWorld.clone().invert(),a=new W;if(n.traverse(e=>{let t=e;t.isMesh&&t.geometry&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),a.union(t.geometry.boundingBox.clone().applyMatrix4(new z().multiplyMatrices(i,t.matrixWorld))))}),a.isEmpty())continue;let o=e?e.scale/n.scale.x:1,s=Math.max(a.max.x-a.min.x,a.max.z-a.min.z)*n.scale.x*o;r.push({vehicle:n,box:a,factor:o,length:s})}let i=(e,t,n=0,r=0)=>{let i=e.vehicle,a=e.box,o=i.scale.x*t,s=new M((a.min.x+a.max.x)/2,a.min.y,(a.min.z+a.max.z)/2).applyMatrix4(i.matrix),c=new M(1,0,0).applyQuaternion(i.quaternion),l=new M(0,0,1).applyQuaternion(i.quaternion),u=(a.max.x-a.min.x)/2*o,d=(a.max.z-a.min.z)/2*o,[f,p]=d>=u?[l,c]:[c,l];return{center:s.clone().addScaledVector(f,n).addScaledVector(p,r),ax:c,az:l,hx:u,hz:d,bottom:s,height:(a.max.y-a.min.y)*o}},a=r.map(e=>i(e,e.factor)),o=t.scene&&t.renderer?Pi(e,a,t.scene,t.renderer):null;n.buildingCheck=!!o;let s=[];for(let t of[...r].sort((e,t)=>t.length-e.length)){let r=t.vehicle,a=null;e:for(let n of Si)for(let r of Ci){let c=i(t,t.factor,n,r);if(!s.some(e=>Ni(e,c,wi))&&!(o&&o.blocked(e,c))){s.push(c),a={along:n,across:r};break e}}if(!a)r.visible=!1,n.hidden.push(r.name);else{if(t.factor!==1){let e=i(t,1).bottom;r.position.sub(e).multiplyScalar(t.factor).add(e),r.scale.multiplyScalar(t.factor),n.scaled++}if(a.along||a.across){let e=i(t,1),[o,s]=e.hz>=e.hx?[e.az,e.ax]:[e.ax,e.az];r.position.addScaledVector(o,a.along).addScaledVector(s,a.across),n.moved.push(`${r.name} ${a.along}/${a.across}`)}r.updateMatrix()}}e.updateMatrixWorld(!0)}function Ni(e,t,n){let r=t.center.clone().sub(e.center);for(let i of[e.ax,e.az,t.ax,t.az]){let a=e.hx*Math.abs(i.dot(e.ax))+e.hz*Math.abs(i.dot(e.az)),o=t.hx*Math.abs(i.dot(t.ax))+t.hz*Math.abs(i.dot(t.az));if(Math.abs(r.dot(i))>a+o+n)return!1}return!0}function Pi(e,t,n,r){if(!t.length||!r.extensions.has(`EXT_color_buffer_float`))return null;e.updateMatrixWorld(!0);let i=new W,a=0;for(let n of t){let t=Math.hypot(n.hx,n.hz)+.5,r=n.center.clone().applyMatrix4(e.matrixWorld);i.expandByPoint(new M(r.x-t,r.y,r.z-t)).expandByPoint(new M(r.x+t,r.y,r.z+t)),a=Math.max(a,n.height)}let o=i.max.x-i.min.x,s=i.max.z-i.min.z,c=Math.max(Ei,o/4096,s/4096),l=Math.ceil(o/c),u=Math.ceil(s/c),d=i.min.y-.01,f=Ti,p=Ti+a+.5,m=new be(-o/2,o/2,s/2,-s/2,f,p);m.position.set((i.min.x+i.max.x)/2,d,(i.min.z+i.max.z)/2),m.up.set(0,0,1),m.lookAt(m.position.x,d+1,m.position.z),m.updateMatrixWorld(),m.layers.enableAll();let h=new L(l,u,{type:ye}),g=new _({side:2,depthPacking:Oe}),v=[],y=e=>{e.visible&&(e.visible=!1,v.push(e))};y(e),n.traverse(e=>{let t=e;(e.isPoints||e.isLine||e.isSprite||t.isMesh&&!Array.isArray(t.material)&&t.material?.isShaderMaterial)&&y(e)});let b=n.background,x=n.fog,S=n.overrideMaterial,C=r.getRenderTarget(),w=r.getClearColor(new N),T=r.getClearAlpha(),E=r.shadowMap.autoUpdate,D=new Float32Array(l*u*4);try{n.background=null,n.fog=null,n.overrideMaterial=g,r.shadowMap.autoUpdate=!1,r.setRenderTarget(h),r.setClearColor(0,0),r.clear(),r.render(n,m),r.readRenderTargetPixels(h,0,0,l,u,D)}finally{r.setRenderTarget(C),r.setClearColor(w,T),r.shadowMap.autoUpdate=E,n.background=b,n.fog=x,n.overrideMaterial=S;for(let e of v)e.visible=!0;h.dispose(),g.dispose()}let O=new M,k=(e,t)=>{O.set(e,d+1,t).project(m);let n=Math.floor((O.x*.5+.5)*l),r=Math.floor((O.y*.5+.5)*u);if(n<0||r<0||n>=l||r>=u)return 1/0;let i=D[(r*l+n)*4];return i>0?d+f+(1-i)*(p-f):1/0};return{blocked(e,t){let n=t.center.clone().applyMatrix4(e.matrixWorld),r=n.y+t.height+.02,i=Math.max(2,Math.ceil(t.hx/Di)),a=Math.max(2,Math.ceil(t.hz/Di)),o=new M,s=0;for(let e=0;e<=i;e++)for(let c=0;c<=a;c++)if(o.copy(n).addScaledVector(t.ax,(e/i*2-1)*t.hx).addScaledVector(t.az,(c/a*2-1)*t.hz),k(o.x,o.z)<r&&++s>Oi)return!0;return!1}}}var Fi={idleFps:30,idleAfter:2,idle:!1,enabled:!0};function Ii(e){let t=new URLSearchParams(location.search);Fi.enabled=t.get(`idle`)!==`off`;let n=e.targetFrameRate,r=0,i=()=>{r=performance.now(),Fi.idle&&a(!1)};for(let e of[`pointerdown`,`pointermove`,`pointerup`,`wheel`,`touchstart`,`touchmove`,`keydown`])window.addEventListener(e,i,{passive:!0,capture:!0});let a=t=>{Fi.idle=t,e.targetFrameRate=t?Fi.idleFps:n},s=new Float64Array(16);o(()=>{let t=e.mainCamera;if(t){let e=t.matrixWorld.elements,n=!1;for(let t=0;t<16;t++)Math.abs(s[t]-e[t])>1e-5&&(n=!0,s[t]=e[t]);n&&i()}let n=Fi.enabled&&performance.now()-r>Fi.idleAfter*1e3;n!==Fi.idle&&a(n)}),globalThis.__pacing=Fi,t.has(`stats`)&&Li(e)}function Li(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;left:250px;bottom:6px;z-index:960;padding:6px 9px;border-radius:6px;background:rgba(15,20,30,0.78);color:#e8eef8;font:500 11px/1.45 ui-monospace,Consolas,monospace;white-space:pre;pointer-events:none;`,document.body.appendChild(t);let n=0,r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=e=>r(t=>{let r=performance.now();try{e(t)}finally{n+=performance.now()-r}});let i=e.renderer.info;i.autoReset=!1;let o=0,s=0,c=performance.now();a(()=>{o++,s+=i.render.calls,i.reset()}),setInterval(()=>{let r=performance.now(),i=(r-c)/1e3,a=globalThis.__aa,l=globalThis.__water,u=a?.gpuMs>=0?`${a.gpuMs.toFixed(1)} ms`:`-`,d=l?.mirrorStats;t.textContent=`${(o/i).toFixed(0)} fps${Fi.idle?` (idle `+Fi.idleFps+`)`:``}\ncpu  ${o?(n/o).toFixed(1):`-`} ms / frame\ngpu  ${u}\ndraw ${o?Math.round(s/o):`-`} calls\n`+(d?`water mirror ${d.perSecond}/s, ${d.skipped} left out\n`:``)+`${e.renderer.domElement.width} x ${e.renderer.domElement.height}`,o=0,s=0,n=0,c=r},1e3)}var Ri=new URLSearchParams(location.search).has(`shaderlog`),zi=[];if(Ri){globalThis.__shaderLog=zi,globalThis.__shaderLogSummary=()=>{let e={};for(let t of zi){let n=`env ${t.env||`-`} | sun ${t.dirLights}/${t.dirShadows} | ${t.colorSpace} | ${t.from}`;e[n]=(e[n]??0)+1}return Object.entries(e).sort((e,t)=>t[1]-e[1])};let e=()=>{let t=document.querySelector(`needle-engine`)?.context,n=t?.renderer,r=n?.info?.programs;if(!r){setTimeout(e,5);return}let i=r.push.bind(r);r.push=(...e)=>{for(let r of e){let e=String(r.cacheKey??``).split(`,`),i=(Error().stack??``).split(`
`).slice(2,24).map(e=>e.trim().replace(/^at /,``).replace(/\s*\(.*$/,``)).filter(e=>e&&!/^(Array|Object)\./.test(e)),a=t.scene?.environment,o=a?.image??a?.source?.data;zi.push({t:Math.round(performance.now()),name:r.name??``,colorSpace:e[4]??``,env:e[6]??``,dirLights:e[35]??``,dirShadows:e[41]??``,target:n.getRenderTarget()?.texture?.name||(n.getRenderTarget()?`render target`:`screen`),sceneEnv:a?`${a.name} ${o?.height}`:`none`,from:i.slice(0,4).join(` < `),full:i.join(` < `)})}return i(...e)},console.log(`[ShaderLog] recording shader builds: __shaderLog, __shaderLogSummary()`)};e()}if(new URLSearchParams(location.search).has(`starttimes`)){let e=r,n=m,i=t,a={};globalThis.__startTimes=()=>Object.entries(a).filter(e=>e[1]>=0).sort((e,t)=>t[1]-e[1]).map(([e,t])=>`${Math.round(t)} ms  ${e}`);let o=()=>{for(let[t,n]of e._types){let e=n?.prototype;if(e)for(let n of[`awake`,`onEnable`,`start`,`update`]){if(!Object.prototype.hasOwnProperty.call(e,n)||typeof e[n]!=`function`)continue;let r=e[n];if(r.__timed)continue;let i=0;e[n]=function(...e){if(n===`update`&&++i>3)return r.apply(this,e);let o=performance.now();try{return r.apply(this,e)}finally{let e=`${t}.${n}`;a[e]=(a[e]??0)+performance.now()-o}},e[n].__timed=!0}}};o(),globalThis.__startTimesTypes=e._types.size,n.registerCallback(i.ContextCreationStart,o)}var Bi=new URLSearchParams(location.search),Vi=Bi.get(`kick`)!==`off`,Hi=Number(Bi.get(`cap`)??1024),Ui=Bi.get(`meshes`)!==`now`,Wi=Vi,Gi=Bi.get(`sharp`)===`off`?null:/^TS_|Trim|^Lemon |^Area_Buildings|_APT_/i;function Ki(){Bi.get(`lift`)!==`off`&&(Wi=!1,Ji())}var qi=null;function Ji(){let e=qi;if(!Gi||!e)return;let t=new Set;e.scene.traverse(e=>{let n=e;if(n.isMesh)for(let e of Array.isArray(n.material)?n.material:[n.material])e&&!t.has(e)&&(Gi.test(e.name??``)||Gi.test(e.map?.name??``))&&(t.add(e),et.assignTextureLOD(e,0)?.catch?.(()=>{}))})}Vi&&f(e=>{qi=e;let t=e.lodsManager?.manager;!t?.calculateLodLevel||!t?.updateLODs?console.warn(`[LoadKick] progressive loader not found - nothing changed`):(Yi(t),Xi(e,t))},{once:!0});function Yi(e){let t=e.calculateLodLevel.bind(e);e.calculateLodLevel=(e,n,r,i,a)=>{if(t(e,n,r,i,a),!Wi){let e=n.material;Gi&&a.texture_lod>0&&e&&!Array.isArray(e)&&(Gi.test(e.name??``)||Gi.test(e.map?.name??``))&&(a.texture_lod=0);return}if(Ui&&(a.mesh_lod=-1),a.texture_lod<0||!n.material)return;if(Hi<=0){a.texture_lod=-1;return}let o=et.getMaterialMinMaxLODsCount(n.material)?.lods;if(!o?.length)return;let s=Math.round(a.texture_lod);for(;s<o.length-1&&o[s]?.max_height>Hi;)s++;a.texture_lod=s}}function Xi(e,t){let n=e.mainCamera;if(!n)return;let r=new Ee,i=new z,a=[];e.scene.updateMatrixWorld(!0),n.updateMatrixWorld?.(!0),i.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.setFromProjectionMatrix(i),e.scene.traverseVisible(e=>{let t=e;t.isMesh&&t.material&&t.geometry&&(!t.isInstancedMesh&&!t.isBatchedMesh&&(t.geometry.boundingSphere??t.geometry.computeBoundingSphere(),t.frustumCulled&&!r.intersectsObject(t))||a.push(t))});let o=performance.now();t.projectionScreenMatrix?.copy?.(i);let s=0,c=()=>{t.projectionScreenMatrix?.copy?.(i);for(let r of a)try{t.updateLODs(e.scene,n,r,t.targetTriangleDensity)}catch{}++s};for(;s<4;)c();globalThis.__loadKick={meshes:a.length,ms:Math.round(performance.now()-o),at:Math.round(o)}}var Zi=class extends u{materials=/^BuildingPack1Material$/;amount=1;depth=1.1;light=.4;lightsOn=.45;blinds=.3;glassKeep=.55;opaque={Building_1_B:.7};clear={Building_1_B:{roughness:.05,metalness:.5,headOn:.3,tint:[1.12,1.28,1.12],diffuse:.55,sky:2.5}};reflect=.625;tint=1;seed=7;footLight=.68;fullLightAt=110;topLight=1.08;topAt=190;uniforms={facadeRoomPos:{value:null},facadeRoomSize:{value:null},facadeA:{value:new F},facadeB:{value:new F},facadeWall:{value:new N(1,1,1)},facadeGlass:{value:new N(1,1,1)},facadeBuilding:{value:0},facadeOpaque:{value:0},facadeReflect:{value:0},facadeClear:{value:new F(0,0,1,1)},facadeClearTint:{value:new N(1,1,1)},facadeClearLight:{value:new j(1,1)},facadeHeight:{value:new F}};done=new Set;meshes=[];nextScan=0;awake(){let e=new le,t=t=>{let n=e.load(t);return n.flipY=!1,n.colorSpace=``,n.magFilter=n.minFilter=xe,n.generateMipmaps=!1,n};this.uniforms.facadeRoomPos.value=t(`./facade/rooms_pos.png`),this.uniforms.facadeRoomSize.value=t(`./facade/rooms_size.png`)}reseed(){this.seed=Math.floor(Math.random()*1e3)}update(){let e=this.uniforms;e.facadeA.value.set(this.amount,this.depth,this.light,this.glassKeep),e.facadeB.value.set(this.lightsOn,this.blinds,this.seed,2048),e.facadeReflect.value=this.reflect*this.amount,e.facadeHeight.value.set(this.footLight,this.fullLightAt,this.topLight,this.topAt),this.context.time.time<this.nextScan||(this.nextScan=this.context.time.time+1,this.context.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;!Array.isArray(n)&&n?.isMeshStandardMaterial&&this.materials.test(n.name)&&(this.patch(n),this.meshes.includes(t)||(this.meshes.push(t),this.perBuilding(t)))}))}perBuilding(e){let t=this.meshes.length,n=e.onBeforeRender;e.onBeforeRender=(r,i,a,o,s,c)=>{n.call(e,r,i,a,o,s,c);let l=e=>Qi(Math.sin((t+1)*12.9898+(this.seed+e)*78.233)*43758.5453),u=this.tint,d=1+(l(1)-.5)*.18*u,f=(l(2)-.5)*.08*u;this.uniforms.facadeWall.value.setRGB(d*(1+f),d,d*(1-f));let p=(l(3)-.5)*u,m=1+(l(4)-.5)*.25*u;this.uniforms.facadeGlass.value.setRGB(m*(1-.06*p),m*(1+.03*Math.abs(p)),m*(1+.08*p)),this.uniforms.facadeBuilding.value=t,this.uniforms.facadeOpaque.value=this.opaqueOf(e);let h=this.clearOf(e);h?(this.uniforms.facadeClear.value.set(1,h.roughness,h.metalness,h.headOn),this.uniforms.facadeClearTint.value.setRGB(h.tint[0],h.tint[1],h.tint[2]),this.uniforms.facadeClearLight.value.set(h.diffuse,h.sky),this.uniforms.facadeGlass.value.multiply(this.uniforms.facadeClearTint.value)):(this.uniforms.facadeClear.value.set(0,0,1,1),this.uniforms.facadeClearLight.value.set(1,1)),s.uniformsNeedUpdate=!0}}clearOf(e){for(let t=e;t;t=t.parent)for(let e in this.clear)if(t.name?.startsWith(e))return this.clear[e];return null}opaqueOf(e){for(let t=e;t;t=t.parent)for(let e in this.opaque)if(t.name?.startsWith(e))return Math.min(1,Math.max(0,this.opaque[e]));return 0}patch(e){if(this.done.has(e))return;this.done.add(e);let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,this.uniforms),n.fragmentShader=n.fragmentShader.replace(`void main() {`,$i+`
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
`+ea).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
`+ta).replace(`#include <opaque_fragment>`,na+`
#include <opaque_fragment>`)};let n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>n()+`|facade5`,e.needsUpdate=!0}};function Qi(e){return e-Math.floor(e)}var $i=`
uniform sampler2D facadeRoomPos;
uniform sampler2D facadeRoomSize;
uniform vec4 facadeA;
uniform vec4 facadeB;
uniform vec3 facadeWall;
uniform vec3 facadeGlass;
uniform float facadeBuilding;
uniform float facadeOpaque;
uniform float facadeReflect;
uniform vec4 facadeClear;
uniform vec2 facadeClearLight;
uniform vec4 facadeHeight;
float facadeHash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
// two numbers of 11 bits each, packed into the 24 bits of an RGB8 pixel
vec2 facadeUnpack(vec3 c) {
    c = floor(c * 255.0 + 0.5);
    float v = c.r * 65536.0 + c.g * 256.0 + c.b;
    float hi = floor(v / 2048.0);
    return vec2(v - hi * 2048.0, hi);
}
`,ea=`
    vec4 facadeRoom = vec4(0.0);   // room rectangle in the sheet (pixels): x, y, width, height; width 0 = no glass here
    #ifdef USE_MAP
    {
        float sheet = facadeB.w;
        ivec2 texel = clamp(ivec2(floor(fract(vMapUv) * sheet)), ivec2(0), ivec2(int(sheet) - 1));
        vec2 size = facadeUnpack(texelFetch(facadeRoomSize, texel, 0).rgb);
        if (size.x > 0.5 && facadeA.x > 0.0) facadeRoom = vec4(facadeUnpack(texelFetch(facadeRoomPos, texel, 0).rgb), size);
    }
    #endif
    vec3 facadeBase = diffuseColor.rgb;    // the painted glass: its colour tints the room seen through it
    diffuseColor.rgb *= facadeRoom.z > 0.0 ? facadeGlass : facadeWall;
`,ta=`
    if (facadeClear.x > 0.5 && facadeRoom.z > 0.0) {
        roughnessFactor = facadeClear.y;
        metalnessFactor *= facadeClear.z;
    }
`,na=`
    {
        // light by height (world y; the ground of this scene is at 0): darker at the foot, full light higher up
        float worldY = (inverse(viewMatrix) * vec4(-vViewPosition, 1.0)).y;
        float byHeight = mix(facadeHeight.x, 1.0, smoothstep(0.0, facadeHeight.y, worldY));
        byHeight = mix(byHeight, facadeHeight.z, smoothstep(facadeHeight.y, facadeHeight.w, worldY));
        // the glass reflects more (sun and sky), the walls stay as they are
        // 12-18: on clear glass the extra grows towards grazing views (headOn straight on, 1 at grazing)
        float facadeExtra = facadeReflect;
        if (facadeClear.x > 0.5) facadeExtra *= mix(facadeClear.w, 1.0, pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 3.0));
        if (facadeRoom.z > 0.0) outgoingLight += (reflectedLight.directSpecular + reflectedLight.indirectSpecular) * facadeExtra;
        // clear glass: less flat colour, more of the surroundings mirrored
        if (facadeClear.x > 0.5 && facadeRoom.z > 0.0)
            outgoingLight += reflectedLight.indirectSpecular * (facadeClearLight.y - 1.0)
                           - (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) * (1.0 - facadeClearLight.x);
        outgoingLight *= mix(1.0, byHeight, facadeA.x);
    }
    #ifdef USE_MAP
    if (facadeRoom.z > 0.0) {
        float sheet = facadeB.w;
        vec3 p = -vViewPosition;                       // view space, camera at 0
        vec3 dp1 = dFdx(p), dp2 = dFdy(p);
        vec3 n = normalize(cross(dp1, dp2));
        if (dot(n, p) > 0.0) n = -n;                   // towards the camera
        vec2 st = vMapUv * sheet;                      // in sheet pixels
        vec2 dst1 = dFdx(st), dst2 = dFdy(st);
        // how the sheet's pixel coordinates change along the surface (gradient of u and of v, per view unit)
        vec3 perp2 = cross(dp2, n), perp1 = cross(n, dp1);
        float det = dot(dp1, perp2);
        vec3 gradU = (perp2 * dst1.x + perp1 * dst2.x) / det;
        vec3 gradV = (perp2 * dst1.y + perp1 * dst2.y) / det;
        vec3 ray = normalize(p);
        // in the room: x across (0..1), y down (0 = ceiling, 1 = floor), z into the room (0 = glass, 1 = back wall)
        vec3 o = vec3((st - facadeRoom.xy) / facadeRoom.zw, 0.0);
        float widthWorld = facadeRoom.z / max(length(gradU), 1e-6);
        vec3 d = vec3(dot(ray, gradU) / facadeRoom.z, dot(ray, gradV) / facadeRoom.w, dot(ray, -n) / (widthWorld * facadeA.y));
        d.z = max(d.z, 1e-4);
        vec3 tt = vec3(d.x > 0.0 ? (1.0 - o.x) / d.x : -o.x / min(d.x, -1e-6),
                       d.y > 0.0 ? (1.0 - o.y) / d.y : -o.y / min(d.y, -1e-6),
                       1.0 / d.z);
        float t = min(tt.x, min(tt.y, tt.z));
        // how big the room is on screen (pixels): small rooms lose their details first, then become one even
        // colour, so nothing smaller than a few pixels is drawn (that flickered as the camera moved: 12-18)
        float px = min(facadeRoom.z / max(length(dst1), 1e-4), facadeRoom.w / max(length(dst2), 1e-4));
        float detail = smoothstep(6.0, 24.0, px);
        vec3 h = o + d * t;
        // this room's dice
        vec3 roomId = vec3(facadeRoom.xy, facadeBuilding * 17.0 + facadeB.z);
        float r1 = facadeHash(roomId), r2 = facadeHash(roomId + 11.3), r3 = facadeHash(roomId + 23.7), r4 = facadeHash(roomId + 5.1);
        bool on = r1 < facadeB.x;
        vec3 wallCol = mix(vec3(0.82, 0.78, 0.72), vec3(0.70, 0.74, 0.78), r2);    // warm or cool paint
        vec3 lightCol = mix(vec3(1.0, 0.86, 0.66), vec3(0.92, 0.96, 1.0), r3);     // warm or cool lamps
        vec3 col;
        float lit;
        if (tt.z <= t + 1e-5) {               // back wall
            col = wallCol * 0.85;
            // desks or shelves against the back wall in some rooms
            if (detail > 0.5 && r4 < 0.6 && h.y > 0.62 && h.y < 0.78 + 0.12 * r2 && fract(h.x * (2.0 + floor(r3 * 3.0))) > 0.12) col *= 0.35;
            lit = 0.75;
        } else if (tt.y <= t + 1e-5) {        // floor or ceiling
            if (d.y > 0.0) { col = mix(vec3(0.36, 0.33, 0.30), vec3(0.45, 0.45, 0.47), r2); lit = 0.55; }    // floor
            else {
                col = vec3(0.85);                                                                           // ceiling
                lit = 0.7;
                // light panels in rows
                if (on && fract(h.z * 2.5 + 0.5) < 0.14 && abs(h.x - 0.5) < 0.3) col = mix(col, lightCol * 2.6, smoothstep(16.0, 40.0, px));
            }
        } else {                              // side walls
            col = wallCol;
            lit = 0.8;
        }
        // further in = darker; by day the window side is lit, the back is not
        float shade = mix(1.0, 0.35, h.z) * lit;
        vec3 room = col * shade * facadeA.z * (on ? lightCol * 1.4 : vec3(0.55, 0.6, 0.7));
        // blinds down part way, right behind the glass
        if (r2 < facadeB.y) {
            float level = 0.25 + 0.7 * r4;
            if (o.y < level) {
                float slat = smoothstep(0.35, 0.5, fract(o.y * facadeRoom.w / 3.0));
                // the slats are 3 sheet pixels apart: once that is less than ~4 screen pixels, an even grey
                slat = mix(0.5, slat, smoothstep(2.5, 4.5, 3.0 / max(length(dst2), 1e-4)));
                room = mix(vec3(0.78, 0.77, 0.74), vec3(0.62, 0.61, 0.58), slat) * facadeA.z * (on ? 1.3 : 0.9);
            }
        }
        // a room only a few pixels big on screen: its average, so it does not flicker
        // far away: the same even colour for every room (no room-to-room changes that would sparkle)
        room = mix(vec3(0.30, 0.30, 0.31) * facadeA.z, room, detail);
        // glass: reflection grows towards grazing views (Schlick, glass about 4 % head on)
        // seen through tinted glass: a blue curtain wall shows a blue, dimmer room
        vec3 tintCol = facadeBase / max(max(facadeBase.r, facadeBase.g), max(facadeBase.b, 0.02));
        room *= mix(vec3(1.0), tintCol, 0.85) * (0.55 + 0.45 * max(max(facadeBase.r, facadeBase.g), facadeBase.b));
        float cosV = clamp(dot(-ray, n), 0.0, 1.0);
        float fres = 0.04 + 0.96 * pow(1.0 - cosV, 5.0);
        vec3 glassOut = outgoingLight * mix(facadeA.w, 1.0, fres) + room * (1.0 - fres);
        glassOut = mix(glassOut, outgoingLight, facadeOpaque);
        outgoingLight = mix(outgoingLight, glassOut, facadeA.x);
    }
    #endif
`,ra=12,ia=10,aa=600,oa=.25,sa=1,ca=document.getElementById(`loading`),la=ca?.querySelector(`.loading-fill`)??null,ua=0,da=0,fa=!1;function pa(e){da=Math.max(da,Math.min(1,e))}function ma(e,t,n,r=6){let i=(performance.now()-n)/1e3;pa(e+(t-e)*(1-Math.exp(-i/r)))}function ha(){ca&&la&&(ua+=(da-ua)*(fa?.5:.08),da-ua<5e-4&&(ua=da),la.style.width=`${(ua*100).toFixed(2)}%`,ca.setAttribute(`aria-valuenow`,String(Math.round(ua*100))),fa&&ua>=.999?(ca.classList.add(`done`),setTimeout(()=>{ca.remove(),Ki()},400)):requestAnimationFrame(ha))}var Z={},ga=e=>{Z[e]=Math.round(performance.now())},_a=[];globalThis.__longTasks=_a;try{new PerformanceObserver(e=>{for(let t of e.getEntries())_a.push({start:t.startTime,ms:t.duration})}).observe({type:`longtask`,buffered:!0})}catch{}f(()=>ga(`scene`));var va=new URLSearchParams(location.search).get(`warmup`)??`ours`,ya=3,ba=3e3,xa=new URLSearchParams(location.search).get(`hold`)!==`off`;if(xa){let e=null;(va===`ours`||va===`none`)&&m.registerCallback(t.ContextCreationStart,e=>{e.context.renderer.compileAsync=()=>Promise.resolve()}),s(t=>{let n=t;n.renderNow=()=>!1;let r=setTimeout(()=>e?.(),ba);e=()=>{clearTimeout(r),Object.prototype.hasOwnProperty.call(n,`renderNow`)&&delete n.renderNow,Object.prototype.hasOwnProperty.call(n.renderer,`compileAsync`)&&delete n.renderer.compileAsync,ga(`firstFrame`),e=null}},{once:!0}),f(()=>{let t=0,n=()=>{e&&(++t>=ya?e():requestAnimationFrame(n))};requestAnimationFrame(n)},{once:!0})}function Sa(e){ga(`ready`);let t=performance.getEntriesByType(`navigation`)[0];t&&(Z.page=Math.round(t.responseEnd));let n=_a.filter(e=>e.start<Z.ready);Z.frozenMs=Math.round(n.reduce((e,t)=>e+t.ms,0)),Z.longestMs=Math.round(Math.max(0,...n.map(e=>e.ms)));let r=e=>Z[e]===void 0?``:`${e} ${(Z[e]/1e3).toFixed(1)} s`,i=Object.keys(Z).filter(e=>/^(textures|shaders)\d$/.test(e));console.log(`[Load] ${[r(`page`),r(`scene`),r(`firstFrame`),...i.map(r),r(`ready`)].filter(Boolean).join(`, `)}, frozen ${(Z.frozenMs/1e3).toFixed(1)} s in total (longest ${(Z.longestMs/1e3).toFixed(1)} s) (${e})`),globalThis.__loadTimes=Z}if(!ca||!la||new URLSearchParams(location.search).get(`loading`)===`off`)ca?.remove(),Ki();else{requestAnimationFrame(ha);let e=()=>{let n=document.querySelector(`needle-engine`);pa(.55*(typeof n?.loadingProgress01==`number`?n.loadingProgress01:0)),t||requestAnimationFrame(e)},t=!1;requestAnimationFrame(e),f(e=>{t=!0,pa(.55);let n=performance.now(),r=setTimeout(()=>i(`gave up waiting`),ra*1e3),i=e=>{fa||(clearTimeout(r),fa=!0,pa(1),console.log(`[Loading] ready after ${((performance.now()-n)/1e3).toFixed(1)} s (${e})`),Sa(e))};(async()=>{for(let t=0;t<sa;t++){if(await ja(e),ga(`textures`+t),await Pa(e),ga(`shaders`+t),t===0)return`first view ready, details fill in after`;if(!await Na(e))return`textures and effects ready`}return`still loading details after ${sa} passes`})().then(e=>i(e)).catch(e=>{console.warn(`[Loading]`,e),i(`error while waiting`)})})}var Ca=!1,wa=15e3,Ta=/\.(glb|gltf|bin|ktx2|webp|png|jpe?g)(\?|#|$)/i,Ea=new Map;(function(){let e=globalThis.fetch;if(typeof e==`function`){globalThis.fetch=function(t,n){let r=``;try{r=new URL(typeof t==`string`||t instanceof URL?t:t.url,location.href).href}catch{}let i=r&&Ta.test(r);i&&Ea.set(r,performance.now());let a=e.call(this,t,n);return i&&a.catch(()=>Ea.delete(r)),a};try{new PerformanceObserver(e=>{for(let t of e.getEntries())Ea.delete(t.name)}).observe({type:`resource`,buffered:!1})}catch{}}})();function Da(){let e=performance.now();for(let[t,n]of Ea)e-n>wa&&Ea.delete(t);return Ea.size}var Oa=Number(new URLSearchParams(location.search).get(`texwait`)??0),ka=150,Aa=6;async function ja(e){let t=performance.now(),n=!0,r=()=>{n&&(ma(.55,.85,t,8),requestAnimationFrame(r))};requestAnimationFrame(r);let i=performance.now(),a=0,o=Ma(e,()=>{i=performance.now(),a=0});try{await new Promise(e=>{let t=()=>{let n=Z.firstFrame!==void 0||!xa;!n||Da()>0?(i=performance.now(),a=0):a++,n&&Z.firstFrame!==void 0&&performance.now()-Z.firstFrame>=Oa||a>=Aa&&performance.now()-i>ka?e():requestAnimationFrame(t)};requestAnimationFrame(t)})}finally{n=!1,o()}pa(.85)}function Ma(e,t){let n=(e.lodsManager?.manager)?.addEventListener?.(`changed`,t),r=null;try{r=new PerformanceObserver(e=>{e.getEntries().some(e=>/\.(glb|gltf|bin|ktx2|webp|png|jpe?g)(\?|#|$)/i.test(e.name))&&t()}),r.observe({type:`resource`,buffered:!1})}catch{r=null}return()=>{typeof n==`function`&&n(),r?.disconnect()}}async function Na(e){let t=!1,n=Ma(e,()=>{t=!0});return await new Promise(e=>setTimeout(e,aa)),n(),t}async function Pa(e){let t=e.renderer,n=performance.now(),r=!0,i=()=>{r&&(ma(.85,.99,n,3),requestAnimationFrame(i))};requestAnimationFrame(i);try{(va===`all`||va===`ours`)&&!Ca&&t.compileAsync&&e.mainCamera&&await t.compileAsync(e.scene,e.mainCamera),Ca=!0}catch(e){console.warn(`[Loading] compiling ahead failed, waiting for the frames instead`,e)}await new Promise(e=>{let n=-1,r=0,i=performance.now(),a=()=>{let o=performance.now(),s=(o-i)/1e3>oa&&!document.hidden;i=o;let c=t.info?.programs?.length??0;c!==n||s?(n=c,r=0):r++,r>=ia?e():requestAnimationFrame(a)};requestAnimationFrame(a)}),r=!1}var Fa=`KHR_materials_pbrSpecularGlossiness`,Ia=.55,La=class{parser;name=Fa;constructor(e){this.parser=e}extendMaterialParams(e,t){let n=this.parser.json.materials?.[e],r=n?.extensions?.[Fa];if(!r){let e=n?.pbrMetallicRoughness;return e&&e.metallicFactor===0&&(e.roughnessFactor??1)<.05&&!e.metallicRoughnessTexture&&n.alphaMode!==`BLEND`&&(t.roughness=Ia),null}let i=r.diffuseFactor??[1,1,1,1];t.color=new N().setRGB(i[0],i[1],i[2],y),t.opacity=i[3],t.metalness=0,t.roughness=Math.max(Ia,1-(r.glossinessFactor??1));let a=[];return r.diffuseTexture!==void 0&&a.push(this.parser.assignTexture(t,`map`,r.diffuseTexture,U)),Promise.all(a)}};Re({name:`SpecGlossMaterials`,onImport:e=>{e.register(e=>new La(e))}});var Ra=`lightMapTexel.rgb *= lightMapTexel.a * 8.;`,za=`lightMapTexel = conv_sRGBToLinear(lightMapTexel);`,Ba=`vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );`,Va=[`AIDT_01`],Ha={DC:{radius:3,saturation:.35}};if(new URLSearchParams(location.search).get(`lightmap`)===`needle`)console.log(`[UnityLightmapFix] disabled (?lightmap=needle)`);else{let e=K.lights_fragment_maps;e.includes(Ra)&&e.includes(za)?(e=e.replace(Ra,`lightMapTexel.rgb *= 34.493242 * pow( lightMapTexel.a, 2.2 ) * PI; // Unity RGBM (linear) + Lambert PI`).replace(za,``),K.lights_fragment_maps=e):console.warn(`[UnityLightmapFix] Needle's lightmap decode not found - Needle version changed? Lightmap decode not patched.`);let t=globalThis[`needle:codegen_files`]??[],n=Object.entries(Ha).find(([e])=>t.some(t=>t.includes(e+`.glb`)))?.[1],r=`vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );`;if(n&&new URLSearchParams(location.search).get(`lmsmooth`)!==`off`){let e=K.lights_fragment_maps;e.includes(r)?K.lights_fragment_maps=e.replace(r,`vec4 lightMapTexel;
		{
			// decode each tap (Unity RGBM, without the PI that the next line adds) and average
			vec2 lmTexel = 1.0 / vec2( textureSize( lightMap, 0 ) );
			const float R = ${n.radius.toFixed(2)};
			vec3 lmSum = vec3( 0.0 ); float lmW = 0.0;
			#ifdef LM_SHARP
			const int LM_TAPS = 1;
			#else
			const int LM_TAPS = 13;
			#endif
			for ( int i = 0; i < LM_TAPS; i++ ) {
				float fi = float( i );
				// sunflower spiral: even disc coverage with 13 taps
				float r = i == 0 ? 0.0 : sqrt( fi / 12.0 ) * R;
				float a = fi * 2.39996;
				vec4 t = texture2D( lightMap, vLightMapUv + vec2( cos( a ), sin( a ) ) * r * lmTexel );
				float w = exp( -2.0 * ( r * r ) / ( R * R ) );
				lmSum += t.rgb * 34.493242 * pow( t.a, 2.2 ) * w;
				lmW += w;
			}
			vec3 lmDec = lmSum / lmW;
			float lmLum = dot( lmDec, vec3( 0.2126, 0.7152, 0.0722 ) );
			lmDec = mix( vec3( lmLum ), lmDec, ${n.saturation.toFixed(2)} );
			lightMapTexel = vec4( lmDec / 34.493242, 1.0 );   // the decode line below turns it back (a = 1)
		}`):console.warn(`[UnityLightmapFix] lightmap fetch not found - lightmap not smoothed.`)}let i=`iblIrradiance += getIBLIrradiance( geometryNormal );`;e=K.lights_fragment_maps,e.includes(i)?K.lights_fragment_maps=e.replace(i,`
#ifndef USE_LIGHTMAP
		iblIrradiance += getIBLIrradiance( geometryNormal );
#endif`):console.warn(`[UnityLightmapFix] IBL diffuse line not found - lightmapped objects still get probe diffuse light.`);let a=K.lights_fragment_begin;a.includes(Ba)?K.lights_fragment_begin=a.replace(Ba,`
#ifdef USE_LIGHTMAP
	vec3 irradiance = vec3( 0.0 ); // ambient is already baked into the lightmap (Unity behaviour)
#else
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
#endif`):console.warn(`[UnityLightmapFix] ambient line not found - lightmapped objects still get ambient light.`);let o=globalThis[`needle:codegen_files`]??[],s=Va.some(e=>o.some(t=>t.includes(e))),c=new URLSearchParams(location.search).get(`sun`)===`double`;if(s&&!c){let e=`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`,t=K.lights_fragment_begin;t.includes(e)?(K.lights_fragment_begin=t.replace(e,e+` && ! defined( USE_LIGHTMAP )`),console.log(`[UnityLightmapFix] Subtractive scene: lightmapped objects skip the realtime sun`)):console.warn(`[UnityLightmapFix] directional light loop not found - lightmapped objects are lit by the sun twice.`)}}{let e=ze.getStartInstanceCount;ze.getStartInstanceCount=t=>/^Lemon_Tree/i.test(t.name)?64:e(t)}var Ua=new URLSearchParams(location.search).has(`starttimes`),Wa=globalThis.__onStartTimes??={},Q=(e,t)=>{if(!Ua)return f(e,t);let n=(Error().stack??``).split(`
`)[2]?.match(/main\.ts[^:]*:(\d+)/)?.[1]??`?`;return f(t=>{let r=performance.now();try{return e(t)}finally{Wa[`main.ts:`+n]=Math.round(performance.now()-r)}},t)},Ga={AIDT_01:.002},Ka=[`BuildingPack1`,`DC`],qa={AIDT_01:{density:.0025,color:0xbdd4f0,skyColor:0xccdcef,skyHorizon:.35,skyZenith:.07,skyFalloffDeg:9}},Ja=!0;Q(e=>{let t=globalThis[`needle:codegen_files`]??[];if(Ka.some(e=>t.some(t=>t.includes(e)))){if(!e.scene.fog)return;let t=0;e.scene.traverse(e=>{for(let n of e.userData?.components??[])n instanceof Ke&&typeof n.density==`number`&&(t=n.density)}),t>0&&(e.scene.fog=new Se(e.scene.fog.color,t));return}let n=Object.keys(Ga).find(e=>t.some(t=>t.includes(e)));if(!n||!e.scene.fog)return;let r=new Se(e.scene.fog.color,Ga[n]);if(e.scene.fog=r,!qa[n])return;let i=new pt(e,r,qa[n]),a=new URLSearchParams(location.search).get(`haze`);i.set(a===`on`||a!==`off`&&Ja),o(()=>i.update()),window.addEventListener(`keydown`,e=>{if(e.code!==`KeyM`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&i.toggle()}),globalThis.__haze=i});var Ya=`Main_Camera`,Xa=[`Plant_Camera`,`Office_Camera`];Q(e=>{let t=[...new Set([...Xa,...jo.flatMap(e=>e.camera?[e.camera]:[])])].map(t=>e.scene.getObjectByName(t)).filter(e=>!!e);for(let e of t)for(let t of[...e.userData?.components??[]])typeof t.enabled==`boolean`&&(t.enabled=!1);let r=e.scene.getObjectByName(Ya)?.getComponent(n)??null;r||e.scene.traverse(e=>{!r&&!t.includes(e)&&(r=e.getComponent(n)??null)}),r&&e.mainCameraComponent!==r&&e.setCurrentCamera(r)}),Q(e=>{let t=e.mainCamera;if(!t)return;let n=t.getComponent(c);n&&(n.enabled=!1),t.getComponent(ot)||t.addComponent(ot);let r=globalThis[`needle:codegen_files`]??[];if(Za.some(e=>r.some(t=>t.includes(e)))){let e=t.getComponent(ot);e.minZoomDistance=0,e.maxZoomDistance=0,e.minHeight=0,e.maxHeight=0,e.touchPanRange=0,e.orbitKeepAbove=!1,e.wheelStep=.05,r.some(e=>e.includes(`DC.glb`))&&(e.wheelStep=.02,e.panSpeed=.375,e.wheelMaxDistance=20,e.orbitAtClick=!0,e.minHeight=.355-e.groundLevel)}});var Za=[`BuildingPack1`,`DC`];f(e=>{(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(`DC.glb`))&&new URLSearchParams(location.search).get(`signtex`)!==`off`&&new le().load(`./textures/contain_signs.png`,t=>{t.name=`contain_signs`,t.colorSpace=U,t.flipY=!1,t.anisotropy=e.renderer.capabilities.getMaxAnisotropy();let n=!1,r=()=>e.scene.traverse(e=>{if(e.isMesh)for(let r of Array.isArray(e.material)?e.material:[e.material]){let e=r?.map;e&&e!==t&&e.name===`contain_signs`&&(n||=(t.offset.copy(e.offset),t.repeat.copy(e.repeat),t.rotation=e.rotation,t.center.copy(e.center),t.channel=e.channel,t.wrapS=e.wrapS,t.wrapT=e.wrapT,!0),r.map=t,r.needsUpdate=!0)}});r();for(let e of[1,3,6,11,16])setTimeout(r,e*1e3);globalThis.__signTex=t})}),f(e=>{if(!(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(`DC.glb`))||new URLSearchParams(location.search).get(`texlod`)===`off`)return;let t=()=>e.scene.traverse(e=>{e.isMesh&&e.material&&et.assignTextureLOD(e,0)?.catch(()=>{})});for(let e of[1,4,10])setTimeout(t,e*1e3)});function Qa(e,t){let n=e.clone();n.userData={...e.userData??{},wallFade:!0};let r=e.onBeforeCompile?.bind(n);n.onBeforeCompile=(e,n)=>{r?.(e,n),e.uniforms.wallFade=t,e.fragmentShader=`uniform float wallFade;
`+e.fragmentShader.replace(`void main() {`,`void main() {
	if ( wallFade > 0.0 && fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) < wallFade ) discard;`)};let i=e.customProgramCacheKey?.bind(n);return n.customProgramCacheKey=()=>(i?.()??``)+`|wallFade`,n}Q(e=>{if(!(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(`DC.glb`))||new URLSearchParams(location.search).get(`wallfade`)===`off`)return;let t=[],n=new W,r=[];e.scene.traverse(e=>{if(!e.isMesh||!e.geometry||(e.geometry.computeBoundingBox?.(),!e.geometry.boundingBox))return;let t=e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld),n=t.getSize(new M),i=Math.min(n.x,n.z),a=Math.max(n.x,n.z);i<.5&&a>10&&n.y>3&&r.push({mesh:e,bb:t})});for(let e of r)n.union(e.bb);let i=n.getCenter(new M);for(let{mesh:e,bb:n}of r){let r=n.getSize(new M),a=r.x<r.z?`x`:`z`,o=n.getCenter(new M)[a]>i[a]?1:-1,s=o>0?n.min[a]:n.max[a];t.push({mesh:e,axis:a,side:o,plane:s,fade:{value:0},doors:[]})}let a=new Set(r.map(e=>e.mesh));e.scene.traverse(e=>{if(!e.isMesh||!e.geometry?.boundingBox||a.has(e))return;let n=e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld),r=n.getSize(new M),i=Math.min(r.x,r.z),o=Math.max(r.x,r.z);if(r.y>3&&i<.5&&o>.8&&o<=10){let i=n.getCenter(new M),a=t.find(e=>r[e.axis]<.5&&Math.abs(i[e.axis]-e.plane)<.35);if(a){a.doors.push(e);return}}if(!(r.y<1.8||r.y>3.6))for(let i of t){let t=i.axis===`x`?`z`:`x`,a=new W().setFromObject(i.mesh),o=n.getCenter(new M);if(r[i.axis]<.5&&Math.abs(o[i.axis]-i.plane)<.35&&r[t]<3&&o[t]>a.min[t]&&o[t]<a.max[t]){i.doors.push(e);break}}});let s=t.flatMap(e=>e.doors.map(t=>({w:e,bb:new W().setFromObject(t).expandByScalar(.15)}))),c=new Set([...a,...t.flatMap(e=>e.doors)]);e.scene.traverse(e=>{if(!e.isMesh||c.has(e))return;let t=new W().setFromObject(e),n=s.find(e=>e.bb.containsBox(t));n&&n.w.doors.push(e)}),globalThis.__wallFade=t.map(e=>`${e.mesh.name} ${e.axis}${e.side>0?`+`:`-`} ${e.plane.toFixed(2)}${e.doors.length?` + `+e.doors.map(e=>e.name).join(`/`):``}`).join(`, `),o(e=>{let n=e.mainCamera;if(!n)return;let r=n.getWorldPosition(new M),i=Math.min(1,e.time.deltaTime/.3);for(let e of t){let t=(r[e.axis]-e.plane)*e.side>0;e.fade.value=Math.max(0,Math.min(1,e.fade.value+(t?i:-i)));for(let t of[e.mesh,...e.doors]){let n=Array.isArray(t.material)?t.material:[t.material];if(n.some(e=>e&&!e.userData?.wallFade)){let r=n.map(t=>t.userData?.wallFade?t:Qa(t,e.fade));t.material=Array.isArray(t.material)?r:r[0]}t.visible=e.fade.value<1}}})}),Q(e=>{let t=e.mainCamera?.getComponent(ot);if(!t)return;let n=null;e.scene.traverse(e=>{!n&&typeof e.name==`string`&&e.name.toLowerCase()===`center`&&(n=e)}),n=null,t.orbitPivot=n,n&&setTimeout(()=>t.faceOrbitPivot(),300),t.autoOrbitSpeed=0,t.orbitBounds=null,globalThis.__orbitPivot=n?n.name:`none`}),Q(e=>{for(let t of e.scene.getComponentsInChildren($e))oi.isNeeded(t)&&!t.gameObject.getComponent(oi)&&t.gameObject.addComponent(oi)}),Q(e=>{let t=e.scene.getComponentsInChildren(Y);for(let e of t)e.__lightmapIntensityScale=!1;t.length&&h(e.scene,li)});{let e=`lightMapTexel.rgb *= 34.493242 * pow( lightMapTexel.a, 2.2 ) * PI;`,t=K.lights_fragment_maps;new URLSearchParams(location.search).get(`deband`)===`off`||(t.includes(e)?K.lights_fragment_maps=t.replace(e,e+`
    {
        vec2 lmTexel = 1.0 / vec2( textureSize( lightMap, 0 ) );
        vec3 lmC = lightMapTexel.rgb;                                   // decoded centre (linear)
        float lmStep = max( 34.493242 * pow( texture2D( lightMap, vLightMapUv ).a, 2.2 ) * PI / 255.0, 1e-5 );   // one 8-bit step here
        float lmN = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
        vec3 lmSum = lmC;
        float lmW = 1.0;
        for ( int i = 0; i < 12; i ++ ) {
            float fi = float( i );
            float ang = ( fi + lmN ) * 2.39996323;                      // golden angle, turned per pixel
            float rad = 64.0 * sqrt( ( fi + fract( lmN * 13.7 ) ) / 12.0 );
            vec4 t = texture2D( lightMap, vLightMapUv + vec2( cos( ang ), sin( ang ) ) * rad * lmTexel );
            vec3 smp = t.rgb * 34.493242 * pow( t.a, 2.2 ) * PI;
            vec3 dd = abs( smp - lmC );
            float ok = step( max( dd.r, max( dd.g, dd.b ) ), max( 2.5 * lmStep, 0.12 * max( lmC.r, max( lmC.g, lmC.b ) ) ) );
            lmSum += smp * ok;
            lmW += ok;
        }
        lightMapTexel.rgb = lmSum / lmW;
    }
    `):console.warn(`[DC deband] lightmap decode line not found (UnityLightmapFix off or changed?) - lightmaps not debanded`))}var $a=.2;Q(e=>{let t=0,n=!1;for(let r of e.scene.getComponentsInChildren(Xe))for(let e of r.sharedProfile?.components??[]){let r=e;r.postExposure!==void 0&&(t=Number(r.postExposure.value)||0),e instanceof Je&&r.active!==!1&&(n=Number(r.mode?.value??r.mode)===2)}let r={linear:0,reinhard:1,reinhard2:2,uncharted2:4,cineon:5,aces:6,agx:7,neutral:8},i=r[new URLSearchParams(location.search).get(`tonemap`)??``];globalThis.__tonemap=e=>(i=r[e],n=e===`aces`,e in r?e:`unknown: `+Object.keys(r).join(` `)),i!==void 0&&(n=i===r.aces);let a=e.scene.getComponentsInChildren(Xe).flatMap(e=>(e.sharedProfile?.components??[]).filter(e=>e instanceof Je));if(o(()=>{if(i!==void 0)for(let e of a){let t=e._tonemappingEffect;t&&t.mode!==i&&(t.mode=i)}}),new URLSearchParams(location.search).has(`tmtag`)&&(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(`DC.glb`))){let e=[`aces`,`agx`,`neutral`,`cineon`,`reinhard`,`uncharted2`,`reinhard2`,`linear`],t=document.createElement(`div`);t.style.cssText=`position:fixed;left:12px;top:10px;z-index:1000;padding:4px 10px;border-radius:6px;background:rgba(0,0,0,0.55);color:#fff;font:600 13px/1.4 system-ui,sans-serif;pointer-events:none;letter-spacing:0.02em`;let n=Object.keys(r).find(e=>r[e]===i)??`aces`,a=()=>{t.textContent=`Tone mapping: `+n.toUpperCase()+(n===`aces`?` (Unity)`:``)+`   [1]`};a(),document.body.appendChild(t),window.addEventListener(`keydown`,t=>{(So(t,`Digit1`)||So(t,`Numpad1`))&&(n=e[(e.indexOf(n)+1)%e.length],globalThis.__tonemap(n),a())})}let s=new URLSearchParams(location.search).get(`ev`),c=s!==null&&isFinite(Number(s))?Number(s):$a,l=2**(t+c),u=()=>2**ko.look.exposure*(n?.6:1);o(e=>{e.renderer.toneMappingExposure=it.inside?u():l*(n?.6:1)*(globalThis.__time?.exposure??1)*(globalThis.__sceneExposure??1)})});var eo={AIDT_01:{radius:.6,falloff:1,intensity:4},BuildingPack1:{radius:9,falloff:1,intensity:6},DC:{radius:.16,falloff:1,intensity:2}};Q(e=>{if(new URLSearchParams(location.search).get(`ao`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(eo).find(e=>t.some(t=>t.includes(e))),r=e.scene.getComponentsInChildren(Xe).find(e=>e.sharedProfile);if(!n||!r)return;let i=eo[n],a=new qe;a.quality=Ye.High,a.screenspaceRadius=!1,a.aoRadius.value=i.radius,a.falloff.value=i.falloff,a.intensity.value=i.intensity,r.addEffect(a),globalThis.__ao=a});var to={AIDT_01:{materials:/^(TS_LandMark[A-D]_Inst|Area_Buildings_APT_Inst)( \d+)?$/,factor:.3}};Q(e=>{if(new URLSearchParams(location.search).get(`metal`)===`unity`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(to).find(e=>t.some(t=>t.includes(e)));if(!n)return;let{materials:r,factor:i}=to[n],a=new Set;e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])e&&!a.has(e)&&typeof e.metalness==`number`&&r.test(e.name)&&(a.add(e),e.metalness*=i)})});var no=[`AIDT_01`];Q(e=>{if(new URLSearchParams(location.search).get(`water`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[];no.some(e=>t.some(t=>t.includes(e)))&&e.scene.getObjectByName(`water`)&&(globalThis.__water=h(e.scene,Ct))});var ro={AIDT_01:{name:`Area_Horizon`,below:-5,to:-9}};Q(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(ro).find(e=>t.some(t=>t.includes(e)));if(!n)return;let{name:r,below:i,to:a}=ro[n],o=e.scene.getObjectByName(r);if(!o?.isMesh)return;o.updateWorldMatrix(!0,!1);let s=o.matrixWorld.clone().invert(),c=o.geometry.attributes.position,l=o.position.clone(),u=0;for(let e=0;e<c.count;e++)l.fromBufferAttribute(c,e).applyMatrix4(o.matrixWorld),l.y>=i||(l.y=a,l.applyMatrix4(s),c.setXYZ(e,l.x,l.y,l.z),u++);c.needsUpdate=!0,o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere(),globalThis.__horizonMoved=u});var io={AIDT_01:[`car`]},ao=[{name:/^bus/i,scale:.135},{name:/^car/i,scale:.145},{name:/^van/i,scale:.16},{name:/^truck/i,scale:.155}];Q(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(io).find(e=>t.some(t=>t.includes(e)));if(!n)return;let r=new URLSearchParams(location.search).get(`vehicles`),i={merge:r!==`raw`,mergeCopies:r===`merged`,sizes:r===`scaled`?ao:[],scene:e.scene,renderer:e.renderer},a=[];for(let t of io[n]){let n=e.scene.getObjectByName(t);n&&a.push(ki(n,i))}globalThis.__vehicles=a});var oo={AIDT_01:[{x:-27.82,y:-1.89,z:6.21,diameter:.58,scale:.95},{x:-25.28,y:-1.89,z:6.21,diameter:.58,scale:1.05},{x:-18.31,y:-1.89,z:6.21,diameter:.58,scale:1},{x:-15.77,y:-1.89,z:6.21,diameter:.58,scale:.9},{x:-11.04,y:-1.9,z:6.21,diameter:.58,scale:1.05},{x:-8.5,y:-1.9,z:6.21,diameter:.58,scale:.95},{x:-1.53,y:-1.9,z:6.21,diameter:.58,scale:1},{x:1.01,y:-1.9,z:6.21,diameter:.58,scale:1.1}]},so=!0,co=11/3,lo=1.2,uo=new M(1,0,0).normalize(),fo=15,po=.4;Q(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(oo).find(e=>t.some(t=>t.includes(e)));if(!n)return;let r=[];e.scene.traverse(e=>{if(!/^steam/i.test(e.name)||e.name===`SteamPlumes`)return;let t=e.getWorldPosition(new M),n=e.getWorldScale(new M).x||1;r.push({x:t.x,y:t.y,z:t.z,diameter:.58*n,scale:n})});let i=r.length?r:oo[n],a=h(e.scene,Bt,{stacks:i,windDirection:uo.clone(),height:co,topRadius:lo}),o=new URLSearchParams(location.search).get(`steam`),s=o===`on`||o!==`off`&&so;a.enabled=s,window.addEventListener(`keydown`,e=>{if(e.code!==`KeyN`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(s=!s)});let c=null;l(()=>{c??=document.getElementById(`cfdx-bar`);let e=!!c&&c.style.display!==`none`,t=s&&!e;a.enabled!==t&&(a.enabled=t)}),globalThis.__steam=a});var mo=[`AIDT_01`,`BuildingPack1`],ho={BuildingPack1:{sun:{maxFootprint:250,normalBias:.15,reachGround:!0},detail:{length:3,thickness:1.5,strength:.65},detailOn:!1}},go=!0;Q(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!mo.some(e=>t.some(t=>t.includes(e))))return;let n=new URLSearchParams(location.search),r=ho[Object.keys(ho).find(e=>t.some(t=>t.includes(e)))??``];n.get(`shadow`)!==`off`&&(globalThis.__sunShadow=h(e.scene,Gt,r?.sun));let i=e.scene.getComponentsInChildren(Xe).find(e=>e.sharedProfile);if(!i)return;let a=new or,s=n.get(`detail`),c=s===`on`?!0:s===`off`?!1:r?.detailOn??go;a.on=c,i.addEffect(a),r?.detail&&Object.assign(a,r.detail);let l=new M(0,1,0),u=new M,d=new M;o(e=>{let t=e.mainCamera,n=e.scene.getObjectByProperty(`isDirectionalLight`,!0),r=!!n?.target&&n.intensity>0;for(let e=n;r&&e;e=e.parent)e.visible||(r=!1);a.on=c&&r,t&&r&&(l.copy(n.getWorldPosition(u)).sub(n.target.getWorldPosition(d)).normalize(),a.updateView(t,l))}),window.addEventListener(`keydown`,e=>{if(e.code!==`KeyB`||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(c=!c)}),globalThis.__detailShadows=a});var _o={AIDT_01:{materials:/^(TS_LandMarkA_Inst|TS_LandMarkB_Inst|TS_LandMarkD_Inst|Area_Buildings_APT_Inst)( \d+)?$/,roughness:.05,reflectivity:1,tint:.5,skyLift:1,paneTilt:1.2,panes:{"":64,Area_Buildings_APT_Inst:32},rules:{TS_LandMarkA_Inst:{blueMax:.19,greenMin:.045,metal:[.6,.76],rough:[.62,.78]},TS_LandMarkD_Inst:{blueMax:.19},"TS_LandMarkD_Inst 1":{blueMax:.19},"TS_LandMarkD_Inst 2":{blueMax:.19}},captureSize:512,captureAt:[2,8,20]}};Q(e=>{let t=new URLSearchParams(location.search).get(`glass`);if(t===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys(_o).find(e=>n.some(t=>t.includes(e)));if(!r)return;let i={..._o[r]};t===`sky`&&(i.captureSize=0);let a=new Vn(i);a.apply(e.scene),o(e=>{it.inside||a.tick(e)}),globalThis.__glass=a});var vo=[`AIDT_01`];Q(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!vo.some(e=>t.some(t=>t.includes(e))))return;let n=new URLSearchParams(location.search);n.get(`treelook`)!==`off`&&!n.get(`tree`)&&(globalThis.__treeLook=h(e.scene,fn)),n.get(`treeshadow`)!==`off`&&n.get(`shadow`)!==`off`&&(globalThis.__groundShadows=h(e.scene,en)),n.get(`foliage`)!==`off`&&(globalThis.__foliage=h(e.scene,an,{windDirection:uo.clone()}));let r=on[n.get(`tree`)??``];if(r){let t=e.scene.getObjectByName(`tree`);if(!t){console.warn(`[TreeSwap] no 'tree' group in the scene`);return}let n=new dn(e,t,r);globalThis.__treeSwap=n,n.load().catch(e=>console.error(`[TreeSwap]`,e)),l(()=>n.update())}});var yo={AIDT_01:{materials:/^(TS_LandMark[A-D]_Inst|BuildingP_Internal_FactoryRoof_Inst)( \d+)?$/,ground:/^Land/,panels:[{materials:/^TS_LandMarkD_Inst( \d+)?$/,rect:[0,.9375,1,1],modules:[80,10]}]},BuildingPack1:{materials:/^BuildingPack1Material$/,ground:/^Plane$/,panels:[],patchSize:40,stainSize:12,grainSize:2.5,streakSize:3,wallBase:1,wallBaseHeight:5,groundCell:1}};Q(e=>{if(new URLSearchParams(location.search).get(`weather`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(yo).find(e=>t.some(t=>t.includes(e)));n&&(globalThis.__weather=h(e.scene,Pn,yo[n]))});var bo={AIDT_01:{lamps:/^TS_LandMark[A-D]_Inst( \d+)?$/,lampHeights:[-6.25,-3.6]}};Q(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(bo).find(e=>t.some(t=>t.includes(e)));if(!n)return;let r=globalThis,i=new URLSearchParams(location.search).get(`time`),a=i===`sunset`?Zn:i===`night`?1:i!==null&&isFinite(Number(i))?Math.min(1,Math.max(0,Number(i))):0;r.__time=h(e.scene,$n,{value:a,lampMaterials:bo[n].lamps,lampHeights:bo[n].lampHeights,stacks:oo[n]??[],haze:r.__haze,steam:r.__steam,foliage:r.__foliage,glass:r.__glass,water:r.__water}),xo[n]&&(r.__bridges=h(e.scene,ar,{bridges:xo[n],time:r.__time}))});var xo={AIDT_01:[{towers:[[-206.3,-45.3],[-154.3,-66.6]]},{towers:[[-112.9,143.3],[-77,142]]}]};function So(e,t){if(e.code!==t||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return!1;let n=e.target;return n instanceof HTMLInputElement&&n.type===`range`||!n||n.tagName!==`INPUT`&&n.tagName!==`TEXTAREA`&&!n.isContentEditable}var Co=[`AIDT_01`,`BuildingPack1`,`DC`],wo=!1,To=!0,Eo=!1;Q(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!Co.some(e=>t.some(t=>t.includes(e))))return;let n=e.scene.getComponentsInChildren(Xe).find(e=>e.sharedProfile);if(!n)return;let r=new URLSearchParams(location.search),i=(e,t)=>r.get(e)===`on`||r.get(e)!==`off`&&t,a=new hr;a.on=i(`clouds`,wo),n.addEffect(a),a.direction=Math.atan2(uo.z,uo.x)*180/Math.PI;let s=new vr;s.on=i(`grade`,To),s.grainOn=i(`grain`,Eo),s.grainSize=Math.max(1,window.devicePixelRatio||1),n.addEffect(s);let c=new M(0,1,0),l=new M,u=new M;o(e=>{s.updateLook(e.time.time);let t=e.mainCamera,n=e.scene.getObjectByProperty(`isDirectionalLight`,!0);if(!t||!n?.target)return;c.copy(n.getWorldPosition(l)).sub(n.target.getWorldPosition(u)).normalize();let r=e.scene.fog;a.updateView(t,c,e.time.time,r?.isFogExp2?r.density:0)}),window.addEventListener(`keydown`,e=>{So(e,`KeyC`)&&(a.on=!a.on),So(e,`KeyG`)&&(s.on=!s.on)}),globalThis.__clouds=a,globalThis.__grade=s;let d=globalThis.__time;d&&(d.grade=s)});var Do=[`AIDT_01`],Oo=`발전동`,ko={url:`./assets/AIDT_Engine.glb`,camera:`Turbine_Camera`,walls:`PowerPlant12_Wall`,wallGap:.05,heights:[.35,1.5],ao:{radius:.3,falloff:1,intensity:8},look:{exposure:.3,saturation:0,bloom:{intensity:.25,threshold:1,scatter:.5}},probe:{intensity:2,blend:0},metal:[{materials:/^GasTrubine1_Inst$/,roughness:.45,envIntensity:2,ao:2},{materials:/^GasTrubine2_Inst$/,roughness:.45,envIntensity:1.3,ao:2,desaturate:.8}]},Ao=[{object:`PV_Turbin1`,title:`가스터빈 GT-01`,status:`ok`},{object:`PV_Turbin2`,title:`가스터빈 GT-02`,status:`off`}],jo=[{title:`가스 누출 시뮬레이션`,status:`warn`,objects:[`PV_BuildingP_E`],hover:!1,anchor:[.4,.3],camera:`Gas_Camera`},{title:`발전동`,status:`ok`,objects:[`PV_BuildingP_W`],hover:!0,anchor:[.5,.3],camera:`Plant_Camera`},{title:`사무동`,status:`ok`,objects:/^BP_BuildingO_/,hover:!0,anchor:[.5,.5],camera:`Office_Camera`,floors:[{name:`1층`,objects:[`BP_BuildingO_GF01`]},{name:`2층`,objects:[`BP_BuildingO_GF02`]},{name:`3층`,objects:[`BP_BuildingO_GF03`]},{name:`4층`,objects:[`BP_BuildingO_GF04`,`BP_BuildingO_GF05`]}]},...[[1,[-90,-50]],[2,[-60,-20]],[3,[-60,-110]],[4,[-90,-66]]].map(([e,t])=>({title:`가스 누출 예상 지점 - ${e}`,status:`warn`,point:`point_${e}`,under:`가스 누출 시뮬레이션`,camera:`point_${e}_Camera`,offset:t}))];Q(e=>{let t=globalThis[`needle:codegen_files`]??[];if(!Do.some(e=>t.some(t=>t.includes(e))))return;let n=e.scene.getComponentsInChildren(Xe).find(e=>e.sharedProfile),r=null;n&&(r=new Tr,n.addEffect(r));let i=new Dr(e,jo,r),a=new Wr;a.onFloorClick=e=>i.selectFloor(e),a.onFloorHover=e=>i.previewFloor(e),a.onBack=()=>i.selectFloor(null);let o=globalThis,s=e=>(n?.sharedProfile?.components)?.find(t=>t.typeName===e)??null,c=new mi(e,ko,{ao:o.__ao,bloom:s(`Bloom`),colour:s(`ColorAdjustments`),off:[o.__detailShadows,o.__clouds],onPlace:e=>a.setPlantPlace(e)});a.onEnterPlant=()=>c.enter(),a.onLeavePlant=()=>c.leave(),window.addEventListener(`keydown`,e=>{So(e,`Escape`)&&c.leave()}),o.__interior=c;let u=new xi(e,Ao);o.__turbines=u;let d=new Xn(fo,e=>{o.__steam&&(o.__steam.windDrift=e),o.__clouds&&(o.__clouds.speed=po*e),o.__foliage&&(o.__foliage.wind=e)});o.__wind=d;let f=!0;l(e=>{i.paused=c.place!==`outside`,i.update(e.time.deltaTime),c.root&&u.attach(c.root),u.update(c.place===`inside`&&i.labelsOn);let t=i.atBuilding===Oo;a.setPlant(t),t&&!e.mainCamera?.getComponent?.(ot)?.moving&&c.prefetch();let n=i.labelsOn&&!it.inside;n!==f&&(f=n,o.__time&&(o.__time.panelVisible=n),d.visible=n);let r=i.atBuilding===`사무동`;a.setOffice(r),a.setFloor(r?i.selectedFloor:null)}),window.addEventListener(`keydown`,e=>{(So(e,`Digit1`)||So(e,`Numpad1`))&&(i.labelsOn=!i.labelsOn)}),globalThis.__labels=i,globalThis.__hud=a,globalThis.__outline=r});var Mo=[`AIDT_01`,`BuildingPack1`,`DC`],No=1.5,Po=9e6,Fo=[[!1,2],[!1,4],[!1,8]],Io=1,Lo=12,Ro=[9,8];Q(e=>{let t=new URLSearchParams(location.search).get(`aa`);if(t===`off`)return;let n=globalThis[`needle:codegen_files`]??[];if(!Mo.some(e=>n.some(t=>t.includes(e))))return;let r=e.renderer.capabilities.getMaxAnisotropy(),i=()=>{e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])for(let t of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`emissiveMap`]){let n=e?.[t];!n?.isTexture||n.isRenderTargetTexture||n.anisotropy>=r||(n.anisotropy=r,n.needsUpdate=!0)}})},s=0,c=e.renderer.getContext(),u=c.getExtension(`EXT_disjoint_timer_query_webgl2`),d=[],f=null,p=-1,m=-1;u&&(l(()=>{f||d.length>6||document.hidden||(f=c.createQuery(),f&&c.beginQuery(u.TIME_ELAPSED_EXT,f))}),a(e=>{f&&=(c.endQuery(u.TIME_ELAPSED_EXT),d.push(f),null);let t=c.getParameter(u.GPU_DISJOINT_EXT);for(;d.length&&c.getQueryParameter(d[0],c.QUERY_RESULT_AVAILABLE);){let n=d.shift(),r=c.getQueryParameter(n,c.QUERY_RESULT)/1e6;c.deleteQuery(n),!t&&r>0&&(p=p<0?r:p+(r-p)*.1,m=e.time.realtimeSinceStartup)}}));let h=e.scene.getComponentsInChildren(Xe).find(e=>e.sharedProfile),g=e.renderer.capabilities.maxSamples,_=Fo.length-1,v=Fo.map(()=>0),y=Fo.map(()=>0),b=Io,x=-1,S=-1,C=``,w=t=>{let n=Math.min(2,window.devicePixelRatio),r=e.renderer.domElement,i=Math.max(1,r.clientWidth*r.clientHeight*n*n),a=Math.min(No,t?No:Math.sqrt(Po/i));return a>=1.2?Math.round(n*a*100)/100:0},T=e=>{let[n,r]=Fo[b],i=n?w(t===`high`):0,a=Math.min(g,r),o=i+`/`+a;if(o===C)return;C=o,e.devicePixelRatio=i>0?i:`auto`,h&&(h.multisampling=a);let s=p>=0?`, ${p.toFixed(1)} ms on the graphics card`:``;console.log(`[AA] step ${b}: ${a} x smoothing${i>0?`, picture drawn ${i} x larger`:``}${s}`)},E=e=>{let[t,n]=Fo[e];return t&&w(!1)===0?!1:e===0||n<=g||t!==Fo[e-1][0]},D=(e,t)=>E(e)&&v[e]<2&&t>=y[e];o(e=>{let n=e.time.realtimeSinceStartup;if(n>=s&&(s=n+(n<90?2:15),i()),t===`high`){b=_,T(e);return}for(x<0&&(x=n+4);b>0&&!E(b);)b--;if(T(e),document.hidden){S=-1,x=Math.max(x,n);return}if(n-x<3){S=-1;return}let r=p>=0&&n-m<2,a=e.time.smoothedFps;if(!r&&Fi.idle){S=-1;return}let o=r?p>Lo:a<48,c=e=>r?p<Ro[e]:a>=55;if(o&&b>0)S<0?S=n:n-S>1.5&&(v[b]++,y[b]=n+30,b--,x=n,S=-1,T(e));else if(S=-1,b<_&&n-x>6&&c(b)){let t=b+1;for(;t<_&&!E(t);)t++;D(t,n)&&(b=t,x=n,T(e))}}),globalThis.__aa={get gpuMs(){return p>=0&&e.time.realtimeSinceStartup-m<2?p:-1},get info(){let t=e.renderer.domElement,n=p>=0?`${p.toFixed(1)} ms on the graphics card`:u?`graphics card time not measured yet`:`graphics card time not available, frame rate decides`;return`step ${b} (${C}), picture ${t.width} x ${t.height}, ${e.time.smoothedFps.toFixed(0)} fps, ${n}, too heavy so far: ${v.join(` `)}`}}}),Q(e=>Ii(e)),Q(e=>{if(!new URLSearchParams(location.search).has(`check`))return;let t=document.createElement(`pre`);t.style.cssText=`position:fixed;left:8px;top:8px;z-index:99999;margin:0;padding:8px 10px;max-width:70vw;white-space:pre-wrap;font:12px/1.4 monospace;color:#e8f4ff;background:rgba(0,0,0,0.78);border-radius:6px;user-select:text`,document.body.appendChild(t);let n=e.renderer.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`),i=r?String(n.getParameter(r.UNMASKED_RENDERER_WEBGL)):`?`,a=globalThis,o=()=>{let n={};e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){if(!e||![`rack`,`body`,`glass`].includes(e.name))continue;let t=String(e.customProgramCacheKey?.()??``).split(`|`).slice(1).map(e=>e.trim()).filter(e=>e&&e.length<40&&!/\s/.test(e)).join(` `);n[e.name]=t||`(none)`}}),t.textContent=[`CHECK  `+location.href,`rack inside: `+(a.__rackInside?.uCabN?.value??`missing`)+`   led blink: `+(a.__ledBlink?.uLedCount?.value??`missing`),...Object.entries(n).map(([e,t])=>e+`: `+t),`pixel ratio `+devicePixelRatio+`, canvas `+e.renderer.domElement.width+` x `+e.renderer.domElement.height,`aa: `+(a.__aa?.info??`-`),`gpu: `+i].join(`
`)};o(),setInterval(o,2e3)});var zo=[`BuildingPack1`];Q(e=>{if(new URLSearchParams(location.search).get(`facade`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[];zo.some(e=>t.some(t=>t.includes(e)))&&(globalThis.__facade=h(e.scene,Zi))});var Bo=`BuildingPack1`,Vo=/^Lemon_Tree/i,Ho=new M(1,0,0);Q(e=>{if(!(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(Bo)))return;let t=new URLSearchParams(location.search),n=e.scene.children.find(e=>e.name===`tree`);n||(n=new fe,n.name=`tree`,e.scene.add(n));let r=[];e.scene.traverse(e=>{Vo.test(e.name)&&!e.isBatchedMesh&&!(e.parent&&Vo.test(e.parent.name))&&r.push(e)});for(let e of r)n.attach(e);t.get(`treelook`)!==`off`&&(globalThis.__bp1TreeLook=h(e.scene,_n)),t.get(`foliage`)!==`off`&&(globalThis.__bp1Foliage=h(e.scene,Dn,{windDirection:Ho.clone()})),t.get(`flare`)!==`off`&&(globalThis.__bp1Flare=h(e.scene,On))}),Q(e=>{if(!(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(`BuildingPack1`)||e.includes(`DC.glb`))||new URLSearchParams(location.search).get(`sharpen`)===`off`)return;let t=e.scene.getComponentsInChildren(Xe).find(e=>e.sharedProfile);if(!t)return;let n=new kn;t.addEffect(n),o(()=>n.update()),globalThis.__bp1Sharpen=n});var Uo={DC:{mirror:!1,material:`floor`,coat:.25,blur:.1,strength:1,coatPower:1.5,skipSmallerThan:0,skipLowerThan:0,resolutionScale:.4,samples:4,distanceBlur:6,distanceFade:6,distanceFadeMin:.35,distanceStreak:.06,highlightSoft:2,skipMaterials:[`Light`,`rack`]}};Q(e=>{if(new URLSearchParams(location.search).get(`floor`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(Uo).find(e=>t.some(t=>t.includes(e+`.glb`)));if(!n)return;let r=Uo[n],i=[];if(e.scene.traverse(e=>{let t=e;t.isMesh&&(Array.isArray(t.material)?t.material:[t.material]).some(e=>e?.name===r.material)&&i.push(t)}),!i.length)return;let a=$[n],o=new URLSearchParams(location.search),s=[];if(a?.lights&&o.get(`lights`)!==`off`){let t=Go(i,a.lights);a.lights.show===!1&&(t.visible=!1),e.scene.add(t)}for(let t of s)t.visible=!1,e.scene.add(t);if(a?.contact&&o.get(`contact`)!==`off`&&Ko(e.scene,i,a.contact),(a?.floorTint||a?.floorGain)&&o.get(`tint`)!==`off`){let e=new Set;for(let t of i)for(let n of Array.isArray(t.material)?t.material:[t.material])n?.name===r.material&&!e.has(n)&&(e.add(n),n.color.set(a.floorTint??`#ffffff`).multiplyScalar(Number(o.get(`floorgain`)??a.floorGain??1)))}a?.grade&&globalThis.__grade&&(Object.assign(globalThis.__grade,a.grade),o.get(`grain`)===`off`?globalThis.__grade.grainOn=!1:o.get(`grain`)===`on`&&(globalThis.__grade.grainOn=!0),a.grade.grainSize&&(globalThis.__grade.grainSize=a.grade.grainSize*Math.max(1,window.devicePixelRatio||1))),(r.mirror!==!1||o.get(`mirror`)===`on`)&&(globalThis.__floor=h(e.scene,ht,{floors:i,coat:r.coat,blur:r.blur,strength:r.strength,coatPower:r.coatPower,skipSmallerThan:r.skipSmallerThan,skipLowerThan:r.skipLowerThan,resolutionScale:r.resolutionScale,samples:r.samples,mirrorOnly:s,...(()=>{let t=a?.ambient?.shade?.real;if(!t?.crease||o.get(`real`)===`off`)return{};let n=qo(e.scene,a.ambient.shade.materials);return{creaseDark:t.crease,creaseWidth:t.creaseWidth??.05,creaseRoom:n.inner,creaseBoxes:n.pillars}})(),...o.get(`distblur`)===`off`?{}:{distanceBlur:r.distanceBlur??0,distanceFade:r.distanceFade??0,distanceFadeMin:r.distanceFadeMin??.3},...o.get(`streak`)===`off`?{}:{distanceStreak:r.distanceStreak??0,highlightSoft:r.highlightSoft??0},...o.get(`lightrefl`)!==`on`&&r.skipMaterials?{skipMaterials:r.skipMaterials}:{},...o.get(`tiles`)===`off`?{}:a?.tiles??{}}))}),Q(e=>{let t=new URLSearchParams(location.search);if(t.get(`decals`)===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys($).find(e=>n.some(t=>t.includes(e+`.glb`))),i=r?$[r].decals:void 0;i&&setTimeout(()=>{let n=performance.now(),r=Wo(e.scene),a=t.get(`decals`)!==`rays`&&Mn.print===r?Mn.list:void 0,o=mr(e.scene,{...i,cached:a,strength:Number(t.get(`decalk`)??i.strength)},(t,n)=>e.physics.raycastFromRay({origin:t,direction:n},{maxDistance:1})[0]);globalThis.__decals={...o,print:r,cached:!!a,ms:Math.round(performance.now()-n)},a||console.info(`[decals] new layout: paste into src/scripts/DcDecalsCache.ts`,JSON.stringify({print:r,list:o.list}))},1500)});function Wo(e){let t=0,n=0,r=0,i=new M;return e.traverseVisible(e=>{if(!e.isMesh||e.isInstancedMesh)return;e.geometry.boundingBox||e.geometry.computeBoundingBox();let a=e.geometry.boundingBox;e.getWorldPosition(i),i.y>.6||!a||(t++,n+=Math.round(i.x*10),r+=Math.round(i.z*10))}),`${t}:${n}:${r}`}Q(e=>{let t=new URLSearchParams(location.search);if(t.get(`weather`)===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys($).find(e=>n.some(t=>t.includes(e+`.glb`))),i=r?$[r].weather:void 0;if(!i)return;let a={wGrime:{value:Number(t.get(`grime`)??i.grime)},wPatch:{value:i.patch},wSpecks:{value:Number(t.get(`specks`)??i.specks)},wTile:{value:i.tile},wTileSize:{value:i.tileSize??.6}};globalThis.__weather=a;let o=e=>{if(e.__weather)return;e.__weather=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,a),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWeatherW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWeatherW = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWeatherW;
uniform float wGrime, wPatch, wSpecks, wTile, wTileSize;
float wHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float wNoise( vec2 p ) {
    vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( wHash( i ), wHash( i + vec2( 1, 0 ) ), f.x ), mix( wHash( i + vec2( 0, 1 ) ), wHash( i + vec2( 1, 1 ) ), f.x ), f.y );
}
float wFbm( vec2 p ) { return 0.5 * wNoise( p ) + 0.3 * wNoise( p * 2.03 + 17.0 ) + 0.2 * wNoise( p * 4.1 + 31.0 ); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
    vec2 q = vWeatherW.xz;
    // soft grime patches (metres): fbm over a threshold set by wPatch, with a finer breakup inside
    float g = smoothstep( 1.0 - wPatch, 1.0 - wPatch + 0.35, wFbm( q * 0.35 ) ) * ( 0.6 + 0.4 * wNoise( q * 3.0 ) );
    // per-tile tone
    float t = wHash( floor( q / wTileSize ) + 7.0 ) - 0.5;
    // small specks (a few mm .. 1 cm)
    float s = step( 0.985, wHash( floor( q * 90.0 ) ) ) * smoothstep( 0.45, 0.6, wNoise( q * 1.3 + 5.0 ) );
    vec3 dirt = vec3( 1.0, 0.97, 0.92 );   // grime is a touch warm
    diffuseColor.rgb *= mix( vec3( 1.0 ), dirt, g ) * ( 1.0 - wGrime * g ) * ( 1.0 + 2.0 * wTile * t ) * ( 1.0 - wSpecks * 6.0 * s );
}`)},e.customProgramCacheKey=()=>(n?.()??``)+`|weather`,e.needsUpdate=!0},s=0,c=()=>{e.scene.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])t?.name===`floor`&&o(t)}),++s<20&&setTimeout(c,500)};c()}),Q(e=>{let t=new URLSearchParams(location.search);if(t.get(`grout`)===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys($).find(e=>n.some(t=>t.includes(e+`.glb`))),i=r?$[r].grout:void 0;if(!i)return;let a={gStrength:{value:Number(t.get(`groutk`)??i.strength)}};globalThis.__grout=a;let o=e=>{if(e.__grout||!e.normalMap)return;e.__grout=!0,i.normalScale&&e.normalScale.setScalar(i.normalScale);let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,a),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float gStrength;`).replace(`#include <map_fragment>`,`#include <map_fragment>
{
    vec2 gN = texture2D( normalMap, vNormalMapUv ).xy * 2.0 - 1.0;
    diffuseColor.rgb *= 1.0 - gStrength * smoothstep( 0.06, 0.45, length( gN ) );
}`)},e.customProgramCacheKey=()=>(n?.()??``)+`|grout`,e.needsUpdate=!0},s=0,c=()=>{e.scene.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])t?.name===i.material&&o(t)}),++s<20&&setTimeout(c,500)};c()}),Q(e=>{if(new URLSearchParams(location.search).get(`ceilmirror`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].ceilMirror:void 0;if(!r)return;let i=[];e.scene.traverse(e=>{e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).some(e=>e?.name===r.material)&&i.push(e)});let a=jn(e,i,r);a&&o(a)});var $={DC:{lights:{show:!1,height:4.19,size:[1.2,.6],spacing:[6,4.2],margin:1.2,brightness:2.2,ceiling:0},grout:{material:`ceiling`,strength:.35},ceilMirror:{material:`OH_Contain_Roof`,base:.12,edge:.4,power:3,resolutionScale:.6,blurLevel:0,sheetOpacity:.06,area:[16.8,-10.5,22.4,10.5],skipObjects:[`DC_Containment`]},decals:{material:`floor`,aisle:[18.75,-10.2,20.4,9.4],room:[-26.6,-10.2,24,9.4],strength:.7},floorGain:1.4,blink:{material:`rack`,activity:.65,slow:.25,off:.003,speed:.7,peak:2.2},probe:{off:[],plain:[],plainLevel:.3},bloom:{intensity:.038,threshold:3},exposureEv:0,grade:{contrast:.22,vignette:.28,grainOn:!1,grain:.015,grainLift:0,grainSize:.5,grainTint:new N(1,1,1)},sky:.12,ambient:{wall:.45,ceiling:.95,ceilingFill:1.15,aoRadius:.2,aoIntensity:1.4,lamps:{intensity:22,angle:75,color:`#e6eeff`,panelColor:`#eef3ff`,fillColor:`#f0f4ff`},envIntensity:.4,shade:{materials:[`Default`,`ceiling`],start:0,bottom:1.15,top:.6,curve:.8,ceilingMiddle:1,ceilingReach:4,pools:0,ceilingEdge:1,detail:{grid:.6,line:0,lineDark:.8,tileVariation:0,base:.1,baseDark:.3,grime:.1},real:{edge:.2,edgeWidth:.025,face:.12,plaster:.08,contact:.25,contactHeight:.4,crease:0,creaseWidth:.01}}}}};function Go(e,t){let n=new W;for(let t of e)n.expandByObject(t);let r=Math.max(1,Math.floor((n.max.x-n.min.x-2*t.margin)/t.spacing[0])+1),i=Math.max(1,Math.floor((n.max.z-n.min.z-2*t.margin)/t.spacing[1])+1),a=(n.min.x+n.max.x)/2,o=(n.min.z+n.max.z)/2,s=new Ae(t.size[0],t.size[1]).rotateX(Math.PI/2),c=new I({color:new N().setScalar(t.brightness),side:2,fog:!1}),l=new Ne(s,c,r*i);l.name=`CeilingLights (mirror only)`;let u=new z,d=0;for(let e=0;e<r;e++)for(let n=0;n<i;n++)l.setMatrixAt(d++,u.makeTranslation(a+(e-(r-1)/2)*t.spacing[0],t.height,o+(n-(i-1)/2)*t.spacing[1]));l.frustumCulled=!1;let f=new fe;if(f.name=`Ceiling (mirror only)`,f.add(l),t.ceiling>0){let e=n.max.x-n.min.x+2,r=n.max.z-n.min.z+2,i=new V(new Ae(e,r).rotateX(Math.PI/2),new I({color:new N().setScalar(t.ceiling),side:2,fog:!1}));i.position.set(a,t.height+.03,o),i.frustumCulled=!1,f.add(i)}return globalThis.__ceilingLights=f,f}function Ko(e,t,n){let r=t.reduce((e,t)=>Math.max(e,new W().setFromObject(t).max.y),-1/0),i=[];e.traverse(e=>{let t=e;if(t.isMesh){for(let e=t;e;e=e.parent)if(!e.visible)return;(Array.isArray(t.material)?t.material:[t.material]).some(e=>n.materials.includes(e?.name))&&i.push(new W().setFromObject(t))}});let a=[],o=(e,t)=>e.min.x<=t.max.x+.1&&t.min.x<=e.max.x+.1&&e.min.z<=t.max.z+.1&&t.min.z<=e.max.z+.1;for(let e of i){let t=e.clone();for(let e=a.length-1;e>=0;e--)o(a[e],t)&&(t.union(a[e]),a.splice(e,1));a.push(t)}let s=a.filter(e=>e.min.y<r+.4&&e.max.y-e.min.y>1.2),c=new fe;c.name=`Rack contact shadows`;for(let e of s){let t=e.max.x-e.min.x,i=e.max.z-e.min.z,a=n.margin,o=new G({uniforms:{uHalf:{value:[t/2,i/2]},uFull:{value:[t/2+a,i/2+a]},uMargin:{value:a},uStrength:{value:n.strength}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
                uniform vec2 uHalf; uniform vec2 uFull; uniform float uMargin; uniform float uStrength; varying vec2 vUv;
                void main() {
                    vec2 p = abs( ( vUv - 0.5 ) * 2.0 * uFull );
                    vec2 q = max( p - uHalf, 0.0 );
                    float d = length( q );                               // distance from the rack's footprint (0 under it)
                    float a = 1.0 - clamp( d / uMargin, 0.0, 1.0 );
                    gl_FragColor = vec4( 0.0, 0.0, 0.0, uStrength * a * a * ( 3.0 - 2.0 * a ) );
                }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new V(new Ae(t+2*a,i+2*a).rotateX(-Math.PI/2),o);s.position.set((e.min.x+e.max.x)/2,r+.002,(e.min.z+e.max.z)/2),s.renderOrder=-1,s.name=`Rack contact shadow`,c.add(s)}return e.add(c),c.updateMatrixWorld(!0),globalThis.__contactShadows=c,c}function qo(e,t){let n=[];e.traverse(e=>{let r=e;if(!r.isMesh||!(Array.isArray(r.material)?r.material:[r.material]).some(e=>t.includes(e?.name)))return;let i=new W().setFromObject(r);i.max.y-i.min.y>3&&n.push(i)});let r=new W;for(let e of n)r.union(e);let i=r.getCenter(new M),a=new F(-1e5,-1e5,1e5,1e5),o=[];for(let e of n){let t=e.max.x-e.min.x,n=e.max.z-e.min.z;t>.3&&n>.3&&t<2.5&&n<2.5?o.length<16&&o.push(new F(e.min.x,e.min.z,e.max.x,e.max.z)):n<.5&&t>5?e.max.z<i.z?a.y=Math.max(a.y,e.max.z):a.w=Math.min(a.w,e.min.z):t<.5&&n>5&&(e.max.x<i.x?a.x=Math.max(a.x,e.max.x):a.z=Math.min(a.z,e.min.x))}return{inner:a,pillars:o}}var Jo=16,Yo=64;function Xo(e,t,n,r){let i=new W;for(let e of t)i.expandByObject(e);let a=-1/0,o=new Set,s=[],c=new W;if(e.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material])n.materials.includes(e?.name)&&(o.add(e),c.setFromObject(t),c.max.y-c.min.y<.01&&c.min.y>i.max.y+1?a=Math.max(a,c.max.y):c.max.y-c.min.y>3&&c.max.x-c.min.x<2.5&&c.max.z-c.min.z<2.5&&c.max.x-c.min.x>.3&&c.max.z-c.min.z>.3&&s.length<Jo&&!s.some(e=>e.x===c.min.x&&e.y===c.min.z)&&s.push(new F(c.min.x,c.min.z,c.max.x,c.max.z)))}),!o.size)return;isFinite(a)||(a=i.max.y+4);let l=new URLSearchParams(location.search).get(`real`)!==`off`,u={uShadeFloor:{value:i.max.y},uShadeCeiling:{value:a},uShadeRoomMin:{value:new M(i.min.x,0,i.min.z)},uShadeRoomMax:{value:new M(i.max.x,0,i.max.z)},start:{value:n.start},bottom:{value:n.bottom},top:{value:n.top},curve:{value:n.curve},ceilingMiddle:{value:n.ceilingMiddle},ceilingReach:{value:n.ceilingReach},ceilingEdge:{value:n.ceilingEdge??n.top},pools:{value:n.pools??0},poolPower:{value:r?.power??0},poolCount:{value:Math.min(r?.positions.length??0,Yo)},poolPos:{value:Array.from({length:Yo},(e,t)=>r?.positions[t]?.clone()??new M)},detailOn:{value:n.detail&&new URLSearchParams(location.search).get(`detail`)!==`off`?1:0},gridOrigin:{value:new M(r?.gridOrigin?.[0]??0,0,r?.gridOrigin?.[1]??0)},grid:{value:n.detail?.grid??.6},line:{value:n.detail?.line??0},lineDark:{value:n.detail?.lineDark??1},tileVariation:{value:n.detail?.tileVariation??0},base:{value:n.detail?.base??0},baseDark:{value:n.detail?.baseDark??1},grime:{value:n.detail?.grime??0},pillarCount:{value:s.length},pillars:{value:Array.from({length:Jo},(e,t)=>s[t]?.clone()??new F)},roomCenter:{value:new M((i.min.x+i.max.x)/2,0,(i.min.z+i.max.z)/2)},edge:{value:l?n.real?.edge??0:0},edgeWidth:{value:n.real?.edgeWidth??.03},face:{value:l?n.real?.face??0:0},plaster:{value:l?n.real?.plaster??0:0},contact:{value:l?n.real?.contact??0:0},contactHeight:{value:n.real?.contactHeight??.4},crease:{value:l?n.real?.crease??0:0},creaseWidth:{value:n.real?.creaseWidth??.05},roomInner:{value:qo(e,n.materials).inner}};for(let e of o){let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uShadeFloor=u.uShadeFloor,n.uniforms.uShadeCeiling=u.uShadeCeiling,n.uniforms.uShadeRoomMin=u.uShadeRoomMin,n.uniforms.uShadeRoomMax=u.uShadeRoomMax,n.uniforms.uShadeStart=u.start,n.uniforms.uShadeBottom=u.bottom,n.uniforms.uShadeTop=u.top,n.uniforms.uShadeCurve=u.curve,n.uniforms.uShadeMiddle=u.ceilingMiddle,n.uniforms.uShadeReach=u.ceilingReach,n.uniforms.uShadeCeilEdge=u.ceilingEdge,n.uniforms.uPools=u.pools,n.uniforms.uPoolPower=u.poolPower,n.uniforms.uPoolCount=u.poolCount,n.uniforms.uPoolPos=u.poolPos,n.uniforms.uDetOn=u.detailOn,n.uniforms.uDetOrigin=u.gridOrigin,n.uniforms.uDetGrid=u.grid,n.uniforms.uDetLine=u.line,n.uniforms.uDetLineDark=u.lineDark,n.uniforms.uDetTileVar=u.tileVariation,n.uniforms.uDetBase=u.base,n.uniforms.uDetBaseDark=u.baseDark,n.uniforms.uDetGrime=u.grime,n.uniforms.uPillarN=u.pillarCount,n.uniforms.uPillar=u.pillars,n.uniforms.uRoomC=u.roomCenter,n.uniforms.uEdge=u.edge,n.uniforms.uEdgeW=u.edgeWidth,n.uniforms.uFace=u.face,n.uniforms.uPlaster=u.plaster,n.uniforms.uContact=u.contact,n.uniforms.uContactH=u.contactHeight,n.uniforms.uCrease=u.crease,n.uniforms.uCreaseW=u.creaseWidth,n.uniforms.uRoomIn=u.roomInner,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vShadeWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vShadeWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vShadeWorld;
uniform float uShadeFloor, uShadeCeiling, uShadeStart, uShadeBottom, uShadeTop, uShadeCurve, uShadeMiddle, uShadeReach, uShadeCeilEdge;
uniform vec3 uShadeRoomMin, uShadeRoomMax;
uniform float uPools, uPoolPower;
uniform int uPoolCount;
uniform vec3 uPoolPos[ ${Yo} ];
uniform float uDetOn, uDetGrid, uDetLine, uDetLineDark, uDetTileVar, uDetBase, uDetBaseDark, uDetGrime;
uniform vec3 uDetOrigin;
uniform int uPillarN;
uniform vec4 uPillar[ ${Jo} ];
uniform vec3 uRoomC;
uniform float uEdge, uEdgeW, uFace, uPlaster, uContact, uContactH, uCrease, uCreaseW;
uniform vec4 uRoomIn;
float shadeHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float shadeNoise( vec2 p ) {
    vec2 i = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( shadeHash( i ), shadeHash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( shadeHash( i + vec2( 0.0, 1.0 ) ), shadeHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
// join line: not a ruler-straight even stripe, a little wider / darker here and there along it (like real paint and caulk)
float creaseLine( float d, float along, float width, float dark ) {
    float wv = mix( 0.55, 1.5, shadeNoise( vec2( along * 1.7, 7.1 ) ) ) * mix( 0.85, 1.15, shadeNoise( vec2( along * 9.0, 2.3 ) ) );
    float dv = mix( 0.45, 1.25, shadeNoise( vec2( along * 0.55, 3.3 ) ) );
    float c = 1.0 - smoothstep( 0.0, width * wv + fwidth( d ), max( d, 0.0 ) );
    return 1.0 - dark * dv * c * c;
}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{
    float h = clamp( ( vShadeWorld.y - uShadeFloor - uShadeStart ) / max( uShadeCeiling - uShadeFloor - uShadeStart, 0.01 ), 0.0, 1.0 );
    float shade = mix( uShadeBottom, uShadeTop, pow( smoothstep( 0.0, 1.0, h ), uShadeCurve ) );
    vec3 wN = inverseTransformDirection( normal, viewMatrix );
    if ( wN.y < -0.7 ) {
        // ceiling: as dark as the wall top along the walls, lighter towards the middle of the room
        vec2 d = min( vShadeWorld.xz - uShadeRoomMin.xz, uShadeRoomMax.xz - vShadeWorld.xz );
        float e = clamp( min( d.x, d.y ) / uShadeReach, 0.0, 1.0 );
        shade = mix( uShadeCeilEdge, uShadeMiddle, smoothstep( 0.0, 1.0, e ) );
    }
    if ( uDetOn > 0.5 ) {
        if ( wN.y < -0.7 ) {
            // ceiling tiles: joints and a slightly different brightness per tile
            vec2 g = ( vShadeWorld.xz - uDetOrigin.xz ) / uDetGrid;
            vec2 fd = abs( fract( g + 0.5 ) - 0.5 ) * uDetGrid;
            float fw = max( fwidth( vShadeWorld.x ), fwidth( vShadeWorld.z ) );
            float joint = 1.0 - smoothstep( uDetLine - fw, uDetLine + fw, min( fd.x, fd.y ) );
            shade *= mix( 1.0 + ( shadeHash( floor( g ) ) - 0.5 ) * uDetTileVar, uDetLineDark, joint );
        } else if ( abs( wN.y ) < 0.5 ) {
            // walls and pillars: faint blotches, a little darker near the floor, a dark skirting board
            float hb = vShadeWorld.y - uShadeFloor;
            vec2 np = vec2( vShadeWorld.x + vShadeWorld.z, vShadeWorld.y ) * 0.7;
            float grime = 1.0 + ( ( shadeNoise( np ) - 0.5 ) * 0.7 + ( shadeNoise( np * 3.7 ) - 0.5 ) * 0.3 ) * uDetGrime;
            grime *= 1.0 - 0.05 * ( 1.0 - smoothstep( 0.0, 0.6, hb ) );
            float fwb = fwidth( vShadeWorld.y );
            shade *= mix( grime, uDetBaseDark, 1.0 - smoothstep( uDetBase - fwb, uDetBase + fwb, hb ) );
        }
    }
    if ( wN.y < -0.7 && uCrease > 0.0 ) {
        // ceiling side of the joins: along the walls and around the pillars
        vec2 p = vShadeWorld.xz;
        float dj = min( min( p.x - uRoomIn.x, uRoomIn.z - p.x ), min( p.y - uRoomIn.y, uRoomIn.w - p.y ) );
        for ( int i = 0; i < ${Jo}; i++ ) {
            if ( i >= uPillarN ) break;
            vec4 b = uPillar[ i ];
            vec2 q = abs( p - ( b.xy + b.zw ) * 0.5 ) - ( b.zw - b.xy ) * 0.5;
            dj = min( dj, length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) );
        }
        shade *= creaseLine( dj, vShadeWorld.x + vShadeWorld.y + vShadeWorld.z, uCreaseW, uCrease );
    }
    if ( abs( wN.y ) < 0.5 && uCrease > 0.0 ) {
        // thin contact line in the joins: along the floor and the ceiling (walls and pillars) and in the room's vertical corners
        float hb = vShadeWorld.y - uShadeFloor;
        float dj = min( max( hb, 0.0 ), max( uShadeCeiling - vShadeWorld.y, 0.0 ) );
        bool alongX = abs( wN.x ) > abs( wN.z );
        if ( alongX && min( abs( vShadeWorld.x - uRoomIn.x ), abs( vShadeWorld.x - uRoomIn.z ) ) < 0.05 )
            dj = min( dj, min( vShadeWorld.z - uRoomIn.y, uRoomIn.w - vShadeWorld.z ) );
        if ( !alongX && min( abs( vShadeWorld.z - uRoomIn.y ), abs( vShadeWorld.z - uRoomIn.w ) ) < 0.05 )
            dj = min( dj, min( vShadeWorld.x - uRoomIn.x, uRoomIn.z - vShadeWorld.x ) );
        shade *= creaseLine( dj, vShadeWorld.x + vShadeWorld.y + vShadeWorld.z, uCreaseW, uCrease );
    }
    if ( abs( wN.y ) < 0.5 && ( uEdge > 0.0 || uFace > 0.0 || uPlaster > 0.0 || uContact > 0.0 ) ) {
        float hb = vShadeWorld.y - uShadeFloor;
        bool alongX = abs( wN.x ) > abs( wN.z );          // the face looks along x: its surface runs along z
        // pillars: edge light and face brightness
        for ( int i = 0; i < ${Jo}; i++ ) {
            if ( i >= uPillarN ) break;
            vec4 pb = uPillar[ i ];
            if ( vShadeWorld.x < pb.x - 0.03 || vShadeWorld.x > pb.z + 0.03 || vShadeWorld.z < pb.y - 0.03 || vShadeWorld.z > pb.w + 0.03 ) continue;
            float de = alongX ? min( vShadeWorld.z - pb.y, pb.w - vShadeWorld.z ) : min( vShadeWorld.x - pb.x, pb.z - vShadeWorld.x );
            float fwe = fwidth( de );
            shade *= 1.0 + uEdge * ( 1.0 - smoothstep( 0.0, uEdgeW + fwe, de ) );
            vec2 toRoom = uRoomC.xz - ( pb.xy + pb.zw ) * 0.5;
            vec2 nxz = normalize( wN.xz );
            // open room in front of the face = lighter; a face towards the near wall = darker
            float open = dot( nxz, normalize( toRoom + 1e-4 ) );
            shade *= 1.0 + uFace * open;
            break;
        }
        if ( uPlaster > 0.0 ) {
            // fine uneven paint: vertical roller marks and a fine stipple, in the plane of the face
            float a = alongX ? vShadeWorld.z : vShadeWorld.x;
            float roller = shadeNoise( vec2( a * 1.6, vShadeWorld.y * 0.18 ) ) - 0.5;
            float stipple = shadeNoise( vec2( a, vShadeWorld.y ) * 22.0 ) - 0.5;
            float fade = 1.0 - smoothstep( 0.0, 1.0, fwidth( a * 22.0 ) );     // no stipple where it would only flicker
            shade *= 1.0 + ( roller * 0.7 + stipple * 0.5 * fade ) * uPlaster;
        }
        if ( uContact > 0.0 ) {
            // a little darker just above the skirting and just under the ceiling (light does not reach into the joint)
            float lo = 1.0 - smoothstep( uDetBase, uDetBase + uContactH, hb );
            float hi = 1.0 - smoothstep( 0.0, uContactH * 0.6, uShadeCeiling - vShadeWorld.y );
            shade *= 1.0 - uContact * max( lo, hi * 0.6 );
        }
    }
    reflectedLight.directDiffuse *= shade;
    reflectedLight.indirectDiffuse *= shade;
    if ( uPools > 0.0 && abs( wN.y ) < 0.5 ) {
        // light of the ceiling panels on walls and pillars (each panel: a small light facing down)
        float E = 0.0;
        for ( int i = 0; i < ${Yo}; i++ ) {
            if ( i >= uPoolCount ) break;
            vec3 L = uPoolPos[ i ] - vShadeWorld;
            float d2 = max( dot( L, L ), 0.25 );
            vec3 l = L * inversesqrt( d2 );
            E += max( l.y, 0.0 ) * max( dot( wN, l ), 0.0 ) / d2;
        }
        reflectedLight.indirectDiffuse += diffuseColor.rgb * E * uPoolPower * uPools;
    }
}`)};let n=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(n?.()??``)+`|wallShade`,e.needsUpdate=!0}globalThis.__wallShade=u}Q(e=>{let t=new URLSearchParams(location.search).get(`ambient`);if(t===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys($).find(e=>n.some(t=>t.includes(e+`.glb`))),i=r?$[r].ambient:void 0;if(!i)return;let a=!1;if(e.scene.traverse(e=>{for(let t of e.userData?.components??[])typeof t.lightmapIndex==`number`&&t.lightmapIndex>=0&&(a=!0)}),a&&t!==`on`)return;let o=new De,s=new V(new ae(50,4.5,20),new I({color:new N().setScalar(i.wall),side:1}));s.position.y=2.25,o.add(s);let c=new V(new Ae(46,16).rotateX(Math.PI/2),new I({color:new N().setScalar(i.ceiling)}));c.position.y=4.4,o.add(c);let l=e.scene.getComponentInChildren(Y)?.gameObject.worldPosition;l&&o.position.copy(l).negate(),o.updateMatrixWorld(!0);let u=new ge(e.renderer),d=u.fromScene(o,.02,.1,100);u.dispose(),o.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),e.scene.environment=d.texture,i.envIntensity!==void 0&&(e.scene.environmentIntensity=i.envIntensity);let f=globalThis.__ceilingLights?.children?.find(e=>e.isInstancedMesh),p=[];if(f){let e=new z;f.updateMatrixWorld(!0);for(let t=0;t<f.count;t++)f.getMatrixAt(t,e),p.push(new M().setFromMatrixPosition(e).applyMatrix4(f.matrixWorld))}let m=new URLSearchParams(location.search).get(`cool`)!==`off`;m&&i.lamps?.panelColor&&f&&f.material.color.multiply(new N(i.lamps.panelColor));let h;if(i.lamps&&p.length&&new URLSearchParams(location.search).get(`lamps`)!==`off`){h=new fe,h.name=`Ceiling lamps (web)`;for(let e of p){let t=new _e(m&&i.lamps.color?i.lamps.color:0xffffff,i.lamps.intensity,0,i.lamps.angle*Math.PI/180,1,2);t.position.set(e.x,e.y-.02,e.z),t.target.position.set(e.x,e.y-4,e.z),h.add(t,t.target)}e.scene.add(h)}let g=new pe(0,m&&i.lamps?.fillColor?i.lamps.fillColor:0xffffff,i.ceilingFill);g.name=`Ceiling fill (web)`,e.scene.add(g);let _=globalThis.__ao;if(_&&(_.aoRadius.value=i.aoRadius,_.intensity.value=i.aoIntensity),globalThis.__roomAmbient={hemi:g,env:d,lamps:h},i.shade&&new URLSearchParams(location.search).get(`shade`)!==`off`){let t=r?Uo[r]?.material:void 0,n=[];e.scene.traverse(e=>{let r=e.material;e.isMesh&&(Array.isArray(r)?r:[r]).some(e=>t&&e?.name?.startsWith(t))&&n.push(e)});let a=r?$[r].lights:void 0,o=p.length&&a?{positions:p,power:a.brightness*a.size[0]*a.size[1],gridOrigin:[p[0].x-a.size[0]/2,p[0].z-a.size[1]/2]}:void 0;n.length&&Xo(e.scene,n,i.shade,o)}}),Q(e=>{if(new URLSearchParams(location.search).get(`sky`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].sky:void 0;r!==void 0&&(e.scene.background=new N().setScalar(r))}),Q(e=>{if(new URLSearchParams(location.search).get(`inside`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].inside:void 0;if(!r)return;let i=e=>(e.geometry.computeBoundingBox(),e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld)),a=new RegExp(r.cabinets),o=new RegExp(r.doors),s=[],c=[],l=new Set;if(e.scene.updateMatrixWorld(),e.scene.traverse(e=>{let t=e;if(t.isMesh){a.test(e.name)?s.push(i(t)):o.test(e.name)&&c.push(i(t).getCenter(new M));for(let e of Array.isArray(t.material)?t.material:[t.material])r.materials.includes(e?.name)&&l.add(e)}}),!l.size||!s.length||!c.length)return;let u=Array.from({length:32},()=>new F),d=Array.from({length:32},()=>new F),f=Math.min(32,s.length),p=new M;for(let e=0;e<f;e++){let t=s[e];t.getCenter(p);let n=c[0];for(let e of c)e.distanceTo(p)<n.distanceTo(p)&&(n=e);let r=n.x-p.x,i=n.z-p.z;Math.abs(r)>Math.abs(i)?(r=Math.sign(r),i=0):(i=Math.sign(i),r=0),u[e].set(t.min.x,t.min.z,t.max.x,t.max.z),d[e].set(r,i,n.x*r+n.z*i,t.max.y)}let m={uCabA:{value:u},uCabB:{value:d},uCabN:{value:f},uRackIn:{value:new M(r.dark,r.depth,0)}};for(let e of l){let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,m),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uCabA[32];
uniform vec4 uCabB[32];
uniform int uCabN;
varying float vRackDepth;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{
    vec3 rackP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
    vRackDepth = 0.0;
    for ( int i = 0; i < 32; i++ ) {
        if ( i >= uCabN ) break;
        vec4 a = uCabA[i];
        if ( rackP.x > a.x - 0.005 && rackP.x < a.z + 0.005 && rackP.z > a.y - 0.005 && rackP.z < a.w + 0.005 ) {
            vRackDepth = max( 0.0, uCabB[i].z - dot( rackP.xz, uCabB[i].xy ) );
            // outside of the cabinet (a face at the box edge pointing out, or the roof): room light as before
            vec3 rackN = normalize( mat3( modelMatrix ) * objectNormal );
            vec2 rackC = 0.5 * ( a.xy + a.zw );
            float edge = min( min( rackP.x - a.x, a.z - rackP.x ), min( rackP.z - a.y, a.w - rackP.z ) );
            if ( ( edge < 0.04 && dot( rackN.xz, rackP.xz - rackC ) > 0.0 && abs( rackN.y ) < 0.5 )
                || ( rackN.y > 0.5 && rackP.y > uCabB[i].w - 0.05 ) ) vRackDepth = 0.0;
            break;
        }
    }
}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRackIn;
varying float vRackDepth;`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{
    float rackIn = mix( 1.0, uRackIn.x, smoothstep( 0.0, uRackIn.y, vRackDepth ) );
    reflectedLight.directDiffuse *= rackIn;
    reflectedLight.indirectDiffuse *= rackIn;
    reflectedLight.directSpecular *= rackIn;
    reflectedLight.indirectSpecular *= rackIn;
}`)};let n=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(n?.()??``)+`|rackInside`,e.needsUpdate=!0}globalThis.__rackInside=m});function Zo(e,t,n,r){try{let i=new L(n,r),a=new G({uniforms:{map:{value:t},size:{value:new j(n,r)}},vertexShader:`void main() { gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D map; uniform vec2 size;
void main() { vec3 c = texture2D( map, gl_FragCoord.xy / size ).rgb; gl_FragColor = vec4( ${t.colorSpace===`srgb`?`pow( c, vec3( 1.0 / 2.2 ) )`:`c`}, 1.0 ); }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),o=new V(new Ae(2,2),a);o.frustumCulled=!1;let s=new De;s.add(o);let c=new be(-1,1,1,-1,0,1),l=e.getRenderTarget();e.setRenderTarget(i),e.render(s,c);let u=new Uint8Array(n*r*4);return e.readRenderTargetPixels(i,0,0,n,r,u),e.setRenderTarget(l),i.dispose(),a.dispose(),o.geometry.dispose(),u}catch(e){return console.warn(`[blink] could not read the LED texture`,e),null}}Q(e=>{if(new URLSearchParams(location.search).get(`blink`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].blink:void 0;if(!r)return;let i={uLedTime:{value:0},uLedDots:{value:Array.from({length:96},()=>new M)},uLedCount:{value:0},uLedCfg:{value:new M(r.activity,r.slow,Number(new URLSearchParams(location.search).get(`ledoff`)??r.off))},uLedPeak:{value:Number(new URLSearchParams(location.search).get(`ledpeak`)??r.peak??1)}},a;if(e.scene.traverse(e=>{let t=e.isMesh?e.material:void 0;for(let e of Array.isArray(t)?t:[t])e?.name===r.material&&e.emissiveMap&&(a=e)}),!a)return;let s,c=()=>{let t=a.emissiveMap?.image;if(!t||t===s||!(t.width>=256))return;s=t;let n=t.width,r=t.height,o=typeof ImageBitmap<`u`&&t instanceof ImageBitmap||t instanceof HTMLImageElement||t instanceof HTMLCanvasElement?(()=>{let e=document.createElement(`canvas`);e.width=n,e.height=r;let i=e.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(t,0,0),i.getImageData(0,0,n,r).data})():Zo(e.renderer,a.emissiveMap,n,r);if(!o)return;let c=e=>Math.max(o[e*4],o[e*4+1],o[e*4+2])>60,l=new Uint8Array(n*r),u=0;for(let e=0;e<n*r&&u<96;e++){if(l[e]||!c(e))continue;let t=[e];l[e]=1;let a=n,o=0,s=r,d=0;for(;t.length;){let e=t.pop(),i=e%n,u=e/n|0;i<a&&(a=i),i>o&&(o=i),u<s&&(s=u),u>d&&(d=u);for(let i of[e-1,e+1,e-n,e+n])i>=0&&i<n*r&&!l[i]&&c(i)&&(l[i]=1,t.push(i))}i.uLedDots.value[u++].set((a+o+1)/2/n,(s+d+1)/2/r,Math.max(o-a+1,d-s+1)/n)}i.uLedCount.value=u};c();let l=a.onBeforeCompile;a.onBeforeCompile=(e,t)=>{l?.call(a,e,t),Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vLedSeed;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 ledPlace = modelMatrix[3].xyz;
#ifdef USE_BATCHING
ledPlace += batchingMatrix[3].xyz;
#endif
#ifdef USE_INSTANCING
ledPlace += instanceMatrix[3].xyz;
#endif
vLedSeed = fract( sin( dot( ledPlace, vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 );`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uLedTime;
uniform vec3 uLedDots[96];
uniform int uLedCount;
uniform vec3 uLedCfg;
uniform float uLedPeak;
varying float vLedSeed;
float ledHash( float n ) { return fract( sin( n ) * 43758.5453 ); }
float ledBlink( vec2 uv ) {
    float best = 1e9; int idx = -1; float rad = 0.0;
    for ( int i = 0; i < 96; i++ ) {
        if ( i >= uLedCount ) break;
        vec2 d = uv - uLedDots[i].xy;
        float q = dot( d, d );
        if ( q < best ) { best = q; idx = i; rad = uLedDots[i].z; }
    }
    // 12-23: emission outside the found dots (faint in the texture but x248 in the export: burned white, never blinked)
    // blinks too, per small texture cell
    float fid = ( idx < 0 || best > rad * rad ) ? 1000.0 + dot( floor( uv * 160.0 ), vec2( 1.0, 173.0 ) ) : float( idx );
    float s = ledHash( fid * 12.9898 + vLedSeed * 78.233 );
    float kind = ledHash( s * 91.7 + 3.1 );
    if ( kind < uLedCfg.x ) {   // activity: irregular fast flicker
        float rate = 6.0 + 12.0 * ledHash( s * 31.3 );
        float on = step( 0.45, ledHash( floor( uLedTime * rate + s * 100.0 ) + s * 7.0 ) );
        return mix( uLedCfg.z, uLedPeak, on );
    }
    if ( kind < uLedCfg.x + uLedCfg.y ) {   // slow on/off blink
        float period = 1.0 + 2.0 * ledHash( s * 57.1 );
        return mix( uLedCfg.z, 1.0, step( fract( uLedTime / period + s ), 0.5 ) );
    }
    return 1.0;
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
#ifdef USE_EMISSIVEMAP
if ( max( totalEmissiveRadiance.r, max( totalEmissiveRadiance.g, totalEmissiveRadiance.b ) ) > 1e-3 ) totalEmissiveRadiance *= ledBlink( vEmissiveMapUv );
#endif`)};let u=a.customProgramCacheKey?.bind(a);a.customProgramCacheKey=()=>(u?.()??``)+`|ledBlink`,a.needsUpdate=!0,globalThis.__ledBlink=i,o(e=>{c(),i.uLedTime.value=e.time.time*(r.speed??1)})}),Q(e=>{if(new URLSearchParams(location.search).get(`bloom`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].bloom:void 0;if(r)for(let t of e.scene.getComponentsInChildren(Xe)){let e=(t.sharedProfile?.components)?.find(e=>e.typeName===`Bloom`);e&&(e.intensity.value=r.intensity,e.threshold.value=r.threshold,r.scatter!==void 0&&(e.scatter.value=r.scatter))}}),Q(e=>{if(new URLSearchParams(location.search).get(`matte`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].matte??{}:void 0;if(!r)return;let i=$[n].darken??{},a=$[n].metal??{},o=$[n].env??{};$[n].exposureEv&&(globalThis.__sceneExposure=2**$[n].exposureEv);let s=new Set;e.scene.traverse(e=>{let t=e;if(t.isMesh){for(let e of Array.isArray(t.material)?t.material:[t.material])if(e&&!s.has(e)&&typeof e.roughness==`number`&&(r[e.name]!==void 0||i[e.name]!==void 0||a[e.name]!==void 0||o[e.name]!==void 0)&&(s.add(e),r[e.name]!==void 0&&(e.roughness*=r[e.name]),i[e.name]!==void 0&&e.color.multiplyScalar(i[e.name]),a[e.name]!==void 0&&(e.metalness*=a[e.name]),o[e.name]!==void 0)){let t=o[e.name],n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.fragmentShader=r.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
radiance *= ${t.toFixed(3)};
#endif`)};let r=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(r?.()??``)+`|env`+t,e.needsUpdate=!0}}});let c=$[n].lift??{},l=$[n].cap??{},u=new Set;e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){if(!e||u.has(e)||c[e.name]===void 0&&l[e.name]===void 0)continue;u.add(e);let t=c[e.name]??0,n=l[e.name]??1,r=e.onBeforeCompile;e.onBeforeCompile=(i,a)=>{r?.call(e,i,a),i.fragmentShader=i.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>\ndiffuseColor.rgb = clamp( diffuseColor.rgb, vec3( ${t.toFixed(4)} ), vec3( ${n.toFixed(4)} ) );`)};let i=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(i?.()??``)+`|lift`+t+`_`+n,e.needsUpdate=!0}});let d=$[n].uvFill??[],f=new Set;for(let t of d){let n=new RegExp(t.meshes);e.scene.traverse(e=>{let r=e.isMesh?e.geometry:void 0,i=r?.attributes?.uv;if(i&&!f.has(r)&&n.test(e.name)){f.add(r);for(let e=0;e<i.count;e++)i.setXY(e,t.uv[0],t.uv[1]);i.needsUpdate=!0}})}});var Qo={DC:{materials:[`OH_Contain_Glass`],ior:1.5,roughness:.02,specular:2,smoke:.04,reflect:1}};Q(e=>{if(new URLSearchParams(location.search).get(`glass`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(Qo).find(e=>t.some(t=>t.includes(e+`.glb`)));if(!n)return;let r={...Qo[n]},i=new URLSearchParams(location.search);i.get(`glassk`)&&(r.reflect=Number(i.get(`glassk`))),i.get(`glasssmoke`)&&(r.smoke=Number(i.get(`glasssmoke`))),i.get(`glassr`)&&(r.roughness=Number(i.get(`glassr`)));let a=new Set;e.scene.traverse(e=>{let t=e;if(t.isMesh){for(let e of Array.isArray(t.material)?t.material:[t.material])if(e&&!a.has(e)&&r.materials.includes(e.name)&&e.isMeshStandardMaterial){if(a.add(e),e.isMeshPhysicalMaterial&&(e.transmission=0,e.ior=r.ior,e.specularIntensity=1,e.specularColor.setScalar(r.specular)),e.color.setRGB(0,0,0),e.metalness=0,e.roughness=r.roughness,e.opacity=r.smoke??0,e.transparent=!0,e.depthWrite=!1,e.premultipliedAlpha=!1,e.blending=5,e.blendSrc=201,e.blendDst=205,r.reflect&&r.reflect!==1){let t=r.reflect,n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.fragmentShader=r.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
radiance *= ${t.toFixed(3)};
#endif`)};let i=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(i?.()??``)+`|glassReflect`+t}e.needsUpdate=!0}}}),globalThis.__rackGlass=[...a]}),Q(e=>{if(new URLSearchParams(location.search).get(`probe`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys($).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?$[n].probe:void 0;if(!r)return;let i=$[n].ambient,a=Number(new URLSearchParams(location.search).get(`glassenv`)??r.plainLevel??1),o=(e,t)=>(Array.isArray(t.material)?t.material:[t.material]).some(t=>e.some(e=>t?.name===e||t?.name?.startsWith(e+` `))),s=null,c=()=>{let t=new De,n=new V(new ae(50,4.5,20),new I({color:new N().setScalar((i?.wall??.5)*a),side:1}));n.position.y=2.25,t.add(n);let r=new V(new Ae(46,16).rotateX(Math.PI/2),new I({color:new N().setScalar((i?.ceiling??1)*a)}));r.position.y=4.4,t.add(r);let o=e.scene.getComponentInChildren(Y)?.gameObject.worldPosition;o&&t.position.copy(o).negate(),t.updateMatrixWorld(!0);let s=new ge(e.renderer),c=s.fromScene(t,.02,.1,100);return s.dispose(),t.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),c.texture},l=0,u=0;for(let t of e.scene.getComponentsInChildren(Ue)){let e=o(r.off,t.gameObject),n=!e&&o(r.plain,t.gameObject);(e||n)&&(t.reflectionProbeUsage=He.Off,e?l++:(s??=c(),We.get(t.gameObject).setOverride(`envMap`,s),u++))}globalThis.__probeFix={off:l,plain:u,env:s}});var $o={DC:{meshes:/^DC_CubeAisles_Glass/,reflect:1,roughness:.1,room:.6}};Q(e=>{let t=new URLSearchParams(location.search);if(t.get(`rowglass`)===`off`)return;let n=globalThis[`needle:codegen_files`]??[],r=Object.keys($o).find(e=>n.some(t=>t.includes(e+`.glb`)));if(!r)return;let i=$o[r],a=Number(t.get(`rowglassk`)??i.reflect),o=Number(t.get(`rowglassr`)??i.roughness),s=e.scene.getComponentsInChildren(Ue).filter(e=>i.meshes.test(e.gameObject.name));if(!s.length)return;let c=$[r]?.ambient,l=new De,u=new V(new ae(50,4.5,20),new I({color:new N().setScalar((c?.wall??.5)*i.room),side:1}));u.position.y=2.25,l.add(u);let d=new V(new Ae(46,16).rotateX(Math.PI/2),new I({color:new N().setScalar((c?.ceiling??1)*i.room)}));d.position.y=4.4,l.add(d),l.updateMatrixWorld(!0);let f=new ge(e.renderer),p=f.fromScene(l,.02,.1,100).texture;f.dispose(),l.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())});let m=new Map;for(let e of s){let t=e.gameObject,n=(Array.isArray(t.material)?t.material:[t.material]).map(e=>{if(!e||!e.isMeshStandardMaterial)return e;let t=m.get(e);return t||(t=e.clone(),t.name=e.name+` rows`,t.roughness=o,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
radiance *= ${a.toFixed(3)};
#endif`)},t.customProgramCacheKey=()=>`rowGlass`+a,t.needsUpdate=!0,m.set(e,t)),t});t.material=Array.isArray(t.material)?n:n[0],e.reflectionProbeUsage=He.Off,We.get(e.gameObject).setOverride(`envMap`,p)}globalThis.__rowGlass={renderers:s.length,materials:[...m.values()],env:p,k:a,rough:o}});var es={};Q(e=>{if(new URLSearchParams(location.search).get(`strips`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(es).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?es[n]:void 0;if(!r)return;let i=new RegExp(r.meshes),a=new Map,o=(e,t)=>e>=r.knob[0]&&e<=r.knob[2]&&t>=r.knob[1]&&t<=r.knob[3],s=r.black===void 0?void 0:new I({color:new N().setRGB(r.black/255,r.black/255,r.black/255,U)});s&&(s.name=`door strips (black)`);let c=[],l=0;e.scene.traverse(e=>{e.isMesh&&i.test(e.name)&&c.push(e)});for(let e of c){let t=e.geometry,n=t?.attributes?.uv,i=t?.attributes?.position;if(!n||!i)continue;if(!a.has(t)){for(let e=0;e<n.count;e++)o(i.getX(e),i.getY(e))||(n.setXY(e,r.uv[0],r.uv[1]),l++);n.needsUpdate=!0;let e=null;if(s&&t.index){let n=t.index,r=[],a=[];for(let e=0;e<n.count;e+=3){let t=n.getX(e),s=n.getX(e+1),c=n.getX(e+2);(!o(i.getX(t),i.getY(t))&&!o(i.getX(s),i.getY(s))&&!o(i.getX(c),i.getY(c))?a:r).push(t,s,c)}e=t.clone(),e.setIndex(a),t.setIndex(r)}a.set(t,e)}let c=a.get(t);if(c&&s){let t=new V(c,s);t.name=e.name+` strips`,e.add(t)}}globalThis.__doorStrips=l});var ts={DC:{body:{specular:[.23584908,.23584908,.23584908],smoothness:.336,match:1,press:.35,specPress:.3}}};Q(e=>{if(new URLSearchParams(location.search).get(`specular`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(ts).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?ts[n]:void 0;if(!r)return;let i=new Set;e.scene.traverse(e=>{let t=e;if(t.isMesh)for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=e?r[e.name]:void 0;if(!t||i.has(e))continue;i.add(e);let n=Number(new URLSearchParams(location.search).get(`specmatch`)??t.match??1),a=Number(new URLSearchParams(location.search).get(`bodypress`)??t.press??1),o=new N(t.specular[0],t.specular[1],t.specular[2]).convertSRGBToLinear().multiplyScalar(n),s=Math.max(o.r,o.g,o.b),c=Number(new URLSearchParams(location.search).get(`bodyspec`)??t.specPress??1),l=o.clone().multiplyScalar(a*c);e.metalness=0,e.metalnessMap=null,e.roughnessMap=null,e.roughness=1-t.smoothness;let u=e.onBeforeCompile;e.onBeforeCompile=(t,n)=>{u?.call(e,t,n),t.fragmentShader=t.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.diffuseColor = diffuseColor.rgb * ${((1-s)*a).toFixed(4)};   // URP specular setup: albedo * (1 - reflectance) (* press)
material.specularColor = vec3( ${l.r.toFixed(4)}, ${l.g.toFixed(4)}, ${l.b.toFixed(4)} );
material.specularF90 = 1.0;`).replace(`#include <aomap_fragment>`,K.aomap_fragment.replace(`texture2D( aoMap, vAoMapUv ).r`,`texture2D( aoMap, vAoMapUv ).g`))};let d=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(d?.()??``)+`|unitySpecular`+l.getHexString()+t.smoothness+`_`+a,e.needsUpdate=!0}}),globalThis.__unitySpecular=i.size});var ns=/^OH_/;Q(e=>{if(new URLSearchParams(location.search).get(`lmsharp`)===`off`)return;let t=new Set;e.scene.traverse(e=>{let n=e.isMesh?e.material:void 0;for(let e of Array.isArray(n)?n:[n])e&&!t.has(e)&&ns.test(e.name??``)&&(t.add(e),e.defines={...e.defines,LM_SHARP:``},e.needsUpdate=!0)})});function rs(e){if(new URLSearchParams(location.search).get(`probecenter`)===`needle`)return 0;let t=0;for(let n of Y._probes?.get(e)??[])n.__centerFixed||(n.center.x=-n.center.x,n.__centerFixed=!0,t++);return t}function is(e){{let t=Y._probes?.get(e),n=e=>{for(;e;e=e.parent)if(e.visible===!1)return!1;return!0};if(t)for(let e=t.length-1;e>=0;e--)n(t[e].gameObject)||t.splice(e,1)}if(globalThis.__probeCenters=rs(e),new URLSearchParams(location.search).get(`probesplit`)===`off`)return`off`;let t=Y._probes?.get(e);if(!t||t.length<2)return`one probe`;let n=e=>e.size.x*e.size.y*e.size.z;t.sort((e,t)=>n(e)-n(t));let r=e.scene.getComponentInChildren(Y),i=new URLSearchParams(location.search).get(`overheadprobe`)===`room`?/^DC_Overhead/:/^$^/,a=t[0],o=new URLSearchParams(location.search).get(`aisleprobe`)!==`off`,s=a.gameObject.worldPosition.clone().add(a.center),c=a.size.clone().multiplyScalar(.5),l=new W,u=new M,d=e=>(l.setFromObject(e),!l.isEmpty()&&(l.getCenter(u),Math.abs(u.x-s.x)<=c.x+.5&&Math.abs(u.z-s.z)<=c.z+.5)),f=0,p=e=>e.isMesh?[e]:e.children.filter(e=>e.isMesh),m=new Map;e.scene.traverse(t=>{for(let n of t.userData?.components??[]){if(!(n instanceof Ue)||n.reflectionProbeUsage===He.Off)continue;let t=n.probeAnchor,s=i.test(n.gameObject.name)&&r?r:o&&!t&&d(n.gameObject)?(f++,a):Y.get(t||n.gameObject,e,!!t,t);if(s!==n._reflectionProbe&&(n._reflectionProbe?.unapply(n.gameObject),n._reflectionProbe=s),s)for(let e of p(n.gameObject)){let t=e.material;for(let n of Array.isArray(t)?t:[t]){if(!n)continue;m.has(n)||m.set(n,new Map);let t=m.get(n);t.has(s)||t.set(s,[]),t.get(s).push(e)}}}});let h=e=>{let t=e.gameObject.worldPosition.clone(),n=t.clone().add(e.center),r=e.size.clone().multiplyScalar(.5);return{envBoxMin:{value:n.clone().sub(r)},envBoxMax:{value:n.clone().add(r)},envBoxProbePos:{value:t}}},g=new Map,_=0;for(let[e,t]of m)for(let[n,i]of t){if(n===r)continue;g.has(n)||g.set(n,h(n));let t=g.get(n),a=e.clone();a.name=e.name,a.defines={...e.defines};for(let t of Object.keys(e))t.startsWith(`__`)&&!t.startsWith(`__probeLock`)&&(a[t]=e[t]);for(let t of Object.getOwnPropertySymbols(e))a[t]=e[t];let o=e.onBeforeCompile,s=e.customProgramCacheKey;a.onBeforeCompile=(e,n)=>{o?.call(a,e,n),e.uniforms.envBoxMin&&Object.assign(e.uniforms,t)},a.customProgramCacheKey=()=>s.call(e)+`|probe:`+n.gameObject.name,a.__probeOf=n.gameObject.name;for(let t of i){let n=t.material;t.material=Array.isArray(n)?n.map(t=>t===e?a:t):a}_++}let v=0;if(o){let t={envAisleMin:{value:s.clone().sub(c)},envAisleMax:{value:s.clone().add(c)},envAisleProbePos:{value:a.gameObject.worldPosition.clone()},envAisleMap:{value:null}};globalThis.__aisleU=t;let n=null,r=null,i=()=>{let i=a.texture;i&&i!==n&&(n=i,r??=new ge(e.renderer),t.envAisleMap.value?.dispose?.(),t.envAisleMap.value=i.isCubeTexture?r.fromCubemap(i).texture:r.fromEquirectangular(i).texture)};i();let o=0,l=setInterval(()=>{i(),++o>60&&clearInterval(l)},500),u=new Set;e.scene.traverse(e=>{if(e.isBatchedMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])t&&u.add(t)});for(let e of u){if(e.__aislePatched)continue;e.__aislePatched=!0,v++;let n=e.onBeforeCompile,r=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.envBoxMin&&r.fragmentShader.includes(`envBoxProject( reflectVec )`)&&(Object.assign(r.uniforms,t),r.fragmentShader=r.fragmentShader.replace(`vec3 envBoxProject( vec3 dir ) {`,`uniform vec3 envAisleMin;
uniform vec3 envAisleMax;
uniform vec3 envAisleProbePos;
uniform sampler2D envAisleMap;
bool envInAisle() {
    vec2 q = vEnvBoxWorldPos.xz;
    return all( greaterThanEqual( q, envAisleMin.xz - 0.5 ) ) && all( lessThanEqual( q, envAisleMax.xz + 0.5 ) );
}
vec3 envAisleProject( vec3 dir ) {
    vec3 p = clamp( vEnvBoxWorldPos, envAisleMin, envAisleMax );
    vec3 d = dir + vec3( 1e-5 ) * ( 1.0 - abs( sign( dir ) ) );
    vec3 t = mix( ( envAisleMin - p ) / d, ( envAisleMax - p ) / d, step( 0.0, d ) );
    float dist = max( 0.0, min( min( t.x, t.y ), t.z ) );
    return normalize( p + dir * dist - envAisleProbePos );
}
vec3 envBoxProject( vec3 dir ) {`).replace(`reflectVec = envBoxProject( reflectVec );`,`bool envAisle = envInAisle();
			reflectVec = envAisle ? envAisleProject( reflectVec ) : envBoxProject( reflectVec );`).replace(`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`,`vec4 envMapColor = envAisle ? textureCubeUV( envAisleMap, envMapRotation * reflectVec, roughness ) : textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`).replace(`vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );`,`vec4 envMapColor = envInAisle() ? textureCubeUV( envAisleMap, envMapRotation * worldNormal, 1.0 ) : textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );`))},e.customProgramCacheKey=()=>(r?.()??``)+`|aisleProbe`,e.needsUpdate=!0}}return t.map(e=>e.gameObject.name).join(` < `)+`, copies `+_+`, aisle `+f+`, batched `+v}Q(e=>{if(new URLSearchParams(location.search).get(`probelock`)===`off`){globalThis.__probeSplit=is(e);return}let t=()=>{let t=new Map;e.scene.traverse(e=>{if(!e.isMesh)return;let n=e,r;for(;n&&!r;){if(We.hasOverrides(n)&&(r=We.get(n).getOverride(`envMap`)?.value),!r)for(let e of n.userData?.components??[])e instanceof Ue&&e.reflectionProbeUsage!==He.Off&&e._reflectionProbe?.texture&&(r=e._reflectionProbe.texture);n=n.parent}if(!r)return;let i=e.material;for(let e of Array.isArray(i)?i:[i])e&&(t.has(e)||t.set(e,new Set),t.get(e).add(r))});let n=0;for(let[e,r]of t){if(r.size!==1||e.__probeLock)continue;e.__probeLockTex=[...r][0];let t=e.__probeLockTex;Object.defineProperty(e,"envMap",{configurable:!0,get:()=>t,set:n=>{t=n||e.__probeLockTex}}),e.__probeLock=!0,e.needsUpdate=!0,n++}globalThis.__probeLock=(globalThis.__probeLock??0)+n};setTimeout(()=>{globalThis.__probeSplit=is(e),setTimeout(t,200)},800),setTimeout(t,5e3)});var as={};Q(e=>{if(new URLSearchParams(location.search).get(`glassprobe`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(as).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?as[n]:void 0;r&&setTimeout(()=>{let t;if(e.scene.traverse(e=>{for(let n of e.userData?.components??[])n?.constructor?.name?.includes(`ReflectionProbe`)&&(t=n)}),!t)return;let n=new A(r.size,{type:ue}),i=new w(.05,300,n);t.gameObject.getWorldPosition(i.position);let a=Number(new URLSearchParams(location.search).get(`glassy`)??r.y??NaN);isNaN(a)||(i.position.y=a);let o=e.mainCamera?.layers.mask??0xffffffff;for(let e of i.children)e.layers.mask=o;e.scene.add(i);try{i.update(e.renderer,e.scene)}finally{e.scene.remove(i)}let s=new ge(e.renderer),c=s.fromCubemap(n.texture).texture;s.dispose(),n.dispose();let l=0,u=new Set;e.scene.traverse(e=>{let t=e.isMesh?e.material:void 0,n=Array.isArray(t)?t:[t];if(n.some(e=>e&&r.materials.includes(e.name))){for(let e of n)e&&r.materials.includes(e.name)&&u.add(e);for(let t=e;t;t=t.parent){let e=(t.userData?.components??[]).find(e=>e&&`reflectionProbeUsage`in e);if(e){e.reflectionProbeUsage=He.Off,l++;break}}}});for(let e of u){if(e.__probeLockTex=c,!e.__probeLock){let t=c;Object.defineProperty(e,"envMap",{configurable:!0,get:()=>t,set:n=>{t=n||e.__probeLockTex}}),e.__probeLock=!0}e.envMap=c,e.needsUpdate=!0}globalThis.__glassCapture=l},r.at*1e3)});var os={DC:{materials:[`glass`],reflect:1,grazing:1,power:3}};Q(e=>{let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(os).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?os[n]:void 0;if(!r)return;let i=new URLSearchParams(location.search),a=Number(i.get(`glassrefl`)??r.reflect),o=Number(i.get(`glassgraze`)??r.grazing??a),s=Number(i.get(`glasspow`)??r.power??1);if(!(a>=0)||a===1&&o===1)return;let c=new Set;e.scene.traverse(e=>{let t=e.isMesh?e.material:void 0;for(let e of Array.isArray(t)?t:[t]){if(!e||c.has(e)||!r.materials.includes(e.name))continue;c.add(e);let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
\tradiance *= mix( ${a.toFixed(3)}, ${o.toFixed(3)}, pow( 1.0 - saturate( dot( normal, geometryViewDir ) ), ${s.toFixed(2)} ) );   // glass reflection by angle (GLASS_REFLECT)`)};let n=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>(n?.()??``)+`|glassReflect`+a+`_`+o+`_`+s,e.needsUpdate=!0}}),globalThis.__glassReflect=c.size});var ss={DC:{url:`probe/DC_ReflectionProbe-{n}.exr`,width:1024}};Q(e=>{if(new URLSearchParams(location.search).get(`unityprobe`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(ss).find(e=>t.some(t=>t.includes(e+`.glb`))),r=n?ss[n]:void 0;if(!r)return;let i=[];e.scene.traverse(e=>{for(let t of e.userData?.components??[])t instanceof Y&&i.push(t)});let a={};globalThis.__unityProbe=a;for(let t of i){let n=/ReflectionProbe-(\d+)/.exec(t.texture?.name??``)?.[1];if(n===void 0){a[t.gameObject.name]=`no number in `+t.texture?.name;continue}let i=r.url.replace(`{n}`,n);new Ie().setDataType(ye).loadAsync(i).then(o=>{let s=o.image.data,c=o.image.width,l=o.image.height;if(c!==l*6){console.warn(`[UnityProbe] not a 6-face strip`,c,l);return}let u=(e,t,n,r,i)=>{t=Math.min(l-1,Math.max(0,t)),n=Math.min(l-1,Math.max(0,n));let a=(n*c+e*l+t)*4;r[0]+=s[a]*i,r[1]+=s[a+1]*i,r[2]+=s[a+2]*i},d=(e,t,n,r)=>{let i=Math.abs(e),a=Math.abs(t),o=Math.abs(n),s,c,d,f;i>=a&&i>=o?(f=i,e>0?(s=0,c=-n,d=-t):(s=1,c=n,d=-t)):a>=o?(f=a,t>0?(s=2,c=e,d=n):(s=3,c=e,d=-n)):(f=o,n>0?(s=4,c=e,d=-t):(s=5,c=-e,d=-t));let p=(c/f+1)/2*l-.5,m=(1-(d/f+1)/2)*l-.5,h=Math.floor(p),g=Math.floor(m),_=p-h,v=m-g;r[0]=r[1]=r[2]=0,u(s,h,g,r,(1-_)*(1-v)),u(s,h+1,g,r,_*(1-v)),u(s,h,g+1,r,(1-_)*v),u(s,h+1,g+1,r,_*v)},f=r.width,p=f/2,m=new Uint16Array(f*p*4),h=[0,0,0];for(let e=0;e<p;e++){let t=((e+.5)/p-.5)*Math.PI,n=Math.cos(t),r=Math.sin(t);for(let t=0;t<f;t++){let i=((t+.5)/f-.5)*2*Math.PI;d(-n*Math.cos(i),r,n*Math.sin(i),h);let a=(e*f+t)*4;m[a]=T.toHalfFloat(h[0]),m[a+1]=T.toHalfFloat(h[1]),m[a+2]=T.toHalfFloat(h[2]),m[a+3]=T.toHalfFloat(1)}}let g=new v(m,f,p,P,ue);g.name=`UnityProbe-`+n,g.mapping=303,g.colorSpace=y,g.magFilter=g.minFilter=E,g.needsUpdate=!0;let _=t.texture;t.texture=g;let b=new Set;e.scene.traverse(e=>{let t=e.isMesh?e.material:void 0;for(let e of Array.isArray(t)?t:[t])e&&!b.has(e)&&e.__probeLockTex===_&&(b.add(e),e.__probeLockTex=g,e.envMap=g,e.needsUpdate=!0)}),a[t.gameObject.name]=i+` `+f+`x`+p+`, relocked `+b.size}).catch(e=>console.warn(`[UnityProbe] could not load `+i,e))}}),Q(e=>{if(!(globalThis[`needle:codegen_files`]??[]).some(e=>e.includes(`DC.glb`))||new URLSearchParams(location.search).get(`freeze`)===`off`)return;let t=()=>{},n=0,r=()=>{for(let r of e.scene.getComponentsInChildren(Ue))if(!r.__frozen&&r._isInstancingEnabled&&r._handles?.length&&(r.static||r.gameObject?.userData?.static)){try{r.onBeforeRender()}catch{continue}r.onBeforeRender=t,r.onAfterRender=t,r.__frozen=!0,n++}globalThis.__frozen=n};setTimeout(r,6e3),setTimeout(r,15e3)});var cs={DC:{material:/^floor( |$)/,belowY:.145,grey:.16}};Q(e=>{if(new URLSearchParams(location.search).get(`flooredge`)===`off`)return;let t=globalThis[`needle:codegen_files`]??[],n=Object.keys(cs).find(e=>t.some(t=>t.includes(e+`.glb`)));if(!n)return;let r=cs[n],i=new Set,a=e=>{if(!e||i.has(e)||e.userData?.floorEdge||!r.material.test(e.name??``))return;i.add(e),e.userData={...e.userData??{},floorEdge:!0};let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(n,i)=>{t?.call(e,n,i),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying float vFloorEdgeY;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vFloorEdgeY = ( modelMatrix * vec4( transformed, 1.0 ) ).y;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFloorEdgeY;`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
if ( vFloorEdgeY < ${r.belowY.toFixed(3)} ) gl_FragColor.rgb = vec3( ${r.grey.toFixed(3)} );`)},e.customProgramCacheKey=()=>(n?.()??``)+`|floorEdge`,e.needsUpdate=!0},o=0,s=()=>{e.scene.traverse(e=>{if(e.isMesh)for(let t of Array.isArray(e.material)?e.material:[e.material])a(t)}),globalThis.__floorEdge=i.size,++o<20&&setTimeout(s,500)};s()});export{Gt as _,hr as a,ht as b,$n as c,On as d,Dn as f,en as g,an as h,vr as i,Pn as l,fn as m,li as n,or as o,_n as p,Tr as r,ar as s,Zi as t,kn as u,Bt as v,ot as x,Ct as y};