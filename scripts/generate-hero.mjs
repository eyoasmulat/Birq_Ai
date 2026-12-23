import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'

const W = 3200, H = 1400
const pixels = new Uint8Array(W * H * 3)
const depth = new Float32Array(W * H).fill(-Infinity)
const clamp = (x, a=0, b=255) => Math.max(a, Math.min(b, x))
const norm = v => { const n = Math.hypot(...v) || 1; return v.map(x=>x/n) }
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const view = norm([.66,.51,.78])
const right = norm(cross([0,1,0],view))
const up = cross(view,right)
const light = norm([-.7,1,.8]), rim = norm([.9,.55,-.7])
const half = norm(light.map((v,i)=>v+view[i]))
const halfR = norm(rim.map((v,i)=>v+view[i]))
const scale = 183
const ox = W*.755, oy = H*.715

// A soft, full-bleed backdrop with a cool light source and a muted rose glow.
for (let y=0; y<H; y++) for (let x=0; x<W; x++) {
  const u=x/W, v=y/H
  const glow = (cx,cy,rx,ry) => Math.exp(-(((u-cx)/rx)**2+((v-cy)/ry)**2)*2)
  const a=glow(.86,.08,.31,.65), b=glow(.97,.76,.29,.53)
  const c=glow(.48,.95,.38,.32), d=glow(.61,.19,.25,.43)
  const e=glow(.76,.92,.26,.14)
  const f=glow(.91,.48,.23,.48), g=glow(.75,.94,.18,.10)
  const grain=(((x*73856093 ^ y*19349663) >>> 0)%101/100-.5)*1.3
  const i=(y*W+x)*3
  pixels[i]=clamp(17+82*a+47*b+19*c+17*d+20*e+12*f+12*g+grain)
  pixels[i+1]=clamp(30+91*a+52*b+35*c+24*d+11*e+26*f+22*g+grain)
  pixels[i+2]=clamp(64+93*a+67*b+42*c+31*d+17*e+34*f+36*g+grain)
}
const materials = {
  blue: [37,83,165], deep: [22,43,95], edge: [85,141,215],
  chrome: [119,151,202], pink: [203,153,190], glass: [47,103,186],
  window: [118,169,231], dark: [27,49,103], glow: [162,193,239]
}
function shade(n, material, emissive=0) {
  const base=materials[material]
  const diffuse=Math.max(0,dot(n,light))
  const back=Math.max(0,dot(n,rim))
  const spec=Math.pow(Math.max(0,dot(n,half)),32)*.78
  const spec2=Math.pow(Math.max(0,dot(n,halfR)),55)*.8
  const fres=Math.pow(1-Math.abs(dot(n,view)),3)*.2
  const f=.45+.52*diffuse+.18*back+emissive
  return base.map((v,i)=>clamp(v*f + spec*[154,182,235][i] + spec2*[145,157,218][i] + fres*[57,75,120][i]))
}
function vertex(p,n,mat,em=0) {
  return { x:ox+dot(p,right)*scale, y:oy-dot(p,up)*scale,
    z:dot(p,view), c:shade(norm(n),mat,em).map((v,i)=>clamp(v*(.94+.08*Math.sin(p[0]*3+p[2]*2+p[1]*.7)) + [11,17,29][i]*Math.pow(Math.max(0,Math.cos(p[0]*5+p[2]*4-p[1]*.65)),12))) }
}
function tri(a,b,c) {
  const area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)
  if(Math.abs(area)<.001) return
  const x0=clamp(Math.floor(Math.min(a.x,b.x,c.x)),0,W-1), x1=clamp(Math.ceil(Math.max(a.x,b.x,c.x)),0,W-1)
  const y0=clamp(Math.floor(Math.min(a.y,b.y,c.y)),0,H-1), y1=clamp(Math.ceil(Math.max(a.y,b.y,c.y)),0,H-1)
  for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) {
    const u=((b.x-x-.5)*(c.y-y-.5)-(b.y-y-.5)*(c.x-x-.5))/area
    const v=((c.x-x-.5)*(a.y-y-.5)-(c.y-y-.5)*(a.x-x-.5))/area
    const w=1-u-v
    if(u<0||v<0||w<0) continue
    const z=u*a.z+v*b.z+w*c.z, k=y*W+x
    if(z<depth[k]) continue
    depth[k]=z
    for(let j=0;j<3;j++) pixels[k*3+j]=clamp(u*a.c[j]+v*b.c[j]+w*c.c[j])
  }
}
function quad(a,b,c,d) { tri(a,b,c); tri(a,c,d) }
function face(points,n,mat,em=0) {
  const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
  const nx=length(points[0],points[1])>.4?8:1, ny=length(points[0],points[3])>.6?6:1
  const at=(u,v)=>points[0].map((_,i)=>(1-v)*((1-u)*points[0][i]+u*points[1][i])+v*((1-u)*points[3][i]+u*points[2][i]))
  for(let y=0;y<ny;y++) for(let x=0;x<nx;x++) {
    const u=x/nx, v=y/ny, U=(x+1)/nx, V=(y+1)/ny
    quad(...[at(u,v),at(U,v),at(U,V),at(u,V)].map(p=>vertex(p,n,mat,em)))
  }
}
function box(x,y,z,w,h,d,mat) {
  const X=x-w/2, R=x+w/2, Z=z-d/2, F=z+d/2, T=y+h
  face([[X,y,F],[R,y,F],[R,T,F],[X,T,F]],[0,0,1],mat)
  face([[R,y,Z],[R,y,F],[R,T,F],[R,T,Z]],[1,0,0],mat)
  face([[X,y,Z],[X,y,F],[X,T,F],[X,T,Z]],[-1,0,0],mat)
  face([[X,y,Z],[R,y,Z],[R,T,Z],[X,T,Z]],[0,0,-1],mat)
  face([[X,T,Z],[R,T,Z],[R,T,F],[X,T,F]],[0,1,0],mat)
}
function lathe(x,y,z,profile,mat,segments=80) {
  for(let j=0;j<profile.length-1;j++) {
    const [r0,h0]=profile[j], [r1,h1]=profile[j+1]
    const dr=r1-r0, dh=h1-h0
    const make=(r,h,t)=>vertex([x+r*Math.cos(t),y+h,z+r*Math.sin(t)],
      [dh*Math.cos(t),-dr,dh*Math.sin(t)],mat)
    for(let k=0;k<segments;k++) {
      const t=k/segments*2*Math.PI, s=(k+1)/segments*2*Math.PI
      quad(make(r0,h0,t),make(r0,h0,s),make(r1,h1,s),make(r1,h1,t))
    }
  }
}
function cylinder(x,y,z,r,h,mat) {
  lathe(x,y,z,[[0,0],[r*.97,0],[r,.035],[r,h-.035],[r*.97,h],[0,h]],mat,64)
}
function ring(r,y,h,mat) {
  lathe(0,y,0,[[r-.08,0],[r,0],[r+.03,.025],[r+.03,h-.025],[r,h],[r-.08,h]],mat,128)
}
function sphere(x,y,z,r,mat) {
  const make=(a,b)=> {
    const n=[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)]
    return vertex([x+r*n[0],y+r*n[1],z+r*n[2]],n,mat)
  }
  for(let i=0;i<12;i++) for(let j=0;j<24;j++) {
    const a=j/24*Math.PI*2, b=(j+1)/24*Math.PI*2
    const c=-Math.PI/2+i/12*Math.PI, d=-Math.PI/2+(i+1)/12*Math.PI
    quad(make(a,c),make(b,c),make(b,d),make(a,d))
  }
}

