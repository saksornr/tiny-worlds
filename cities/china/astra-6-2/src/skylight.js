// A top-down height field lets eaves, trees and nearby buildings soften the
// skylight on one another. It is generated from the finished meshes at startup.
import {T} from './model.js';
export function bakeSkylight(root){
  const w=256,h=192,grid=new Uint8Array(w*h);
  for(const mesh of root.children){
    const geo=mesh.geometry,pos=geo.attributes.position.array,indices=geo.index.array;
    const px=[],py=[],pz=[];
    for(let i=0;i<pos.length;i+=3){
      px.push((pos[i]+16)*8);py.push((pos[i+1]+1.5)*13.5);pz.push((pos[i+2]+12)*8);
    }
    for(let j=0;j<indices.length;j+=3){
      const a=indices[j],b=indices[j+1],c=indices[j+2],ax=px[a],az=pz[a],bx=px[b],bz=pz[b],cx=px[c],cz=pz[c];
      const det=(bx-ax)*(cz-az)-(cx-ax)*(bz-az);if(Math.abs(det)<.0001)continue;
      const minX=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)),maxX=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)-.5));
      const minZ=Math.max(0,Math.ceil(Math.min(az,bz,cz)-.5)),maxZ=Math.min(h-1,Math.floor(Math.max(az,bz,cz)-.5));
      for(let z=minZ;z<=maxZ;z++)for(let x=minX;x<=maxX;x++){
        const dx=x+.5-ax,dz=z+.5-az,u=(dx*(cz-az)-dz*(cx-ax))/det,v=((bx-ax)*dz-(bz-az)*dx)/det;
        if(u<0||v<0||u+v>1)continue;
        const y=Math.round(py[a]+u*(py[b]-py[a])+v*(py[c]-py[a]));
        if(y>grid[z*w+x])grid[z*w+x]=y;
      }
    }
  }
  const tex=new T.DataTexture(grid,w,h,T.RedFormat);tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  const materials=new Set(root.children.map(m=>m.material));
  for(const material of materials){
    material.onBeforeCompile=shader=>{
      shader.uniforms.atlasHeight={value:tex};
      shader.vertexShader='varying vec3 atlasPos; varying vec3 atlasNorm;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        atlasPos=(modelMatrix*vec4(transformed,1.)).xyz;
        atlasNorm=normalize(mat3(modelMatrix)*objectNormal);
      `);
      shader.fragmentShader=`
        uniform sampler2D atlasHeight;
        varying vec3 atlasPos; varying vec3 atlasNorm;
        float skyline(vec3 p,vec3 n,vec2 off) {
          float h=texture2D(atlasHeight,(p.xz+off+vec2(16.,12.))/vec2(32.,24.)).r*(255./13.5)-1.5;
          float dy=h-p.y;
          return smoothstep(-.09,.6,dy)*clamp(dot(vec3(off.x,dy,off.y),n)/(length(off)+.22),0.,1.);
        }
      `+shader.fragmentShader.replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        vec3 sn=normalize(atlasNorm);vec3 sp=atlasPos+sn*.10;
        float cover=skyline(sp,sn,vec2(.48,.12))+skyline(sp,sn,vec2(-.48,-.12))+
          skyline(sp,sn,vec2(-.12,.48))+skyline(sp,sn,vec2(.12,-.48))+
          skyline(sp,sn,vec2(.79,.74))+skyline(sp,sn,vec2(-.79,-.74))+
          skyline(sp,sn,vec2(-.74,.79))+skyline(sp,sn,vec2(.74,-.79))+
          skyline(sp,sn,vec2(1.78,.35))+skyline(sp,sn,vec2(-1.78,-.35))+
          skyline(sp,sn,vec2(.35,-1.78))+skyline(sp,sn,vec2(-.35,1.78));
        cover/=12.;
        reflectedLight.indirectDiffuse*=1.-cover*.73;
        reflectedLight.directDiffuse*=1.-cover*.25;
      `);
    };
    material.needsUpdate=true;
  }
  return tex;
}
