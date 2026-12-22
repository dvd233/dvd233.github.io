function e(e,t){let n=Math.abs(e),r=(e,t)=>Math.exp(-(((n-e)/t)**2)),i=(e,n)=>Math.exp(-(((t-e)/n)**2)),a=3.7*r(12.5,6.5)*i(29,6.3)+3.65*r(7.4,3.6)*i(17.5,4.5),o=.72*Math.sin(e*.92+t*.38)+.4*Math.cos(t*1.38-e*1.46)+.25*Math.sin(e*2.72-t);return(a*1.29+Math.min(a,1.2)*o)*Math.min(n/3,1)}async function t(e,t,n){let r=e.createProgram();if(!r)throw Error(`无法创建 WebGL 绘制程序`);let i=e.getExtension(`KHR_parallel_shader_compile`);for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(!t)throw Error(`无法创建着色器`);e.shaderSource(t,a),e.compileShader(t),e.attachShader(r,t),e.deleteShader(t)}for(e.linkProgram(r);i&&!e.isContextLost()&&!e.getProgramParameter(r,i.COMPLETION_STATUS_KHR);)await new Promise(e=>setTimeout(e,16));if(!e.getProgramParameter(r,e.LINK_STATUS)){let t=[e.getProgramInfoLog(r),...(e.getAttachedShaders(r)??[]).map(t=>e.getShaderInfoLog(t))].filter(Boolean).join(`
`);throw e.deleteProgram(r),Error(t||`着色器链接失败`)}return e.useProgram(r),r}async function n(n,r){let i=await t(n,`#version 300 es
  layout(location=0) in vec3 position;
  uniform float time;
  uniform float offset;
  uniform vec2 palette;
  out vec2 lattice;
  out float distanceZ;
  out float height;
  void main(){
    vec3 p = position;
    p.y += .072 * p.y * sin(p.x * .78 - time * .75 + p.z * .43);
    p.y *= 1.+palette.x*.14*sin(1.4*p.x+p.z*.53)-palette.y*.26;
    lattice = vec2(p.x / .81, -p.z);
    distanceZ = -p.z;
    height = p.y;
    // 与静态山脊相同的 4:3 透视，焦距是画布高度，近远面为 0.1 和 52。
    const float nearZ=.1, farZ=52.;
    float clipZ=((farZ+nearZ)*distanceZ-2.*farZ*nearZ)/(farZ-nearZ);
    gl_Position=vec4(1.5*(p.x-offset),2.*(p.y-2.8),clipZ,distanceZ);
  }
`,`#version 300 es
  precision highp float;
  in vec2 lattice;
  in float distanceZ;
  in float height;
  uniform float time;
  uniform vec2 palette;
  out vec4 color;
  void main() {
    vec2 coord = lattice + vec2(0.,time * .58);
    vec2 diff = abs(fract(coord - .5) - .5) / max(fwidth(coord), vec2(.0001));
    float width = min(diff.x,diff.y);
    float line = 1. - smoothstep(.17,1.05,width);
    float glow = exp(-width*.53);
    float light = .78+.22*cos(.56*distanceZ+time*1.63);
    float peak = clamp(height/6.,0.,1.);
    vec3 weights=vec3(1.-palette.x-palette.y,palette);
    vec3 valley=mat3(.035,.66,.72,.35,.35,.96,.89,.43,.035)*weights;
    vec3 crest=mat3(.56,1.,.83,.63,.92,1.,1.,.91,.54)*weights;
    vec3 glint=mat3(1.,.33,.22,.93,.28,.94,1.,.61,.08)*weights;
    vec3 stroke=mix(valley,crest,peak);
    vec3 dark=vec3(.006,.04,.073)+stroke*(.045+peak*.14);
    float fog=smoothstep(22.,46.,distanceZ);
    float sunset=exp(-abs(lattice.x)*.52)*smoothstep(9.,34.,distanceZ);
    float reflection=sin(lattice.y*3.4+time*3.3)*.13+.7;
    vec3 base=mix(dark,glint,.85*sunset*reflection);
    vec3 beam=mix(stroke,glint,sunset*.85);
    color=vec4(mix(base,beam,light*line*(1.-.52*fog))+beam*glow*.155,1.);
  }
`);n.enable(n.DEPTH_TEST);let a=new Float32Array(36225),o=new Uint16Array(71040);for(let t=0;t<=74;t++){let n=44-t*.5;for(let r=0;r<=160;r++){let i=(r-80)*.405,s=t*161+r;if(a.set([i,e(i,n),-n],s*3),r<160&&t<74){let e=s+160+1;o.set([s,e,s+1,e,e+1,s+1],(t*160+r)*6)}}}n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,a,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,0,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ELEMENT_ARRAY_BUFFER,o,n.STATIC_DRAW);let s=n.getUniformLocation(i,`time`),c=n.getUniformLocation(i,`offset`),l=n.getUniformLocation(i,`palette`),u=document.querySelector(`.wireframe`);r.addEventListener(`webglcontextlost`,()=>{r.hidden=!0,u.hidden=!1});function d(){n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.drawElements(n.TRIANGLES,o.length,n.UNSIGNED_SHORT,0),r.hidden&&=(u.hidden=!0,!1)}return(e,t,r,i)=>{n.isContextLost()||(n.uniform1f(s,e),n.uniform1f(c,t*1.24),n.uniform2f(l,r,i),d())}}export{n as createTerrain};