// Machined circular platform, inset light bands and raised central deck.
lathe(0,0,0,[[0,0],[3.38,0],[3.5,.08],[3.5,.21],[3.43,.28],[0,.28]],'deep',144)
ring(3.48,.12,.065,'edge')
lathe(0,.28,0,[[0,0],[3.24,0],[3.32,.06],[3.32,.22],[3.24,.28],[0,.28]],'chrome',144)
ring(3.29,.36,.06,'blue')
lathe(0,.56,0,[[0,0],[2.94,0],[3.01,.06],[3.01,.15],[2.94,.2],[0,.2]],'blue',144)
ring(2.98,.62,.055,'edge')
ring(2.64,.765,.045,'chrome')
for(let i=0;i<42;i++) {
  const a=i/42*Math.PI*2
  cylinder(Math.cos(a)*2.78,.763,Math.sin(a)*2.78,.026,.025,i%5===0?'pink':'glow')
}

// A collection of faceted towers and glass office buildings.
function office(x,z,w,d,h,mat) {
  const y=.79
  box(x,y,z,w,h,d,mat)
  box(x,y+h,z,w*1.04,.07,d*1.04,'chrome')
  for(let i=1;i<Math.floor(h/.19);i++) {
    const yy=y+i*.19
    face([[x-w*.45,yy,z+d/2+.006],[x+w*.45,yy,z+d/2+.006],
      [x+w*.45,yy+.025,z+d/2+.006],[x-w*.45,yy+.025,z+d/2+.006]],[0,0,1],'window',.12)
    face([[x+w/2+.006,yy,z-d*.45],[x+w/2+.006,yy,z+d*.45],
      [x+w/2+.006,yy+.025,z+d*.45],[x+w/2+.006,yy+.025,z-d*.45]],[1,0,0],'edge',.08)
  }
  for(let i=-1;i<=1;i++) box(x+i*w*.27,y,z+d/2+.009,.016,h,.012,'edge')
}
office(-1.35,-.9,.7,.72,2.95,'blue')
office(-.45,-1.5,.63,.68,3.75,'glass')
office(1.42,-.82,.72,.76,2.65,'deep')
office(1.65,.27,.63,.65,1.65,'blue')
office(-1.8,.32,.54,.58,1.55,'glass')
office(-.78,.8,.72,.63,1.95,'blue')
office(.65,1.2,.65,.62,1.18,'glass')
office(-.05,1.72,.49,.49,.8,'edge')
cylinder(-.7,.79,-.1,.37,3.47,'glass')
for(let i=0;i<5;i++) cylinder(-.7,4.12+i*.085,-.1,.385,.035,'chrome')
cylinder(1.9,.79,-.15,.27,2.28,'blue')
for(let i=0;i<4;i++) cylinder(1.9,3.0+i*.09,-.15,.285,.035,'chrome')
// Main tapered tower with a sculpted crown and vertical glazing.
const tx=.46, tz=-.55, by=.79, tw=.91, td=.86, th=4.0
box(tx,by,tz,tw,th,td,'glass')
for(let i=-3;i<=3;i++) {
  box(tx+i*.115,by,tz+td/2+.012,.018,th,.018,'edge')
  box(tx+tw/2+.012,by,tz+i*.11,.018,th,.018,'blue')
}
const y=by+th
const low=[[-tw/2,-td/2],[tw/2,-td/2],[tw/2,td/2],[-tw/2,td/2]]
const top=[tx-.12,y+.76,tz-.05]
for(let i=0;i<4;i++) {
  const a=low[i], b=low[(i+1)%4]
  const p=[tx+a[0],y,tz+a[1]], q=[tx+b[0],y,tz+b[1]]
  const n=norm(cross(q.map((v,j)=>v-p[j]),top.map((v,j)=>v-p[j])))
  tri(vertex(p,n,'edge'),vertex(q,n,'blue'),vertex(top,n,'edge'))
}
// Floating metallic accents in the distant air.
for(const [x,yy,z,r] of [[-2.9,3.3,-1.1,.17],[2.5,4.5,-1.8,.21],[-2.5,4.9,-2.5,.1]]) {
  sphere(x,yy,z,r*1.25,'chrome')
  sphere(x-r*1.15,yy-r*.3,z,r*.8,'chrome')
  sphere(x+r*1.25,yy-r*.25,z,r*.85,'chrome')
  sphere(x+r*.35,yy+r*.7,z-r*.3,r*.8,'chrome')
}

