import * as THREE from 'three';

// An individual twig is rendered once and reused across the instanced crowns.
// Differently illuminated upper/lower leaf halves keep the silhouette at small mip levels.
export function branchTexture(seed:number, feathery:boolean){
  const c=document.createElement('canvas');
  c.width=c.height=768;
  const ctx=c.getContext('2d')!;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const shoots:number[][]=[];
  function branch(x:number,y:number,a:number,len:number,depth:number){
    const dx=Math.sin(a)*len,dy=-Math.cos(a)*len;
    ctx.lineWidth=.9+depth*1.35;
    ctx.strokeStyle=depth>1?'#4a3c29':'#685633';
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.36,y+dy*.61,x+dx,y+dy);ctx.stroke();
    if(!depth){shoots.push([x,y,dx,dy,a]);return}
    for(let i=-1;i<=1;i++){
      const f=i===0?1:.45+.46*rand();
      branch(x+dx*f,y+dy*f,a+i*(.45+rand()*.71)+(rand()-.5)*.48,len*(.54+.22*rand()),depth-1);
    }
  }
  for(let j=-1;j<=1;j++)branch(385,750,j*.52,215-25*Math.abs(j),4);
  for(const [x,y,dx,dy,a] of shoots){
    const v=rand()*18+Math.max(0,1-y/660)*12;
    for(let j=0;j<12;j++){
      const t=j/11;
      const L=(feathery?14:18)+rand()*19;
      const W=L*(feathery?.12:.23)*(.6+rand()*.9);
      const hue=(feathery?80:74)+rand()*25;
      const lit=16+v+rand()*10;
      ctx.save();ctx.translate(x+dx*t,y+dy*t);
      ctx.rotate(a+(j%2===0?-1:1)*(.28+rand()*1.22));
      for(const sign of [-1,1]){
        ctx.fillStyle='hsl('+hue+', '+(28+rand()*21)+'%,'+(lit+sign*4)+'%)';
        ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(sign*W,-L*.17,sign*W,-L*.64,0,-L);ctx.fill();
      }
      ctx.restore();
    }
  }
  const texture=new THREE.CanvasTexture(c);
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  return texture;
}

// Thin leaves scatter some backlight even on the shaded side.
export function leafLight(shader:THREE.WebGLProgramParametersWithUniforms){
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    #if NUM_DIR_LIGHTS > 0
      float edgeLight = pow(max(0., dot(normalize(vViewPosition),-directionalLights[0].direction)),3.);
      outgoingLight += diffuseColor.rgb*directionalLights[0].color*(.065+.24*edgeLight);
    #endif
    #include <opaque_fragment>
  `);
}
