import{$ as e,$t as t,A as n,E as r,I as i,In as a,J as o,L as s,M as c,Mn as l,N as u,Nn as d,Pn as f,Q as p,Qt as m,R as h,T as g,U as _,V as v,W as y,X as b,Z as x,_n as S,a as C,bn as w,d as T,dn as E,dt as D,ft as O,gn as ee,hn as k,i as te,j as ne,k as re,l as A,ln as ie,lt as j,mn as ae,n as oe,o as se,ot as ce,p as M,pn as le,s as ue,sn as de,st as fe,tn as pe,tt as N,u as me,un as P,ut as he,v as ge,vn as _e,vt as ve,w as ye,wn as be,x as xe,yn as Se,z as Ce}from"./three-core-Bu5-xWvG.js";import{t as we}from"./three-webgl-CGm0XPUm.js";const Te=new d;function F(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Te.copy(t),Te[r]=0,Te.normalize();let l=.5*o/(o+s),u=1-Te.angleTo(e)/c;return Math.sign(Te[n])===1?u*l:s/(o+s)+l+l*(1-u)}var I=class e extends C{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new d,c=new d,l=new d(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,h=new d,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,f[r+0]=c.x,f[r+1]=c.y,f[r+2]=c.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=F(h,c,`z`,`y`,i,n),p[a+1]=1-F(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-F(h,c,`z`,`y`,i,n),p[a+1]=1-F(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-F(h,c,`x`,`z`,i,e),p[a+1]=F(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-F(h,c,`x`,`z`,i,e),p[a+1]=1-F(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-F(h,c,`x`,`y`,i,e),p[a+1]=1-F(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=F(h,c,`x`,`y`,i,e),p[a+1]=1-F(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Ee(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ue;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=De(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=De(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function De(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new se(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}const Oe={radius:.263,y:.008,sourceY:-.04};function L(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0,e/4294967296)}function ke(e){let t=e.getContext(`2d`,{willReadFrequently:!0});if(!t||!(`fillRect`in t))throw Error(`无法准备材质画布`);return t}function R(e,t,n){let r=typeof document>`u`?new OffscreenCanvas(e,t):document.createElement(`canvas`);r.width=e,r.height=t,n(ke(r));let i=new A(r);return i.colorSpace=de,i.anisotropy=4,i}const Ae=R(256,256,e=>{let t=e.createImageData(256,256),n=L(343);for(let e=0;e<t.data.length;e+=4){let r=128+(n()-.5)*160;t.data[e]=t.data[e+1]=t.data[e+2]=r,t.data[e+3]=255}e.putImageData(t,0,0)});Ae.wrapS=Ae.wrapT=pe,Ae.repeat.set(4,4),Ae.colorSpace=``;const je=/* @__PURE__ */ new Map;function z(e,t=.62,n=.035,r=0){let i=[e,t,n,r].join(`/`),a=je.get(i);return a||(a=new N({color:e,metalness:n,roughness:t,blending:0}),r&&(a.bumpMap=Ae,a.bumpScale=r),je.set(i,a)),a}function Me(e){return new p({color:e})}function B(e,t=0,n=0,r=0,a=0){let o=new i;return o.position.set(t,n,r),o.rotation.y=a,e.add(o),o}function V(e,t,n,r=0,i=0,a=0){let o=typeof n==`string`?z(n):n,s=new x(t,o);return s.position.set(r,i,a),s.castShadow=s.receiveShadow=!(o instanceof p),e.add(s),s}const Ne=/* @__PURE__ */ new Map;function H(e,t,n,r){if(!r)return new C(e,t,n);if(r>.023)return new I(e,t,n,3,r);let i=[e,t,n,r].join(`/`),a=Ne.get(i);return a||(a=new I(e,t,n,1,r),Ne.set(i,a)),new ue().copy(a)}function Pe(){Ne.clear()}function U(e,t,n,r,i,a,o,s,c=0){return V(e,H(a,o,s,c),t,n,r,i)}function W(e,t,n,r,i,a,o,s=a,c=32){return V(e,new ge(s,a,o,c),t,n,r,i)}function G(e,t,n,r,i,a,o,s=a){let c=W(e,t,n,r,i,a,o,s);return c.rotation.x=Math.PI/2,c}function Fe(e,t,n,r,i,a){return V(e,new v(a.map(([e,t])=>new l(e,t)),56),t,n,r,i)}function Ie(e,t,n,r=.009,i=28){let a=new me(n.map(e=>new d(...e)));return V(e,new w(a,i,r,8),t)}function K(e,t,n,r,i,a,o,s=0,c){let l=new N({map:t,roughness:.74,transparent:!0,alphaTest:.03,emissiveMap:t,emissive:0xffffff,emissiveIntensity:s}),u=V(e,new j(a,o,c?.[0],c?.[1]),l,n,r,i);return u.castShadow=!1,u}function q(e,t,n,r,i,a,o,s,c=`bold Arial`,l=0){return K(e,R(Math.ceil(128*o/s),128,e=>{e.font=c.replace(/(\w+)$/,`112px $1`),e.fillStyle=n,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,e.canvas.width/2,68,e.canvas.width-2)}),r,i,a,o,s,l)}const Le=R(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.12,`#ffffffb8`),t.addColorStop(.38,`#ffffff41`),t.addColorStop(.78,`#ffffff09`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,128,128)});function Re(e,t,n,r,i,a,o=1,s=a){let c=new k(new ee({map:Le,color:t,opacity:o,transparent:!0,blending:2,depthWrite:!1}));return c.position.set(n,r,i),c.scale.set(a,s,1),e.add(c),c}const ze=R(128,128,e=>{let t=e.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,`#190e07ff`),t.addColorStop(.48,`#110b09e0`),t.addColorStop(1,`#0c090800`),e.fillStyle=t,e.fillRect(0,0,128,128)});function J(e,t,n,r,i,a,o=.79){let s=V(e,new j(i,a),new p({map:ze,transparent:!0,depthWrite:!1,opacity:o}),t,n,r);return s.rotation.x=-Math.PI/2,s.renderOrder=-2,s}function Be(e){let t=[],r=[],i=[],a=[],o=[];for(let n=0;n<e.length;n++){let[s,c,u,d,f,p=1,m=0]=e[n];o.length=0;for(let e=0;e<4;e++){let t=e===0||e===3?1:-1,n=e<2?1:-1,r=t*(s*.5-u),i=n*(c*.5-u);for(let t=0;t<=8;t++){let n=(e+t/8)*Math.PI/2;o.push(new l(r+u*Math.cos(n),i+u*Math.sin(n)))}for(let a=1;a<16;a++){let u=a/16,d=m*4*u*(1-u);o.push(e%2==0?new l(r*(1-2*u),n*(c*.5+d)):new l(t*(s*.5+d*.66),i*(1-2*u)))}}for(let e=0;e<96;e++){let s=o[e];if(t.push(s.x,s.y+f,d),a.push(p,p,p),i.push(s.x,s.y+f),n){let t=(n-1)*96+e,i=(n-1)*96+(e+1)%96;r.push(t,i,t+96,i,i+96,t+96)}}}let s=new ue;return s.setAttribute(`position`,new n(t,3)),s.setAttribute(`uv`,new n(i,2)),s.setAttribute(`color`,new n(a,3)),s.setIndex(r),s.computeVertexNormals(),s}function Ve(e,t,n){let r=Be(n),i=t.clone();return i.vertexColors=!0,i.side=2,V(e,r,i)}function Y(e){let t=/* @__PURE__ */ new Map;e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert();e.traverse(e=>{!(e instanceof x)||Array.isArray(e.material)||e.material.transparent||e.geometry.hasAttribute(`color`)||(t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(e))});for(let[r,i]of t){if(i.length<3)continue;let t=i.map(e=>{let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry;return t.applyMatrix4(n.clone().multiply(e.matrixWorld)),e.removeFromParent(),t}),a=V(e,Ee(t),r);a.castShadow=i[0].castShadow,a.receiveShadow=i[0].receiveShadow;for(let e of t)e.dispose()}}function He(e){let t=z(e,.9,0,.006).clone();return t.side=2,t}const Ue=2*Math.tan(39*Math.PI/360),We={width:1.051,height:.775,y:.814,z:-.04,yaw:-.042},X={width:1.182,height:.894,y:.87,z:-.099,base:.157};function Ge(e,t){let n=e/t,r=Math.min(1,Math.max(0,(n-.99)/.52)),i=1.97+1.13*r*r*r*(10+r*(6*r-15)),a=Math.max(1.43/n,Math.min(i,Math.max(1.625,t*.00412))),o=Math.min(1,Math.max(0,(a-1.97)/1.13)),s=Math.max(0,i-a),c=Math.max(0,Math.min(1,(t-380)/70,(960-t)/160,(740-e)/160,(1.15-n)/.25,(n-.5)/.04)),l=2.48-.14*Math.min(1,Math.max(0,(t-535)/260)),u=a+Math.max(0,l-a)*c,d={x:-.028,y:1.272-o*.046,z:u/Ue},f=.746+o*(.214-.25*s),p=c*Math.min(1,Math.max(0,(t-400)/24)),m=Math.atan2(d.y-.008,d.z-.922)-Math.atan((.916-.5)*Ue),h=d.y-Math.tan(m)*(d.z+.012);return{span:u,eye:d,target:{x:.012+(n>1.25?.053*o:0),y:f+Math.min(0,h-f)*p,z:-.012}}}const Ke=X.y+X.height/2;function qe(e,t){let n=e/t,r=n<1.18,i=Math.max(1.317,(n<1?1.325:1.372)/n),a=r?Math.min(3.5,Math.max(1,i*.723/.898)):1,o=Math.min(.24*a,8e-4*t-.127),s=r&&o>=.34,c;c=r?s?n<=.56?`tall`:`portrait`:`square`:n>9/4?`ultra`:n<1.26?`compact`:n<=1.375?`standard`:`wide`;let l=s?1.535/n-.07:i,u=Math.max(.5,Math.min(.613,.82-184/t,710/t)),d=s?Math.min(3.5,u*(l+.07)):a,f=s?1.083:1,p=Math.min(.67,.24*d,8e-4*t-.127),m=X.width*t/(l+.07),h=Math.round(m>594?816:m),g=X.base+d*(s?.638:r?.726:.598);return{span:l,stretch:d,portrait:s,glassScale:f,displayY:X.base+d*(X.y-X.base-(f-1)*X.height/2),upperScale:p,pixels:h,image:c,lines:Math.round(h*X.height/X.width*d*f),eye:{x:0,y:g,z:l/Ue},target:{x:0,y:g,z:0}}}function Je(e,t){let n=e/t,r=e<=900||n<=1.25||t<=520,i=r?Ge(e,t).span:Math.max(1.31,1.05/(.432*n)),a=r?.24:i*n*.235,o=Math.round(We.width*t/i);return{compact:r,pixels:o,lines:Math.round(o*We.height/We.width),eye:{x:a*.49,y:.99,z:i/Ue},target:{x:a,y:.79,z:-.016}}}const Ye=[{image:`handset`,media:`(1/2 < aspect-ratio < 23/20) and (380px < height < 960px) and (width < 740px)`},{image:`tall`,media:`(max-aspect-ratio: 3/5)`},{image:`portrait`,media:`(max-aspect-ratio: 18/25)`},{image:`square`,media:`(max-aspect-ratio: 43/40), (max-width: 512px) and (max-aspect-ratio: 5/4)`},{image:`compact`,media:`(max-aspect-ratio: 7/6), (max-width: 616px) and (max-aspect-ratio: 5/4)`},{image:`standard`,media:`(max-aspect-ratio: 5/4)`}];[...Ye],[...Ye];const Xe=[2304,1024],Ze=[810,1755],Z={wide:Xe,ultra:Xe,handset:[1024,1024],tall:Ze,slim:Ze,portrait:[960,1600],square:[1344,1248],compact:[1400,1200],standard:[1500,1200]};function Q(e,[t,n]=e){return{frame:e,width:t,height:n,scaleX:t/e[0],scaleY:n/e[1]}}const Qe=Q(Xe,[6720,1024]),$e={desk:{wide:Q(Xe),handset:Q(Z.handset),tall:Q(Ze,[810,2011]),square:Q(Z.square),compact:Q(Z.compact),standard:Q(Z.standard),portrait:Q(Z.portrait),slim:Q(Ze,[810,5467]),ultra:Qe},about:{wide:Q(Xe),tall:Q(Ze,[810,1815]),portrait:Q([960,1440]),square:Q([1280,1120],[1328,1120]),compact:Q([1280,1024],[1296,1024]),standard:Q([1408,1024]),ultra:Qe}};function et(e,t){let[n,r]=Z.handset;return e!==n||t!==r?{...Ge(e,t),zoom:1}:{span:2.5,eye:{x:-.028,y:1.255,z:2.5/Ue},target:{x:.012,y:.88,z:-.012},zoom:.84}}const tt=-2.452,nt={x:-4.59,z:-1.235,span:12},rt=e=>-3.73+e*1.195,it=[-4.19,rt(3.5),2.69],at=[-.914,.696];function ot(e,t,n,r,i){let a=nt.span,o=R(a*64,a*64,e=>{let t=L(813);e.scale(64,64),e.fillStyle=`#382821`,e.fillRect(0,0,a,a);for(let n=0;n<a;n+=.4)for(let r=-t()*2.9;r<a;r+=3.25){e.fillStyle=`hsl(${22+7*t()}, 31%, ${39+t()*10}%)`,e.fillRect(n+.008,r+.011,.391,3.238),e.fillStyle=`#fecc9144`,e.fillRect(n+.009,r+.011,.012,3.235);for(let i=0;i<14;i++)e.fillStyle=i%3==0?`#f6d9a61c`:`#321a1229`,e.fillRect(n+.024+t()*.32,r+t()*2,.009+t()*.017,1.24*t())}for(let[t,n]of[[1,0],[0,1]]){let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#190f0ceb`),r.addColorStop(.21,`#26161780`),r.addColorStop(1,`#23131100`),e.fillStyle=r,e.fillRect(0,0,a,a)}e.translate(-nt.x,-nt.z);function r(t,n,r,i,a){e.save(),e.translate(t,n),e.scale(r,i);let o=e.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`#110c0b`),o.addColorStop(.25,`#170f0dd9`),o.addColorStop(1,`#22141400`),e.globalAlpha=a,e.fillStyle=o,e.fillRect(-1,-1,2,2),e.restore()}for(let e of it){r(e,(at[0]+at[1])/2,.52,1.48,.38);for(let t of at)r(e,t,.27,.37,.96)}for(let{x:e,z:t}of n)r(e,t,.6,.65,.4),r(e,t,.168,.195,1)}),s=new N({blending:0,map:o,bumpMap:t,bumpScale:.013,roughness:.53,metalness:.035});s.onBeforeCompile=e=>{e.uniforms.headlights={value:r.spill},e.uniforms.lamp=r.lighting.lamp,e.uniforms.bulb={value:i.bulb},e.uniforms.axis={value:i.axis},e.fragmentShader=`
      uniform vec4 headlights;
      uniform float lamp;
      uniform vec3 bulb,axis;
    `+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 grain=vMapUv.yx*vec2(3.5,5.4);
        float wood=texture2D(bumpMap,grain).r;
        diffuseColor.rgb*=clamp(.64+1.56*wood,.6,1.7);
      `).replace(`#include <opaque_fragment>`,`
        vec2 floorXZ=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz;
        vec2 delta=floorXZ-vec2(1.55*headlights.x+.17*(floorXZ.y-3.3),4.05);
        float passing=exp(-dot(delta*delta,vec2(1.46,.68)))*headlights.w;
        float flutes=.56+.44*smoothstep(-.66,.94,cos(7.6*floorXZ.x-.84*floorXZ.y+.6*headlights.x));
        float clear=smoothstep(3.02,3.78,floorXZ.y-.04*floorXZ.x);
        vec3 cold=vec3(.073,.35,.94)*flutes*passing*clear;
        vec2 pool=floorXZ-bulb.xz-1.12*axis.xz-vec2(0.,2.08);
        float bounce=exp(-dot(pool*pool,vec2(.42,.86)));
        vec3 amber=vec3(.167,.086,.034)*lamp*bounce;
        outgoingLight+=diffuseColor.rgb*(cold+amber);
        #include <opaque_fragment>`)};let c=V(e,new j(a,a),s,nt.x+a/2,tt,nt.z+a/2);c.rotation.x=-Math.PI/2,c.castShadow=!1}const st=z(`#9b6132`,.28,.74),ct=z(`#422a1d`,.48,.13,.003),lt=z(`#272223`,.71),ut=`
  vec2 desktopMap(vec3 surface){
    return (surface.xz*vec2(1.,-1.)+vec2(4.406,1.4345))*vec2(1.6/7.312,1.1/2.699);
  }
`;function dt(e,t,n){let r=new M(0,0,0),i=new P({transparent:!0,blending:2,depthWrite:!1,uniforms:{timber:{value:t},light:{value:r},windowLight:{value:n},yaw:{value:We.yaw},center:{value:new d(0,We.y,We.z)},extent:{value:new l(We.width/2,We.height/2)}},vertexShader:`
      varying vec3 surface;
      void main(){
        surface=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
      }`,fragmentShader:`
      uniform sampler2D timber;
      uniform vec3 light,center;
      uniform vec4 windowLight;
      uniform vec2 extent;
      uniform float yaw;
      varying vec3 surface;
      ${ut}
      void main(){
        vec3 dir=surface-cameraPosition;
        dir.y=-dir.y;
        vec3 n=vec3(sin(yaw),0.,cos(yaw));
        float d=dot(dir,n);
        if (d>=-.001) discard;
        vec3 hit=surface-center+dir*dot(center-surface,n)/d;
        vec2 uv=vec2(dot(hit,vec3(n.z,0.,-n.x)),hit.y)/extent;
        float wood=texture2D(timber,desktopMap(surface)).r;
        uv+=vec2(.21,.53)*(wood-.24);
        vec2 rim=max(abs(uv)-vec2(.61,.29),0.);
        float sheen=exp(-dot(rim*rim,vec2(3.7,1.25)));
        float angle=1.-clamp(dir.y/length(dir),0.,1.);
        float pool=exp(-dot(surface.xz*surface.xz,vec2(2.1,.77)));
        vec3 reflection=light*(.32*pool+sheen*(.14+.69*angle));
        // 同一条反射线继续延伸到窗玻璃，彩监背后与窗框之外不透光。
        if (windowLight.w>0. && dir.z<-.01) {
          vec2 pane=(surface+dir*((windowLight.z-surface.z)/dir.z)).xy;
          vec2 delta=pane-windowLight.xy;
          delta.x+=(wood-.24)*.15;
          float clear=smoothstep(.56,.86,abs(hit.x))*(1.-smoothstep(1.72,2.02,abs(pane.x-.11)));
          float wash=exp(-dot(delta*delta,vec2(6.8,2.3)));
          float streak=exp(-abs(delta.x)*15.-abs(delta.y)*2.4);
          reflection+=vec3(.38,.7,1.1)*windowLight.w*clear*(.084*wash+.09*streak)*angle;
        }
        gl_FragColor=vec4(reflection*(.56+1.8*wood),1.);
      }`}),a=V(e,new j(4.5,1.436),i,0,.001,.717);return a.rotation.x=-Math.PI/2,a.castShadow=a.receiveShadow=!1,r}function ft(e,t){let n=t.clone();n.color.setRGB(1.04,1.94,3.29),n.bumpScale=.004;let r=z(`#261a17`),[i,a]=at;for(let t of it){U(e,ct,t,-.6180000000000001,-.007,.193,.145,1.994),U(e,n,t,-1.9449999999999998,(i+a)/2,.092,.135,a-i);for(let i of at){let a=U(e,n,t,-1.30925,i,.166,2.2115,.166,.014),o=a.geometry.getAttribute(`position`),s=a.geometry.getAttribute(`uv`);for(let e=0;e<o.count;e++)s.setXY(e,o.getY(e)*.35,t+i+(o.getX(e)+o.getZ(e))*.5);U(e,r,t,-2.433,i,.148,.038,.148),U(e,st,t,-2.368,i,.171,.094,.171),U(e,ct,t,-.819,i,.176,.066,.176),W(e,st,t,-1.9449999999999998,i+.084,.022,.009,.022,10).rotation.x=Math.PI/2}}U(e,ct,-.75,-.668,1.349,7.21,.045,.05);let o=z(`#635747`,.72,.03,.006),{span:s}=nt,c=B(e,nt.x,tt,nt.z),l=B(e,nt.x,tt,nt.z+s,Math.PI/2);for(let e of[c,l]){U(e,o,s/2,.676,-.05,s,1.352,.1);for(let t=1;t*.8<s;t++)U(e,ct,t*.8,.811,.015,.058,1.058,.036);U(e,ct,s/2,1.337,.028,s,.081,.08),U(e,ct,s/2,.137,.038,s,.274,.087),U(e,n,s/2,.283,.04,s,.042,.086),U(e,r,s/2,.035,.085,s,.07,.039)}let u=B(e,-.121,-1.622,nt.z);U(u,ct,0,0,.023,.374,.266,.049,.019),U(u,o,0,0,.049,.342,.236,.026,.012);for(let e of[-1,1])U(u,st,.149*e,0,.063,.019,.012,.005),U(u,r,-.067+.026*e,.013,.064,.012,.049,.005);G(u,r,-.067,-.042,.064,.014,.005),G(u,r,.064,0,.108,.066,.109,.053),Ie(u,r,[[.064,0,.137],[.064,-.033,.203],[.034,-.239,.23],[-.094,-.357,.219],[-.249,-.271,.177],[-.342,.33,.141],[-.343,1.432,.124]],.015,18)}function pt(e,t,n){let r=B(e);r.renderOrder=1,t.wrapS=t.wrapT=pe,t.repeat.set(1.6,1.1),t.anisotropy=8;let i=new N({blending:0,map:t,color:`#e2c9ae`,roughness:.572,metalness:.033,bumpMap:t,bumpScale:.015});U(r,ct,-.75,-.10500000000000001,.085,7.32,.197,2.702,.021);let a=V(r,new j(7.312,2.699),i,-.75,0,.085);a.renderOrder=-1,a.rotation.x=-Math.PI/2,U(r,i,-.75,-.098,1.43,7.3,.193,.047,.012),U(r,st,-.75,-.052,1.457,7.3,.006,.005),U(r,`#261a17`,-.75,-.44600000000000006,1.16,7.22,.49,.36);for(let e=0;e<6;e++)U(r,ct,rt(e),-.432,1.349,1.165,.421,.065,.019),U(r,st,rt(e),-.381,1.409,.269,.037,.07,.012);return ft(r,i),Y(r),dt(e,t,n)}function mt(e){let t=z(`#8b261b`,.244,.54,51e-5).clone();return t.onBeforeCompile=t=>{t.uniforms.lampLevel=e,t.fragmentShader=`uniform float lampLevel;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 r=reflect(-geometryViewDir,normal)*mat3(viewMatrix);
      vec2 warm=r.xz-vec2(-.12,.205);
      float curve=dot(warm*warm,vec2(58.,34.));
      float key=exp(-curve);
      float axis=warm.x+.15*warm.y;
      float strip=exp(-axis*axis*196.-warm.y*warm.y*52.);
      float fill=exp(-abs(axis+.13)*73.-warm.y*warm.y*37.);
      outgoingLight+=vec3(1.,.65,.39)*lampLevel*smoothstep(.46,.82,r.y)
        *(.057*exp(-curve*.09)+.82*key+1.15*strip+.07*fill);
      vec2 pane=r.xy-vec2(.54,.265);
      float sky=smoothstep(.35,.68,-r.z)*(1.-smoothstep(.24,.44,abs(pane.y)));
      float window=exp(-abs(pane.x)*8.)+.36*exp(-abs(pane.x-.21)*27.);
      outgoingLight+=vec3(.105,.164,.24)*sky*window;
      #include <opaque_fragment>`)},t}function ht(e,t){let n=B(e,-1.314,0,.056),r=B(n),i=[.236,1.444,.001],a={value:1},o=mt(a);J(r,0,.005,0,.935,.71),Fe(r,o,0,0,0,[[.001,.018],[.223,.018],[.24,.023],[.245,.036],[.239,.052],[.219,.06],[.205,.062],[.202,.06],[.198,.061],[.194,.065],[.079,.083],[.075,.082],[.071,.087],[.051,.089],[.037,.093],[.024,.101],[.001,.105]]),W(r,lt,0,.012,0,.232,.019);let s=new N({color:`#28180d`,metalness:1,roughness:.465,envMap:t,envMapIntensity:2.36,blending:0}),c=z(`#c48e4e`,.26,.78);Fe(r,s,0,0,0,[[.045,.095],[.045,.102],[.042,.107],[.037,.109],[.034,.121],[.034,.138],[.039,.143],[.039,.15],[.037,.156],[.034,.159],[0,.159]]),Ie(r,s,[[0,.145,0],[.018,.54,-.178],[.066,.88,-.352],[.106,1.206,-.429],[.135,1.418,-.366],[.191,1.53,-.167],i],.021,42),Ie(r,lt,[[0,.041,-.197],[-.112,.012,-.324],[-.223,.01,-.512],[-.38,.009,-.786],[-.56,.014,-1]],.007),W(r,c,0,.149,0,.04,.007),W(r,c,0,.097,0,.049,.006),W(r,c,0,.114,0,.039,.004);for(let e=0;e<12;e++)U(B(r,0,0,0,e*Math.PI/6),st,0,.128,.034,.005,.018,.003);let l=V(r,new Se(.242,.0036,6,56),st,0,.027);l.rotation.x=Math.PI/2,Y(r);let u=B(n,...i),d=B(u,-.093,-.369,.082,-.09);d.rotation.z=-.242,d.rotation.x=-.273;let f=Fe(d,o,0,0,0,[[.248,.003],[.256,5e-4],[.262,.003],[Oe.radius,Oe.y],[.26,.014],[.254,.016],[.251,.021],[.249,.03],[.237,.078],[.223,.126],[.205,.172],[.185,.217],[.161,.259],[.134,.292],[.113,.311],[.094,.324],[.071,.334],[.04,.34],[0,.34]]);f.castShadow=!1;let p=new N({color:`#b47c55`,emissive:0xffafa0,emissiveMap:R(8,256,e=>{let t=e.createLinearGradient(0,256,0,0);t.addColorStop(0,`#7a4837`),t.addColorStop(.016,`#f1b571`),t.addColorStop(.034,`#a15322`),t.addColorStop(.053,`#d98746`),t.addColorStop(.11,`#ffac6a`),t.addColorStop(.45,`#ffda98`),t.addColorStop(.65,`#ffffed`),t.addColorStop(1,`#e0aa61`),e.fillStyle=t,e.fillRect(0,0,8,256)}),side:2});Fe(d,p,0,0,0,[[.258,.003],[.094,.316],[.001,.321]]).castShadow=!1;let m=new N({color:`#ddded3`,roughness:.224,metalness:.15,emissive:`#ffe0a7`});m.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float facing=clamp(dot(geometryViewDir,normal),0.,1.);
      vec3 opal=mix(vec3(.08,.021,.005),vec3(1.),pow(facing,2.35));
      outgoingLight-=totalEmissiveRadiance*(1.-opal);
      #include <opaque_fragment>`)};let h=Fe(d,m,0,.046,0,[[0,-.037],[.016,-.036],[.033,-.031],[.054,-.02],[.069,-.004],[.079,.013],[.086,.034],[.086,.053],[.082,.074],[.074,.094],[.058,.12],[.046,.144],[.04,.16],[.039,.197],[0,.207]]);h.castShadow=!1;let g=Fe(u,new N({color:`#b48140`,roughness:.27,metalness:.89,envMap:t,envMapIntensity:.62,blending:0}),0,0,0,[[0,-.034],[.029,-.034],[.04,-.021],[.04,.019],[.037,.024],[.033,.026],[.029,.026],[.027,.023],[.024,.023],[.022,.031],[.018,.034],[0,.034]]);g.rotation.x=Math.PI/2,U(u,lt,0,0,.034,.032,.005,.002).rotation.z=-.42;let _=V(d,new Se(.26,.0034,6,56),c,0,.012);_.rotation.x=Math.PI/2,_.castShadow=!1,W(d,st,0,.355,0,.052,.059,.034),W(d,c,0,.339,0,.069,.011,.058),W(d,c,0,.382,0,.038,.008),W(d,lt,0,.402,0,.023,.037,.021);let v=new N({color:`#24150e`,emissive:`#ffae57`,blending:0}),y=lt.clone();for(let e=0;e<18;e++){let t=B(d,0,0,0,e*2*Math.PI/18),n=U(t,y,0,.294,.133,.016,.033,.003);n.rotation.x=-.76,n.castShadow=!1;let r=U(t,v,0,.295,.134,.011,.025,.003,.0015);r.rotation.x=-.76,r.castShadow=!1,U(t,lt,0,.403,.022,.004,.031,.004)}return Y(d),{head:d,housing:[f,h,g],aim(e){let t=-(e?.tilt??0),n=e?.swing??0;return u.rotation.x===t&&u.rotation.z===n?!1:(u.rotation.set(t,0,n),!0)},dim(e){p.emissiveIntensity=.71*e,a.value=e,m.emissiveIntensity=5.2*e,v.emissiveIntensity=.265*e}}}function gt(){let e=R(1024,384,e=>{e.fillStyle=`#f5edd9`,e.fillRect(0,0,1024,384);let t=`#153b48`;e.fillStyle=t,e.fillRect(0,11,1024,20),e.fillRect(0,39,1024,6),e.fillRect(0,330,1024,3),e.fillRect(0,339,1024,12);let n=L(431);for(let t=0;t<990;t++)e.fillStyle=t%3==0?`#4a2b1b81`:`#93512568`,e.beginPath(),e.arc(n()*1024,n()*384,.6+2.51*n()**4,0,Math.PI*2),e.fill();e.translate(512,158);let r=[`#ba3715`,`#da4610`,`#ec8417`,`#d17c0a`,`#10645e`,`#09515c`];for(let n=-5;n<=5;n++){let i=52*Math.cos(Math.PI*n/11)**1.44+4;e.fillStyle=r[n+5]??t,e.fillRect(20*n-6.9,-i,13.8,2*i)}e.font=`bold 45px monospace`,e.textAlign=`center`,e.fillText(`SPECTRUM`,0,110)});return e.wrapS=pe,e.offset.x=.434,e}function _t(e){let t=B(e,-.848,0,.706,-.24);t.scale.setScalar(.91);let n=Fe(t,new N({roughness:.14,metalness:.08,map:gt()}),0,0,0,[[0,.016],[.103,.016],[.108,.003],[.112,.001],[.122,.001],[.125,.006],[.125,.015],[.138,.024],[.145,.039],[.147,.057],[.1472,.112],[.148,.188],[.149,.242],[.151,.305],[.15,.321],[.152,.329],[.146,.343],[.135,.338],[.134,.078],[0,.064]]),r=n.geometry.getAttribute(`uv`),i=n.geometry.getAttribute(`position`);for(let e=0;e<r.count;e++)r.setY(e,i.getY(e)/.35);let a=V(t,new Se(.149,.007,10,56),z(`#153b48`,.19),0,.334,0);a.rotation.x=Math.PI/2;let o=Ie(t,z(`#f5edd9`,.19,.03),[[-.13,.275,0],[-.208,.283,0],[-.249,.215,0],[-.218,.128,0],[-.136,.089,0]],.021),s=o.geometry.getAttribute(`position`),c=o.geometry.getAttribute(`normal`);for(let e=0;e<s.count;e++){let t=.015*Math.exp(-26*Math.max(0,-s.getX(e)-.135));s.setXYZ(e,s.getX(e)+c.getX(e)*t,s.getY(e)+c.getY(e)*t,s.getZ(e)+c.getZ(e)*t)}return o.geometry.computeVertexNormals(),J(t,0,.004,0,.522,.492,.9),{cup:t,body:n,rim:a,handle:o}}const vt={x:-.185,width:.128,rails:[2.202,2.319]},yt=(vt.rails[0]+vt.rails[1])/2;function bt(e,n){let r=new f(-2.03,.18,4.16,3.12),i=Math.round((vt.x-r.x)/r.z*256),a=Math.round((yt-r.y)/r.w*192),o=/* @__PURE__ */ new Uint8Array(49152),s=new xe(o,256,192,t);s.minFilter=s.magFilter=_,s.needsUpdate=!0;let c=Array.from({length:32},()=>({offset:2+Math.floor(n()*4),weight:.16+.84*n()})),l=/* @__PURE__ */ new Float32Array(512),u=new xe(l,32,4,ve,ne);u.needsUpdate=!0;let p=new d,m=-1,h=-1,g=0,v=0,y=0,b=0;function x(e,t,n,s,d){let f=s?15:10,p=n?0:g-e,m=n?0:v-t,h=p*p+m*m,_=Math.max(e<i?0:i,Math.floor(e+Math.min(p,0)-f)),b=Math.max(t<a?0:a,Math.floor(t+Math.min(m,0)-f)),x=Math.min((e<i?i:256)-1,e+Math.max(p,0)+f),S=Math.min((t<a?a:192)-1,t+Math.max(m,0)+f);for(let i=_;i<=x;i++){let a=-1;for(let n=b;n<=S;n++){let r=i+.5-e,s=n+.5-t,c=h?Math.max(0,Math.min(1,(r*p+s*m)/h)):0,l=Math.sqrt((r-c*p)**2+(s-c*m)**2)/f;if(l>=1)continue;let u=n*256+i;a<0&&l<.83&&(a=n),o[u]=Math.max(o[u],Math.min(255,(1-l)*690))}let s=Math.floor(i/8),g=c[s];if(a<0||i%8!==g.offset)continue;let _=r.y+(a+.5)/192*r.w,v=(s+(_>yt?32:0))*4,y=l[v+3]>0&&d-l[v+2]<.32&&Math.abs(_-l[v+1])<.3;y&&!n&&_>=l[v+1]||(y||l.copyWithin(v+256,v,v+4),l[v]=r.x+(i+.5)/256*r.z,l[v+1]=_,l[v+2]=d,l[v+3]=g.weight,u.needsUpdate=!0)}y=255,g=e,v=t}function S(t,{time:n,stroke:i,paused:a,page:c}){let l=Math.floor(n*48),u=l-b;if(b=l,!a&&y>0&&u>0){if(y-=u,y<=0)o.fill(0);else for(let e=0;e<o.length;e++)o[e]&&(o[e]=Math.max(0,o[e]-u));s.needsUpdate=!0}if(a||c!==`desk`||!i){h=-1;return}if(i.id===m||(m=i.id,p.set(i.x,i.y,.5).unproject(t).sub(t.position),p.z>=-1e-4))return;p.multiplyScalar((e-t.position.z)/p.z).add(t.position);let d=(p.x-r.x)*256/r.z,f=(p.y-r.y)*192/r.w;Math.abs(p.x-vt.x)<vt.width/2||p.y>vt.rails[0]-.04&&p.y<vt.rails[1]+.028||d<0||d>=256||f<0||f>=192?h=-1:(x(d,f,i.tap||n-h>.18||Math.abs(d-g)+Math.abs(f-v)>62,i.tap,n),h=i.tap?-1:n,s.needsUpdate=!0)}return{bounds:r,mask:s,runoff:u,get wet(){return y>0},update:S}}const xt={left:-1.86,right:2.043,width:.173},St={pitch:(xt.right-xt.left-xt.width)/7,sill:3.43,head:3.93},Ct={y:3.966,z:-.955,ringDrop:.01463},wt={z:-1.359,dryBlur:.66,wetReduction:.28},Tt={width:12.5,height:5.96,y:1.79,z:-9},Et={width:1817,height:866},Dt={x:1362,y:437,base:91,slope:.081},Ot={width:11.5,seconds:11.5,slope:.197};function kt(e){let t=Math.min(.14,(.93-Math.min(.72,e))*.275)*Math.max(0,Math.min(1,(1.235-e)/.16)),n=Math.max(0,Math.min(1,(e-.565)/.07,(1.213-e)/.138)),r=Math.max(0,.42-e);return{offset:t+r/6,signScale:1.025+.37*n+1.5*r}}function At({offset:e,signScale:t}){let n=Dt.base- -68+30*Dt.slope,r=(Dt.x+30/t)/Et.width,i=(Dt.y-n/t)/Et.height;return[(r-.5-e)*Tt.width,Tt.y+(.5-i)*Tt.height,Tt.z]}const jt=`
  uniform sampler2D city;
  uniform float cityOffset;
  vec2 skylineUV(vec3 eye,vec3 ray){
    vec3 p=eye+ray*((${Tt.z.toFixed(1)}-eye.z)/ray.z);
    vec2 st=.5+(p.xy-vec2(0.,${Tt.y}))/vec2(${Tt.width},${Tt.height});
    st.x+=cityOffset;
    return st;
  }
`;function Mt(){return R(288,576,e=>{e.scale(3,3),e.translate(12,24),e.fillStyle=`#10111a`,e.fillRect(12,139,5,28),e.fillRect(54,139,5,28),e.fillRect(11,150,49,3),e.strokeStyle=`#151628`,e.lineWidth=2,e.stroke(new Path2D(`M14 144L57 163M57 144L14 163`)),e.lineJoin=`round`,e.lineCap=`round`,e.fillStyle=`#101824`,e.fillRect(4,4,62,139),e.fillStyle=`#19354c`,e.fillRect(10,7,54,131),e.shadowBlur=9,e.shadowColor=`#18d4fb`,e.strokeStyle=`#2987a6`,e.lineWidth=1.6,e.strokeRect(10,8,52,128),e.strokeStyle=`#90fbff`,e.shadowBlur=13,e.lineWidth=3.1,e.stroke(new Path2D(`M36 18V34 M22 21L28 28 M50 21L44 28 M17 35H55 M30 35Q30 50 18 54 M41 35V49Q41 53 45 53H51Q55 53 55 47`)),e.stroke(new Path2D(`M27 65L18 78 M25 70H53 M24 82H51 M25 83V93 M17 94H56 M39 70V104`));let t=[`#ff715e`,`#ffc368`,`#a2fab2`,`#6bc6fe`];e.lineWidth=4.5;for(let[n,r]of t.entries())e.strokeStyle=e.shadowColor=r,e.beginPath(),e.moveTo(21+n*8,124),e.lineTo(27+n*8,113),e.stroke()})}const Nt=[{kind:`sedan`,end:68,height:19,front:[-1,14],rear:[-8,4],roofEnd:51,colors:[`#34485a`,`#263642`,`#141724`],lampOffset:12},{kind:`van`,end:74,height:26,front:[-9,0],rear:[-14,-10],roofEnd:65,colors:[`#57646b`,`#374149`,`#242432`],lampOffset:13.6},{kind:`hatchback`,end:58,height:21,front:[-1,14],rear:[-8,-2],roofEnd:49,colors:[`#70403b`,`#5e2827`,`#251b29`],lampOffset:10.6},{kind:`taxi`,end:67,height:20,front:[-1,14],rear:[-8,4],roofEnd:50,colors:[`#91552e`,`#823b1f`,`#351819`],lampOffset:12}],Pt={width:128,height:64,lampX:32,lampY:44},Ft=Pt.width*Nt.length,It=Pt.height*2;function Lt(){return R(Ft,It,e=>{let t=(t,n)=>{e.fillStyle=n,e.fill(new Path2D(t))},n=(t,n,r)=>{e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))};for(let[r,i]of[`front`,`rear`].entries())for(let[a,o]of Nt.entries()){let{end:s,height:c,roofEnd:l,colors:[u,d,f]}=o,[p,m]=o[i],h=m+24;e.save(),e.translate(Pt.lampX+Pt.width*a,Pt.lampY+Pt.height*r),e.scale(1,-1);let g=e.createLinearGradient(0,7,0,c);g.addColorStop(0,`#0a101b`),g.addColorStop(.65,`#203045`),g.addColorStop(.94,`#34465b`);let _=e.createLinearGradient(0,-7,0,8);_.addColorStop(0,`#111016`),_.addColorStop(.5,d),_.addColorStop(.78,f),_.addColorStop(1,u);let v=new Path2D(`M-17 -7Q-22 -2 -16 5L${p} 8 L${m} ${c-1}Q${m+2} ${c+1} ${l-3} ${c}Q${l} ${c} ${l+2} ${c-3}L${s-7} 7 Q${s+4} 6 ${s-2} -5L${s-8} -7H10Z`);e.fillStyle=_,e.fill(v),e.save(),e.clip(v),t(`M${p+3} 8 L${m+1} ${c-2} H${h-2}L${p+32} 7Z`,g),t(`M${p+35} 7L${h+1} ${c-2} H${l-2} L${s-9} 7Z`,g),n(`M${p+13} 8L${m+7} ${c-2}`,`#677b8c55`,5.4),n(`M${p+34} 7L${h} ${c-1}H${l}`,u,1.2),n(`M${(h+s-9)/2} 7V${c-1}`,`#080d15`,2.4),o.kind===`van`&&n(`M34 6V26`,`#161d25`,2.8),n(`M${p} 8L${m} ${c-.35}H${l-2}`,`#e5c996`,1.25),t(`M-18 6L${p} 8L${p+33} 7L15 4L-14 4Z`,u),t(`M-19 3L15 2L14 -5L-17 -5Z`,f),n(`M-16 -5L14 -5L21 -4`,`#788b8d`,1),n(`M17 4L${s-1} 5`,`#cfa475`,1.08),n(`M28 1V-6 M44 2V-5`,f,.8),n(`M-4 -3H4`,i===`rear`?`#afa38b`:`#627589`,2.6),n(`M${s-4} 1h4`,i===`rear`?`#efab43`:`#de341c`,2.8),e.restore(),o.kind===`taxi`&&(n(`M20 ${c+2}h11`,`#ffda7c`,4.25),n(`M20 ${c+2.5}h11`,`#fff7da`,1.5),n(`M18 1H64`,`#281a1b`,2.25));for(let t of[-12,22,s-11])e.fillStyle=`#080913`,e.beginPath(),e.ellipse(t,-6.4,4.7,5.7,0,0,2*Math.PI),e.fill(),t<0?n(`M-17 -4H-6`,f,5):(e.fillStyle=`#434b58`,e.beginPath(),e.ellipse(t,-6.4,2.45,3.3,0,0,2*Math.PI),e.fill(),n(`M${t-2.7} -6Q${t-2.3} -3.2 ${t+1.7} -4`,`#b29276`,1));e.restore()}})}const Rt=`
  varying vec3 positionW;
  varying vec4 signals;
  ${jt}
  uniform float signScale;
  uniform sampler2D lightbox;
  uniform sampler2D cars;
  uniform sampler2D wipe;
  uniform sampler2D runoff;
  uniform bool wiped;
  uniform vec4 bounds;
  uniform float elapsed;
  uniform float lamp;
  uniform float cityPull;
  uniform vec3 source;
  uniform vec3 axis;
  uniform vec3 haze;
  uniform vec4 headlights;
  const vec2 imageSizePx=vec2(${Et.width}.,${Et.height}.);
  const vec2 signFoot=vec2(${Dt.x}.,${Dt.y}.);
  vec3 hash(vec2 id) {
    vec3 p=fract(id.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.xxy+p.yxx)*p.zyx);
  }
  vec4 droplets(vec2 p,vec2 scale,float t,float running) {
    vec2 grid=p*scale;
    grid.y+=t*running*(.321+.734*hash(vec2(floor(grid.x),.71)).r);
    vec3 n=hash(floor(grid));
    vec2 q=fract(grid)-.5;
    q.x-=(n.x-.5)*.77;
    q.y-=(n.y-.5)*.61;
    q.x+=.014*running*sin(p.y*39.+n.y*4.);
    float radius=.032+n.z*n.z*.14;
    vec2 d=q*vec2(1.,mix(.87,1.96,running))/radius;
    float outer=dot(d,d);
    float m=1.-smoothstep(.62,1.,outer);
    float spec=1.-smoothstep(.0,.21,dot(d-vec2(-.34,-.49),d-vec2(-.34,-.49)));
    float trail=running*(1.-smoothstep(.002,.038,abs(q.x)))*smoothstep(-.1,.06,q.y)*(1.-smoothstep(.08,.4,q.y));
    return vec4(m*d, (spec*.61 + .19*smoothstep(.3,.93,outer)*m)*n.z,m+trail);
  }
  // 屋顶信号灯跟随远景透视，穿过水珠时和楼体一起折射。
  float beacon(vec2 d,float level) {
    float r2=dot(d,d);
    return (.09+.91*level)*(2.1*exp(-.087*r2)+.155*exp(-.0032*r2));
  }
  vec3 rooftop(vec2 cityPx) {
    if(cityPx.y<183. || cityPx.y>338.)return vec3(0.);
    float b=beacon(cityPx-vec2(612.,245.),signals.x)+beacon(cityPx-vec2(629.,246.),signals.x);
    b+=beacon(cityPx-vec2(925.,283.),signals.y)+beacon(cityPx-vec2(1481.,237.),signals.z);
    return vec3(1.,.047,.018)*b;
  }
  const float carCount=${Nt.length}.;
  const float taxiColumn=${Nt.findIndex(e=>e.kind===`taxi`)}.;
  const vec4 lampOffsets=vec4(${Nt.map(e=>e.lampOffset.toFixed(1)).join(`,`)});
  struct Car {
    vec2 d;
    float column;
    vec3 light;
  };
  float laneHeight(vec2 uv){
    return (uv.y-headlights.y-${Ot.slope}*(uv.x-headlights.x))*imageSizePx.y;
  }
  void traffic(float x,float h,out float scale,out Car tail,out Car head){
    scale=1.18-.48*x;
    float outLane=x*6.-elapsed*.35;
    float offset=.31+.36*hash(vec2(floor(outLane),.1)).x;
    vec2 back=vec2((fract(outLane)-offset)*imageSizePx.x/6.,h-27.*scale);
    tail=Car(back/scale,mod(floor(outLane),carCount),vec3(1.,.051,.008)*.78);
    // 蓝白色近车是室内补光的来源。其余车与它保持间距，交替驶过两扇窗。
    const float spacing=${(Ot.width/Tt.width/5).toFixed(6)};
    float incoming=(x-headlights.x)/spacing;
    float id=floor(incoming+.5);
    float car=mod(id,5.);
    float angle=car*6.283185/5.;
    float lead=1.-step(.5,car);
    vec2 d=vec2((incoming-id+.13*sin(angle))*imageSizePx.x*spacing,h);
    vec3 hue=mix(vec3(1.,.69,.32),vec3(.54,.845,1.22),lead);
    float shine=mix(.72+.22*cos(angle),headlights.z,lead);
    head=Car(d/scale,mod(car,carCount),hue*shine);
  }
  // 两条车道共用车身和湿路面的光斑。局部原点在一对灯之间，横轴朝向车身。
  vec3 vehicle(vec3 street,Car car,float ripple,float rear,float streetlight){
    vec2 d=car.d;
    float column=car.column;
    if(abs(d.x)>98.)return street;
    if(d.x> -28. && d.x<82. && d.y> -39. && d.y<32.){
      // 画布从上往下排，纹理从下往上读。以本格的灯心对齐车道。
      vec2 lampCenter=vec2(${Pt.lampX}.+column*${Pt.width}.,${It-Pt.lampY}.-${Pt.height}.*rear);
      vec3 tint=vec3(.48,.55,.68)+vec3(1.36,1.06,.74)*streetlight;
      vec2 samplePos=d;
      float opacity=1.;
      const float tireContactY=-12.;
      if(d.y<tireContactY){
        samplePos+=vec2(ripple*4.,-2.36*(d.y-tireContactY)+ripple*2.5);
        opacity=(.38+.28*ripple)*smoothstep(-37.,-14.,d.y);
      }
      vec4 body=textureLod(cars,(lampCenter+samplePos)/vec2(${Ft}.,${It}.),.42);
      tint+=vec3(.45,.6,.94)*exp(-.029*abs(d.x-36.)-.16*abs(samplePos.y-5.));
      tint+=vec3(1.95,1.43,.69)*streetlight*streetlight*exp(-.17*abs(samplePos.y-14.));
      float shadow=exp(-.00072*(d.x-21.)*(d.x-21.)-.26*abs(d.y+11.));
      street=mix(street*(1.-.85*shadow),body.rgb*tint,body.a*opacity);
    }
    if(column==taxiColumn){
      vec2 roofLight=d-vec2(25.,22.);
      street+=vec3(1.,.74,.26)*(.37*exp(-.04*roofLight.x*roofLight.x-.23*roofLight.y*roofLight.y)+.068*exp(-.009*dot(roofLight,roofLight)));
      street+=vec3(.24,.128,.049)*exp(-.16*abs(roofLight.x+3.*ripple)-.1*abs(d.y+31.))*(1.+.64*ripple);
    }
    float lampOffset=lampOffsets[int(column)];
    float pair=abs(d.x)-lampOffset;
    float core=max(0.,abs(pair)-1.25*rear);
    float bulbs=exp(-.14*core*core-.288*d.y*d.y);
    float halo=exp(-.118*abs(pair)-.225*abs(d.y));
    float haze=exp(-dot(d*d,vec2(.00088,.0028)));
    float depth=-d.y;
    float edge=abs(abs(d.x+(.16*depth+1.9)*ripple+1.2)-lampOffset);
    float wet=smoothstep(6.,11.,depth)*exp(-.17*edge-.041*abs(depth-17.));
    float flare=exp(-.35*abs(d.y+.12*d.x)-.034*abs(d.x));
    float behind=mix(d.x-49.,12.-d.x,rear);
    float spray=exp(-.043*abs(behind-23.)-.2*abs(d.y+10.-.1*behind-4.*ripple))*smoothstep(0.,14.,behind);
    float cone=smoothstep(4.,22.,-d.x)*exp(-.026*abs(d.x+30.)-.008*(d.y+12.)*(d.y+12.));
    float fan=exp(-.034*abs(d.x+21.)-.36*abs(d.y+16.+3.*ripple));
    float highlight=(1.02+.8*ripple)*wet+.122*flare+.074*fan+.162*cone*(1.-rear)*(.87+.43*ripple);
    highlight+=.098*spray;
    float lightCut=1.-smoothstep(72.,98.,abs(d.x));
    return street+lightCut*(car.light*(5.8*bulbs+.78*halo+.106*haze+highlight)+vec3(.063,.074,.095)*spray);
  }
  // 用原图里的橙色路灯作底光，覆盖车道内的静止车辆。两侧的护栏和桥墩保持不动。
  vec3 expressway(vec3 cityLight,vec2 refractedUv,float neon) {
    float h=laneHeight(refractedUv);
    float rim=h+49.-30.*refractedUv.x;
    float width=min(rim,65.-24.*refractedUv.x-h);
    if(width<=-9.)return cityLight;
    float scale;
    Car tail,head;
    traffic(refractedUv.x,h,scale,tail,head);
    vec2 ground=refractedUv*imageSizePx;
    float noise=hash(floor(ground*vec2(.237,1.03))).x;
    float ripple=1.52*noise+.88*hash(floor(ground*vec2(.071,.213))).g-1.2;
    vec3 road=vec3(.018,.017,.027)+textureLod(city,refractedUv,5.74).rgb*(.27+.085*ripple);
    float along=ground.x+ripple*6.;
    float shineA=exp(-.026*abs(along-372.))+exp(-.024*abs(along-710.));
    float shineB=exp(-.024*abs(along-1242.))+exp(-.034*abs(along-1602.));
    float streetlight=shineA+shineB;
    road+=vec3(1.,.509,.144)*streetlight*(.47+.304*ripple)*exp(-.024*abs(h-4.));
    road+=vec3(.027,.18,.34)*neon*exp(-.041*abs(along-signFoot.x)-.025*abs(h+3.))*(.69+.44*ripple);
    float laneDash=1.-smoothstep(.19,.23,abs(fract(ground.x/101.)-.5));
    float paint=exp(-abs(h-11.*scale)*1.12)*(.2+.8*laneDash);
    road+=vec3(.176,.154,.139)*paint*(.74+.81*streetlight+.29*ripple);
    float tireMarks=exp(-.24*abs(h+13.*scale))+exp(-.3*abs(h-20.*scale));
    road*=1.-.146*tireMarks;
    // 红色尾灯向右。近处车身盖住远车映在水里的尾灯。
    road=vehicle(road,tail,ripple,1.,streetlight);
    road=vehicle(road,head,ripple,0.,streetlight);
    float fence=1.-smoothstep(.5,2.5,abs(rim-13.));
    float post=(1.-smoothstep(1.,2.4,abs(mod(refractedUv.x*imageSizePx.x,61.)-30.)))*(1.-smoothstep(10.,14.,rim));
    road=mix(road,vec3(.021,.017,.022),.82*max(fence,post));
    road+=vec3(.152,.073,.039)*exp(-.73*abs(rim-14.));
    return mix(cityLight,road,smoothstep(-9.,2.,width));
  }
  vec2 signPanel(vec2 cityPx){
    vec2 panel=(cityPx-signFoot)*signScale+vec2(0.,${Dt.base}.);
    panel.y+=panel.x*${Dt.slope};
    return panel;
  }
  vec3 lampPair(Car car,float scale,vec2 bend){
    vec2 d=car.d*scale;
    float distanceFade=1.-smoothstep(30.*30.,91.*91.,dot(d*d,vec2(1.,.52)));
    vec2 q=d+bend;
    q.y-=bend.x*${Ot.slope}*imageSizePx.y/imageSizePx.x;
    q.x=abs(q.x)-lampOffsets[int(car.column)]*scale;
    float r=dot(q*q,vec2(.0011,.0021));
    float wash=.095+.48*exp(-.27*r);
    float lens=1.8*exp(-1.83*r)+2.7*exp(-10.5*r);
    return car.light*(.6+.49*car.light)*distanceFade*(wash+lens);
  }
  vec3 glassLight(vec2 glassUv,vec2 normal,vec3 street){
    vec3 light=vec3(0.);
    vec2 bend=normal*vec2(76.,96.);
    float h=laneHeight(glassUv);
    if(h> -128. && h<160.){
      float scale;
      Car tail,head;
      traffic(glassUv.x,h,scale,tail,head);
      light=lampPair(tail,scale,bend)+lampPair(head,scale,bend);
    }
    float amber=smoothstep(.055,.28,street.r)*smoothstep(.012,.14,street.r-street.b);
    light+=vec3(.31,.136,.049)*amber*smoothstep(68.,110.,abs(h));
    vec2 px=vec2(glassUv.x,1.-glassUv.y)*imageSizePx;
    vec2 panel=signPanel(px);
    vec2 d=vec2(panel.x,max(0.,abs(panel.y)-48.));
    float halo=1.-smoothstep(15.*15.,76.*76.,dot(d,d));
    if(halo>0.){
      vec2 q=signPanel(px+vec2(bend.x,-bend.y));
      const float signReflectionLod=5.12;
      vec4 tubes=textureLod(lightbox,.5+q/vec2(96.,-192.),signReflectionLod);
      light+=signals.w*halo*(vec3(.004,.153,.256)+tubes.rgb*tubes.a*vec3(.96,1.82,2.22));
    }
    return light;
  }
  // 大水滴在玻璃上缓慢汇聚，沿原路留下越来越细的水痕。
  vec4 streams(vec2 st,float t){
    vec2 grid=st*vec2(7.2,1.45);
    float lane=floor(grid.x);
    vec3 seed=hash(vec2(lane,7.3));
    float age=t*(.072+.094*seed.r);
    grid.y+=seed.y*12.+age-.052*sin(6.28*age);
    vec3 drop=hash(floor(grid));
    vec2 c=fract(grid);
    float dx=c.x-.11-.77*drop.x-.027*sin(st.y*14.+seed.x*7.)-.008*sin(48.*st.y);
    float y=c.y-.076;
    float r=(.028+.075*drop.z*drop.z)*(1.-.14*cos(age*19.));
    vec2 ball=vec2(dx,y*2.65)/r;
    float wet=1.-smoothstep(.56,1.,dot(ball,ball));
    float glaze=smoothstep(-.005,.061,y)*(1.-smoothstep(.06,.90,y));
    float streak=(1.-smoothstep(.0,.04,abs(dx)))*glaze;
    float lip=exp(-abs(dx+.012)*104.)*glaze;
    float gleam=exp(-length(ball-vec2(-.3,-.4))*4.);
    float rim=wet*smoothstep(.2,.86,dot(ball,ball))*(.35-.2*ball.y);
    return vec4(ball*wet+vec2(dx*16.*streak,0.),gleam+rim+lip*(.21+.47*drop.y),wet+streak);
  }
  vec4 collected(vec4 start) {
    float age=elapsed-start.z;
    if(start.w<=0. || age<0. || age>4.8)return vec4(0.);
    float t=max(0.,age-.19-(1.-start.w)*.87);
    float slip=smoothstep(.35,.75,start.w);
    float fall=slip*(.056+.134*start.w)*t*t/(1.+t*.25);
    vec2 q=positionW.xy-start.xy;
    if(q.y>.028 || q.y< -fall-.036)return vec4(0.);
    q.x+=.0045*sin(q.y*35.+start.x*9.)+.0014*sin(q.y*114.);
    float life=1.-smoothstep(2.7,4.8,age);
    float r=(.0045+.0145*start.w)*(.39+.61*smoothstep(0.,.36,age))*mix(.3,1.,life);
    vec2 d=vec2(q.x,(q.y+fall)*(.88-.22*slip))/r;
    d.x*=1.+.34*clamp(d.y,-.58,1.);
    float h=dot(d,d);
    float head=1.-smoothstep(.72,1.28,h);
    float line=1.-smoothstep(.0008,.006,abs(q.x));
    float tail=(1.-smoothstep(-.012,.006,q.y))*smoothstep(.0,.033,q.y+fall);
    tail*=.71+.29*sin(q.y*131.+start.x*17.);
    float edge=exp(-1054.*abs(q.x-.0035));
    float tip=exp(-12.*dot(d-vec2(-.26,-.51),d-vec2(-.26,-.51)));
    float rim=smoothstep(.36,1.02,h)*(.29-.26*d.y)*head;
    return vec4(head*d+vec2(120.*q.x*line*tail,0.),rim+1.49*tip+.36*edge*tail,head+.53*tail*line)*life;
  }
  vec3 lampReflection(vec3 rgb,vec3 ray,vec4 drop,vec2 slope,float clear){
    if(lamp<=0.)return rgb;
    vec2 mirrorOffset=(positionW+ray*((positionW.z-source.z)/ray.z)).xy-source.xy;
    mirrorOffset+=drop.xy*.038;
    float distance2=dot(mirrorOffset,mirrorOffset);
    float warmth=(.031+.124*drop.z)*exp(-distance2*1.08);
    rgb+=vec3(1.,.52,.188)*lamp*warmth;
    if(distance2>=.36)return rgb;

    vec3 eye=normalize(vec3(-ray.xy,ray.z));
    vec3 across=normalize(cross(eye,axis));
    vec3 down=cross(across,eye);
    vec3 rimOffset=vec3(mirrorOffset+drop.xy*.024+slope*.028,0.)+${Oe.y-Oe.sourceY}*axis;
    float x=dot(rimOffset,across),y=dot(rimOffset,down);
    const float radius=${Oe.radius};
    float halfSpan=sqrt(max(radius*radius-x*x,0.))*dot(eye,axis);
    float nearRim=y+halfSpan,farRim=y-halfSpan;

    float lip=1.-smoothstep(radius-.030,radius+.018,abs(x));
    float gleam=exp(-abs(nearRim)*(45.+clear*31.));
    float spread=exp(-abs(nearRim)*11.);
    float opal=exp(-x*x*124.-(y+.045)*(y+.045)*130.)*smoothstep(-.052,.01,nearRim);
    float lining=smoothstep(-.021,.026,nearRim)*(1.-smoothstep(-.018,.023,farRim));
    float trim=lip*(.223*gleam+.025*spread+.17*lining)+.33*opal;
    float shine=1.+1.57*drop.z+.37*clear;
    rgb+=vec3(1.,.507,.191)*lamp*trim*shine;

    float shell=x*x/(radius*radius)+y*y*8.65;
    float enamel=(1.-smoothstep(.77,1.24,shell))*(1.-smoothstep(-.04,.003,nearRim));
    vec2 highlight=vec2(x+.079+.14*y,y+.195);
    float sheen=exp(-292.*highlight.x*highlight.x-60.*highlight.y*highlight.y);
    return rgb+enamel*lamp*(vec3(.042,.008,.002)+sheen*vec3(.27,.136,.067)-rgb*.28);
  }
  void main(){
    vec3 ray=positionW-cameraPosition;
    vec2 glassUv=skylineUV(cameraPosition,ray);
    vec4 drop=droplets(positionW.xy,vec2(13.,13.),0.,0.);
    drop+=droplets(positionW.xy+22.,vec2(31.,30.),0.,0.)*.63;
    drop+=droplets(positionW.xy,vec2(8.,2.8),elapsed,1.)*.67;
    drop+=streams(positionW.xy,elapsed);
    drop+=streams(positionW.xy*1.63+18.,elapsed*.82)*.64;
    // 斜雨在窗外穿过灯光，和挂在玻璃上的水珠有不同的视差。
    vec2 outside=(positionW+ray*((-2.52-positionW.z)/ray.z)).xy;
    vec2 falling=outside*vec2(31.,1.64);
    falling.x-=outside.y*4.8;
    falling.y+=elapsed*(2.21+1.48*hash(vec2(floor(falling.x),3.)).b);
    vec3 drizzle=hash(floor(falling));
    float rain=(1.-smoothstep(.0,.155,abs(fract(falling.x)-(.16+.68*drizzle.x))))*smoothstep(.848,.98,drizzle.z);
    rain*=smoothstep(.04,.28,fract(falling.y))*(1.-smoothstep(.29,.62+.33*drizzle.y,fract(falling.y)));
    // 雨在外侧继续流，手指能擦开的是内侧凝结的薄雾。
    vec2 glass=(positionW.xy-bounds.xy)/bounds.zw;
    bool reachable=wiped && glass.y<1.;
    float trace=reachable?texture2D(wipe,glass).r:0.;
    vec4 bead=vec4(0.);
    if(reachable){
      vec2 slot=vec2(glass.x,positionW.y>${yt}?.375:.125);
      bead=collected(texture2D(runoff,slot))+collected(texture2D(runoff,slot+vec2(0.,.5)));
    }
    drop+=bead;
    float clear=smoothstep(.04,.99,trace);
    vec2 slope=vec2(dFdx(trace),dFdy(trace));
    float ridge=smoothstep(.01,.08,length(slope))*4.*clear*(1.-clear);
    if(ridge>0.){
      float damp=hash(floor(positionW.xy*vec2(143.,236.))).x;
      ridge*=.25+1.69*damp;
      slope*=.72+.61*damp;
    }
    vec2 refractedUv=glassUv+drop.xy*.032+slope*.05;
    float fade=smoothstep(.845,.995,refractedUv.y);
    vec3 rgb=textureLod(city,refractedUv,.16+max(0.,1.-drop.a)*.36-clear*.4).rgb;
    float border=1.-smoothstep(.0,.37,min(min(glass.x,1.-glass.x),glass.y));
    float coating=(.161+.196*border)*(1.-clear);
    vec3 glow=textureLod(city,glassUv,4.43).rgb;
    rgb=mix(rgb,glow,coating);
    rgb=rgb*vec3(.74,.89,1.235)+haze*.0008;
    vec2 cityPx=vec2(refractedUv.x,1.-refractedUv.y)*imageSizePx;
    rgb+=rooftop(cityPx);
    // 霓虹灯管固定在右窗楼顶。灯牌、雨滴和积水里的反射使用同一个光源。
    vec2 panel=signPanel(cityPx);
    float current=signals.w;
    if(abs(panel.x)<155.){
      if(abs(panel.y)<96.){
        vec4 neon=textureLod(lightbox,.5+panel/vec2(96.,-192.),1.91-.73*clear);
        rgb=mix(rgb,neon.rgb*current*.91+rgb*.165,neon.a*.91);
      }
      rgb+=vec3(.003,.047,.114)*current*exp(-dot(panel*panel,vec2(.000274,.000081)));
    }
    rgb=expressway(rgb,refractedUv,current);
    float curve=min(1.,dot(drop.xy,drop.xy));
    float relief=min(1.,.058*drop.a+.63*drop.z+.57*curve+.15*bead.z+.135*ridge);
    vec3 light=vec3(0.);
    if(relief>.005){
      vec2 normal=drop.xy-.32*slope/max(.04,length(slope));
      light=glassLight(glassUv,normal,glow);
    }
    float peak=max(light.r,max(light.g,light.b));
    float ambient=1.-.72*smoothstep(0.,.52,peak);
    vec3 glint=vec3(.6,.74,.9)+min(rgb*3.3,vec3(1.45));
    rgb+=glint*(.184*drop.z*ambient+.099*rain);
    rgb+=smoothstep(.22,.77,rgb)*.36;
    rgb=mix(rgb,vec3(.01,.021,.04)+glint*(.114*drop.z+.072*rain),fade);
    rgb=lampReflection(rgb,ray,drop,slope,clear);
    vec3 vapor=mix(vec3(.042,.075,.125),vec3(.044,.049,.067),lamp);
    rgb=rgb*(1.-.38*coating)+vapor*coating*(.38+.57*glow.b);
    rgb*=mix(vec3(1.),vec3(.76,.865,1.095),clear);
    rgb+=ambient*ridge*vec3(.07,.09,.103)*(.32+drop.z+glow.g*.7);
    rgb+=bead.z*(ambient*vec3(.12,.185,.24)+vec3(.22,.094,.022)*lamp)*(.39+glow.g*4.);
    rgb+=light*relief/(1.+.82*peak*relief)*(1.-fade);
    if(glass.y>=1.){
      vec2 cell=(positionW.xy-vec2(${vt.x},${St.sill}))/vec2(${St.pitch},${St.head-St.sill});
      vec2 d=abs(vec2(fract(cell.x),cell.y)-.5);
      float edge=max(d.x,d.y);
      float flute=.5+.5*cos(cell.x*${(22*Math.PI).toFixed(4)}+1.3*ray.x+.65*drop.a);
      float trim=smoothstep(.361,.382,edge)*(1.-smoothstep(.406,.428,edge));
      float lip=smoothstep(.012,.037,abs(edge-.346))*(1.-.72*smoothstep(.42,.51,edge));
      vec2 beam=vec2(positionW.x-headlights.w,cell.y+.34);
      float flash=headlights.z*exp(-dot(beam*beam,vec2(1.86,1.83)));
      vec3 wet=vec3(.28,.44,.63)*flash*(.055+.125*flute+.135*drop.z);
      vec3 moon=mix(vec3(.017,.038,.067),vec3(.026,.064,.094),flute);
      vec3 amber=vec3(.132,.069,.025)*(.6+.4*lamp);
      rgb=(.76*rgb+(.54+.46*(1.-cell.y))*mix(moon,amber,trim)+wet)*(.4+.6*lip);
    }
    float water=clamp(drop.a+drop.z+rain+ridge,0.,1.);
    float wet=max(min(1.,bead.a),water*cityPull);
    float blurScale=${wt.dryBlur.toFixed(2)}-.12*clear-${wt.wetReduction.toFixed(2)}*wet;
    gl_FragColor=vec4(rgb,blurScale);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function zt(e,t,r,i,a){let s=new j(r,3.82,160,48),c=s.getAttribute(`position`),l=[],u=Math.round(r*27/(2*Math.PI)),d=new Se(.057,.011,5,12),f=z(`#e4a65e`,.26,.55,.0012),p=t+.052*Math.sin(1.91*1.5+i*.6);for(let t=0;t<=u;t++){let n=p+(t/u-.5)*r*.91;V(e,d,f,n,Ct.y-Ct.ringDrop,Ct.z).rotation.y=1.29,U(e,f,n,3.861,Ct.z,.038,.066,.038)}for(let e=0;e<c.count;e++){let t=c.getX(e)/r+.5,n=c.getY(e),a=(1.91-n)/3.82,s=t*r*27+i+Math.sin(t*11+n*.93)*.57,d=Math.sin(s+.27*Math.cos(s)),f=.103*d+.012*Math.cos(s*3+n)+.009*Math.sin(7*t+n),p=1-o.smoothstep(a,0,.092),m=p>0?p*Math.sin(t*u*Math.PI)**2:0;c.setXYZ(e,(t-.5)*r*(.91+a*.16)+.052*Math.sin(n*1.5+i*.6),n+a*(.019*Math.cos(s)+.027*Math.sin(t*9))-.034*m,f*(1-p)+.063*m);let h=1-.61*((1-d)*.5)**2;l.push(h,h*(.96+.04*d),h*(.94+.06*d))}s.setAttribute(`color`,new n(l,3)),s.computeVertexNormals();let m=V(e,s,a,t,1.96,Ct.z);m.castShadow=!1}function Bt(){let e=He(`#c8a57e`);return e.vertexColors=!0,e.map=R(256,1024,e=>{e.fillStyle=`#fffaf2`,e.fillRect(0,0,256,1024),e.fillStyle=`#75371e14`;for(let t=0;t<1024;t+=3)e.fillRect(0,t,256,1),t<256&&e.fillRect(t,0,1,1024);e.fillStyle=`#64271427`,e.fillRect(0,0,256,23),e.fillRect(0,997,256,27),e.fillRect(0,0,6,1024),e.fillRect(250,0,6,1024),e.fillStyle=`#56291155`,e.fillRect(0,996,256,1);for(let t=0;t<256;t+=4)e.fillRect(t,21,2,1),e.fillRect(t,999,2,1)}),e}function Vt(e,t,{bulb:n,axis:r}){let i=B(e),a=new f,s=new f,c=bt(wt.z,L(752)),l={paneToCityDepthRatio:{value:1},cityPull:{value:0}},u={city:{value:t},cityOffset:{value:0},elapsed:{value:0},lamp:{value:1},source:{value:n}},d={...u,cityPull:l.cityPull,axis:{value:r},wipe:{value:c.mask},runoff:{value:c.runoff},wiped:{value:!1},bounds:{value:c.bounds},signScale:{value:1},lightbox:{value:Mt()},cars:{value:Lt()},headlights:{value:a},haze:{value:new M(`#94c9ff`)}},p=new P({uniforms:d,vertexShader:`
  varying vec3 positionW;
  varying vec4 signals;
  uniform float elapsed;
  void main(){
    // 同一帧共用三组屋顶信号灯和一块霓虹灯牌的亮度。
    signals.xyz=smoothstep(-.48,.86,sin(elapsed*1.83+vec3(.1,2.5,4.3)));
    signals.w=.92+.08*sin(elapsed*1.46)-.17*exp(-12.*abs(sin(elapsed*.51)));
    positionW=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(positionW,1.);
  }
`,fragmentShader:Rt}),m=V(i,new j(c.bounds.z,St.head-c.bounds.y),p,c.bounds.x+c.bounds.z/2,(c.bounds.y+St.head)/2,wt.z);m.renderOrder=1,m.receiveShadow=m.castShadow=!1;let h=z(`#815639`,.39,.13,.002),g=z(`#866343`,.52,.085,.002),_=z(`#88755d`,.87,0,.025);U(i,_,-4,1.75,-1.36,4.3,7.5,.103),U(i,_,6.05,1.75,-1.36,8,7.5,.103);let v=V(i,new j(12.2,8),_,4.64,1.5,4.65);v.rotation.y=-Math.PI/2,U(i,_,.1,4.75,-1.36,3.9,1.5,.103),U(i,_,0,5.5,4.45,14,.12,12),U(i,h,0,5.33,-1.25,12,.22,.139),U(i,g,0,5.407,-1.18,12,.08,.173),U(i,g,0,5.227,-1.189,12,.044,.057),U(i,_,0,-.811,-1.322,7,1.82,.09),U(i,h,0,.129,-1.21,4.013,.075,.367,.012),U(i,g,0,.19,-1.285,4.135,.083,.137,.005);for(let e of[-1.84,vt.x,2.08])U(i,g,e,1.75,-1.296,.108,3.14,.085,.004),U(i,`#473c34`,e+.019,1.75,-1.245,.009,3.1,.026,.003);for(let e of vt.rails)U(i,g,0,e,-1.281,4.15,.056,.074,.006),U(i,h,0,e-.032,-1.27,4.15,.011,.079,.002);let y=z(`#e4a65e`,.26,.55,.0012);U(i,h,vt.x,1.75,-1.197,vt.width,3.14,.058,.009),U(i,y,vt.x,2.118,-1.158,.051,.136,.019,.008);for(let e of[2.063,2.173])G(i,`#38271e`,vt.x,e,-1.146,.006,.004);G(i,y,vt.x,2.113,-1.106,.027,.098),U(i,y,vt.x,2.026,-1.06,.035,.211,.039,.014),U(i,g,0,.144,-1.09,4.106,.077,.124,.006);for(let e of[xt.left,xt.right])U(i,h,e,1.96,-1.208,xt.width,3.96,.152,.007);U(i,h,.09,3.36,-1.246,3.8,.14,.221),U(i,g,.09,3.418,-1.21,3.8,.033,.188),U(i,g,.09,3.298,-1.186,3.8,.028,.103);for(let e=-2;e<=3;e++){let t=vt.x+St.pitch*e,n=e===0?.102:.045;U(i,h,t,3.68,-1.272,n,.52,.131),U(i,g,t,3.68,-1.206,n*.51,.51,.022)}U(i,h,.09,4.015,-1.24,4.24,.18,.246),U(i,g,.09,4.1,-1.216,4.32,.057,.296),U(i,g,.09,3.937,-1.215,4.22,.042,.227),W(i,g,-.2,Ct.y,Ct.z,.032,5.91,.032,16).rotation.z=Math.PI/2;for(let e of[-3.15,2.75])G(i,g,e,Ct.y,-1.281,.103,.064),G(i,y,e,Ct.y,-1.106,.029,.302),W(i,y,e,Ct.y,Ct.z,.06,.097,.06,16).rotation.z=Math.PI/2;let b=Bt();zt(i,2.11,.695,1.59,b),zt(i,-2.381,1.162,2.06,b),U(i,h,-2.94,1.27,-1.224,1.43,2.34,.055);for(let e=0;e<38;e++){let t=U(i,e%3==0?`#826449`:`#906e4b`,-2.94,.11+e*.063,-1.171,1.412,.052,.052,.003);t.rotation.x=-.43}for(let e of[-3.53,-2.37])U(i,`#493a29`,e,1.29,-1.124,.018,2.36,.015);Y(i);function x(e,t,n){let{time:r,light:i}=t;l.paneToCityDepthRatio.value=(e.position.z-wt.z)/(e.position.z-Tt.z),c.update(e,t),d.wiped.value=c.wet,d.elapsed.value=r,d.lamp.value=i;let u=Ot.width*(.5-r%Ot.seconds/Ot.seconds),{offset:f,signScale:p}=n;d.cityOffset.value=f,d.signScale.value=p;let h=.5+f+u/Tt.width,g=.112+Ot.slope*h,_=(4.38-m.position.z)/(4.38-Tt.z),v=u*_,y=1.226+(Tt.y+(g-.5)*Tt.height-1.226)*_,b=Math.max(0,Math.min(1,(2.1-Math.abs(v-.11))/.49)),x=b*b*(3-2*b);a.set(h,g,x,v),s.set(v,y,m.position.z,x);let S=Math.min(v-xt.left,xt.right-v)-xt.width/2,C=o.smoothstep(S,0,.24);return x*C*C}return{pane:m,spill:s,lighting:u,focus:l,update:x}}const Ht=`
 varying vec2 coord;
 uniform sampler2D image;
 uniform sampler2D depthMap;
 uniform float nearZ;
 uniform float farZ;
 uniform float height;
 uniform mat4 worldFromClip;
 ${ut}

 bool onDesktop(vec2 p,float raw,out vec2 uv){
  vec4 at=worldFromClip*vec4(vec3(p,raw)*2.-1.,1.);
  vec2 pixel=1./vec2(textureSize(depthMap,0));
  vec2 vertical=vec2(worldFromClip[0].y,worldFromClip[1].y);
  float halfPixelY=dot(abs(vertical),pixel);
  if(abs(at.y)>halfPixelY+.00001) return false;
  uv=desktopMap(at.xyz/at.w);
  return all(greaterThanEqual(uv,vec2(0.)))&&all(lessThanEqual(uv,vec2(1.6,1.1)));
 }
 float linearDepth(float z){
  return nearZ*farZ/(farZ-z*(farZ-nearZ));
 }
 float depth(vec2 st){
  return linearDepth(texture(depthMap,st).r);
 }
 float noise(vec2 p){
  return fract(52.982*fract(.06711056*p.x+.00583715*p.y));
 }
`,Ut=`${Ht}
 uniform vec3 clipUpXYW;
 uniform float inverseCameraHeight;
 vec4 traceDesktop(vec2 p){
  float raw=texture(depthMap,p).r;
  vec2 woodUV;
  if(!onDesktop(p,raw,woodUV)) return vec4(0.);
  float z=linearDepth(raw);
  float depthPerHeight=z*inverseCameraHeight;
  vec2 slope=clipUpXYW.xy-(2.*p-1.)*clipUpXYW.z;
  float rate=depthPerHeight+2.*clipUpXYW.z;
  float grazing=clamp(1.-1./depthPerHeight,0.,1.);
  float n=noise(gl_FragCoord.xy);
  vec2 jitter=vec2(n,noise(gl_FragCoord.yx))-.5;
  slope+=length(slope)*jitter*vec2(.105,.07);
  float lastHeight=0., lastGap=-.022;
  for(int i=0;i<10;i++){
    float t=float(i)+.87+n*.37;
    float h=.0043*t*t;
    float rayDepth=z+h*rate;
    vec2 uv=p+slope*(h/rayDepth);
    if(any(greaterThan(abs(uv-.5),vec2(.5)))) break;
    float gap=rayDepth-depth(uv);
    if(gap>0.){
      float crossing=-lastGap/(gap-lastGap);
      float hit=mix(lastHeight,h,mix(.24,1.,crossing));
      uv=p+slope*(hit/(z+hit*rate));
      float lod=log2(1.6+height*hit*.067);
      vec3 tint=textureLod(image,uv,lod).rgb;
      float fade=exp(-5.7*hit)*(1.-smoothstep(.21,.42,hit));
      float shine=fade*(.4+.24*grazing)*(1.-smoothstep(.14,.38,gap));
      return vec4(tint*vec3(1.,.81,.68),1.)*shine;
    }
    lastGap=gap;
    lastHeight=h;
  }
  return vec4(0.);
 }

 void main(){
  vec2 size=vec2(textureSize(image,0));
  gl_FragColor=traceDesktop((floor(coord*size)+.5)/size);
 }
`,Wt=`${Ht}
 uniform sampler2D sheen;
 uniform sampler2D scatterMap;
 uniform sampler2D airMap;
 uniform vec2 lightScale;
 uniform sampler2D timber;
 uniform float focus;
 uniform float nearFocus;
 uniform float aperture;
 uniform float blurHeight;
 uniform float blendScale;
 uniform float spreadHeight;
 uniform float paneToCityDepthRatio;
 uniform float cityPull;
 uniform float seconds;
 uniform float exposure;
 uniform bool vignette;
 uniform bool turning;
 uniform mat4 fromClip;
 uniform vec3 lamp;

 vec3 varnish(vec3 color,vec2 p,float raw,float reach){
  vec2 uv;
  if(!onDesktop(p,raw,uv)) return color;
  float wood=textureLod(timber,uv,1.).r;
  vec2 d=1./vec2(textureSize(sheen,0));
  vec2 q=p+d*vec2(.52,.96)*(wood-.2);
  vec2 r=d*vec2(.66,.89);
  vec4 mirror=textureLod(sheen,q+r,0.)+textureLod(sheen,q-r,0.)
             +textureLod(sheen,q+vec2(r.x,-r.y),0.)+textureLod(sheen,q+vec2(-r.x,r.y),0.);
  mirror=mirror*.205+textureLod(sheen,q,0.)*.18;
  float strength=min(1.45,.648+1.2*wood)*(1.-.65*smoothstep(3.,12.,reach));
  return color+(mirror.rgb-mirror.a*color)*strength;
 }
 vec3 film(vec3 c){
  // 高亮处逐渐靠近暖白，留住灯下的纸纹，暗部保留窗外的蓝色反光。
  vec3 warm=c*vec3(1.076,1.012,.985);
  vec3 tone=warm*(1.58*warm+.095)/(warm*(1.49*warm+.566)+.116);
  float y=dot(tone,vec3(.213,.715,.072));
  return clamp(mix(vec3(y),tone,.965-.28*smoothstep(.56,1.,y)),0.,1.);
 }
 vec3 lampFlare(vec2 p,vec2 px,float scale){
  vec2 aspect=vec2(px.y/px.x,1.);
  vec2 ray=(lamp.xy-.5)*aspect;
  vec2 source=(p-lamp.xy)*aspect;
  vec2 ghost=(p-.5)*aspect+ray*1.14;
  float power=lamp.z*smoothstep(.35,1.72,textureLod(image,lamp.xy,3.55+scale).g);
  float veil=.06*exp(-dot(source,source)*31.);
  float streak=.134*exp(-abs(source.y-.026*source.x)*207.-abs(source.x)*6.4);
  float pupil=length(ghost);
  float ring=.008*exp(-abs(pupil-.069)*118.);
  float disc=.0045*(1.-smoothstep(.042,.078,pupil));
  return power*(vec3(1.,.432,.135)*(veil+streak)+vec3(.38,.86,.73)*(ring+disc));
 }
 void main(){
  vec2 px=1./vec2(textureSize(image,0));
  vec2 p=coord;
  float raw=texture(depthMap,p).r;
  float z=linearDepth(raw);
  vec4 scene=textureLod(image,p,0.);
  vec3 color=scene.rgb;
  float farBlur=1.-focus/z;
  if(cityPull>0. && farBlur>0. && scene.a<1.){
    vec4 at=worldFromClip*vec4(vec3(p,raw)*2.-1.,1.);
    vec2 tilt=vec2(worldFromClip[0].z,worldFromClip[1].z);
    float halfPixelZ=dot(abs(tilt),px);
    bool onWindowPane=abs(at.z - (${wt.z.toFixed(3)})*at.w)<halfPixelZ+.00001;
    if(onWindowPane){
      const float dry=${wt.dryBlur.toFixed(2)};
      const float wet=${(wt.dryBlur-wt.wetReduction).toFixed(2)};
      float city=cityPull*smoothstep(wet,dry,scene.a)*(1.-smoothstep(dry,1.,scene.a));
      farBlur+=city*(1.-farBlur)*(1.-paneToCityDepthRatio);
    }
  }
  float blur=clamp(max(nearFocus/z-1.,farBlur)*aperture,0.,19.)*blurHeight/900.;
  blur*=min(scene.a,1.);
  float n=noise(gl_FragCoord.xy);
  vec2 travel=vec2(0.);
  float motionRadius=0.;
  float sweep=0.;
  if(turning){
    vec4 at=fromClip*vec4(vec3(p,raw)*2.-1.,1.);
    vec2 path=(.5*at.xy/max(at.w,.01)+.5-p)/px;
    float speed=length(path);
    float lengthPx=min(12.*height/900.,speed)*smoothstep(0.,4.5,speed*900./height);
    travel=path*px*(lengthPx/max(.001,speed));
    sweep=smoothstep(0.,4.,lengthPx);
    motionRadius=.43*lengthPx;
  }
  float reach=max(blur,motionRadius);
  float blendRadius=max(blur*blendScale,motionRadius);
  if(blendRadius>.92){
    float lod=max(0.,log2(max(blur,reach*.54))-1.2);
    vec3 sum=color*.28;
    float weight=.28;
    vec2 circle=vec2(cos(n*6.28),sin(n*6.28));
    for(int i=0;i<12;i++){
      circle=mat2(-.7374,.6755,-.6755,-.7374)*circle;
      vec2 q=p+circle*sqrt((float(i)+.5)/12.)*blur*px;
      q+=travel*(fract((float(i)*5.+n)/12.)-.5);
      float delta=depth(q)-z;
      float allow=smoothstep(-.27,-.05,delta);
      allow*=1.-.78*sweep*smoothstep(.14,.6,delta);
      vec3 sampleColor=textureLod(image,q,lod).rgb;
      float k=allow*(1.+min(.68,max(sampleColor.r,sampleColor.g)));
      sum+=sampleColor*k;
      weight+=k;
    }
    color=mix(color,sum/weight,smoothstep(.92,2.75,blendRadius));
  }
  color=varnish(color,p,raw,reach);
  // 在同一块深度图上估计相邻面遮挡，窄缝、按钮边缘和纸张下方更暗。
  float ao=0.;
  if(reach<3.) {
    vec2 v=vec2(cos(n*3.14159),sin(n*3.14159));
    for(int i=0;i<6;i++){
      v=mat2(.866,.5,-.5,.866)*v;
      float size=1.+float(i)*1.77;
      vec2 d=v*size*px*spreadHeight/850.;
      float a=z-depth(p+d);
      float b=z-depth(p-d);
      float fade=1.-smoothstep(.08,.34,max(abs(a),abs(b)));
      ao+=smoothstep(.001,.018,a+b)*fade;
    }
  }
  color*=exp(-.167*ao*(1.-sweep*smoothstep(1.,3.,reach)));
  float scale=clamp(log2(spreadHeight/900.),-1.,1.);
  vec3 closeLight=textureLod(image,p,2.15+scale).rgb;
  vec2 lightUV=p*lightScale;
  vec3 scatter=texture(scatterMap,lightUV).rgb;
  vec3 air=texture(airMap,lightUV).rgb;
  vec3 flare=max(closeLight-.39,0.)*.15 + max(scatter-.21,0.)*.16 + max(air-.114,0.)*.26;
  color+=min(flare,vec3(.74))*vec3(1.08,.93,.85)+.01*air;
  if(turning && lamp.z>0.)color+=lampFlare(p,px,scale);
  vec2 pt=(p-.5)*vec2(1.02,.86);
  color*=exposure*(1.-.5*dot(pt,pt));
  color=film(color);
  color+=vec3(.0042,.003,.0049);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  float grain=noise(gl_FragCoord.xy+floor(seconds*16.)*vec2(.8331,2.4531));
  gl_FragColor.rgb+=(grain-.5)*.027;
  if(vignette){
    float y=1.-p.y;
    float r=length((vec2(p.x,y)-vec2(.5,.47))/vec2(.707107,.749533));
    float mid=max(0.,1.-abs(r-.74)/.26)*10./255.;
    float edge=max(0.,(r-.74)/.26)*64./255.;
    vec3 base=clamp(gl_FragColor.rgb,0.,1.);
    base=base*(1.-mid-edge)+(mid*vec3(13.,10.,22.)+edge*vec3(5.,4.,19.))/255.;
    float top=mix(148.,38.,min(y/.07,1.))*clamp((.14-y)/.07,0.,1.);
    float bottom=84.*max(0.,(y-.86)/.14);
    base=mix(base,vec3(11.,10.,19.)/255.,top/255.);
    gl_FragColor.rgb=mix(base,vec3(25.,12.,10.)/255.,bottom/255.);
  }
 }
`;function Gt(e,t,n,r,i){let o=e.extensions.has(`EXT_color_buffer_float`),c=new a(1,1,{type:o?s:be,generateMipmaps:!0,minFilter:y,depthTexture:new ye(1,1),samples:2}),u=new a(1,1,{type:c.texture.type,depthBuffer:!1}),f=u.clone(),p=u.clone(),m=u.clone(),h=u.clone(),g=new a(384,256,{type:c.texture.type,generateMipmaps:!0,minFilter:y}),_=new ie,v=new ce(-1,1,1,-1,0,2);v.position.z=1;let S={...i,image:{value:c.texture},sheen:{value:u.texture},scatterMap:{value:p.texture},airMap:{value:h.texture},lightScale:{value:new l(1,1)},depthMap:{value:c.depthTexture},nearZ:{value:n.near},farZ:{value:n.far},focus:{value:3},nearFocus:{value:3},aperture:{value:12},blurHeight:{value:900},blendScale:{value:1},spreadHeight:{value:900},seconds:{value:0},exposure:{value:1},height:{value:900},vignette:{value:!1},turning:{value:!1},fromClip:{value:new b},lamp:{value:new d},timber:{value:r},worldFromClip:{value:new b},clipUpXYW:{value:new d},inverseCameraHeight:{value:1}},C={uniforms:S,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord; void main(){ coord=uv;gl_Position=vec4(position.xy,0.,1.); }`},w=new P({...C,fragmentShader:Wt}),T=new x(new j(2,2),w);_.add(T);let E=new P({...C,fragmentShader:Ut}),D=new ie;D.add(new x(T.geometry,E));let O={value:2},ee=new P({...C,uniforms:{image:S.image,block:O},fragmentShader:`
 uniform sampler2D image;
 uniform int block;
 void main(){
  vec2 origin=floor(gl_FragCoord.xy)*float(block);
  vec2 size=vec2(textureSize(image,0));
  vec3 sum=vec3(0.);
  for(int y=1;y<block;y+=2){
    for(int x=1;x<block;x+=2){
      sum+=textureLod(image,(origin+vec2(x,y))/size,0.).rgb;
    }
  }
  gl_FragColor=vec4(sum*(4./float(block*block)),1.);
 }
`}),k=new ie;k.add(new x(T.geometry,ee));let te={source:{value:p.texture},stride:{value:new l}},ne=new P({...C,uniforms:te,fragmentShader:`
 varying vec2 coord;
 uniform sampler2D source;
 uniform vec2 stride;
 void main(){
  vec3 sum=texture(source,coord).rgb;
  float weight=1.;
  for(int i=1;i<=9;i++){
    float k=exp(-float(i*i)/18.);
    vec2 d=float(i)*stride;
    sum+=k*(texture(source,coord+d).rgb+texture(source,coord-d).rgb);
    weight+=2.*k;
  }
  gl_FragColor=vec4(sum/weight,1.);
 }
`}),re=new ie;re.add(new x(T.geometry,ne));function A(t,n,r){let i=r/3;te.source.value=p.texture,te.stride.value.set(i/p.width,0),e.setRenderTarget(t),e.render(re,v),te.source.value=t.texture,te.stride.value.set(0,i/p.height),e.setRenderTarget(n),e.render(re,v)}return{reflection:g,reflect(n,r){r.visible=!1;try{e.setRenderTarget(g),e.render(t,n)}finally{e.setRenderTarget(null),r.visible=!0}},compileEarly(){e.extensions.has(`KHR_parallel_shader_compile`)&&(e.setRenderTarget(c),e.compile(t,n),e.compile(k,v),e.compile(re,v),e.setRenderTarget(null),e.compile(D,v),e.compile(_,v))},async prepare(){e.setRenderTarget(c);let r=e.compileAsync(t,n),i=e.compileAsync(k,v),a=e.compileAsync(re,v);e.setRenderTarget(null);let o=Promise.all([r,i,a,e.compileAsync(D,v),e.compileAsync(_,v)]),s=/* @__PURE__ */ new Set;t.traverse(e=>{e instanceof x&&e.material.map?.isCanvasTexture&&s.add(e.material.map)});let l=performance.now();for(let t of s)e.initTexture(t),performance.now()-l>8&&(await new Promise(e=>setTimeout(e,0)),l=performance.now());if(await o,typeof document>`u`)for(let t of e.info.programs??[])t.getUniforms()},draw(r,{distance:i,pull:a,opening:o},s,l,d,g=0){let{width:y,height:b}=e.domElement;if(c.width!==y||c.height!==b){c.setSize(y,b);let e=Math.max(1.5,Math.min(3,b/425));u.setSize(Math.ceil(y/e),Math.ceil(b/e)),O.value=2*Math.max(1,Math.min(5,Math.round(b/360))),p.setSize(Math.ceil(y/O.value),Math.ceil(b/O.value)),f.setSize(p.width,p.height),h.setSize(Math.ceil(p.width/3),Math.ceil(p.height/3)),m.setSize(h.width,p.height),S.lightScale.value.set(y/(p.width*O.value),b/(p.height*O.value))}let x=l??b;if(S.height.value=x,o){let{weight:e,scale:t,sourceHeight:n,displayHeight:r}=o,i=t*b,a=i/n,s=Math.min(1,b/r),c=Math.min(1,.5+10*Math.abs(1-a)),l=Math.min(i,820)*c*s**5,u=Math.hypot(i,l);S.blurHeight.value=b+e*(u-b),S.blendScale.value=1/(1+e*(Math.min(1,a)-1)),S.spreadHeight.value=b+e*(Math.min(i,b)-b)}else S.blurHeight.value=x,S.spreadHeight.value=x,S.blendScale.value=1;S.seconds.value=r,S.turning.value=!!d,d&&(S.fromClip.value=d.fromClip,S.lamp.value=d.bulb),S.cityPull.value=a*(2-a),S.aperture.value=7.25+s*32+4.8*a+2.25*g;let C=.46*g;S.focus.value=i-C,S.nearFocus.value=i-s*.095-.62*a-g,S.exposure.value=1.08-s*.32,S.vignette.value=l===void 0,e.setRenderTarget(c),e.render(t,n);let w=S.worldFromClip.value,T=w.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).elements;S.clipUpXYW.value.set(T[4],T[5],T[7]),S.inverseCameraHeight.value=1/n.position.y,w.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),e.setRenderTarget(u),e.render(D,v),e.setRenderTarget(p),e.render(k,v);let E=Math.max(450,Math.min(1800,S.spreadHeight.value))/O.value,ee=(.015*E)**2;A(f,p,Math.sqrt(ee-.25)),A(m,h,Math.sqrt((.05*E)**2-ee)),e.setRenderTarget(null),e.render(_,v)},dispose(){c.dispose(),g.dispose(),u.dispose(),f.dispose(),p.dispose(),m.dispose(),h.dispose(),ee.dispose(),ne.dispose(),E.dispose(),w.dispose(),T.geometry.dispose()}}}function Kt(e){let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`normal`),r=t.clone(),i=n.clone(),a=Math.sin(.18),o=-Math.cos(.18);return s=>{for(let c=0;c<t.count;c++){let l=r.getX(c),u=r.getY(c),d=r.getZ(c),f=a*l+o*(u+e.position.y-.095);if(f<=0)continue;let p=s*f,m=Math.sin(p),h=Math.cos(p),g=s?1/s-(d+e.position.z):0,_=s?g*m-f:0;t.setXYZ(c,l+a*_,u+o*_,d+g*(1-h));let v=i.getX(c),y=i.getY(c),b=i.getZ(c),x=a*v+o*y,S=x*(h-1)-b*m;n.setXYZ(c,v+a*S,y+o*S,b*h+x*m)}t.needsUpdate=n.needsUpdate=!0}}function qt(e){let t=K(e,R(384,216,e=>{let t=L(572);e.beginPath();for(let n=0;n<=54;n++)e.lineTo(n%2*5+t()*10,4*n);for(let n=54;n>=0;n--)e.lineTo(384-n%2*5-t()*10,4*n);e.closePath(),e.clip();let n=e.createLinearGradient(0,0,0,216);n.addColorStop(0,`#fff6d2cb`),n.addColorStop(.04,`#f2ce94a1`),n.addColorStop(.54,`#f4dbb689`),n.addColorStop(.98,`#f4deb498`),n.addColorStop(1,`#fff0ccd9`),e.fillStyle=n,e.fillRect(0,0,384,216);for(let n=0;n<574;n++)e.fillStyle=n%2?`#70472419`:`#fff5d61e`,e.fillRect(t()*389-23,t()*216,4+t()*43,t()+.4)}),0,.177,.0045,.128,.072,0,[8,16]);t.material instanceof N&&(t.material.roughness=.35),t.castShadow=!0,t.geometry.rotateZ(-.117);let n=t.geometry.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=Math.max(0,Math.min(1,n.getY(e)/.022));n.setZ(e,-.009*t*t*(3-2*t))}return t.geometry.computeVertexNormals(),t}function Jt(e,t){let n=B(e);n.rotation.set(-.085,-.024,-.063);let r=z(`#f5ecd9`,.71,0,.003),i=V(n,new C(.272,.353,.006,8,24),r),a=K(n,t,0,.029,.0035,.249,.26,.21,[8,18]);a.material instanceof N&&(a.material.transparent=!1,a.material.blending=0,a.material.roughness=.37,a.material.color.set(`#f8e7d6`));let o=K(n,R(512,87,e=>{e.fillStyle=`#372246`,e.font=`italic bold 47px "Segoe Print",cursive`,e.textBaseline=`middle`,e.textAlign=`center`,e.translate(253,39),e.rotate(-.046),e.fillText(`@dvd233`,0,0)}),0,-.137,.0036,.246,.041,.08,[8,4]),s=qt(n),c=[i,a,o].map(Kt);i.geometry.computeBoundingBox();let l=i.geometry.boundingBox.clone(),u=l.clone(),d=0,f=0;function p(e,t,n){let r=Number(e&&!n);if(d===r&&f===0)return;let a=d-r,o=Math.exp(-12*t),s=o*Math.cos(16*t),p=o*Math.sin(16*t)/16;d=r+a*s+(f+12*a)*p,f=f*s-(12*f+400*a)*p,(n||Math.abs(d-r)<.001&&Math.abs(f)<.015)&&(d=r,f=0);for(let e of c)e(2.05*d);i.geometry.computeBoundingBox(),u.copy(l).union(i.geometry.boundingBox)}let m={compact:[.655,.55],standard:[.676,.72],wide:[.708,.95]};function h({image:e,stretch:t,upperScale:r}){if(n.visible=e!==`square`,e===`square`)return;let i=e===`tall`||e===`portrait`,[a,o]=i?[.487,r]:m[e===`ultra`?`wide`:e];n.scale.setScalar(o),n.position.set(a,.157+(i?1.204:.897)*t,.023*o),s.position.x=i?0:(.688-a)/o}return{photo:n,bounds:u,fit:h,flex:p}}const Yt=z(`#201b17`,.61,.08),Xt=z(`#9e7849`,.31,.57,.001);function Zt(e,t,n,r){let i=z(t,.77,n,r).clone();return i.envMap=e,i.envMapIntensity=.75,i}function Qt(e,t){let n=B(e,0,-.27,-.48),r=Zt(t,`#81766f`,.02,.003),i=Zt(t,`#655d52`);U(n,Yt,0,.024,0,1.329,.044,1.042,.021),U(n,r,0,.149,0,1.592,.239,1.16,.028),U(n,Yt,0,.15,.557,1.579,.213,.069,.015),U(n,r,0,.15,.59,1.585,.209,.042,.015);for(let e=0;e<6;e++)U(n,Yt,-.48,.069+e*.016,.612,.435,.007,.003,.002);U(n,Yt,-.629,.208,.614,.182,.044,.009,.003),q(n,`MODEL  486`,`#e4dbc7`,-.629,.208,.62,.148,.032,`bold monospace`,.18);for(let e of[.115,.195])U(n,Yt,.162,e,.612,.53,.072,.008,.004),U(n,i,.16,e,.617,.522,.064,.005,.002),U(n,Yt,.147,e+.009,.621,.431,.013,.006),U(n,r,.339,e-.015,.626,.069,.021,.012,.003),U(n,Me(`#8eca65`),-.05,e-.016,.622,.023,.007,.003);G(n,Yt,.61,.151,.614,.042,.011),G(n,r,.61,.151,.622,.035,.018),U(n,Yt,.61,.173,.634,.003,.018,.006),J(n,0,.003,0,2.22,1.79,.98);for(let e of[-1,1])for(let t=0;t<17;t++)U(n,Yt,.796*e,.16,-.387+t*.029,.005,.112,.012,.002);Ie(n,Yt,[[.29,.126,-.58],[.47,.036,-.75],[.588,.023,-1.114],[.64,.019,-1.404]]),Y(n)}function $t(e,t,n=0){let r=1-(e/.571)**2;return[e,1.133+.078*r+t,.14+.102*r+.13*t+n]}function en(e,t){let n=B(e,-2.19,-.89,2.102,.342);n.scale.y=1.27;let r=(tt-n.position.y)/n.scale.y,i=[],a=-.936,o=-.061,s=new N({color:`#f7cb86`,roughness:.27,metalness:.63,envMapIntensity:2.5,blending:0,opacity:.38}),c=z(`#916039`,.335,.085,.003),l=new N({map:t,bumpMap:t,bumpScale:.0035,roughness:.32,metalness:.032,blending:0,opacity:.38,envMapIntensity:1.4});l.color.setRGB(2.32,5.25,10);let u=z(`#244346`,.88,.004,.009);U(n,c,0,0,-.51,1.31,.124,1.06,.055),U(n,u,0,.082,-.5,1.269,.135,1.014,.064);let f=new d;function p(e){e.updateMatrix();let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`uv`);for(let r=0;r<t.count;r++)f.fromBufferAttribute(t,r).applyMatrix4(e.matrix),n.setXY(r,.046+f.y*.425,.42+f.x*.623+f.z*.18)}for(let e of[-1,1]){let t=e*.571;for(let e of[a,o]){let o=e===a?.039:.05;W(n,Yt,t,r+.012,e,o*.88,.024,o,12),W(n,s,t,r+.058,e,o,.068,o,12),i.push(n.localToWorld(new d(t,r,e)))}let u=r+.055;W(n,c,t,u/2,a,.035,-u,.056,16),p(Ie(n,l,[[t,-1.2,o],[t,0,0],[t,.73,.092],$t(t,.091)],.046,16)),W(n,c,t,-.615,-.48752,.028,.8969600000000001,.028,12).rotation.x=Math.PI/2;let f=U(n,l,t,1.156,.143,.093,.252,.096,.043);f.rotation.x=.13,p(f)}W(n,c,0,-.615,-.49,.029,1.142,.029,12).rotation.z=Math.PI/2,W(n,c,0,-.76,a,.026,1.142,.026,12).rotation.z=Math.PI/2;for(let e=-3;e<=3;e++){let t=e*.136,r=$t(t,-.107);p(Ie(n,l,[[t,.034,-.03],[t,.373,r[2]*.13],[t,.69,r[2]*.64],r],.019,12))}let m=Ve(n,l,[[.388,.087,.042,-.023,.012,.44],[.409,.108,.052,-.032,.012,.69],[.55,.139,.048,-.032,.009,.83],[.719,.166,.04,-.032,.007,.9],[.884,.2,.036,-.032,.004,.94],[1.1,.235,.028,-.032,0,.94],[1.125,.26,.039,-.026,0,.91],[1.14,.275,.045,-.011,0,.91],[1.14,.275,.045,.012,0,1],[1.135,.27,.043,.022,0,1.53],[1.121,.256,.036,.03,0,1.58],[1.1,.235,.028,.033,0,1.33],[1.092,.227,.028,.033,0,1.24],[1.084,.219,.026,.029,0,.5],[1.074,.209,.023,.029,0,.45],[1.066,.201,.022,.033,0,1.3],[1.047,.187,.023,.033,0],[.912,.178,.032,.033,.002],[.74,.162,.039,.033,.005],[.579,.146,.045,.033,.008],[.451,.132,.054,.033,.012],[.424,.122,.056,.033,.012,1.08],[.4,.099,.048,.028,.012,1.75],[.388,.087,.042,.017,.012,.9],[.388,.087,.042,-.006,.012,.56],[.388,.087,.042,-.023,.012,.44]]),h=m.geometry.getAttribute(`position`),g=m.geometry.getAttribute(`uv`);for(let e=0;e<h.count;e++){let t=h.getX(e),n=h.getY(e),r=h.getZ(e);h.setXYZ(e,...$t(t,n,r)),g.setXY(e,.327+t*.221,.43+n*1.36+r*.52)}m.geometry.computeVertexNormals();for(let e of[-.49,.49]){let t=B(n,...$t(e,-.014,.033),Math.atan(.204*e/.571**2));t.rotation.x=-.13,G(t,Yt,0,0,0,.022,.003),G(t,s,0,0,.003,.018,.006,.015),U(t,Yt,0,0,.006,.026,.005,.002).rotation.z=e*1.17}return Y(n),i}function tn(e,t,n){let r=B(e,-4.643,0,.581,Math.PI*.5),i=z(`#826450`,.91,.003,.014).clone();i.onBeforeCompile=e=>{e.uniforms.headlights={value:n},e.vertexShader=`varying vec2 plaster;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
plaster=position.xy;`),e.fragmentShader=`varying vec2 plaster; uniform vec4 headlights;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec2 offset=plaster-vec2(.11-.62*headlights.x,.1+.38*headlights.y);
        float beam=exp(-dot(offset*offset,vec2(1.52,1.23)));
        float y=plaster.y-.16*plaster.x+.047*headlights.x;
        float slits=smoothstep(.14,.94,cos(39.*y));
        float cord=smoothstep(.015,.085,abs(offset.x+.41));
        outgoingLight+=vec3(.021,.041,.078)*headlights.w*beam*(.2+.8*slits*beam)*cord;
        #include <opaque_fragment>`)};let a=9.6,o=7.44,s=2.322-a/2;U(r,i,0,1.06,-.103,a,o,.198).geometry.translate(s,o/2-3,0),U(r,`#4b3020`,1.638,1.912,.022,.051,6.684,.052,.003),U(r,`#4b3020`,s,5.33,.058,a,.22,.139),U(r,`#4b3020`,s,5.407,.128,a,.08,.173),U(r,`#4b3020`,s,5.227,.119,a,.044,.057);let c=L(1268),l=z(`#d4c5a5`,.8,0,.003);for(let e=0;e<6;e++){let n=B(r,-.46+e%3*.452,1.821+.369*Math.floor(e/3),.019+c()*.015);n.rotation.z=(c()-.5)*.167,U(n,l,0,0,0,.417,.317,.006);let i=t.clone();i.repeat.set(.238,.318),i.offset.set(.03+e%3*.282,.071+Math.floor(e/3)*.32);let a=new N({map:i,roughness:.51,metalness:0,side:2});V(n,new j(.389,.262),a,0,.012,.005).castShadow=!1,G(n,Xt,.016,.149,.011,.012,.018)}let u=K(r,R(424,602,e=>{e.fillStyle=`#dcd1b2`,e.fillRect(0,0,424,602),e.fillStyle=`#263a3d`,e.font=`bold 38px Georgia`,e.fillText(`Prism 14`,29,62),e.font=`19px monospace`,e.fillText(`SPECTRAL RESPONSE`,31,97),e.fillRect(31,121,363,274);for(let t=0;t<8;t++){e.strokeStyle=`hsl(`+(17+t*35)+`, 62%, 75%)`,e.lineWidth=3,e.beginPath();for(let n=0;n<339;n++)e.lineTo(43+n,374-214*Math.exp(-(((n-43-34*t)/41)**2)));e.stroke()}for(let t=0;t<8;t++)e.fillStyle=t%2?`#9d8545`:`#51412f`,e.fillRect(30,438+t*17,311+c()*55,3)}),-1.054,1.833,.032,.536,.761);u.rotation.z=.029,Y(r)}function nn(e,t,n,r){let i=en(e,n);tn(e,t,r);let a=B(e,-2.104,0,.504),o=z(`#886447`,.68,.02,.003);W(a,Xt,0,.149,0,.114,.264,.144),W(a,Yt,0,.283,0,.133,.006);for(let e=0;e<5;e++){let t=B(a,.04*Math.sin(e*1.26),.181,.079*Math.cos(e*1.26));t.rotation.z=Math.cos(e*4.9)*.239,t.rotation.x=.144*Math.sin(e),W(t,[`#bb5726`,`#132329`,`#c9a34a`,`#8e3833`,`#ad7222`][e],0,.21,0,.016,.417,.016,6),W(t,o,0,.441,0,.016,.049,.002,6),W(t,Yt,0,.462,0,.005,.015,.001,6)}return J(a,0,.005,0,.65,.46),Y(a),i}const rn=1070,an=1740,on={dwell:120,approach:358,release:270,tapHold:1050},sn=z(`#a4997e`,.78,.02,.005),cn=z(`#302e2b`,.43,.32,.0027),ln=z(`#18181b`,.52,.18,.006),un=z(`#08080b`,.91,0),dn=z(`#a9a699`,.33,.63);function fn(e,t){let n=e.clone(),r=L(t?457:583),i=1024,a=R(i,864,e=>{let n=e.createLinearGradient(0,0,i*.21,864);n.addColorStop(0,t?`#bbb2ae`:`#978a80`),n.addColorStop(.45,t?`#ebe6db`:`#cfcbc6`),n.addColorStop(.84,t?`#f8f5f0`:`#ece2ce`),n.addColorStop(1,t?`#dfd8cc`:`#938678`),e.fillStyle=n,e.fillRect(0,0,i,864);for(let t=0;t<2400;t++){let n=r()*i,a=r()*864;e.fillStyle=t%3?`#291f1222`:`#fcdbc32b`,e.fillRect(n,a,r()**5*3+.42,r()*1.16)}for(let t=0;t<145;t++){let n=r()*i,a=r()*864;e.strokeStyle=t%3?`#270c0311`:`#fff3ef27`,e.lineWidth=.5+r()*.7,e.beginPath(),e.moveTo(n,a),e.lineTo(n+r()**4*36,a+r()*4-2),e.stroke()}});return a.repeat.set(1/(t?1.51:1.324),1/(t?1.27:1.095)),a.offset.set(.5,-(t?.155:.267)*a.repeat.y),n.map=a,n}const pn=.054,mn=1.224,hn=.939,gn=1.65;function _n(e,t){let n=gn*t;return new P({uniforms:{lamp:{value:1},emission:{value:1},reflectedRoom:{value:e}},vertexShader:`
      varying vec3 bounce;
      varying vec2 imagePoint;
      varying vec2 plane;
      void main(){
        plane=uv*2.-1.;
        vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        vec3 stretch=vec3(1.,length(modelMatrix[1].xyz),1.);
        bounce=reflect(normalize((position-eye)*stretch),normalize(normal/stretch));
        vec2 ray=bounce.xy/max(.1,bounce.z);
        float distanceToLamp=1.861-position.z;
        imagePoint=(position.xy*stretch.xy+distanceToLamp*ray)/vec2(-${2*n},${2*gn});
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float lamp;
      uniform float emission;
      uniform sampler2D reflectedRoom;
      varying vec3 bounce;
      varying vec2 imagePoint;
      varying vec2 plane;
      float rect(vec2 p,vec2 halfSize,float edge){
        vec2 q=smoothstep(halfSize-edge,halfSize+edge,abs(p));
        return (1.-q.x)*(1.-q.y);
      }
      void main(){
        vec2 r=bounce.xy/max(.1,bounce.z);
        float edge=dot(plane,plane);
        vec3 color=vec3(.00054,.00108,.00082);
        color+=vec3(.00028,.00655,.00108)*emission*(1.12-.44*edge);
        vec2 uv=clamp(imagePoint+.5,.02,.98);
        vec3 room=textureLod(reflectedRoom,uv,1.).rgb;
        vec3 ghost=textureLod(reflectedRoom,uv+vec2(-.008,.009)*r,1.86).rgb;
        room=mix(room,ghost,.164);
        float inside=1.-smoothstep(.38,.49,max(abs(imagePoint.x),abs(imagePoint.y)));
        float silver=.093*(1.47+.54*edge-.96*emission);
        color+=room/(1.+(.35+.9*emission)*room)*inside*silver*vec3(.835,1.,.885);
        vec2 frame=r-vec2(.674,.464);
        frame.x-=.15*frame.y;
        float border=rect(frame,vec2(.169,.205),.032);
        float bars=rect(frame-vec2(-.062,0.),vec2(.008,.246),.007)
              +rect(frame-vec2(0.,-.078),vec2(.18,.009),.008);
        color+=vec3(.021,.04,.022)*border*(1.-.45*bars)*(.34+.66*lamp);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`})}function vn(e,t){let n=new N({color:`#07110d`,roughness:.18,metalness:.32,envMapIntensity:.58}),r=new f;return n.onBeforeCompile=n=>{n.uniforms.scan={value:r},n.uniforms.phosphor={value:e},n.uniforms.bulb={value:t},n.vertexShader=`varying vec2 tubePos;
`+n.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
        tubePos=position.xy*2./vec2(${We.width},${We.height});`),n.fragmentShader=`uniform vec4 scan; uniform vec3 phosphor,bulb; varying vec2 tubePos;
`+n.fragmentShader.replace(`#include <opaque_fragment>`,`
      if(scan.x>0.){
        vec2 p=tubePos;
        vec2 rasterPos=p*(1.+vec2(.042,.046)*p.yx*p.yx);
        vec2 side=abs(rasterPos)*vec2(1.36,1.)-vec2(1.172,.816);
        float dist=length(max(side,0.))+min(max(side.x,side.y),0.)-.084;
        float edge=1.-smoothstep(-.07,.016,dist);
        float inner=exp(-max(0.,dist+.012)*32.);
        float v=.5-.5*rasterPos.y;
        float stripe=v*72.;
        float lines=1.+.197*cos(stripe*6.283185)*(1.-smoothstep(.29,.63,fwidth(stripe)));
        float ripple=1.+.041*cos(6.28*v-.83*scan.y);
        float lock=exp(-19.*abs(v-1.32*scan.w+.16))*sin(scan.w*3.14159);
        float beam=max(.05,1.-.395*dot(p,p)-.126*p.y)*lines*ripple;
        float veil=.009*exp(-dot(p,p)*2.3);
        vec3 primaries=phosphor*vec3(.94,.93,1.42);
        vec3 tint=.094*primaries/dot(primaries,vec3(.213,.715,.072));
        vec3 light=tint*(.021+.092*inner+edge*beam);
        light+=edge*(vec3(veil)+(.57*tint+.018)*lock);
        vec3 dir=reflect(-geometryViewDir,normal)*mat3(viewMatrix);
        vec2 r=dir.xy/max(.12,dir.z);
        vec2 strip=r-vec2(.297,.29);
        strip.x-=.37*strip.y;
        float split=1.-smoothstep(.034,.049,abs(strip.x));
        split+=.42*(1.-smoothstep(.009,.018,abs(strip.x+.075)));
        float sky=split*smoothstep(-.22,.04,strip.y)*smoothstep(.16,.83,p.y);
        light+=vec3(.038,.068,.128)*sky;
        vec2 lamp=r-bulb.xy*vec2(.227,.283)*(.963+.25*bulb.z);
        lamp.x+=.56*lamp.y;
        light+=scan.z*vec3(.087,.057,.034)*exp(-dot(lamp*lamp,vec2(714.,124.)));
        outgoingLight=light+min(outgoingLight,vec3(.08))*.055;
      }
      #include <opaque_fragment>`)},{raster:n,scan:r}}function yn(e,t,n,r,i,a){let o=new j(n,r,48,38),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=s.getX(e)*2/n,i=s.getY(e)*2/r;s.setZ(e,pn*(1-t*t*.84-i*i*.66))}o.computeVertexNormals();let c=V(e,o,a,0,t,i);return c.castShadow=!1,{screen:B(e,0,t,We.z),surface:c}}function bn(e,t,n,r,i,a=!1){let o=B(e,t,n,r),s=a?`#eee5d3`:`#484138`;K(o,R(600,124,e=>{e.font=`900 116px Arial`,e.fillStyle=s,e.fillText(`dvd233`,127,100,447),e.transform(1,0,-.46,1,0,0);for(let[t,n]of[`#e74322`,`#ff9934`,`#187c70`].entries())e.fillStyle=n,e.fillRect(50+t*31,18,27,82)}),0,0,0,i,i*.207,.08)}function xn(){return R(288,128,e=>{e.fillStyle=e.strokeStyle=`#161412`,e.lineWidth=17,e.beginPath(),e.arc(144,68,43,-.98,Math.PI+.98),e.stroke(),e.fillRect(136,9,16,54);for(let t of[28,46,242,260])e.fillStyle=`#fff7c29b`,e.fillRect(t+2,38,5,55),e.fillStyle=`#251d1873`,e.fillRect(t-2,36,5,55)})}function Sn(e){let t=B(e,.543,.327,.0095);Ve(t,z(`#544840`,.46,.28,.0022),[[.104,.065,.008,0,0,.44],[.103,.064,.008,.005,0,1.04],[.099,.062,.008,.009,0,1.36],[.094,.057,.006,.0095,0,.79],[.088,.052,.005,.007,0,.27],[.088,.052,.005,5e-4,0,.07]]),U(t,un,0,0,35e-5,.091,.054,6e-4,.003);let n=B(e,.543,.327,.02),r=B(n,0,.001),i=z(`#dfcfba`,.45,.085,.0026).clone();i.emissive.set(`#ffa332`),U(r,i,0,0,0,.079,.044,.011,.004),K(r,xn(),0,0,.00585,.0675,.03,.12);let a=B(e,.461,.328,.01),o=Fe(a,z(`#342c26`,.39,.32),0,0,0,[[.017,0],[.017,.002],[.0163,.004],[.014,.0047],[.0124,.003],[.0118,.001]]);o.rotation.x=Math.PI/2;let s=z(`#073429`,.19,.22).clone(),c=Fe(a,s,0,0,.002,[[.0115,0],[.0115,.004],[.01,.0075],[.007,.0095],[.003,.0105],[0,.0107]]);c.rotation.x=Math.PI/2,c.castShadow=!1;let l=Re(a,`#65ff96`,0,0,.0135,.092),u=l.material.color.clone();function d(e,t,n){let a=e?-.003:.0075,o=r.position.z!==a;return o&&(r.position.z=a,r.rotation.x=e?-.025:.107),i.emissiveIntensity=(e?.355:t?.087:.014)+.48*n,s.emissive.copy(u).lerp(i.emissive,n),s.emissiveIntensity=(e?1.19:t?.92:.41)+.87*n,l.material.color.copy(s.emissive),l.material.opacity=(e?.91:t?.6:.34)+.284*n,l.scale.set(.092*(1+n*.38),.06992*(1+n*.23),1),o}return d(!1,!1,0),{power:n,updateSwitch:d}}function Cn(e,t,n){let r=B(t,.51,.253);Ve(r,z(`#241f1c`,.57,.068,.0032),[[.136,.07,.009,2e-4,0,.39],[.136,.07,.009,.004,0,.93],[.133,.067,.008,.007,0,1.3],[.129,.063,.007,.013,0,.94],[.123,.059,.006,.0133,0,.76],[.118,.056,.005,.011,0,.29],[.118,.056,.005,.001,0,.057]]),U(r,`#0a0909`,0,0,4e-4,.124,.064,7e-4,.006);let i=B(e,.51,.253,.015),a=B(i),o=z(`#2b221e`,.67,.025,.0036).clone();o.envMap=n,o.envMapIntensity=.88,U(a,o,0,0,.004,.106,.043,.01,.004);let s=K(a,R(128,128,e=>{e.fillStyle=e.strokeStyle=`#efe7da`,e.lineWidth=14,e.beginPath(),e.arc(64,68,45,-.95,Math.PI+.95),e.stroke(),e.fillRect(57,8,14,54)}),0,0,.0095,.0312,.0312);s.material instanceof N&&(s.material.roughness=.86,s.material.envMap=n,s.material.envMapIntensity=1.25);function c(e){let t=e?-.21:.21;return a.rotation.x!==t&&(a.position.z=e?-.009:0,a.rotation.x=t,!0)}c(!1);let l=B(t,.391,.254),u=Fe(l,z(`#332923`,.57,.068),0,0,1e-4,[[.019,0],[.019,.001],[.018,.0021],[.0165,.003],[.014,.003],[.013,.002],[.0122,3e-4]]);u.rotation.x=Math.PI/2,G(l,z(`#1b180f`,.78),0,0,.001,.014,.001);let d=new N({color:`#08271c`,emissive:new M(`#85ff84`).multiplyScalar(1.612),roughness:.21,metalness:.2,envMap:n,envMapIntensity:1.24,blending:0}),f=Fe(l,d,0,0,.0015,[[.0115,0],[.0114,.0038],[.0108,.0051],[.009,.0063],[.006,.0072],[0,.0076]]);f.rotation.x=Math.PI/2,f.castShadow=!1;let p=Re(l,`#8dff92`,0,0,.021,.086);function m(e,t){d.emissiveIntensity=.003+.997*t,p.material.opacity=t*(.86+Math.sin(e*2.4)*.066)*.64}return{switchGroup:i,press:c,indicate:m}}function wn(e,t,n,r){let i=B(e,-3.235,.27,.226,1.014);Qt(i,r);let a=B(i),o=Zt(r,`#5d5352`,.02,.005),s=Zt(r,`#8e7e76`,.025,.0036);U(a,o,0,.044,-.401,1.12,.079,.825,.037),U(a,s,0,.105,-.418,1.061,.116,.819,.039),U(a,un,0,.147,-.412,1.09,.012,.827,.004),J(a,0,.004,-.31,2.1,1.51),U(a,o,0,.135,-.47,1.22,.038,.89,.024);let c=B(i);U(c,sn,0,.79,-.711,1.334,1.065,.813,.072),U(c,`#a49980`,0,.807,-.361,1.47,1.205,.435,.057),U(c,`#302f29`,0,.79,-.251,1.491,1.258,.041,.017);let l=[[1.489,1.251,.086,-.236,.79,.56],[1.504,1.266,.091,-.222,.79,.87],[1.504,1.266,.091,-.042,.79,.92],[1.499,1.261,.09,-.023,.79,.97],[1.483,1.245,.087,-.009,.79],[1.461,1.228,.081,-.002,.7925],[1.438,1.214,.076,0,.797],[1.413,1.199,.071,0,.802]],u=[[1.39,1.078,.089,0,.861],[1.376,1.064,.082,0,.861],[1.37,1.057,.079,-.002,.861,.94],[1.363,1.045,.076,-.007,.861,.86],[1.312,.992,.061,-.03,.863,.69],[1.308,.989,.06,-.032,.863,.66],[1.303,.985,.059,-.034,.863,.39],[1.291,.975,.059,-.039,.863,.3],[1.208,.901,.072,-.102,.87,.18,.01],[1.199,.889,.064,-.108,.87,.05,.013]],d=fn(s,!0);d.color.set(`#908885`);let f=Ve(c,d,[...l,...u]),p=f.geometry,m,h=B(c);Ve(h,ln,[[1.205,.894,.068,-.107,.87,.28,.012],[1.189,.883,.07,-.111,.87,.32,.013],[1.153,.856,.075,-.131,.87,.14,.015]]);let g=new fe;g.aspect=n.width/n.height,g.far=24;let _=_n(n.texture,g.aspect),{screen:v,surface:y}=yn(h,X.y,mn,hn,-.121,_);v.position.z=X.z,g.rotation.y=Math.PI,i.add(g);let b=new he(8650670,0,1.82,1.72);i.add(b);for(let e of[-1,1])for(let t=0;t<22;t++)U(c,`#483e33`,e*.736,1.095,-.295-.0118*t,.003,.255,.006,.001);let x=B(i);bn(x,-.549,.256,.001,.184);let S=q(x,`SPECTRUM   •   M 14`,`#26221b`,.221,.254,.001,.19,.018);for(let e=0;e<7;e++)U(x,`#625949`,.09+e*.031,.169,4e-4,.015,.0028,.001);let{switchGroup:C,press:w,indicate:T}=Cn(i,x,r),E=q(x,`POWER`,`#1f1b15`,.391,.227,.001,.064,.013);for(let e of[S,E])e.scale.set(1.085,1.32,1);let D=Jt(i,t);Y(a),Y(c),Y(x);function O(e,t,n){b.intensity=(.074+.164*(1-t))*n,T(e,n),_.uniforms.emission.value=n,_.uniforms.lamp.value=t}function ee(e){let t=e.stretch;c.scale.y=t,c.position.y=X.base*(1-t);let{glassScale:n,portrait:r}=e;h.scale.y=n,h.position.y=Ke*(1-n),r?(m??=Be([...l,...u.map(([e,t,r,i,a,...o])=>[e,t*n,r,i,Ke+(a-Ke)*n,...o])]),f.geometry=m):f.geometry=p,b.position.set(0,e.displayY,.238);let i=-.067,a=hn*t*n,o=i-1/(16*pn*1.5/(mn**2+a**2)+1/(e.eye.z-i));g.position.set(0,e.displayY,o),g.near=.46-o,g.fov=360/Math.PI*Math.atan(gn/(1.74-o)),g.updateProjectionMatrix(),x.position.y=r?.072*t-.096:.105*(t-1),C.position.y=.253+x.position.y,D.fit(e),x.visible=C.visible=r||t<1.52}return{pc:i,screen:v,surface:y,mirror:g,picture:D,switchGroup:C,press:w,illuminate:O,size:ee}}function Tn(e){let t=B(e,0,.009,.071);for(let e of[-.49,.49])U(t,ln,e,.014,-.269,.163,.058,.46,.009);U(t,cn,0,.137,-.416,1.391,.222,.861,.018),U(t,ln,0,.137,-.014,1.392,.216,.064,.012),U(t,`#424140`,0,.137,.018,1.355,.003,.002),U(t,un,-.255,.179,.019,.593,.09,.012,.006);let n=B(t,-.255,.22,.026);U(n,cn.clone(),0,-.039,0,.575,.078,.008,.004),q(n,`HIGH FIDELITY   •   4 HEAD`,`#ddd3bc`,.005,-.044,.005,.31,.019,`bold Arial`,.3),U(t,un,.197,.173,.024,.262,.091,.011,.005);let r=R(384,76,()=>{}),i=ke(r.image);K(t,r,.198,.171,.031,.225,.045,1.15);let a=``;bn(t,-.615,.182,.02,.114,!0);let o=e=>-.485+e*.061,s=e=>.185+e*.05,c=B(t,o(5),.082,.03);U(c,`#af5934`,0,0,0,.053,.046,.021,.004);let l=Me(`#f4d8ad`);V(c,new T(.013,3),l,0,0,.011);for(let e=0;e<11;e++)e!==5&&U(t,`#494744`,o(e),.082,.03,.053,.046,.021,.004);for(let e=0;e<6;e++){let n=s(e);U(t,un,n,.079,.023,.049,.046,.01,.004),U(t,`#827b70`,n,.08,.032,.043,.039,.017,.004)}K(t,R(1600,64,e=>{e.translate(832,32),e.scale(1600,1600),e.fillStyle=`#ff623e`,e.beginPath(),e.arc(o(0),0,.01,0,Math.PI*2),e.fill(),e.fillStyle=`#e1dbcb`;for(let t of[-1,1])for(let n=0;n<2;n++){let r=o(t<0?2-n:6+n);for(let i of[-1,1]){let a=r+i*.007;n&&i===t?e.fillRect(a-.002,-.01,.005,.02):(e.beginPath(),e.moveTo(a-t*.006,-.01),e.lineTo(a+t*.007,0),e.lineTo(a-t*.006,.01),e.fill())}}e.fillRect(o(3)-.009,-.009,.018,.018);for(let t of[-1,1])e.fillRect(o(4)+t*.006-.003,-.01,.006,.02);e.beginPath(),e.moveTo(o(8),-.011),e.lineTo(o(8)-.012,.003),e.lineTo(o(8)+.012,.003),e.fill(),e.fillRect(o(8)-.012,.006,.024,.004);for(let t of[9,10])e.fillRect(o(t)-.01,-.0025,.02,.005);e.fillRect(o(10)-.0025,-.01,.005,.02),e.resetTransform(),e.fillStyle=`#251e18`,e.font=`bold 38px Arial`,e.textAlign=`center`;for(let[t,n]of[`1`,`2`,`3`,`4`,`A`,`B`].entries())e.fillText(n,832+s(t)*1600,47)}),-.02,.082,.041,1,.04,.24),G(t,un,.553,.139,.025,.088,.024),G(t,dn,.553,.139,.039,.077,.018,.073),G(t,cn,.553,.139,.053,.065,.021,.062),G(t,ln,.524,.157,.064,.015,.003),K(t,R(256,256,e=>{e.translate(128,128);for(let t=-12;t<=12;t++)e.save(),e.rotate(t*.2),e.fillStyle=t===0?`#f17c3c`:`#ccc3ad`,e.fillRect(-2,-118,t===0?7:4,t%3==0?19:10),e.restore()}),.553,.139,.064,.123,.123,.26);let u=new Ce(new C(.007,1,.003),Me(`#ffffff`),8),d=new M(`#293d38`),f=new M(`#91e2ab`).multiplyScalar(1.7),p=new M(`#ffcc58`).multiplyScalar(1.45),m=new M(`#ff6035`).multiplyScalar(1.8),h=new b;for(let e=0;e<u.count;e++){let t=.017+e*.002;h.makeScale(1,t,1).setPosition(.351+e*.013,.1545+t/2,.021),u.setMatrixAt(e,h),u.setColorAt(e,d)}t.add(u);let g=0;U(t,Me(`#94f6cc`),-.619,.082,.022,.033,.007,.003);let _=Re(t,`#73ffd3`,-.619,.082,.031,.144,0,.093);for(let e of[-.47,.47])U(t,ln,e,.259,-.3,.192,.042,.48,.006);return(e,t,o,s,h,v)=>{let y=o>=0;_.material.opacity=v;let b=Math.max(0,Math.min(1,(t-.695)/.122,(1.065-t)/.089));n.rotation.x=1.42*b*b*(3-2*b),c.position.z=y&&t<.035?.019:.03,l.color.set(y&&t>=1||v>.15?`#99ffb5`:`#f4d8ad`);let x=y?Math.floor(Math.max(0,t-1)*rn/1e3):Math.floor(e)+1413,S=s?`EJECT`:y&&t<1?`LOAD  0`+(o+1):v>.12?`PLAY  00`:``,C=S||String(x);if(C!==a){let e=[Math.floor(x/3600)%10,Math.floor(x/60)%60,x%60].map((e,t)=>t?String(e).padStart(2,`0`):e);i.clearRect(0,0,384,76),i.font=`bold 53px monospace`,i.fillStyle=`#83f5d3`,i.textBaseline=`middle`,i.fillText(S||`SP  `+e.join(`:`),6,42,375),r.needsUpdate=!0,a=C}let w=Math.round(h*u.count);if(w!==g){for(let e=0;e<u.count;e++){let t=e===7?m:e===6?p:f;u.setColorAt(e,e<w?t:d)}u.instanceColor.needsUpdate=!0,g=w}}}function En(e,t,n){let r=B(e,0,0,0,We.yaw),i=Tn(r),a=B(r);U(a,ln,0,.748,-.505,1.238,.902,.823,.055),U(a,`#252428`,0,.805,-.208,1.307,1.07,.222,.036),Ve(a,fn(cn,!1),[[1.313,1.082,.038,-.166,.813,.66],[1.32,1.088,.04,-.155,.813,.94],[1.32,1.088,.04,-.022,.813],[1.312,1.082,.036,-.01,.813],[1.292,1.06,.031,0,.813],[1.262,1.03,.02,0,.813],[1.189,.867,.033,0,.814],[1.183,.86,.031,-.002,.814,.83]]),Ve(a,ln,[[1.187,.86,.031,0,.814,.6],[1.17,.85,.035,.004,.814],[1.154,.835,.036,.003,.814,.96],[1.088,.768,.058,-.046,.814,.58,.019],[1.066,.753,.061,-.062,.814,.43,.021],[1.042,.736,.064,-.084,.814,.29,.024]]);let{raster:o,scan:s}=vn(t,n),{screen:c}=yn(a,We.y,1.116,.846,-.078,o);J(a,0,.005,-.33,2.28,1.51),U(a,un,0,.327,.002,1.269,.084,.004,.01),U(a,`#302f31`,0,.327,.006,1.258,.075,.007,.006),bn(a,-.467,1.291,.001,.244,!0),q(a,`Prism 14`,`#e9d8be`,.481,1.29,.001,.187,.039,`italic bold Arial`,.26);for(let e of[-.568,-.507,-.446])U(a,un,e,.326,.01,.037,.041,.009,.004),U(a,z(`#5c5045`,.37,.24),e,.327,.018,.032,.033,.021,.003);q(a,`COLOR VIDEO MONITOR`,`#ccc3b0`,-.254,.325,.011,.226,.016,`bold Arial`,.26);let l=B(a,-.036,.328,.041),u=B(a,.256,.328,.041),d=Me(`#ffe2a7`),f=Me(`#b5deff`);for(let e=0;e<5;e++){let t=-.036+e*.073,n=e===0||e===4,r=n?.024:.018;if(G(a,un,t,.328,.013,r+.005,.016),G(a,dn,t,.328,.026,r,.022,r-.001),G(a,ln,t,.328,.038,r-.004,.002),n){U(e===0?l:u,e===0?d:f,0,.011,0,.0055,.016,.002);for(let e=-1;e<=1;e++){let n=B(a,t,.328,.012);n.rotation.z=e*1.03,U(n,`#d8d1bf`,0,.032,0,.003,.006,.002)}}else U(a,`#d8d1bf`,t,.337,.04,.002,.01,.002)}for(let e=0;e<3;e++)U(a,e===0?`#cc8653`:`#999489`,.327+e*.044,.328,.018,.033,.027,.017,.004);let{power:p,updateSwitch:m}=Sn(a);for(let e of[-1,1])for(let t=0;t<12;t++)U(a,un,e*.655,.985,-.247-t*.026,.005,.29,.014);Y(a),Y(r);let h,g=0;function _({light:e,polar:t,amber:n,now:r,time:i,entry:a,paused:o}){a!==h&&(h=a,g=r);let c=!a||o?1:Math.min(1,(r-g)/(a===`cue`?690:345));return s.set(+!!a,i,e,c),l.rotation.z=1.03-2.06*e,u.rotation.z=1.03*(1-t-2*n),d.color.setRGB(.39+.61*e,.26+.56*e,.14+.21*e),f.color.setRGB(1-.78*t,.35+.65*t+.36*n,.22+.66*t-.15*n),Math.sin(Math.PI*c)}return{screen:c,power:p,updateSwitch:m,dimmer:l,selector:u,adjust:_,animate:i}}const Dn=.115,On=.153,kn=`
  varying vec3 at, eye, bulb, tube, ceiling;
  varying float pool;
  uniform vec3 lamp, axis, screen, overhead;
  uniform vec2 cone;

  void main(){
    vec3 w = (modelMatrix*vec4(position,1.)).xyz;
    mat3 uniformScaleBasis = mat3(modelMatrix);
    at = position / ${Dn};
    eye = (cameraPosition-w)*uniformScaleBasis;
    bulb = (lamp-w)*uniformScaleBasis;
    tube = (screen-w)*uniformScaleBasis;
    ceiling = (overhead-w)*uniformScaleBasis;
    pool = smoothstep(cone.x,cone.y,dot(normalize(w-lamp),axis));
    gl_Position = projectionMatrix*viewMatrix*vec4(w,1.);
  }
`,An=`
  varying vec3 at, eye, bulb, tube, ceiling;
  varying float pool;
  uniform vec3 signalTint;
  uniform float level, opened;

  float bell(float x, float w){
    return exp(-x*x/(w*w));
  }
  vec2 apertureHit(vec3 incident,vec3 surfaceNormal){
    const float apertureZ = 2.104;
    vec3 inner = refract(incident,surfaceNormal,.68);
    return at.xy+inner.xy*((at.z-apertureZ)/max(.25,-inner.z));
  }
  vec3 diaphragm(vec2 q){
    float d = length(q);
    float opening = .285+.232*opened;
    float blade = 6.2831853/9.;
    float a = atan(q.y,q.x+.00001)+opened*.58;
    float gate = d*cos(mod(a+.5*blade,blade)-.5*blade);
    float width = max(.003,fwidth(d));
    float iris = smoothstep(opening-width,opening+width,gate);
    float split = fract((a+1.19*(d-opening))/blade+.5);
    float seam = bell(min(1.-split,split)*d,.008+width*.15);
    float shade = (.5+.32*split+.17*sin(a+.46))*(1.-.6*smoothstep(.42,.74,d));
    vec3 c = mix(vec3(.001,.002,.004),vec3(.038,.061,.068)*shade*(1.-.87*seam),iris);
    c += vec3(.039,.059,.067)*bell(gate-opening-.013,.012)*iris*(.65+.32*sin(a));
    c *= 1.-smoothstep(.64,.71,d);
    float outer = .016*bell(d-.68,.014)+.029*bell(d-.732,.018)+.024*bell(d-.818,.011);
    c += outer*vec3(.74,1.,1.11);
    return c*(.59+.41*level);
  }

  void main(){
    vec2 p = at.xy;
    float r = length(p);
    vec3 e = normalize(eye);
    vec2 slope = p * ${Dn/On};
    vec3 n = vec3(slope,sqrt(1.-dot(slope,slope)));
    vec3 ray = reflect(-e,n);
    vec3 c = diaphragm(apertureHit(-e,n));

    float edge = pow(max(0.,1.-dot(n,e)),2.);
    c += vec3(.066,.074,.168)*(.62*bell(r-.858,.093)+.32*bell(r-.739,.134))*(.38+.13*p.y+.27*p.x);
    c += vec3(.011,.061,.07)*bell(r-.69,.054)*(.46-.21*p.y+.25*p.x);
    c += vec3(.101,.036,.151)*bell(r-.938,.039)*(.54-.33*p.y);
    c += vec3(.074,.116,.162)*edge;

    float lampDistance = length(ray-normalize(bulb));
    float warm = bell(lampDistance,.075)+.159*bell(lampDistance,.32);
    c += vec3(1.,.517,.164)*warm*2.64*level*(.223+.777*pool);
    vec3 crt = normalize(tube);
    vec3 slot = ray-crt;
    float face = (1.-smoothstep(.094,.232,abs(slot.y)))*(1.-smoothstep(.194,.325,abs(slot.z)))
                 *smoothstep(.73,.81,dot(ray,crt));
    c += signalTint*(.192*face+.154*bell(length(slot),.37));
    vec3 ghost = reflect(-e,normalize(vec3(-p*1.4,1.)));
    float echo = length(ghost-crt);
    c += vec3(.041,.154,.11)*(bell(echo,.114)+.23*bell(echo,.296));
    vec3 top = normalize(ceiling);
    float flash = length(ray-top);
    c += vec3(.65,.354,.715)*bell(flash,.43)*.18*level;
    c += vec3(1.,.71,.41)*(bell(flash,.068)+.11*bell(flash,.225))*1.12*level;
    c += vec3(.021,.064,.12)*bell(length(ghost-top),.14)*level;
    c *= 1.-smoothstep(.947,1.017,r)*.8;
    gl_FragColor = vec4(c,1.);
  }
`;function jn(e,t,n){Fe(e,t,0,0,0,n).rotation.x=Math.PI/2}function Mn(e,t,n,r){let i=z(`#ded3ba`,.295,.71,.002),a=z(`#202124`,.392,.45,.004),o=z(`#171819`,.71,.07,.004),s=z(`#bf6334`,.36,.65),c=z(`#c6a166`,.411,.545),u=z(`#534537`,.523,.394);U(e,i,.297,.233,.036,.033,.028,.04,.005),U(e,a,.313,.227,.036,.014,.021,.027,.004),Ie(e,`#30221e`,[[.316,.218,.048],[.389,.199,.079],[.48,.126,.091],[.561,-.012,.07],[.594,-.244,.017],[.618,-.33,-.026],[.678,-.348,-.083],[.705,-.349,-.188],[.635,-.349,-.235],[.569,-.326,-.225],[.537,-.181,-.173],[.52,.014,-.12],[.456,.157,-.057],[.38,.208,0],[.318,.225,.028]],.01,56);for(let t of[-.207,.219]){for(let n=0;n<36;n++){let r=n*Math.PI/18;U(e,a,t+.057*Math.sin(r),.37,.057*Math.cos(r),.004,.013,.002).rotation.y=r}W(e,a,t,.378,0,.045,.006),W(e,i,t,.381,0,.035,.003),U(e,a,t,.383,-.004,.041,.003,.007)}W(e,c,-.128,.352,.063,.023,.006),W(e,s,-.128,.359,.063,.022,.01),G(e,a,.224,.203,.113,.017,.009),G(e,c,.224,.203,.118,.011,.007);let d=B(e,.026,.172);jn(d,i,[[.159,.109],[.164,.116],[.165,.135],[.169,.143],[.168,.153],[.15,.157]]),G(d,a,0,0,.193,.152,.101),jn(d,o,[[.153,.152],[.163,.158],[.162,.177],[.165,.183],[.165,.195],[.158,.198],[.158,.224],[.153,.227]]),jn(d,s,[[.161,.166],[.166,.168],[.166,.175],[.161,.177]]),Y(e);let f=B(d);jn(f,o,[[.151,.186],[.164,.192],[.164,.24],[.161,.251],[.159,.254]]);for(let e=0;e<96;e++){let t=e*Math.PI/48;U(f,a,.164*Math.cos(t),.164*Math.sin(t),.22,.006,.006,.048).rotation.z=t}jn(f,i,[[.16,.252],[.164,.256],[.164,.264],[.16,.268]]),jn(f,a,[[.158,.255],[.162,.268],[.161,.279],[.155,.289],[.153,.295],[.126,.295],[.117,.287],[.113,.268],[.11,.248]]),jn(f,c,[[.154,.29],[.156,.291],[.156,.294],[.154,.296],[.151,.296],[.151,.294]]),jn(f,u,[[.128,.294],[.128,.296],[.125,.296],[.121,.292]]),Y(f),K(f,R(640,640,e=>{e.translate(320,320),e.font=`600 26px Arial`,e.textAlign=`center`,e.textBaseline=`middle`;function t(t,n,r,i){e.fillStyle=i;for(let i=0;i<t.length;i++)e.save(),e.rotate((i-(t.length-1)/2)*r),e.fillText(t[i],0,n),e.restore()}t(`S P E C T R U M`,-271,.066,`#ffedbd`),t(`1:2.8    50 mm`,271,-.063,`#f2e4c9`);for(let t=0;t<54;t++){if(t%27>5&&t%27<22){let n=t%3==0;e.fillStyle=n?`#d7ba84`:`#907d62`,e.fillRect(-2,-288,4,n?24:12)}e.rotate(Math.PI/27)}}),0,0,.297,.33,.33,.22);let p={lamp:{value:t.bulb},axis:{value:t.axis},cone:{value:t.cone},overhead:{value:r.position},screen:{value:n.position},signalTint:{value:n.color},level:{value:1},opened:{value:0}},m=new P({uniforms:p,vertexShader:kn,fragmentShader:An}),h=Array.from({length:15},(e,t)=>{let n=Dn*(1-t/14);return new l(n,.156+Math.sqrt(On*On-n*n))}),g=V(f,new v(h,64).rotateX(Math.PI/2),m);return g.castShadow=g.receiveShadow=!1,function(t,n){e.rotation.y=-.19*t,f.position.z=.018*t,f.rotation.z=-.28*t,p.opened.value=t,p.level.value=n}}const Nn=z(`#18181b`,.6,.27,.005),Pn=z(`#bcb9af`,.31,.76,.002),Fn=z(`#202125`,.77,.06,.006);function In(e,t,n){return R(920,126,r=>{r.fillStyle=`#eee8cf`,r.fillRect(0,0,920,126),r.fillStyle=n,r.fillRect(0,0,120,126),r.fillRect(650,0,16,126),r.fillRect(673,0,7,126),r.fillStyle=`#f7efd6`,r.font=`bold 71px Arial`,r.fillText(t,16,88),r.strokeStyle=`#ab9e8a`,r.lineWidth=2,r.beginPath(),r.moveTo(127,97),r.lineTo(629,97),r.stroke(),r.fillStyle=`#191812`,r.font=`italic 900 76px Arial`,r.fillText(e,141,87,472),r.font=`bold 54px monospace`,r.fillText(`VHS`,743,64),r.font=`26px monospace`,r.fillText(`SP / NTSC`,722,100)})}function Ln(e,t,n,r,i,a){let o=B(e,1.11,0,.046,-.112);o.scale.setScalar(.823),J(o,0,.006,0,1.64,1.134);let s=B(o);U(s,Fn,0,.078,0,.94,.144,.57,.022),U(s,Nn,0,.139,0,.965,.027,.591,.009),U(s,Pn,0,.03,.282,.884,.007,.008);for(let e=0;e<18;e++)U(s,Nn,-.293+e*.035,.081,.286,.019,.047,.005,.002);Y(s);let c=[[`#ce6734`,`#b14b23`,.02,.02],[`#476696`,`#144463`,-.062,-.019],[`#407253`,`#b7ad90`,.018,.063],[`#756396`,`#302941`,-.043,-.085]],l=[...n].reverse().map((e,t)=>{let[r,i,a,s]=c[t%c.length],l=e===`Grafana Pathfinder`?`Pathfinder`:e,u=B(o,a,.211+t*.116,-.031+t*.012,s);U(u,i,0,0,0,.852,.112,.484,.007),U(u,Nn,.428,0,0,.006,.095,.465,.002),U(u,Nn,-.428,0,0,.006,.095,.465,.002),K(u,In(l,String(n.length-t).padStart(2,`0`),r),0,0,.2425,.786,.089,.13);let d=U(u,`#110f0e`,.052,0,.244,.692,.09,.003,.001);return d.visible=d.castShadow=!1,{layer:u,slot:d}}),u=B(t,-.021,.329,-.011,.01);u.scale.setScalar(.91);let d=B(u);J(d,0,.002,0,.748,.406),U(d,Fn,0,.158,0,.588,.287,.225,.032),U(d,Pn,0,.285,0,.599,.086,.237,.013),U(d,Pn,0,.038,0,.581,.037,.221,.011),U(d,Nn,-.232,.163,.132,.117,.266,.094,.027),U(d,Nn,.026,.324,0,.224,.1,.231,.034),U(d,Pn,.03,.36,0,.176,.059,.185,.019),U(d,Nn,.035,.391,-.019,.119,.011,.129,.004);for(let e of[-.207,.219])W(d,Nn,e,.344,0,.061,.031),W(d,Pn,e,.368,0,.057,.021);return W(d,`#a34c29`,-.128,.342,.063,.026,.022),q(d,`HSI  30`,`#141417`,.213,.282,.12,.126,.039),{pack:o,tapes:l,cameraSeat:u,camera:d,focus:Mn(d,r,i,a)}}function Rn(e){let t=B(e,-1.389,0,.783,.137),n=B(t,-.007,0,.015,.048);U(n,z(`#663a23`,.77),0,.006,0,.691,.012,.543,.0025),J(n,0,46e-5,0,1.045,.862,.96);let r=z(`#9d8466`,.87);U(t,r,.009,.014,0,.668,.004,.526).rotation.y=.046,U(t,z(`#b48142`,.85),.012,.017,.008,.674,.002,.526).rotation.y=-.06,U(t,r,.027,.0195,-.004,.649,.003,.508).rotation.y=-.171;let i=R(520,400,e=>{e.fillStyle=`#f2e6c8`,e.fillRect(0,0,520,400),e.fillStyle=`#73949e`;for(let t=1;t<26;t++)e.fillRect(20*t,20,1.5,360);for(let t=1;t<20;t++)e.fillRect(20,20*t,480,1.5);e.fillStyle=`#b34727`,e.fillRect(49,20,2,360),e.fillStyle=`#102535`,e.font=`italic bold 39px cursive`,e.fillText(`λ    400 – 700 nm`,41,70),e.fillRect(48,105,6,236),e.fillRect(48,338,432,5),e.lineJoin=`round`;let t=L(332);for(let[n,r]of[[0,`#082239`],[.39,`#aa2310`]]){e.strokeStyle=r,e.lineWidth=n?7:9,e.beginPath();for(let r=0;r<=132;r++){let i=r/132,a=108*Math.exp(-(((i-.23+n*.16)*13)**2))+73*Math.exp(-(((i-.56)*9)**2))+156*Math.exp(-(((i-.8+n*.23)*11)**2));e.lineTo(55+3.15*r,297-a*(1-n)+(t()-.5)*12)}e.stroke()}e.lineWidth=4,e.beginPath(),e.moveTo(417,122),e.lineTo(437,103),e.stroke(),e.fillStyle=`#153238`;for(let t=0;t<15;t++)e.fillRect(48+t*30,340,3,t%5==0?15:7);e.beginPath(),e.ellipse(388,153,46,51,-.58,0,6.5),e.stroke(),e.fillStyle=`#94391f`,e.font=`italic bold 32px cursive`,e.fillText(`B24`,415,98),e.fillStyle=`#b32e1c`,e.fillRect(14,0,4,400),e.fillStyle=`#b5351f`,e.fillRect(372,12,36,15),e.fillStyle=`#d08a2c`,e.fillRect(408,12,36,15),e.fillStyle=`#52776e`,e.fillRect(444,12,36,15)}),a=B(t,.039,.0217,0,-.279),o=new N({map:i,color:`#7b7267`,roughness:.99,side:2}),s=new d(.647,.508,1),c=new j(s.x,s.y,30,24),l=c.getAttribute(`position`);for(let e=0;e<l.count;e++){let t=Math.max(0,(l.getX(e)-l.getY(e)-.39)/.1875);l.setZ(e,.044*t*t)}c.computeVertexNormals();let u=V(a,c,o);u.rotation.x=-Math.PI/2;let f=.014,p=Math.PI/6,m=f/Math.cos(p),h=B(a,-.075,f,.185);return h.rotation.set(Math.PI/2,1.39,0,`YXZ`),W(h,z(`#1a5b63`,.44),0,-.013,0,m,.368,m,6).rotation.y=p,W(h,z(`#d9b17d`,.76),0,.2,0,m,.058,.0038,6).rotation.y=p,W(h,z(`#171716`,.34),0,.241,0,.0038,.024,6e-4,8),Fe(h,z(`#cfac69`,.26,.72),0,0,0,[[.0137,-.235],[f,-.231],[.0132,-.23],[f,-.229],[f,-.205],[.0132,-.204],[f,-.203],[f,-.197]]),W(h,z(`#a34d3b`,.74),0,-.251,0,.0131,.032,.0137,18),Y(t),{sketch:i,fromWorld:u.matrixWorld.clone().scale(s).invert()}}const zn=.0636,Bn=.066,Vn=.25,Hn=[[`Esc`,.5,`F1`,`F2`,`F3`,`F4`,Vn,`F5`,`F6`,`F7`,`F8`,Vn,`F9`,`F10`,`F11`,`F12`,`Del`,Vn,`Home`,`End`,`PgUp`,`PgDn`],["`",...`1234567890-=`,[`Back`,2],Vn,`Num`,`/`,`*`,`-`],[[`Tab`,1.5],...`QWERTYUIOP[]`,[`\\`,1.5],Vn,`7`,`8`,`9`,[`+`,1,2]],[[`Caps`,1.75],...`ASDFGHJKL;'`,[`Enter`,2.25],Vn,`4`,`5`,`6`,1],[[`Shift`,2.25],...`ZXCVBNM,./`,[`Shift`,1.75],`↑`,Vn,`1`,`2`,`3`,[`↵`,1,2]],[[`Ctrl`,1.25],[`Fn`,1.25],[`Alt`,1.25],[``,5.25],`Alt`,`Menu`,`Ctrl`,`←`,`↓`,`→`,Vn,[`0`,2],`.`,1]];function Un(){let e=[];for(let[t,n]of Hn.entries()){let r=0;for(let i of n){if(typeof i==`number`){r+=i;continue}let[n,a,o=1]=typeof i==`string`?[i,1]:i,s=r+a/2+.375,c=t+o/2;e.push({symbol:n,width:a,rows:o,row:t,u:s,v:c,numpad:r>=15}),r+=a}}return e}const Wn=`#d9ceb5`,Gn=`#615449`,Kn=[`→`,`↓`,`←`,`↑`];function qn({symbol:e,row:t,numpad:n}){return e===`Esc`?`#ca4e23`:e===`Enter`||e===`↵`?`#ba4219`:Kn.includes(e)?`#356d66`:[`F5`,`F6`,`F7`,`F8`].includes(e)?`#396964`:t===0||e.length>1||n&&!`0123456789.`.includes(e)?Gn:Wn}function Jn(e){return R(1120,Hn.length*56,t=>{t.fillStyle=Gn,t.fillRect(0,0,1120,Hn.length*56),t.textBaseline=`middle`,t.textAlign=`center`;for(let n of e){let{symbol:e,width:r,rows:i,row:a,u:o,v:s,numpad:c}=n,l=(o-r/2)*56,u=a*56,d=r*56,f=i*56,p=qn(n);t.fillStyle=p,t.fillRect(l,u,d,f);let m=6.664;if(t.fillStyle=`rgba(43,24,12,0.29)`,t.fillRect(l,u,d,m),t.fillRect(l,u+f-m,d,m),t.fillRect(l,u+m,m,f-m*2),t.fillRect(l+d-m,u+m,m,f-m*2),!e)continue;t.fillStyle=p===Wn?`#130d0b`:`#fff1d6`;let h=Kn.indexOf(e);if(h>=0||e===`↵`||e===`Back`){if(t.save(),t.translate(o*56,s*56),h>=0&&t.rotate(h*Math.PI/2),t.scale(56/72,56/72),h>=0)t.fill(new Path2D(`M-16 -3H2V-13L17 0L2 13V3H-16Z`));else{t.strokeStyle=t.fillStyle,t.lineJoin=`round`,t.lineWidth=6;let n=e===`↵`?`M11 -11V7H-15M-4 -4L-15 7L-4 18`:`M32 0H-29M-16 -12L-29 0L-16 12`;t.stroke(new Path2D(n))}t.restore();continue}let g=(e,n,i,a,c=r-.36)=>{t.font=`bold ${a}px Arial`,t.fillText(e,(o+n)*56,(s+i)*56,c*56)},_=!c&&e.length===1?"`1234567890-=[]\\;',./".indexOf(e):-1;if(_>=0)g(e,-.116,.067,24),g(`~!@#$%^&*()_+{}|:"<>?`[_],.154,-.124,16,.22);else if(e.length===1){let t=c?0:-.05;g(e,t,t+.027,34)}else g(e,0,.009,e.length===2?27:e.length===3?22:20);(e===`F`||e===`J`)&&(t.fillStyle=`#876953`,t.fillRect((o-.115)*56,(s+.235)*56,12.88,2.4))}})}function Yn({symbol:e,width:t,rows:r,row:i}){let a=zn*t-.004,o=Bn*r-.004,s=.041+.012*((5-i)/5),c=e===``,l=c?.0038:-.0029,u=[[0,0,Math.min(.005,a*.1)],[s-.0045,.0029999999999999996,.0058],[s-.0012,.0048,.0049],[s,.007599999999999999,.0034]],d=[],f=[],p=[];for(let[e,[t,n,r]]of u.entries()){let i=a/2-n,s=o/2-n*.84,u=(n,r)=>{let a=c?r/s:n/i,o=e===0?0:t+l*(1-a**2)-.042*r;d.push(n,o,r),f.push(n,r)};for(let e=0;e<4;e++){let t=e===0||e===3?1:-1,n=e<2?-1:1,a=t*(i-r),o=n*(s-r);for(let t=0;t<=2;t++){let n=(e+t*.5)*Math.PI/2;u(a+r*Math.cos(n),o-r*Math.sin(n))}e%2==0?u(0,n*s):c&&u(t*i,0)}}let m=d.length/3,h=m/u.length;d.push(0,s+l,0),f.push(0,0);for(let e=0;e<m;e+=h)for(let t=0;t<h;t++){let n=e+t,r=e+(t+1)%h;e+h===m?p.push(n,r,m):p.push(n,r,n+h,r,r+h,n+h)}let g=new ue;return g.setAttribute(`position`,new n(d,3)),g.setAttribute(`uv`,new n(f,2)),g.setIndex(p),g.computeVertexNormals(),g}function Xn(e){let t=/* @__PURE__ */ new Map;return Ee(e.map(e=>{let{width:n,rows:r,row:i,symbol:a,u:o,v:s}=e,c=[n,r,i,a===``].join(`/`),l=t.get(c);l||(l=Yn(e),t.set(c,l));let u=l.clone(),d=u.getAttribute(`uv`);for(let e=0;e<d.count;e++)d.setXY(e,(o+d.getX(e)/zn)/20,1-(s+d.getY(e)/Bn)/Hn.length);let f=.012+(s-3)*Bn-(i===0?.011:0);return u.translate((o-10)*zn,.098,f)}))}function Zn(){let e=[[.42,.052,-.253],[.42,.052,-.291],[.394,.027,-.325],[.36,.0105,-.36]];for(let t=0;t<=64;t++){let n=t*Math.PI/4,r=.024*Math.sin(n);e.push([.36-.00375*t+r*.526,.0326-.024*Math.cos(n),-.39-.00232*t-r*.851])}return e.push([.136,.0105,-.567],[.151,.0105,-.601],[.143,.0105,-.65],[.126,.014,-.803]),e}function Qn(e){let t=B(e,-2.86,0,.86,.56);t.scale.set(.94,1,.94);let n=z(`#18181b`,.6,.27,.005),r=z(`#ded1b7`,.57,.04,.002);U(t,`#8e7e67`,0,.021,0,1.299,.042,.49,.012),U(t,r,0,.069,0,1.314,.049,.503,.014),U(t,n,0,.093,.012,1.247,.01,.421),U(t,r,.3498,.1,.009,.013,.014,.407,.003),U(t,r,0,.096,.221,1.244,.011,.011,.002),U(t,n,0,.043,0,1.296,.006,.49,.002),J(t,0,.004,0,1.76,.837);let i=Un(),a=z(`#ffffff`,.75,.027,.0015).clone();a.map=Jn(i),V(t,Xn(i),a),Ie(t,n,Zn(),.0075,118),U(t,n,.42,.052,-.263,.041,.03,.047,.006),Y(t)}const $n={front:[-.085,.113,-.277],fromLamp:[-.092,.113,-.287]},er=[{front:[-.117,.006,-.3]},{front:[-.119,.07,-.31]},{front:[-.109,.086,-.3]},{front:[-.075,.086,-.3]},{front:[-.07,.088,-.271],fromLamp:[-.07,.088,-.3]},$n,{...$n,fromCamera:[-.046,.113,-.278]},{...$n,fromCamera:[-.038,.111,-.27]},{...$n,fromCamera:[-.03,.114,-.278]},{front:[.096,.117,-.28],fromLamp:[.1,.122,-.281]},{front:[.1,.113,.196],fromLamp:[.1,.12,.196]},{front:[.112,.084,.299]},{front:[.116,.071,.308]},{front:[.111,.014,.301]},{front:[-.096,.01,.302]},{front:[-.117,.008,.295]}],tr=new f;function nr(e,t,n){if(tr.set(e.x,e.y,e.z,1).applyMatrix4(t),!(tr.w<n))return e.copy(tr).divideScalar(tr.w)}function rr(){let e=new i;e.position.set(.157,0,.711),e.rotation.y=1.247;let t=new b,n=new d,r=er.map(()=>new d);function a(i,a,o,s,c,l=`px`){t.multiplyMatrices(i,e.matrixWorld);let u=1/0,d=-1/0,f=1/0,p=-1/0;for(let[e,i]of r.entries()){let{front:r,fromLamp:o,fromCamera:s}=er[e];i.set(...r);let l=c<0?o:s;if(c&&l&&i.lerp(n.set(...l),Math.abs(c)),!nr(i,t,a))return;u=Math.min(u,i.x),d=Math.max(d,i.x),f=Math.min(f,i.y),p=Math.max(p,i.y)}if(p<0||f>=s||d<0||u>=o)return;let m=Math.max(38,Math.ceil(d-u)),h=Math.max(38,Math.ceil(p-f)),g=(u+d)/2,_=(f+p)/2,v=(e,t)=>l===`%`?(100*e/t).toFixed(2)+`%`:e.toFixed(1)+`px`,y=Number.isInteger(c)?0:Math.min(1,Math.max(0,4-m/38)),b=r.map(e=>{let t=(e.x-g)/m+.5,n=(e.y-_)/h+.5;return v(t*m+y*(t-.5),m)+` `+v(n*h-y*(1-n)/5,h)});return{name:`remote`,x:g,y:_,width:m,height:h,rightEdge:d>o-38,clip:`polygon(`+b.join(`,`)+`)`}}return{body:e,project:a}}const ir=.071,ar=.066,or=-3.63*ir;function sr(){let e=[[`power`,`−`,`+`],[`eject`,`pause`,`stop`],[`1`,`2`,`3`],[`4`,`5`,`6`],[`previous`,`play`,`next`],[`7`,`8`,`9`],[`−`,`0`,`+`]];return R(896,384,t=>{for(let[n,r]of e.entries())for(let[e,i]of r.entries()){t.save(),t.translate(128*(n+.5),128*(3-e-.5));let r=n<2&&i!==`power`;if(t.fillStyle=i===`power`?`#cf4225`:r?`#cdbfa9`:n===4?`#358380`:`#474651`,t.fillRect(-64,-64,128,128),t.strokeStyle=t.fillStyle=r?`#281c1c`:`#fff4d7`,t.lineWidth=11,t.lineCap=`round`,i===`power`)t.beginPath(),t.arc(0,5,26,-.91,Math.PI+.91),t.moveTo(0,-30),t.lineTo(0,2),t.stroke();else if(i===`stop`)t.fillRect(-24,-24,48,48);else if(i===`pause`)for(let e of[-23,6])t.fillRect(e,-29,17,58);else i===`eject`?(t.fillRect(-28,16,56,11),t.beginPath(),t.moveTo(-30,6),t.lineTo(0,-30),t.lineTo(30,6),t.fill()):n===4?(i===`previous`&&t.scale(-1,1),i!==`play`&&t.fillRect(19,-28,11,56),t.beginPath(),t.moveTo(-25,-32),t.lineTo(i===`play`?32:15,0),t.lineTo(-25,32),t.fill()):(t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 79px Arial`,t.fillText(i,0,4));t.restore()}})}function cr(e){let t=new I(.054,.026,.046,1,.008),n=t.getAttribute(`uv`),r=t.getAttribute(`position`);for(let e=0;e<r.count;e++)n.setXY(e,.5+r.getZ(e)/.049,.5+r.getX(e)/.058);let i=sr(),a=new N({map:i,roughness:.58,emissiveMap:i,emissive:0xffffff,emissiveIntensity:.085});a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
      vec2 tile = vec2(gl_InstanceID / 3, gl_InstanceID % 3);
      vMapUv = (vMapUv + tile) / vec2(7., 3.);
      vEmissiveMapUv = vMapUv;`)};let o=new Ce(t,a,21);o.receiveShadow=!0,e.add(o);let s=new b,c=new M,l=/* @__PURE__ */ new Float32Array(21),u=!0;function d(e,t,n){let r=!1;for(let i=0;i<21;i++){let a=i===e?t?-1:.36:0,d=l[i];if(!u&&Math.abs(a-d)<1e-6)continue;let f=Math.abs(a-d)<.006?a:d+(a-d)*n;l[i]=f;let p=(i%3-1)*ar,m=or+Math.floor(i/3)*ir;o.setMatrixAt(i,s.makeTranslation(p,.099+f*.013,m)),o.setColorAt(i,c.setScalar(1+Math.max(0,f)*1.94)),r=!0}u=!1,r&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}return d(-1,!1,1),d}function lr(e){let{body:t,project:n}=rr();e.add(t);let r=z(`#20212a`,.49,.16,.005);U(t,r,0,.031,0,.241,.055,.628,.022),U(t,`#090b12`,0,.051,0,.239,.012,.624,.006),U(t,r,0,.069,0,.241,.033,.628,.012),U(t,`#0d1017`,0,.084,-.035,.213,.01,.525,.005),J(t,0,.004,0,.531,.972);let i=R(440,210,e=>{e.font=`bold 68px Arial`,e.fillStyle=`#e1caab`,e.fillText(`SPECTRUM`,6,70,428);for(let[t,n]of[`#ed5528`,`#fbb945`,`#55ad95`,`#507fc6`].entries())e.fillStyle=n,e.fillRect(10+t*46,101,40,36);e.font=`bold 48px Arial`,e.fillStyle=`#c5b8ac`,e.fillText(`RC  21`,226,138)});K(t,i,0,.086,.253,.169,.08,.09).rotation.x=-Math.PI/2;let a=new N({color:`#88231c`,emissive:`#ff3809`,blending:0,roughness:.22});U(t,`#100e11`,-.118,.061,-.211,.008,.023,.07,.004),U(t,a,-.122,.06,-.211,.006,.012,.05,.003);let o=Re(t,`#fd5729`,-.126,.06,-.211,.175,0,.092),s=cr(t),c=new d,l=new d;function u(e,n,r){if(t.worldToLocal(l.copy(e.position)),t.worldToLocal(c.set(n,r,.5).unproject(e)),c.sub(l),c.y>=0)return-1;c.multiplyScalar((.112-l.y)/c.y).add(l);let i=Math.round((c.z-or)/ir),a=Math.round(c.x/ar)+1;return i<0||i>=7||a<0||a>=3?-1:i*3+a}let f=0,p=-1/0,m,h=-1;function g(e,t){let{now:n,paused:r,remote:i}=t,c=Math.max(0,n-f);f=n,r&&(p=-1/0);let l=r?void 0:i,d=l?.action;l&&(d===`hover`||d!==m)&&((m!==`down`||d!==`send`)&&(h=u(e,l.x,l.y)),d===`send`&&(p=n)),m=d;let g=Math.max(0,n-p);!l&&g>110&&(h=-1);let _=d===`down`,v=_||g<110,y=_?.62:Math.exp(-g/110);s(h,v,r?1:1-Math.exp(-c/(v?22:45))),a.emissiveIntensity=.095+y*4.3,o.material.opacity=y*.75;let b=Math.max(0,g-35);return Math.min(1,b/38)*Math.exp(-Math.max(0,b-93)/95)}return{body:t,project:n,update:g}}function ur(t,n,{bulb:r,axis:i,cone:a}){let s=r.clone(),c=B(t,-.494,.005,.844,-.235),l=new E;l.moveTo(-.145,.004),l.lineTo(.145,.004),l.lineTo(0,.249),l.closePath();let u=new re(l,{depth:.17,bevelThickness:.004,bevelSize:.004,bevelSegments:3}).translate(0,0,-.085),d={value:1},f={value:0},p=new P({transparent:!0,depthWrite:!1,uniforms:{timber:{value:n},bulb:{value:r},lamp:d,flare:f},vertexShader:`
      varying vec3 local, facet, eye;
      void main(){
        local=position;
        facet=normal;
        eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 local, facet, eye;
      uniform sampler2D timber;
      uniform float lamp,flare;
      uniform mat4 modelMatrix;
      uniform vec3 bulb;
      ${ut}
      vec3 room(vec3 origin,vec3 ray) {
        vec3 d=mat3(modelMatrix)*ray;
        vec3 p=(modelMatrix*vec4(origin,1.)).xyz;
        vec3 c=vec3(.018,.031,.067);
        if(d.y<-.025){
          vec3 floorHit=p-d*(p.y/d.y);
          c=textureLod(timber,desktopMap(floorHit),1.5).rgb*(vec3(.14,.16,.29)+lamp*vec3(1.56,1.21,1.));
        }
        float pane=smoothstep(.0,.4,d.y)*smoothstep(.21,.84,-d.z);
        float mullion=smoothstep(.016,.055,abs(d.x+.26));
        c+=vec3(.053,.131,.214)*pane*mullion;
        vec3 key=normalize(bulb-p);
        float alignment=max(dot(d,key),0.);
        c+=lamp*vec3(1.,.7,.39)*(.42*pow(alignment,5.)+3.8*pow(alignment,110.));
        c+=vec3(.53,.72,1.)*exp(-40.*abs(d.x-.47)-5.*abs(d.y-.21));
        return c;
      }
      float flight(vec3 p,vec3 ray,vec3 normal,float plane){
        float towards=dot(ray,normal);
        return towards>.0001 ? max(0.,plane-dot(p,normal))/towards : 1000.;
      }
      void main(){
        vec3 n=normalize(facet), i=normalize(local-eye);
        vec3 path=refract(i,n,1./1.514);
        vec3 p=local;
        vec3 transmitted=vec3(.02,.045,.061);
        for(int j=0;j<3;j++){
          vec3 side=vec3(0.,0.,sign(path.z));
          float dist=flight(p,path,side,.089);
          for(int k=-1;k<=1;k+=2){
            vec3 slope=vec3(float(k)*.8606,.5093,0.);
            float wall=flight(p,path,slope,.131);
            if(wall<dist){side=slope;dist=wall;}
          }
          float base=flight(p,path,vec3(0.,-1.,0.),0.);
          if(base<dist){side=vec3(0.,-1.,0.);dist=base;}
          p+=path*dist;
          vec3 outRay=refract(path,-side,1.514);
          if(dot(outRay,outRay)>.01){transmitted=room(p,outRay);break;}
          path=reflect(path,side);
        }
        float fresnel=.06+.94*pow(max(0.,1.-abs(dot(n,i))),4.);
        vec3 tint=mix(transmitted*vec3(.58,.73,.88),room(local,reflect(i,n)),fresnel);
        float delta=.127-dot(abs(local.xy),vec2(.8606,.5093));
        float end=exp(-abs(abs(local.z)-.087)*410.);
        float edges=(exp(-abs(delta)*410.)+exp(-abs(local.y-.003)*400.))*end;
        edges+=exp(-abs(abs(local.x)-.144)*350.)+exp(-abs(local.y-.248)*370.);
        tint+=vec3(.27,.48,.71)*edges*(.36+lamp*.65+.35*flare);
        float catchLight=exp(-250.*abs(delta)-22.*abs(local.y-.191));
        tint+=vec3(.16,.24,.45)*catchLight*(.12+lamp*.17);
        tint+=vec3(.48,.64,1.)*pow(abs(n.z)*(1.-abs(n.z))*4.,3.)*(.17+lamp*.45);
        gl_FragColor=vec4(tint,.83);
      }`});V(c,u,p).castShadow=!1,J(c,0,0,0,.48,.46,.67);let m={value:0},h={value:-1},g=[-.054,.157,.015],_=[.106,.072,.024],v={value:1},y=new P({uniforms:{lamp:v,flare:f,bend:m,sweep:h,bulb:{value:r},timber:{value:n}},transparent:!0,blending:2,side:2,depthWrite:!1,vertexShader:`
      uniform float bend;
      uniform vec3 bulb;
      ${ut}
      varying vec2 beam, grain;
      void main(){
        vec3 p=position;
        if(uv.x==0.){
          vec3 source=(inverse(modelMatrix)*vec4(bulb,1.)).xyz;
          vec3 entry=vec3(${g.join(`,`)});
          p=entry+.167*normalize(source-entry)+vec3(0.,position.y,0.);
        }
        p.z+=max(p.x-${_[0]},0.)*bend;
        beam=vec2(position.x,uv.y);
        vec3 surface=(modelMatrix*vec4(p,1.)).xyz;
        grain=desktopMap(surface);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 beam, grain;
      uniform float lamp,flare,sweep;
      uniform sampler2D timber;
      void main(){
        float along=beam.x;
        float table=smoothstep(.145,.221,along);
        float wood=texture2D(timber,grain).r;
        float band=beam.y+table*(wood-.26)*.05;
        vec3 spectral=exp(-pow(abs((band-vec3(.775,.515,.268))*vec3(6.1,6.4,6.2)),vec3(2.)));
        spectral+=vec3(.29,.02,.34)*exp(-100.*(band-.13)*(band-.13));
        vec3 white=vec3(1.,.84,.55)*exp(-32.*(band-.5)*(band-.5));
        float spread=smoothstep(-.032,.096,along);
        float energy=smoothstep(-.142,-.038,along)*(1.-smoothstep(.205,.9,along));
        float concentration=exp(-abs(along-${_[0]})*32.)+.55*exp(-abs(along-(${g[0]}))*47.);
        energy*=.099+.57*concentration+(.104+.72*wood)*table;
        energy*=1.+1.9*exp(-130.*(along-sweep)*(along-sweep));
        float fringe=.66+.34*smoothstep(.0,.17,abs(band-.5));
        float fade=smoothstep(.0,.14,band)*(1.-smoothstep(.86,1.,band));
        gl_FragColor=vec4(mix(white,spectral*fringe,spread),lamp*energy*fade*(1.+.72*flare));
      }`}),b=[[-.15,0,0,.018,0],[...g,.012,-.009],[..._,.031,-.022],[.135,.022,.024,.014,-.051],[.167,-.002,.023,0,-.081],[.91,-.002,.047,0,-.27]],x=new j(1,1,b.length-1,1),S=x.getAttribute(`position`);for(let[e,[t,n,r,i,a]]of b.entries())S.setXYZ(e,t,n+i,r+a),S.setXYZ(e+b.length,t,n-i,r-a);let C=V(c,x,y);C.renderOrder=1,y.forceSinglePass=!0,C.castShadow=C.receiveShadow=!1;let w=Re(c,`#ffecc2`,...g,.109,0),T=Re(c,`#d6f6ff`,..._,.124,0,.046);T.renderOrder=w.renderOrder=2;let D=V(c,u,new e({transparent:!0,colorWrite:!1}));D.castShadow=D.receiveShadow=!1,D.renderOrder=T.renderOrder+1;let O;function ee({light:e,polar:t,amber:n,hover:l,paused:u,now:p,page:_}){_===`desk`&&!u&&l===`prism`?O??=p:O=void 0,h.value=O===void 0?-1:Math.min(1.4,(p-O)/590-.18);let y=t*.51-n*.328;c.rotation.y=-.235+y,c.localToWorld(s.set(...g)).sub(r).normalize();let b=o.smoothstep(s.dot(i),a.x,a.y);v.value=e*Math.min(1.45,1.75*b),m.value=-.059+.54*y,d.value=e,f.value=4*((t+n)*(1-t-n)+t*n)*e,w.material.opacity=(.29+.32*f.value)*v.value,T.material.opacity=(.33+.55*f.value)*v.value,C.visible=v.value>.001}return{stand:c,illuminate:ee}}function dr(e,t,n){let i=n[0].geometry,{widthSegments:a,heightSegments:o}=i.parameters,s=a+1,c=a/2,u=Math.floor(o*.75),f=i.getAttribute(`position`).count,p=i.index.count/3,m=Ee(n.map(e=>e.geometry)),h=V(e,m,t),g=m.getAttribute(`position`),_=m.getAttribute(`normal`);g.setUsage(r),_.setUsage(r);let v=g.clone(),y=n.map(({geometry:e,bendLimit:t=.68},n)=>{let r=n*f;for(let[t,n]of[[`position`,g],[`normal`,_]]){let i=n.array.subarray(r*3,(r+f)*3);e.setAttribute(t,new se(i,3))}let i=new d().fromBufferAttribute(v,r+u*s+c),a=new d().fromBufferAttribute(v,r+c).sub(i),o=a.length();return{start:r,geometry:e,joint:i,vein:a.normalize(),frequency:20-12*o,limit:Math.min(t,.23/o),bend:new d,impulse:new d}}),b=new d,x=new O,S=new d,C=new d,w=new d;function T({start:e,joint:t,bend:n,geometry:r}){let i=n.length();b.copy(n).normalize(),w.copy(t);for(let t=u-1;t>=0;t--){let n=e+t*s;x.setFromAxisAngle(b,i*(1-t/u)),C.fromBufferAttribute(v,n+c),S.fromBufferAttribute(v,n+s+c),w.add(S.subVectors(C,S).applyQuaternion(x));for(let e=n;e<n+s;e++)S.fromBufferAttribute(v,e).sub(C).applyQuaternion(x).add(w),g.setXYZ(e,S.x,S.y,S.z)}r.computeVertexNormals(),g.addUpdateRange(e*3,f*3),_.addUpdateRange(e*3,f*3)}let E=new l,D=new d;function ee(e,t,n,r){let{vein:i,bend:a,impulse:o,limit:s}=y[Math.floor(t.faceIndex/p)],c=r?Math.min(1,D.length()*22):n?1:.27;r||D.set(Math.sign(i.x),-.36,-.64),D.applyQuaternion(e.quaternion),b.crossVectors(i,D).normalize();let l=.55+.55*t.uv.y;o.addScaledVector(b,c*l*s),o.clampLength(0,Math.sqrt(Math.max(0,s*s-a.lengthSq())))}let k=-1,te,ne=-1,re=0;function A(e,{time:t,paused:n,page:r,stroke:i},a){let o=n?0:t-re;re=t;let s=!1;if(o>0){for(let e of y){let{bend:t,impulse:n,frequency:r}=e;if(!t.lengthSq()&&!n.lengthSq())continue;let i=Math.exp(-5.6*o),a=Math.cos(r*o)*i,c=Math.sin(r*o)*i,l=S.copy(t);t.multiplyScalar(a).addScaledVector(n,c),n.multiplyScalar(a).addScaledVector(l,-c),t.lengthSq()+n.lengthSq()<9e-6&&(t.setScalar(0),n.setScalar(0)),t.equals(l)||(T(e),s=!0)}s&&(g.needsUpdate=!0,_.needsUpdate=!0,m.boundingSphere=null)}if(!i||r!==`desk`||n)ne=-1;else if(i.id!==k){k=i.id;let{x:n,y:r,tap:o}=i,s=!o&&t-ne<.18;D.set((n-E.x)*e.aspect,r-E.y,0),ne=o?-1:t;let c=a(E.set(n,r));te=c?.object,c?.object===h&&ee(e,c,o,s)}return{moved:s,target:i?.id===k?te:void 0}}return{surface:h,update:A}}const fr=[`#1b4d32`,`#415729`,`#124035`,`#4e5829`,`#24502e`,`#315722`],pr=[[[-.15,1.337,-.149],[-.374,1.56,.068],.116,.143,.39,4],[[.119,1.409,-.138],[.293,1.739,.022],.075,.152,-.16,1],[[-.187,1.17,-.096],[-.487,1.154,-.018],.145,.157,-.285,0,.09],[[-.043,1.3,.08],[-.398,1.117,.244],.17,.157,.25,2,.09],[[.207,1.139,-.117],[.471,1.362,.042],.052,.149,-.42,4],[[-.262,1.031,-.037],[-.452,.849,.099],.143,.144,-.418,3,.15],[[.167,1.16,.187],[.049,.935,.558],.082,.117,-.768,5],[[.253,.92,-.012],[.51,.693,.12],.148,.141,.34,2,.35],[[-.155,.849,.1],[-.251,.546,.307],.113,.128,-.387,0,.05],[[-.234,.749,-.003],[-.541,.604,.084],.142,.126,.05,1,.15],[[.19,.72,.12],[.391,.427,.24],.116,.119,.11,0,.35],[[.115,.849,-.221],[.383,.771,-.253],.128,.141,-.78,4,.52],[[-.128,.872,-.223],[-.364,.872,-.218],.117,.133,-.68,2,.45],[[-.227,.697,-.116],[-.473,.592,-.159],.102,.114,-.26,1,.45],[[-.04,.917,.153],[-.063,.512,.388],.079,.153,.146,4,.05],[[.179,.593,-.032],[.353,.386,-.123],.12,.092,-.364,3],[[.022,1.078,-.261],[-.19,1.159,-.29],.116,.099,-.24,5,.31],[[-.236,.604,.052],[-.412,.311,.224],.088,.1,-.68,1],[[.016,1.307,-.16],[-.042,1.803,-.148],.088,.049,-.51,3]];function mr(e){let t=R(640,160,e=>{let t=L(52),n=e.createImageData(640,160);for(let e=0;e<160;e++){let r=4*Math.sin(e*.875)+7*(t()-.5),i=2*Math.cos(e*.06);for(let a=0;a<640;a++){let o=4*(640*e+a),s=t(),c=11*Math.sin(a*.07+i)*Math.sin(a*.03-e*.075)+r+(t()-.5)*34+(s<.015?-50:s>.98?61:0);n.data[o]=122+c*.85,n.data[o+1]=57+c*.55,n.data[o+2]=35+c*.38,n.data[o+3]=255}}e.putImageData(n,0,0),e.fillStyle=`#753324`,e.fillRect(0,16,640,4),e.fillStyle=`#eeab7487`,e.fillRect(0,14,640,2),e.fillRect(0,23,640,1)});return new N({map:t,bumpMap:t,bumpScale:.0027,envMap:e,envMapIntensity:.65,roughness:.762,metalness:.022,blending:0})}function hr(e,t){let n=z(`#693226`,.76,0,.005),r=z(`#291b15`,.94,0,.026);J(e,0,.004,0,1.04,.99);let i=Fe(e,t,0,0,0,[[0,.028],[.187,.028],[.209,.039],[.211,.055],[.22,.059],[.235,.078],[.269,.137],[.298,.207],[.318,.271],[.318,.303],[.307,.34],[.288,.372],[.286,.389],[.289,.398],[.311,.403],[.317,.409],[.318,.43],[.314,.438],[.294,.443],[.276,.438],[.27,.418],[.268,.383],[.246,.347],[0,.334]]),a=i.geometry.getAttribute(`position`),o=i.geometry.getAttribute(`uv`);for(let e=0;e<a.count;e++)o.setY(e,a.getY(e)/.445);Fe(e,n,0,0,0,[[0,.001],[.211,.001],[.232,.007],[.242,.033],[.241,.041],[.237,.044],[.229,.043],[.215,.023],[0,.028]]),W(e,r,0,.376,0,.271,.043,.267);let s=z(`#a78052`,.823,0,.009),c=L(127);for(let t=0;t<86;t++){let i=2.4*t,a=.238*Math.sqrt(c()),o=.006+.015*c(),l=W(e,t%9==0?s:t%4==0?n:r,Math.cos(i)*a,.4,Math.sin(i)*a,o,.008+.017*c(),o*.52,5);l.rotation.set(c()-.5,i,c()-.5),l.scale.z=.48+.67*c()}}function gr(e,t){let n=L(e+83),r=R(fr.length*160,288,e=>{for(let[t,r]of fr.entries()){e.save(),e.translate(t*160,0),e.beginPath(),e.rect(0,0,160,288),e.clip();let i=e.createLinearGradient(0,0,160,0);for(let[e,t]of[[0,`#4a682c`],[.18,r],[.48,`#16301d`],[.506,`#73833a`],[.53,r],[.87,r],[1,`#697439`]])i.addColorStop(e,t);e.fillStyle=i,e.fillRect(0,0,160,288);for(let r=0;r<16;r++){let i=r%2?1:-1,a=52+r*15.7+n()*10,o=60+n()*40;if(t%2&&n()>.4){let t=.52*n(),r=.12+n()*.4;for(let s=0;s<88;s++){let c=t+r*n(),l=(n()-.5)*Math.sin(Math.PI*(c-t)/r),u=a-o*(c*1.76-.76*c*c);e.fillStyle=s%3?`#f5d46748`:`#bcd87742`,e.beginPath(),e.ellipse(80+i*78*c,u+l*32,1.2+n()*6,.5+n()*2,-i*Math.atan(o/78*(1.76-1.52*c)),0,2*Math.PI),e.fill()}}for(let t=0;t<13;t++)e.strokeStyle=t===1?`#dce49860`:t===0?`#05160c77`:`#dde88921`,e.lineWidth=t<2?1.1:.65,e.beginPath(),e.moveTo(80,a-t*2.24),e.quadraticCurveTo(80+i*48,a-o*.86-t*2.24,80+i*91,a-o-t*1.7),e.stroke()}for(let t=0;t<480;t++){let r=n()*160,i=n()*288;e.fillStyle=t%3?`#dceb9e1c`:`#0613043e`,e.fillRect(r,i,1+n(),.68+n()*1.5)}e.fillStyle=`#d1d67398`,e.beginPath(),e.moveTo(79,288),e.lineTo(80,0),e.lineTo(81.6,288),e.fill(),e.restore()}});return new N({map:r,envMap:t,envMapIntensity:1.1,side:2,roughness:.427,metalness:.034})}function _r(e,[t,n,r,i,a,o,s],c,l){let[u,f,p]=t,m=n[0]-u,h=n[1]-f,g=n[2]-p,_=Math.hypot(m,h,g),v=new j(1,1,10,18),y=v.getAttribute(`position`),b=v.getAttribute(`uv`),x=new d(m,h+4*r,g).normalize().multiplyScalar(.021);Ie(e,c,[[u*.61+p*.151,.359,p*.61-.137*u],[u*.61,.41+.39*(f-.41),p*.61],[.695*u,.41+.79*(f-.41),.81*p],t,[u+x.x,f+x.y,p+x.z]],.009,24);let S=v.parameters.widthSegments+1,C=new d(g,0,-m).normalize(),w=new d,T=new d,E=new d,D=new d;for(let e=0;e<y.count;e+=S){let t=y.getY(e)+.5,n=Math.max(0,Math.sin(t*Math.PI)),s=n**.672*(1.38-.82*t),c=4*r*t*(1-t),d=(1-t)**4,v=.115*Math.sin(7*t+l);w.set(m,h+4*r*(1-2*t),g).normalize(),T.copy(C).applyAxisAngle(w,a+.49*(t-.5)),E.crossVectors(w,T);for(let r=e;r<e+S;r++){let e=y.getX(r)*2,a=1+.045*Math.sin(l+21*t+e)+.016*Math.cos(38*t-2*e),x=e*i*s*a,S=t-i*e*e*s*1.32*d/_,C=Math.abs(x)*(.37-.22*e*e+v)+.018*n*e*e*Math.sin(t*17+2*e)+.0034*n*Math.abs(e)*Math.sin(46*t+4*e+l);D.set(u+m*S,f+h*S+c,p+g*S),D.addScaledVector(T,x).addScaledVector(E,C),y.setXYZ(r,D.x,D.y,D.z),b.setX(r,(o+.03+.94*b.getX(r))/fr.length)}}return v.computeVertexNormals(),{geometry:v,bendLimit:s}}function vr(e,t){let n=B(e,-1.931,0,-.446);n.scale.setScalar(.916),hr(n,mr(t));let r=gr(112,t),i=z(`#44532c`,.565),a=L(243),o=pr.map(e=>_r(n,e,i,a()*Math.PI*2));return Y(n),dr(n,r,o)}const yr=[[`M10 22H113Q145 22 160 52L194 120Q210 151 242 151H410`,`#ebcf96`,3],[`M10 151H114Q149 151 164 121L196 53Q211 22 242 22H410`,`#ebcf96`,3],[`M54 22Q95 22 115 57Q131 87 161 87H256Q281 87 306 53Q328 22 353 22`,`#a5dbbe`,2],[`M238 151Q270 151 284 119Q300 87 331 87H410`,`#eba378`,2]],br=[[54,22],[108,151],[201,87],[250,22],[333,87],[380,151]],xr=z(`#23423e`,.74,.015,.014),Sr=z(`#978263`,.29,.72,.004),Cr=z(`#e3ce9d`,.78,.01,.013);function wr(e){let t=B(e,1.866,0,-.12,-.302);J(t,0,.004,0,1.39,1.12);let n=[`MACHINE VISION`,`Applied Optics`,`SPECTRAL IMAGING`],r=[`#87362b`,`#ccb689`,`#274742`];for(let e=0;e<3;e++){let i=n[e],a=z(r[e],.68,.023,.01),o=B(t,e*.012,e*.107,0,.16*Math.sin(e*3.9)),s=.795-.023*e;U(o,Cr,0,.053,0,s-.022,.081,.501,.008),U(o,a,0,.008,0,s,.015,.53,.004),U(o,a,0,.099,0,s,.015,.53,.004),U(o,a,0,.054,.258,s,.105,.031,.013);let c=e===1?`#5c3723`:`#f8deab`;q(o,i,c,-.037,.057,.275,.505,.055,`bold Georgia`,.18);for(let e of[-s*.43,s*.35,s*.37])U(o,c,e,.053,.274,.006,.086,.001)}return Y(t),t}function Tr(e){let t=B(e,1.167,0,.83,-.13);J(t,0,.004,0,1.505,1.233),U(t,xr,0,.018,0,.978,.03,.674,.011),U(t,Cr,0,.062,0,.956,.074,.656,.009);for(let e=0;e<12;e++)U(t,e%2?`#aa865a`:`#eadfbc`,0,.03+e*.005,.329,.942,.002,.001);U(t,xr,0,.1,0,.978,.011,.674,.005);let n=K(t,R(800,548,e=>{let t=e.createLinearGradient(0,12,800,534);t.addColorStop(0,`#23413a`),t.addColorStop(.44,`#365f54`),t.addColorStop(1,`#193734`),e.fillStyle=t,e.fillRect(0,0,800,548),e.lineWidth=3,e.strokeStyle=`#ebcf96b8`,e.strokeRect(14,12,772,524),e.fillStyle=`#e7cd94`,e.font=`bold 24px monospace`,e.fillText(`dvd233`,75,65),e.fillText(`VOL. 04`,590,65),e.fillText(`PR ARCHIVE`,75,501),e.save(),e.translate(72,99),e.rotate(-.014),e.fillStyle=`#f3e5bf`,e.fillRect(0,0,622,178),e.fillStyle=`#af4424`,e.fillRect(0,0,13,178),e.fillRect(20,0,6,178),e.fillStyle=`#1c372f`,e.font=`bold 93px Georgia`,e.fillText(`Open source`,54,109,545),e.font=`bold 21px monospace`,e.fillText(`GITHUB  /  DVD233`,58,149),e.restore(),e.translate(75,294),e.scale(1.46,.93);for(let[t,n,r]of yr)e.strokeStyle=n,e.lineWidth=r*1.65,e.stroke(new Path2D(t));for(let[t,n]of br)e.fillStyle=`#23463f`,e.strokeStyle=`#ebcf96`,e.lineWidth=4,e.beginPath(),e.arc(t,n,8,0,Math.PI*2),e.fill(),e.stroke()}),0,.1065,0,.955,.653,.135);n.rotation.x=-Math.PI/2;for(let e=0;e<15;e++)V(t,new Se(.044,.004,6,18),Sr,-.466,.073,-.294+e*.041);let r=B(t,.407,.124,-.019,-.042);return W(r,`#34201b`,0,0,0,.021,.472).rotation.x=Math.PI/2,W(r,Sr,0,0,.268,.022,.073,.002).rotation.x=Math.PI/2,W(r,Sr,0,0,-.061,.022,.014).rotation.x=Math.PI/2,U(r,Sr,0,.021,-.177,.012,.006,.138,.003),Y(t),{journal:t,cover:[{geometry:n.geometry,matrixWorld:n.matrixWorld.clone()}]}}function Er(e){let t=B(e,1.811,0,.503,.243);for(let e=0;e<3;e++){let n=B(t,e*.15,.101,e===0?.11:-.029*e,.211);W(n,e===0?`#d5a338`:`#b04322`,0,0,0,.077,.186),W(n,`#16151a`,0,.099,0,.081,.016),W(n,`#1b1712`,0,.122,0,.024,.033),W(n,`#16151a`,0,-.09,0,.081,.019),W(n,`#302f2f`,0,.029,0,.078,.061),q(n,e===0?`400`:`200`,`#f2db9e`,0,.028,.081,.107,.041,`bold Arial`,.2),J(n,0,-.097,0,.344,.329)}Y(t)}function Dr(e){let t=B(e,-.928,0,-.397,.202);J(t,0,.005,0,.95,.739),U(t,z(`#343333`,.45,.2,.006),0,.081,0,.396,.141,.417,.015);let n=R(768,384,e=>{e.fillStyle=`#132521`,e.fillRect(0,0,768,384),e.fillStyle=`#070e0d`,e.fillRect(0,0,768,57);for(let[t,n]of[`#b73b26`,`#cb7d20`,`#27624e`,`#2a6184`].entries())e.fillStyle=n,e.fillRect(511+t*55,0,49,57);e.fillStyle=`#c8b88c`,e.font=`bold 99px monospace`,e.fillText(`HSI / DATA`,32,192,507),e.font=`bold 126px monospace`,e.fillText(`01`,570,200,167),e.fillStyle=`#817a56`,e.fillRect(32,232,704,6),e.fillRect(32,335,704,4),e.font=`bold 56px monospace`,e.fillText(`01  —  30`,33,307),e.fillStyle=`#b47f4b`;for(let t=0;t<30;t++)e.fillRect(371+t*12,272,7,t%5?24:42)});for(let e=0;e<6;e++){let r=B(t,0,.234,.136-e*.056);if(r.rotation.x=-.112-e*.065,U(r,[`#353c4b`,`#653626`,`#583c24`][e%3],0,0,0,.342,.327,.039,.011),e===0){let{material:e}=K(r,n,0,.066,.021,.281,.14,.073);e instanceof N&&(e.roughness=1,e.color.setScalar(.7));for(let e of[-1,1])U(r,`#101416`,e*.146,-.118,.02,.019,.022,.002,.001)}else U(r,`#b8a677`,0,.066,.021,.281,.14,.002),U(r,`#314440`,0,.121,.023,.281,.019,.002)}for(let e=0;e<10;e++)U(t,`#17181c`,-.144+e*.032,.079,.211,.012,.086,.008,.003);Y(t)}function Or(e){let t=B(e,2.713,1.764,-.782,-.043),n=L(86);K(t,R(600,820,e=>{e.fillStyle=`#19294c`,e.fillRect(0,0,600,820),e.fillStyle=`#e7d49c`,e.font=`900 85px Arial`,e.fillText(`SPECTRA`,37,118,526);for(let t=0;t<30;t++){e.fillStyle=`hsl(`+(9+t*8.3)+`,72%,63%)`;let n=214+t*13;e.beginPath(),e.moveTo(49,n);for(let r=0;r<518;r++)e.lineTo(r+49,n+Math.sin(r*.02+t*.184)*87*Math.exp(-((r-258)**2)*47e-6));e.lineTo(567,n+6);for(let r=517;r>=0;r--)e.lineTo(r+49,n+6+Math.sin(r*.02+t*.184)*87*Math.exp(-((r-258)**2)*47e-6));e.fill()}e.fillStyle=`#f3dbb4`,e.font=`bold 32px monospace`,e.fillText(`01 — 30 / HSI`,46,698),e.fillRect(46,722,504,2),e.font=`22px monospace`,e.fillText(`COMPUTATIONAL IMAGING  •  DVD233`,46,766);for(let t=0;t<4800;t++)e.fillStyle=t%2?`#fff7df1e`:`#02051a12`,e.fillRect(n()*600,n()*820,1,2)}),0,0,0,.881,1.204,.18);for(let e of[-1,1]){let n=V(t,new j(.19,.049),Cr,e*.388,.556,.009);n.rotation.z=e*-.626}}const kr=.46,Ar=1.42;function jr(){let e=[];for(let t=0;t<5;t++){let n=2*(t+.5)/5-1,r=Math.sqrt(1-n*n);for(let[t,i]of[[-1,0],[-1,Ar],[1,0],[1,0],[-1,Ar],[1,Ar]]){let a=Oe.radius+kr*i;e.push(t*r*a,Oe.y-i,n*a)}}let t=new ue;return t.setAttribute(`position`,new n(e,3)),t}function Mr(e,t,{bulb:r,axis:i,cone:a},o){let s={value:1},c={value:null},l={lamp:s,blockers:c,fromLamp:{value:o.matrix}},u={transparent:!0,blending:2,premultipliedAlpha:!0,depthWrite:!1},d=new P({...u,uniforms:l,vertexShader:`
      uniform mat4 fromLamp;
      varying vec4 projected;
      varying vec3 fog;
      varying vec2 heightFacing;
      varying float depthPerUnit;
      void main(){
        vec3 eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
        vec2 look=normalize(eye.xz);
        vec3 p=position;
        p.xz=mat2(look.y,-look.x,look.x,look.y)*p.xz;
        vec4 world=modelMatrix*vec4(p,1.);
        fog=vec3(position.xz,${Oe.y}-position.y);
        heightFacing=vec2(world.y,-normalize(eye).y);
        depthPerUnit=.5*projectionMatrix[3][2];
        projected=fromLamp*world;
        gl_Position=projectionMatrix*viewMatrix*world;
      }
    `,fragmentShader:`
      varying vec4 projected;
      varying vec3 fog;
      varying vec2 heightFacing;
      varying float depthPerUnit;
      uniform sampler2DShadow blockers;
      uniform float lamp;
      void main(){
        float h=fog.z;
        float radius=${Oe.radius}+${kr}*h;
        float r2=dot(fog.xy,fog.xy)/(radius*radius);
        float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        float sliceOffset=(2./5.)*jitter*smoothstep(.03,.135,h)*smoothstep(.042,.28,heightFacing.x);
        gl_FragDepth=gl_FragCoord.z+depthPerUnit*gl_FragCoord.w*gl_FragCoord.w*sliceOffset*radius;
        float edge=1.-smoothstep(.46,1.,r2);
        float density=edge*exp(-2.45*r2)/(1.+2.68*h+2.85*h*h);
        float facing=smoothstep(-.065,.41,heightFacing.y);
        float opal=facing*exp(-8.5*h-3.8*r2);
        float rim=facing*exp(-16.*h-5.7*abs(r2-.53));
        vec3 light=vec3(1.,.534,.209)*density*(.48+.17*facing)
          +vec3(1.,.69,.37)*(1.37*opal+.85*rim);
        float fade=smoothstep(0.,.027+.064*abs(heightFacing.y),h)*(1.-smoothstep(.94,${Ar},h));
        float lit=projected.z<=0. ? 1. : textureProj(blockers,projected);
        float amount=lamp*fade*smoothstep(.014,.29,heightFacing.x)*mix(.18,1.,lit)/5.;
        gl_FragColor=vec4(light*amount,0.);
      }
    `}),p=V(t,jr(),d);p.castShadow=p.receiveShadow=!1,p.onBeforeRender=()=>{c.value=o.map?.depthTexture??null};let m=L(167),h=new ue,g=[];for(let e=0;e<116;e++)g.push(m()*1.27-1.86,.068+m(),m()*.713-.125);h.setAttribute(`position`,new n(g,3));let _={value:1},v={value:0},y=new P({...u,vertexShader:`
    uniform float elapsed,lamp,height;
    uniform vec3 bulb,axis;
    uniform vec2 cone;
    uniform mat4 fromLamp;
    uniform sampler2DShadow blockers;
    varying float radiance;
    void main(){
      float seed=position.x*28.+position.y*6.;
      float clock=elapsed*(1.+.55*sin(seed*5.));
      vec3 p=position;
      p.y=.081+fract(p.y+.041*clock)*.99;
      p.x+=.065*sin(clock*.79+seed)+p.y*.073;
      p.z+=.121*cos(clock*.38+seed);
      float edge=smoothstep(.081,.29,p.y)*(1.-smoothstep(.83,1.065,p.y));
      // 微粒保持竖直上浮，经过斜射光束时才依次亮起来。
      vec3 delta=p-bulb;
      float h=dot(delta,axis);
      vec3 offset=delta-h*axis;
      float radius=${Oe.radius}+${kr}*(max(h,0.)+${Oe.y-Oe.sourceY});
      float r2=dot(offset,offset)/(radius*radius);
      float beam=exp(-2.8*r2)*(1.-smoothstep(.49,1.,r2))*smoothstep(cone.x,cone.y,h/length(delta));
      vec4 projected=fromLamp*vec4(p,1.);
      float lit=1.;
      if(projected.z>0.){
        vec3 coord=projected.xyz/projected.w;
        lit=.25*(textureOffset(blockers,coord,ivec2(-1,2))+textureOffset(blockers,coord,ivec2(1,-2))
          +textureOffset(blockers,coord,ivec2(2,1))+textureOffset(blockers,coord,ivec2(-2,-1)));
      }
      float glint=.5+.5*sin(clock*.93+seed);
      float exposure=lamp*(.2+.8*lamp);
      radiance=exposure*edge*lit*beam*(.28+.98*glint*glint);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      float diameter=.015+.0058*sin(seed*2.);
      gl_PointSize=clamp(diameter*.5*height*projectionMatrix[1][1]/max(-eye.z,.01),1.5,16.);
    }
  `,fragmentShader:`
   varying float radiance;
   void main(){
     vec2 p=gl_PointCoord-.5;
     float r2=dot(p,p);
     vec3 fleck=vec3(1.,.84,.62)*exp(-61.*r2)+vec3(.32,.195,.069)*exp(-17.*r2);
     gl_FragColor=vec4(fleck*radiance,0.);
   }
  `,uniforms:{...l,height:_,elapsed:v,bulb:{value:r},axis:{value:i},cone:{value:a}}}),b=new D(h,y),x=new f;return b.onBeforeRender=e=>{c.value=o.map?.depthTexture??null,_.value=e.getCurrentViewport(x).w},e.add(b),(e,t)=>{p.visible=t>.001,b.visible=t>.02,s.value=t,v.value=e}}function Nr(e,t){let r=L(804),i=new ue,a=[];for(let e=0;e<144;e++)for(let t=0;t<3;t++)a.push((e+r())/144,t-1,r());i.setAttribute(`position`,new n(a,3));let o={clock:{value:0},wind:{value:0},height:{value:1},lamp:{value:1}},s=new P({uniforms:o,vertexShader:`
      uniform float clock,wind,height;
      varying float density;
      void main(){
        float lane=position.y;
        float seed=position.z;
        float t=fract(position.x+clock*(.282+.035*lane));
        float expand=smoothstep(.04,1.,t);
        float twist=t*8.4-clock*1.85+lane*1.98;
        float wave=t*13.2-clock*2.64;
        float distanceFromAxis=(.007+.017*expand)*sqrt(seed);
        vec2 radial=vec2(cos(seed*57.),sin(seed*57.))*distanceFromAxis;
        float curl=(.012+.058*t)*sin(twist-.96*cos(wave+lane));
        float drift=(.037*sin(clock*1.5-3.75*t)+.05)*expand;
        vec3 p=vec3(lane*.042+curl+drift, .315+t*(.524+.057*lane),.045*cos(twist*.75+lane));
        p.xz+=radial;
        p.x+=wind*smoothstep(.01,.74,t)*(.196+.05*lane);
        p.z+=cos(wave)*wind*.048*t;
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        float size=(.054+.077*expand)*(.91+.39*seed);
        gl_PointSize=clamp(size*length(modelViewMatrix[0].xyz)*height*.5*projectionMatrix[1][1]/max(-eye.z,.01),1.,88.);
        float cloud=.74+.26*sin(wave*1.21+lane*1.55);
        density=cloud*smoothstep(0.,.12,t)*(1.-smoothstep(.24,1.,t))*(.0065-.001*expand);
      }
    `,fragmentShader:`
      varying float density;
      uniform float lamp;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float edge=max(0.,1.-4.*dot(q,q));
        vec3 tint=mix(vec3(.49,.59,.71),vec3(1.,.89,.76),lamp);
        gl_FragColor=vec4(tint,density*edge*edge*edge*mix(1.,2.94,lamp));
      }
    `,transparent:!0,blending:2,depthWrite:!1}),c=new D(i,s),l=new f;c.onBeforeRender=e=>{o.height.value=e.getCurrentViewport(l).w},e.add(c);let u=new d,p=new d,m=0,h=-1,g=0,_=0,v=-1;return(n,r)=>{let{time:i,stroke:a,paused:s,page:c,light:l}=r,d,f=Math.max(0,i-m);if(m=i,s||(_*=Math.exp(-4.2*f)),!a||c!==`desk`||s)h=-1;else if(a.id!==v&&(v=a.id,p.set(a.x,a.y,.5).unproject(n),a.tap&&(d=t(n.position,p,i,a.x)),e.worldToLocal(u.copy(n.position)),e.worldToLocal(p),p.sub(u),p.z<-1e-4)){p.multiplyScalar(-u.z/p.z).add(u);let e=1-(p.x/.245)**2-((p.y-.5)/.295)**2;if(e>0){let t=i-h<.18&&Math.abs(g)<.49,n=a.tap?.18:t?p.x-g:0;_=Math.max(-1,Math.min(1,_+4.5*n*e))}h=a.tap?-1:i,g=p.x}return s||(o.wind.value+=(_-o.wind.value)*(1-Math.exp(-f*9))),o.clock.value=i,o.lamp.value=l,d}}const Pr=.135,Fr=.318,Ir=`
  varying vec3 surface, slope;
  varying vec2 radial;
  uniform vec3 waves[2];
  uniform float elapsed;

  vec2 crest(float x){
    float k = 13.6;
    float wave = cos(k*x);
    return exp(-1.9*x*x)*vec2(wave,-k*sin(k*x)-3.8*x*wave);
  }
  vec3 ripple(vec2 p, vec3 tap){
    float age = elapsed-tap.z;
    if(age<=0. || age>2.6) return vec3(0.);
    vec2 offset = p-tap.xy;
    float distance = length(offset);
    vec2 dir = offset/max(.055,distance);
    float along = dot(tap.xy,dir);
    float wall = sqrt(max(0.,1.-dot(tap.xy,tap.xy)+along*along))-along;
    vec2 pulse = crest(distance-age*3.62);
    vec2 echo = crest(2.*wall-distance-age*3.37);
    pulse += vec2(.73,-.73) * echo;
    pulse += .44 * crest(distance-age*3.09+2.*wall);
    float gain = .026*exp(-age*1.48)*smoothstep(0.,.045,age);
    return vec3(pulse.y*dir,pulse.x)*gain*(1.-smoothstep(.82,1.,length(p)));
  }
  void main(){
    vec2 p = position.xz / ${Pr};
    vec3 wave = ripple(p,waves[0])+ripple(p,waves[1]);
    vec3 bend = normal - vec3(wave.x,0.,wave.y);
    slope = mat3(modelMatrix)*bend;
    radial = p;
    vec3 pos = position + vec3(0.,wave.z*${Pr},0.);
    surface = (modelMatrix * vec4(pos,1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(surface,1.);
  }
`,Lr=`
  varying vec3 surface, slope;
  varying vec2 radial;
  uniform vec3 source, axis, signal;
  uniform vec2 cone;
  uniform vec4 headlight;
  uniform float lamp;
  ${jt}

  vec2 foam(vec2 uv){
    vec2 tile = floor(uv);
    vec3 seed = fract(vec3(tile.xyx)*vec3(.1031,.11369,.13787));
    seed += dot(seed,seed.yzx+19.19);
    seed = fract((seed.xxy+seed.yzx)*seed.zyx);
    vec2 d = fract(uv)-.5-.32*(seed.xy-.5);
    float radius = .08+.26*seed.z;
    float size = length(d);
    float edge = clamp(fwidth(size),.06,.4);
    float disk = 1.-smoothstep(radius-edge*.5,radius+edge*.5,size);
    float rim = smoothstep(radius*.18,radius*.9,size);
    float shine = exp(-120.*dot(d+radius*vec2(.33,.35),d+radius*vec2(.33,.35)));
    return disk*vec2(.45+.55*rim,shine+.24*rim);
  }
  void main(){
    float dist = length(radial);
    vec3 n = normalize(slope);
    vec3 eye = normalize(cameraPosition-surface);
    vec3 ray = reflect(-eye,n);
    vec3 bulb = normalize(source-surface);
    float power = lamp*smoothstep(cone.x,cone.y,dot(-bulb,axis));
    float fresnel = .021+.979*pow(1.-clamp(dot(eye,n),0.,1.),5.);
    float warmth = .34*lamp+.66*power;
    vec3 coffee = vec3(.038,.009,.003)*(.23+warmth);
    coffee += vec3(.12,.037,.009)*smoothstep(.74,1.,dist)*(.14+warmth);
    vec3 room = vec3(.046,.022,.019)*(.13+warmth);
    if(ray.z<-.05){
      vec2 pane = (surface+ray*((headlight.z-surface.z)/ray.z)).xy;
      float window = smoothstep(.17,.36,pane.y)*(1.-smoothstep(2.19,2.89,pane.y));
      window *= smoothstep(-1.89,-1.56,pane.x)*(1.-smoothstep(1.86,2.09,pane.x));
      vec2 st = skylineUV(surface,ray);
      room += (vec3(.029,.054,.111)+textureLod(city,st,3.3).rgb*1.46)*window;
      room += vec3(1.,1.08,1.3)*headlight.w*exp(-length(pane-headlight.xy)*5.);
    }
    room += signal*vec3(.27,.35,.41)*smoothstep(.12,.54,ray.x)*smoothstep(-.1,.12,ray.y);
    float rim = smoothstep(.85,.96,dist)*(1.-smoothstep(.965,1.,dist));
    room = mix(room,vec3(.66,.43,.217)*(.11+warmth),rim*.6);
    float spec = clamp(dot(normalize(eye+bulb),n),0.,1.);
    vec3 color = mix(coffee,room,fresnel);
    color += power * vec3(1.,.675,.36) * (2.12*pow(spec,137.)+.15*pow(spec,17.));
    float line=smoothstep(.926,.956,dist)*(1.-smoothstep(.96,.99,dist));
    color+=vec3(.62,.32,.09)*line*warmth;
    float patchiness = .57+.29*sin(21.*radial.x+2.*radial.y)+.17*cos(8.*radial.y-11.*radial.x);
    float width = .048+.22*patchiness;
    float ring = smoothstep(.91-width,.984-width,dist)*(1.-smoothstep(.88,.965,dist));
    vec2 bubbles = foam(radial*9.+.26*n.xz);
    color += ring * patchiness * (bubbles.x*vec3(.39,.156,.039)*warmth
           +bubbles.y*(vec3(1.5,.95,.38)*power+vec3(.031,.11,.18)));
    gl_FragColor = vec4(color,1.);
  }
`;function Rr(e,t,n,r,i){let{cup:a,body:o,rim:s,handle:c}=_t(e),l=[new d(0,0,-3),new d(0,0,-3)],u={...t.lighting,axis:{value:n.axis},cone:{value:n.cone},signal:{value:r},headlight:{value:t.spill},waves:{value:l}};o.material.onBeforeCompile=e=>{Object.assign(e.uniforms,{cupOrigin:{value:a.position},sheet:{value:i.sketch},toSheet:{value:i.fromWorld},signal:u.signal,source:u.source,axis:u.axis,cone:u.cone,lamp:u.lamp}),e.fragmentShader=`
  uniform sampler2D sheet;
  uniform mat4 toSheet;
  uniform vec3 source,axis,signal,cupOrigin;
  uniform vec2 cone;
  uniform float lamp;
  vec3 enamelReflection(vec3 eye, vec3 n){
    vec3 pos = cameraPosition - eye * mat3(viewMatrix);
    vec3 toward = normalize(eye);
    vec3 ray = reflect(-toward, n) * mat3(viewMatrix);
    float facing = clamp(dot(toward,n),0.,1.);
    float edge = pow(1.-facing,3.);
    vec3 color = vec3(0.);
    vec3 start = (toSheet*vec4(pos,1.)).xyz;
    vec3 delta = mat3(toSheet)*ray;
    bool outward = dot(pos.xz-cupOrigin.xz,ray.xz)>0.;
    if(outward && start.z>0. && delta.z<-.025){
      float t = -start.z/delta.z;
      vec2 xy = start.xy+delta.xy*t;
      float blur = .034+.15*t;
      vec2 inside = 1.-smoothstep(vec2(.5-blur),vec2(.5+blur),abs(xy));
      vec3 hit = pos+t*ray;
      vec3 light = hit-source;
      float d = length(light);
      float power = smoothstep(cone.x,cone.y,dot(light,axis)/d) * max(0.,-light.y) / (d*d*d);
      vec3 paper = textureLod(sheet,xy+.5,3.7).rgb;
      color += (.165+.88*edge)*inside.x*inside.y*lamp*power*vec3(1.,.718,.45)*paper;
    }
    float falloff = 1.-smoothstep(.21,.85,abs(ray.y));
    float screenBand = exp(-32.*abs(ray.z+.21))+.24*exp(-51.*abs(ray.z+.33));
    float fromScreen = smoothstep(.58,.82,ray.x);
    color += fromScreen*falloff*(.061+.49*edge)*(.22+screenBand)*signal;
    float lampBand = exp(-36.*abs(ray.z-.106))+.44*exp(-73.*abs(ray.z+.013));
    float warmth = .21+.79*smoothstep(cone.x,cone.y,dot(axis,normalize(pos-source)));
    color += smoothstep(.51,.85,-ray.x)*falloff*lamp*warmth*vec3(.187,.129,.068)*(.15+lampBand);
    return color;
  }
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`float gloss = mix(.29,1.,smoothstep(.04,.58,diffuseColor.g));
        outgoingLight += gloss*enamelReflection(vViewPosition, normal);
        #include <opaque_fragment>`)};let f=new P({uniforms:u,vertexShader:Ir,fragmentShader:Lr}),p=[];for(let e=24;e>=0;e--){let t=e/24;p.push([Pr*t,.006*t**12])}let h=Fe(a,f,0,Fr,0,p);h.castShadow=h.receiveShadow=!1;let g=new m,_=[o,s,c],v=[..._,h],y=0;return{cup:a,ceramic:_,update:Nr(a,(e,t,n,r)=>{g.ray.origin.copy(e),g.ray.direction.subVectors(t,e).normalize();let i=g.intersectObjects(v,!1)[0];if(!i)return;let{x:o,y:s,z:c}=a.worldToLocal(i.point),u=i.object===h?`liquid`:`ceramic`,d=u===`liquid`?1/Pr:.72/Math.max(Pr,Math.hypot(o,c));return l[y].set(o*d,c*d,n),y=1-y,{surface:u,height:Math.min(1,s/Fr),pan:r}})}}function zr(e){let t=B(e),n=J(e,0,.0035,0,1.06,.61);n.visible=!1;let r=z(`#1a191a`,.53,.16,.0015),i=z(`#383432`,.53,.23),a=z(`#080809`,.95);U(t,r,0,0,0,.556,.071,.32,.008),U(t,i,0,0,-.136,.56,.075,.058,.004),U(t,a,0,0,.16,.513,.053,.004);for(let e of[-1,1]){U(t,a,e*.161,.036,-.003,.14,.0039,.139,.001),W(t,`#6a6052`,e*.16,.039,0,.06,.003),W(t,`#f2e3be`,e*.16,.04,0,.033,.003),W(t,a,e*.16,.041,0,.019,.003);for(let n=0;n<6;n++){let r=B(t,e*.16,.043,0,Math.PI*n/3);U(r,`#f2e3be`,0,0,.017,.006,.002,.01),U(r,a,0,-.002,.042,.006,.002,.014)}for(let n=0;n<14;n++)U(t,i,e*(.23+n*.003),.036,0,.001,.001,.179)}Y(t);let o=R(512,64,()=>{}),s=ke(o.image);K(t,o,0,0,.163,.455,.046,.186);let c=K(t,o,0,.037,.009,.213,.08,.153);c.rotation.x=-Math.PI/2,t.visible=!1;let l,u=new d,f=new d,p=new d(-.258,.188,.334),m=new d,h=e=>e*e*(3-2*e);function g(e,t,n){l&&(l.visible=!1),l=e,s.fillStyle=`#ebdfc5`,s.fillRect(0,0,512,64),s.fillStyle=`#98462d`,s.fillRect(0,0,71,64),s.fillStyle=`#fffdeb`,s.font=`bold 41px monospace`,s.fillText(`0`+n,11,48),s.fillStyle=`#202221`,s.font=`italic bold 44px Arial`,s.fillText(t,85,48,412),o.needsUpdate=!0}function _(e,r){if(!l||(l.visible=e>=0,t.visible=n.visible=e>=0&&e<1,!t.visible))return;l.getWorldDirection(f),l.getWorldPosition(u).addScaledVector(f,-.158),m.copy(u).addScaledVector(f,.405);let i=Math.atan2(f.x,f.z);if(e<.28)t.position.lerpVectors(u,m,h(e/.28)),t.rotation.set(0,i,0);else if(e<.78){let n=h((e-.28)/.5),r=Math.sin(n*Math.PI);t.position.lerpVectors(m,p,n),t.position.y+=r*.118,t.position.z+=r*.224,t.rotation.set(r*.372,i*(1-n)-.042*n-r*.295,-r*.123)}else t.rotation.set(0,-.042,0),t.position.copy(p),t.position.z-=h((e-.78)/.22)*.46;let{x:a,y:o,z:s}=t.position,c=Math.max(0,Math.min(1,e*6,(1-e)*6));n.position.set(a+r*.45*o,.0035,s+.15*o),n.rotation.set(-Math.PI/2,t.rotation.y,0,`YXZ`),n.scale.setScalar(.86+o*1.15),n.material.opacity=c*(.28+.41*r)/(1+o*1.73)}return{start:g,seek:_}}function Br(){return new Promise(e=>setTimeout(e,0))}function Vr(){let e=R(512,256,e=>{let t=e.createLinearGradient(0,0,0,256);for(let[e,n]of[[0,`#312728`],[.46,`#81654d`],[.65,`#573d34`],[1,`#271b18`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,512,256),e.fillStyle=`#9fc4e0`,e.fillRect(76,36,124,102),e.fillStyle=`#181f26`;for(let t=1;t<5;t++)e.fillRect(76+t*25,36,2,102);e.fillStyle=`#ffedc8`,e.fillRect(330,54,37,76),e.fillStyle=`#191316`,e.fillRect(348,54,2,76),e.fillRect(330,103,37,2),e.fillStyle=`#ffd79e`,e.fillRect(274,118,18,9),e.fillStyle=`#dfd2b1`,e.fillRect(426,53,8,59),e.fillStyle=`#232634`,e.fillRect(220,92,57,52)});return e.mapping=303,e}async function Hr(e){if(typeof document<`u`){let t=await new _e().loadAsync(e);return await t.image.decode(),t}let t=await fetch(e,{mode:`same-origin`});if(!t.ok)throw Error(`场景纹理加载失败 `+t.status);let n=await createImageBitmap(await t.blob(),{imageOrientation:`flipY`,premultiplyAlpha:`none`}),r=new S(n);return r.flipY=!1,r.needsUpdate=!0,r}async function Ur(e,t,n){let r=e.getContext(`webgl2`,{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0,powerPreference:`high-performance`});if(!(r instanceof WebGL2RenderingContext))throw Error(`无法建立 WebGL 2 场景`);let[a,o,s]=await Promise.all([t.city,t.avatar,t.walnut].map(async e=>{let t=await Hr(e);return t.colorSpace=de,t}));n(`textures`);let u=new we({canvas:e,context:r,antialias:!1,alpha:!1,powerPreference:`high-performance`});await Br();for(let e of[a,s,o])u.initTexture(e),await Br();let f=new ie,p=new fe(39,1,.02,24);f.environment=Vr(),f.environmentIntensity=.47,f.background=new M(`#18100b`);let _=new c(3351338,5.4,13.8),{near:v,far:y}=_;f.fog=_;let b=new i;f.add(b),u.shadowMap.enabled=!0,u.shadowMap.type=1,u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=!0;let S=new ae(0xffe9cf,12,3.66,1.368,.373,1.52);S.castShadow=!0,S.shadow.mapSize.set(2048,2048),S.shadow.radius=2.22,S.shadow.normalBias=.0016,S.shadow.bias=-19e-5,S.shadow.camera.near=.15,S.shadow.camera.far=5.8,S.shadow.focus=.99;let C=new g(9027309,.34);C.position.set(1.4,1.67,-3.4);let w=new he(0xa8deff,0,2.38,2);f.add(w);let T=new h(9681407,0xffae69,.24),E=new oe(0xb0a698,.069),D=new he(0xffdcaf,1.26,3.14,1.76);D.position.set(-.096,.568,.455);let O=new he(5628159,.135,1.73,1.84);O.position.set(.033,.731,.441);let ee=new he(0xffdfb2,1.45,4.15,1.9);ee.position.set(2.031,1.39,1.428);let k=new ae(0xffd7b8,2.27,6.5,1.05,.72,1.58);k.target.position.set(-3.64,1.18,-.12),k.castShadow=!0,k.shadow.autoUpdate=!1,k.shadow.mapSize.set(1024,1024),k.shadow.radius=3.1,k.shadow.intensity=.79,k.shadow.normalBias=.005,k.shadow.bias=-64e-5,k.shadow.camera.near=.19,k.shadow.camera.far=6.64;let ne=new he(0xffac79,1.15,3.6,1.78);ne.position.set(-3.429,.244,1.988),k.position.set(-1.13,.947,.237),f.add(S,S.target,C,ee,E,T,D,O,k,k.target,ne);let re=new d,A={bulb:S.position,axis:re,cone:new l(Math.cos(S.angle),Math.cos(S.angle*(1-S.penumbra)))},j=Vt(b,a,A),se=pt(b,s,j.spill);await Br();let ce=Gt(u,f,p,s,j.focus),ue=wn(b,o,ce.reflection,f.environment),pe=En(b,O.color,S.position);typeof document>`u`&&ce.compileEarly(),await Br();let N=ht(b,f.environment);function me(){N.head.localToWorld(S.position.set(0,Oe.sourceY,0)),N.head.localToWorld(S.target.position.set(0,-1.13,0)),re.subVectors(S.target.position,S.position).normalize()}me();let P=k.position.clone().sub(S.position),ge=Mr(b,N.head,A,S.shadow),_e=vr(b,f.environment);await Br();let ve=Rn(b),ye=Rr(b,j,A,O.color,ve),be=Ln(b,wr(b),t.titles,A,O,ee),xe=zr(b),{journal:Se,cover:Te}=Tr(b);Er(b),Dr(b),Or(b),await Br();let F=ur(b,s,A),I=lr(b);Qn(b),ot(b,s,nn(b,a,s,j.spill),j,A),Pe();let Ee=Re(b,`#8bcaff`,.3,.028,.189,.712,.1,.14);b.updateMatrixWorld(!0),n(`models`),await Br();let De=new m,L=new le,ke=new te,R=new d,Ae=[_e.surface,j.pane];function je(e){De.setFromCamera(e,p),De.far=1/0;let t=De.intersectObjects(Ae,!1)[0];if(!t)return;De.far=t.distance;let{ray:n}=De,r=[];return b.traverseVisible(e=>{if(!(r.length||!(e instanceof x)||Ae.includes(e)||!e.material.visible||e.material.transparent)){if(!(e instanceof Ce)){let{boundingSphere:t}=e.geometry;if(t&&(L.copy(t).applyMatrix4(e.matrixWorld),!n.intersectsSphere(L))||(e.geometry.boundingBox||e.geometry.computeBoundingBox(),ke.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),!ke.containsPoint(n.origin)&&(!n.intersectBox(ke,R)||R.distanceTo(n.origin)>De.far)))return}e.raycast(De,r)}}),r.length?void 0:t}let z=be.cameraSeat.localToWorld(new d(.2,0,0)),Me=new d,B=Math.sin(S.angle),V,Ne=!1;function H(e,t,n,r,i=kt(p.aspect)){let{time:a,light:o,polar:s,amber:c,entry:l,page:d}=e,m=Math.max(0,r-6.4);_.near=v+m,_.far=y+m;let h=N.aim(e.aim);h&&(me(),N.head.updateMatrixWorld(),k.position.addVectors(S.position,P),u.shadowMap.needsUpdate=!0);let g=_e.update(p,e,je);g.moved&&(Ne=!0),Ne&&o>.001&&(u.shadowMap.needsUpdate=!0);let b=be.camera.visible?be.camera.rotation.y:void 0;if(u.shadowMap.needsUpdate)Ne=!1,k.shadow.needsUpdate=!0;else if(o>0&&b!==V){let e=Me.subVectors(z,A.bulb).dot(re);Me.addScaledVector(re,-e).length()*A.cone.x-e*B<=.62&&(u.shadowMap.needsUpdate=!0)}u.shadowMap.needsUpdate&&(V=b);let x=j.update(p,e.stroke&&g.target!==j.pane?{...e,stroke:void 0}:e,i);N.dim(o);let E=pe.adjust(e);ge(a,o);let te=ye.update(p,e);S.intensity=26.47*o,D.intensity=.67*o,k.intensity=8.2*o,ee.intensity=.205+2.47*o,ne.intensity=.51*o,C.intensity=.64-.217*o;let ie=j.spill;w.position.set(ie.x,ie.y,ie.z+.12),w.intensity=.96*x,T.intensity=.246+.046*o,f.environmentIntensity=.146+.117*o;let ae=d===`desk`||d===`about`,oe;return t?(O.color.setRGB(.14,.32,1),oe=1):ae&&l?(O.color.setRGB(.14-.072*s+.86*c,.33+.64*s-.06*c,1-.31*s-.94*c),oe=(l===`play`?.84:1)+.235*E):e.beam===void 0?ae?(O.color.setRGB(.15+.4*s+.85*c,.79-.32*s-.41*c,1-.92*c),oe=.48):(O.color.setRGB(.14,.97,.77),oe=.33):(O.color.setHex(e.beam),oe=.72),O.intensity=(.504+.406*(1-o))*oe,se.copy(O.color).multiplyScalar((.061+.077*(1-o))*oe),Ee.material.color.copy(O.color),F.illuminate(e),ue.illuminate(a,o,n),{lampMoved:h,cup:te}}return{renderer:u,camera:p,scene:f,film:ce,journal:Se,cover:Te,computerSet:ue,monitor:pe,archive:be,recording:xe,coffee:ye,controller:I,lamp:N,optics:F,illuminate:H}}const $=e=>e*e*e*(10+e*(6*e-15)),Wr=590/an,Gr={x:.39,y:.215};function Kr(e,t){return e*t/(t+e*(1-t))}async function qr(e,t,n){let r=await Ur(e,t,n),{renderer:i,camera:a,scene:o,film:s,computerSet:c,monitor:f,archive:p,lamp:m,optics:h,controller:g}=r;await s.prepare();let _=0,v=0,y=0,x=0,S=0,C=1,w=!1,T,E=``,D=0,O=0,ee=0,k=``,ne=!1,re=0,A=-1,ie=1,j=1,ae=0,oe=0,se,ce,M,le=new b,ue=new u,de=0,fe=0,pe=new b,N=new b,me=new b,P=new d,he=(e,t,n,r)=>new d(t,n,r).applyMatrix4(e.matrixWorld);function ge(e,t,n,r){let i=Math.round(r),a=Math.round(i*n/t*e.matrixWorld.elements[5]);me.set(t/i,0,0,-t*.5,0,-n/a,0,n*.5,0,0,1,0,0,0,0,1),N.copy(le).multiply(e.matrixWorld).multiply(me);let o=N.elements,s=o[15];if(!(s<=.01)){for(let e=0;e<16;e++)o[e]=o[e]/s;return Math.hypot(o[3]*i,o[7]*a,o[1],o[4])<1e-10?{width:i,height:a,transform:`matrix(`+[o[0],0,0,o[5],o[12],o[13]].join(`,`)+`)`}:(o[10]=1,{width:i,height:a,transform:`matrix3d(`+o.join(`,`)+`)`})}}let _e=[...p.tapes].reverse().map(({layer:e,slot:t},n)=>({name:`tape`+n,layer:e,slot:t,original:e.position.z})),ve=[],ye=!1,be=0,xe=!1,Se=!1,Ce=!1,we=new d,Te=new d;function F(e,t,n,r,i,o=38){P.set(...n).applyMatrix4(t.matrixWorld);let s=v*a.projectionMatrix.elements[5]/(2*Math.max(.05,P.distanceTo(a.position)));P.applyMatrix4(pe);let c=(1+P.x)*_*.5,l=(1-P.y)*v*.5;if(P.z<1)return I(e,c,l,s*r,s*i,o)}function I(e,t,n,r,i,a=38){let o=Math.max(a,r),s=Math.max(a,i),c=Math.max(0,t-o/2),l=Math.min(_,t+o/2),u=Math.max(0,n-s/2),d=Math.min(v,n+s/2);if(l-c>=a-.5&&d-u>=a-.5){let t={name:e,x:(c+l)*.5,y:(u+d)*.5,width:l-c,height:d-u,rightEdge:l>_-38};return ve.push(t),t}}let Ee=new te;function De(e,t){Ee.makeEmpty();for(let e of t){N.multiplyMatrices(le,e.matrixWorld);let t=e.geometry.getAttribute(`position`);for(let e=0;e<t.count;e++)P.fromBufferAttribute(t,e),nr(P,N,a.near)&&Ee.expandByPoint(P)}if(Ee.isEmpty())return;let{min:n,max:r}=Ee;return I(e,(n.x+r.x)/2,(n.y+r.y)/2,r.x-n.x+4,r.y-n.y+4)}let Oe=new te;function L(e,t,n){if(ve.length=0,E===`about`){c.switchGroup.visible&&F(`off`,c.switchGroup,[0,0,.014],.136,.077);let{photo:e,bounds:t}=c.picture;if(e.visible&&(N.multiplyMatrices(le,e.matrixWorld),N.elements[15]>.05)){let{min:e,max:n}=Oe.copy(t).applyMatrix4(N),r=n.y-e.y,i=W.portrait?n.y-Math.max(38,r)/2:(e.y+n.y)/2;I(`badge`,(e.x+n.x)/2,i,n.x-e.x,r)}}if(E!==`desk`)return;let i=t&&De(`coffee`,r.coffee.ceramic),o=F(`power`,f.power,[0,0,0],.13,.1);if(e){let e=F(`lamp`,f.dimmer,[0,0,0],.095,.093),t=F(`prism`,f.selector,[0,0,0],.095,.093);if(t){let n=Math.round(e?.width??0),r=Math.round(t.width)/2,i=Math.round(o?.width??0)/2,a=o?o.x-i:_;t.x=Math.max(n+r,Math.min(t.x,a-r)),e&&(e.x=Math.min(e.x,t.x-r-n/2)),o&&(o.x=Math.max(o.x,t.x+r+i))}}else{De(`lamp`,m.housing);let e=F(`prism`,h.stand,[0,.101,0],.269,.226);if(i&&e){let t=e.x-e.width/2-(i.x+i.width/2),n=Math.max(0,5-t)/2;i.x-=n,e.x+=n}}if(p.camera.visible&&F(`camera`,p.cameraSeat,[-.033,.187,.182],.586,.33),r.journal.visible&&De(`manual`,r.cover),!ye){let e=g.project(le,a.near,_,v,n);e&&ve.push(e)}let s=ve.length;for(let{name:e,layer:t}of _e)F(e,t,[0,0,.2425],.683,.099,17);let l;for(let e=s;e<ve.length;e++){let t=ve[e],n=ve[e+1],r=l??Math.floor(t.y-t.height/2),i=Math.ceil(n?(t.y+n.y)/2:t.y+t.height/2);if(o&&r<o.y+o.height/2&&i>o.y-o.height/2){let e=Math.round(t.width),n=Math.ceil(o.x+Math.round(o.width)/2-(t.x-e/2));n>0&&(t.x+=n/2,t.width=e-n)}t.y=(r+i)/2,t.height=i-r,l=i}}let ke=0;function R({now:e,paused:t,hover:n,pushing:a,powerEntry:o,light:s},l){let u=Math.max(0,e-be)/1e3,d=Math.min(1,u*16);be=e;for(let{name:e,layer:r,original:i}of _e){let a=!t&&E===`desk`&&n===e,o=r.position.z;r.position.z+=(i+(a?.074:0)-o)*(t?1:d),r.position.z!==o&&r.updateMatrixWorld()}c.picture.flex(E===`about`&&n===`badge`,u,t);let m=xe&&l<149;c.press(a&&E===`about`||m)&&(i.shadowMap.needsUpdate=!0);let h=o&&Se&&E===`about`&&!t?l:1/0,g=a&&E===`desk`||h<90,_=h<265?1-$(Math.max(0,(h-65)/200)):0;f.updateSwitch(g,E===`desk`&&n===`power`,_)&&(i.shadowMap.needsUpdate=!0);let v=!t&&E===`desk`&&n===`manual`?.036:0;r.journal.rotation.z+=(v-r.journal.rotation.z)*(t?1:d),r.journal.position.y=.48*r.journal.rotation.z;let y=Math.min(u,.05)/.26;ke=t||!p.camera.visible?0:E===`desk`&&n===`camera`?Math.min(1,ke+y):Math.max(0,ke-y),p.focus($(ke),s)}let Ae=/* @__PURE__ */ new Map([[`coffee`,[r.coffee.cup,[0,.172,.143]]],[`lamp`,[m.head,[0,.124,.18]]],[`prism`,[h.stand,[0,.101,.024]]],[`manual`,[r.journal,[0,.105,0]]],[`remote`,[g.body,[0,.097,0]]]]),je,z=0,Me=0,B=0,V=0;function Ne(e,t,n,r,i){let{now:o,hover:s}=e;if(e.paused||i)return je=void 0,B=Me=V=0,0;(!r||s)&&(V=0);let c=o<V,l=c?`coffee`:s,u=r&&(!n||l!==`lamp`&&l!==`prism`)?Ae.get(l):void 0;u!==je&&(Me=B,z=o+(u&&!c?on.dwell:0),je=u);let d=o-z;if(d<=0)return B;let f=0;if(je){let[e,n]=je;e.localToWorld(P.set(...n)).applyMatrix4(a.matrixWorldInverse),f=Math.max(0,t+P.z)}let p=je?on.approach:on.release,m=$(Math.min(1,d/p));return B=Me+(f-Me)*m}let H,Pe,U,W,G;function Fe(e,t,n,i,a){if(e===`about`){let e=ye?Math.max(1.061,1.25/S)/Ue:W.eye.z,r=ye?.865:W.target.y,i=-.01+t*.09,a=.069-n*.05;return{eye:he(c.pc,i,r+a,e),center:he(c.pc,i,r+a,0),shift:new l(-i,a)}}if(e===`work`||e===`lab`){let{eye:e,target:r}=G;return{eye:new d(e.x+t*.043,e.y-n*.04,e.z),center:new d(r.x,r.y,r.z),shift:new l}}if(ye)return{eye:new d(-.075+t*.11,.944-n*.049,1.31/Ue),center:new d(0,.75,-.012),shift:new l};let o=$(Math.max(0,Math.min(1,(.9-S)/.3))),s=i*(i<0?1.164-.14*o:1.413),u=$(Math.max(0,i)),f=$(Math.max(0,-i));if(e===`desk`){let e=1-f-u;if(t>0&&U.right<1){let n=Kr(t,U.right);t+=(n*(1-a)-t)*e}if(n<0&&U.up<1){let t=-Kr(-n,U.up);n+=(t-n)*e}}let m=Math.max(0,Math.min(1,(620-v)/330)),h=Math.max(H.span,2.85+.8*m,1.78/S),g=Math.max(H.span,2.09,1.56/S),_=H.eye.z+(f*(h-H.span)+u*(g-H.span))/Ue,y=1-f*.55,b=new d(H.eye.x+t*Gr.x*y+s*.88-.19*u,H.eye.y-n*Gr.y*y,_),x=new d(H.target.x+s,H.target.y-.069*Math.abs(i),H.target.z);if(f>0&&(x.y+=f*(.7-x.y)),u>0){let e=r.journal.position.z,t=(b.y-.082)/(_-e)-.16,n=he(p.pack,0,0,.23).z;x.lerp(new d(x.x-.029,b.y-t*(_-n),n),u)}return{eye:b,center:x,shift:new l}}function Ie(){let e=At(Pe),t=new d().copy(H.eye),n=new d().copy(H.target);function r(r,i){return t.x=H.eye.x+r*Gr.x,t.y=H.eye.y-i*Gr.y,N.identity().lookAt(t,n,a.up).setPosition(t).invert(),P.set(...e).applyMatrix4(N),{right:_/2+v*P.x/(Ue*P.z),top:v/2+v*P.y/(Ue*P.z)}}let i=r(0,-1).right,o=r(1,-1).right,s=o>=5?1:i<=5?0:(i-5)/(i-o),c=r(s,0).top,l=r(s,-1).top;return{right:s,up:Math.min(1,Math.max(.2,(c-50)/(c-l),1-c/50))}}function K({width:e,height:t,backdropOnly:n}){_=e,v=t,S=_/v,w=!!n;let r=w?[...Object.values($e.desk),...Object.values($e.about)].find(e=>e.width===_&&e.height===v):void 0;[y,x]=r?.frame??[_,v];let s=r?et(y,x):void 0;H=s??Ge(_,v),Pe=kt(y/x),U=s?{right:1,up:1}:Ie(),a.zoom=s?.zoom??1,W=qe(y,x),G=Je(y,x),a.aspect=S,a.updateProjectionMatrix(),T=r?void 0:Math.min(1.75,Math.sqrt(258e4/(_*v))),C=W.stretch,c.size(W),i.shadowMap.needsUpdate=!0,o.updateMatrixWorld(),le.identity()}let q;function Le(e,t){if(e.opening){let t=e.opening,n=et(t.width,t.height);q={frame:t,city:kt(t.width/t.height),zoom:n.zoom,start:e.now,eye:new d().subVectors(n.eye,H.eye),aim:new d().subVectors(n.target,H.target)}}let n=q?e.now-q.start:0;return!q||e.paused||e.readingPoster||t&&!e.opening||n>=720?(q=void 0,0):1-$(Math.max(0,n/720))}function Re(e,t){if(!q)return Be.x||Be.y||y!==_||x!==v?a.setViewOffset(y,x,(y-_)/2+Be.x,(x-v)/2+Be.y,_,v):a.view?.enabled&&(a.aspect=S,a.clearViewOffset()),Pe;let{frame:n,eye:r,aim:i,zoom:o}=q;a.position.addScaledVector(r,t),e.addScaledVector(i,t);let s=n.width/n.height,c=v*(S+t*(s-S)),l=1+t*(o*n.w/(s*v)-1),u=1+t*(o*n.h/v-1),d=t*(n.x+(n.w-_)/2),f=t*(n.y+(n.h-v)/2);a.setViewOffset(c,v,c/2-(_/2+d-Be.x)/l,v/2-(v/2+f-Be.y)/u,_/l,v/u);let p=(1-t)/l;return{offset:q.city.offset+(Pe.offset-q.city.offset)*p,signScale:q.city.signScale+(Pe.signScale-q.city.signScale)*p}}let ze={eye:a.position,center:new d,shift:new l},J=ze.center,Be=new l,Ve=new l,Y={eye:new d,center:new d,shift:new l},{eye:He,center:Ke}=Y,Ye=new l,Xe=new b,Ze={fromClip:new b,bulb:new d},Z={distance:0,pull:0},Q;function Qe({eye:e,center:t,shift:n},r){let i=e.distanceTo(t)-X.z;r.copy(n).multiplyScalar(x*a.zoom/(i*Ue))}function tt(e,t,{eye:n,center:r,shift:i},a){let o=Se&&xe,s=o?1-e:e,c=$(Se?Math.max(0,(s-.095)/.905):e),l=Se?$(Math.min(1,s/.91)):c,u=Math.sin(Math.PI*c)*j,d=o?1-l:l;if(n.lerpVectors(se.eye,t.eye,o?1-c:c),r.lerpVectors(se.center,t.center,d),i.lerpVectors(se.shift,t.shift,d),Se){let e=Math.max(0,Math.min(1,(1.42-S)/.8));n.x+=u*.34*(1-e),n.y+=u*.15,n.z+=u*(1.94+e*1.85),r.x-=u*e*.65,r.y-=u*(.254+e*.27);let c=$(Math.min(1,s/.38))*(1-$(Math.min(1,Math.max(0,(s-.27)/(.28+.17*e)))))*j;n.y+=c*1.35,n.z+=c*(.7+e*.8);let l=(o?t:se).center.x-H.target.x;if(r.x-=c*(1+l*.4)*(.6+e*.8),a){let t=$(Math.min(1,s/Wr)),n=$(Math.min(1,Math.max(0,(s-.29)/(.22*(2-e)))));i.addScaledVector(a,-t*(1-n))}}else n.y+=u*.11,n.z+=u*.55}function nt(n){let{now:o,time:l,x:u,y:d,paused:h,page:y}=n,b=_!==n.width||v!==n.height||w!==!!n.backdropOnly;b&&K(n);let te=T===void 0?1:Math.min(T,n.ratio);(b||e.width!==Math.floor(_*te)||e.height!==Math.floor(v*te))&&i.setDrawingBufferSize(_,v,te);let me=ye;ye=n.zoom&&S>1.25&&v>520;let be=Le(n,b),F=Fe(y,u,d,n.pan,be);if(E!==y||b||h||me!==ye){let e=(E!==y||me!==ye)&&!b&&!h&&!n.readingPoster;k=e&&y===`desk`?E:``;let i=k===`work`&&Ce;ne=i&&A>=1,re=i&&!ne?Math.max(0,A):0,j=k===`work`||k===`lab`?ie:1;let a=e&&y===`work`?n.tape:-1,s=_e[a];Ce=!!s,s&&r.recording.start(s.slot,t.titles[a],a+1),xe=e&&E===`about`&&y!==`about`,E===`about`==(y===`about`)&&e||(O=e?D:Number(y===`about`),ee=o);let c=e&&(E===`desk`&&y===`about`||y===`desk`&&E===`about`);M=c&&Se&&ie<1?{progress:1-ie,end:se}:void 0,se=M?ce:{eye:Te.clone(),center:we.clone(),shift:ze.shift.clone()},Q=e&&!M&&Z.pull>0?{...Z}:void 0,Se=c,oe=e?E===y?685:Se?Math.max(420,an*(1-(M?.progress??0))):E===`about`||y===`about`?1120:775:0,ae=o+(Ce?1002.7900000000001:0),E=y}let I=oe?Math.min(1,Math.max(0,(o-ae)/oe)):1;if(M&&I<1){let e=1-$(I);F.eye.lerp(M.end.eye,e),F.center.lerp(M.end.center,e),F.shift.lerp(M.end.shift,e),I+=(1-I)*M.progress}ce=F,ie=I,A=Ce?(o-ae)/rn+.797:-1;let Ee=ne?1.065-(o-ae-355)/817:re-(o-ae)/817,De=ne||re>0?Ee:A;r.recording.seek(De,n.light),f.animate(l,De,Ce?n.tape:-1,ne&&Ee>=0,n.level,g.update(a,n));let Oe=e=>(E!==e||I<.11)&&(k!==e||j<.11||I>=.79*j);r.journal.visible=Oe(`work`),p.camera.visible=Oe(`lab`);let ke=Se&&I>0&&I<1,Ae=ke?Ve:void 0;if(Ae){tt(xe?.6609195402298851:Wr,F,Y);let{eye:e,center:t,shift:n}=Y,r=e.distanceTo(t)-X.z;N.identity().lookAt(e,t,a.up).setPosition(e).invert(),P.set(-.46*X.width,.5*X.height,0).applyMatrix4(c.screen.matrixWorld).applyMatrix4(N);let i=Math.min(.17,54/v);Ae.set(Math.max(0,n.x-(S*Ue*.5-P.x/P.z)*r),Math.max(0,n.y-((.5-i)*Ue+P.y/P.z)*r))}if(tt(I,F,ze,Ae),A>0&&A<1){let e=Math.sin(A*Math.PI);a.position.x+=e*.093,a.position.y+=e*.282,a.position.z-=e*.14,J.y-=e*.173}Te.copy(a.position),we.copy(J),Qe(ze,Be);let je=Re(J,be);a.lookAt(J),a.updateMatrixWorld(),pe.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),le.set(_/2,0,0,_/2,0,-v/2,0,v/2,0,0,0,0,0,0,0,1).multiply(pe);let z=E===`about`,Me=o-ee,B=M&&M.progress>.30000000000000004?Me/250:(Me-390)/390,H=Math.max(0,Math.min(1,z?B:Me/310));D=O+(Number(z)-O)*$(H);let Pe=ne&&Ee>.71||A>=.782&&A<1.2;R(n,Me),Z.distance=a.position.distanceTo(J),Z.opening=q&&{weight:be,scale:q.frame.h/v,sourceHeight:q.frame.height,displayHeight:v*n.ratio};let{lampMoved:U,cup:Ie}=r.illuminate(n,Pe,D,Z.distance,je);Ie&&(V=o+on.tapHold),(U||b||h)&&(de=0),(l>=de||Math.abs(n.light-fe)>.04)&&ue.setFromProjectionMatrix(pe).intersectsObject(c.surface)&&(s.reflect(c.mirror,c.surface),de=l+.125,fe=n.light);let Ge=Math.min(1,Math.max(0,1-Te.distanceTo(he(c.pc,0,.157+C*.585,W.span/Ue))*.8));Z.pull=0;let{panFrom:qe}=n,Je=I===1&&!b&&qe!==void 0&&qe!==n.pan;if(ke||Je){if(Je){let e=Fe(E,u,d,qe,be);He.copy(e.eye),Ke.copy(e.center),Y.shift.copy(e.shift),Ze.bulb.z=0}else{let e=4.25*(1-(M?.progress??0))/oe;tt(Math.max(0,I-e),F,Y,Ae)}Qe(Y,Ye),q&&(He.sub(Te).add(a.position),Ke.sub(we).add(J)),Xe.copy(a.projectionMatrix),Xe.elements[8]+=2*(Ye.x-Be.x)/_,Xe.elements[9]-=2*(Ye.y-Be.y)/v,Ze.fromClip.identity().lookAt(He,Ke,a.up).setPosition(He).invert().premultiply(Xe).multiply(a.matrixWorld).multiply(a.projectionMatrixInverse)}if(ke){let e=xe?1-I:I,t=$(Math.max(0,Math.min(1,(e-.39)/.22))),r=Ke.setFromMatrixPosition(m.head.matrixWorld).lerp(He.setFromMatrixPosition(c.screen.matrixWorld),t).applyMatrix4(a.matrixWorldInverse);Z.pull=Math.sin(e*Math.PI)**2,Z.distance+=(-r.z-Z.distance)*Z.pull;let i=Ze.bulb.set(0,-.008,0).applyMatrix4(m.head.matrixWorld).project(a),o=1-Math.max(Math.abs(i.x),Math.abs(i.y)),s=Math.min(1,Math.max(0,o*6));i.set(.5+i.x*.5,.5+i.y*.5,n.light*Z.pull*$(s))}if(Q&&I<1/3){let e=1-$(I*3);Z.pull+=(Q.pull-Z.pull)*e,Z.distance+=(Q.distance-Z.distance)*e}let $e=(S<=1.4||ye||v<612)&&n.pan>-.42,et=E===`desk`&&I===1&&!q&&!ye&&n.entry!==`play`&&qe===void 0&&Number.isInteger(n.pan);s.draw(l,Z,Ge,w?x:void 0,ke||Je?Ze:void 0,Ne(n,Z.distance,$e,et,b));let nt=xe&&I<.7,rt=E===`about`&&I>.76||nt&&I<.24?void 0:ge(f.screen,We.width,We.height,G.pixels),it=E===`about`||nt?ge(c.screen,X.width,X.height,W.pixels):void 0,at;return Pe&&(at=ne?`eject`:A<1?`load`:`play`),L($e,I===1&&!h,n.pan),{cup:Ie,glass:rt,terminal:it,startupMs:z&&Se&&!M&&I<1?Me:void 0,regions:ve,knobs:$e,departing:nt,inserting:Ce&&A<.782,transport:at}}return{draw:nt,dispose(){s.dispose(),i.dispose()}}}const Jr=new OffscreenCanvas(1,1);let Yr;function Xr(e,t=[]){self.postMessage(e,{transfer:t})}Jr.addEventListener(`webglcontextlost`,()=>Xr({error:`三维绘制上下文已丢失`})),self.onmessage=async e=>{try{let t=e.data;if(`assets`in t)Yr=await qr(Jr,t.assets,e=>Xr({step:e})),Xr({ready:!0});else{let e=Yr.draw(t.view),n=Jr.transferToImageBitmap();Xr({bitmap:n,layout:e},[n])}}catch(e){Xr({error:e instanceof Error?e.message:String(e)})}};