// Downsample to a compact, antialiased PNG.
const w=W/2, h=H/2, stride=w*3+1
const raw=Buffer.alloc(stride*h)
for(let y=0;y<h;y++) for(let x=0;x<w;x++) for(let c=0;c<3;c++) {
  const a=((y*2)*W+x*2)*3+c
  raw[y*stride+1+x*3+c]=(pixels[a]+pixels[a+3]+pixels[a+W*3]+pixels[a+W*3+3])/4
}
const table=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0})
function crc(buf) { let c=0xffffffff; for(const v of buf)c=table[(c^v)&255]^(c>>>8); return (c^0xffffffff)>>>0 }
function chunk(type,data) {
  const name=Buffer.from(type), len=Buffer.alloc(4), sum=Buffer.alloc(4)
  len.writeUInt32BE(data.length); sum.writeUInt32BE(crc(Buffer.concat([name,data])))
  return Buffer.concat([len,name,data,sum])
}
const ihdr=Buffer.alloc(13); ihdr.writeUInt32BE(w,0); ihdr.writeUInt32BE(h,4); ihdr[8]=8; ihdr[9]=2
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))])
writeFileSync('public/ait-city-hero.png',png)
console.log('Created public/ait-city-hero.png ('+Math.round(png.length/1024)+' KB)')

