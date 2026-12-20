// Run with Node and @napi-rs/canvas installed. The profile itself needs no runtime.
const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas')
const fs=require('node:fs')
const glyphs={
 S:[15,16,16,14,1,1,30], H:[17,17,17,31,17,17,17],
 O:[14,17,17,17,17,17,14], B:[30,17,17,30,17,17,30],
 I:[31,4,4,4,4,4,31], T:[31,4,4,4,4,4,4],
 M:[17,27,21,21,17,17,17], C:[15,16,16,16,16,16,15]
}
let seed=123
function random(){seed=seed*16807%2147483647;return seed/2147483647}
async function render(){
 const src=createCanvas(160,160).getContext('2d')
 src.imageSmoothingQuality='high'
 src.scale(160/370,160/370)
 src.translate(-51,-34)
 // Trace the silhouette in the original 460px GitHub photo.
 src.clip(new Path2D('M40 349 L157 287 182 257 180 222 Q162 235 154 196 Q150 165 170 178 L165 148 155 145 149 111 191 76 Q210 60 267 72 Q305 80 321 129 L306 179 Q328 164 323 198 Q314 232 295 224 L287 253 287 272 307 304 415 360 415 430 40 430Z'))
 src.drawImage(await loadImage('portrait.png'),0,0)
 const data=src.getImageData(0,0,160,160).data
 const layers=Array.from({length:14},()=>createCanvas(960,960).getContext('2d'))
 const light=i=>.213*data[i]+.715*data[i+1]+.072*data[i+2]
 for(let y=1;y<159;y++)for(let x=1;x<159;x++){
   const i=(160*y+x)*4
   if(!data[i+3])continue
   const l=light(i), avg=(light(i-4)+light(i+4)+light(i-640)+light(i+640))/4
   const shirt=y>109 && (x<58 || x>101 || y>146)
   const g=Math.round(Math.min(249,Math.max(6,l*1.08-8+(l-avg)*1.45))*(shirt?.62:1)*data[i+3]/255)
   const ctx=layers[Math.floor(random()*layers.length)]
   ctx.fillStyle='rgb('+Math.round(g*.035)+','+g+','+Math.round(g*.32)+')'
   ctx.fillRect(x*6,y*6,5,5)
 }
 const pixels=layers.map((ctx,i)=>`<g class="in" style="--d:${i*.094}s"><image width="480" height="480" class="pulse" style="animation-delay:-${i*.47}s" href="${ctx.canvas.toDataURL()}"/></g>`).join('')
 const name=[...'SHOBITHMC'].map((letter,i)=>{
   let path=''
   glyphs[letter].forEach((row,y)=>{for(let x=0;x<5;x++)if(row&(16>>x))path+='M'+x*14+' '+y*14+'h13v13h-13Z'})
   return `<path class="in" style="--d:${.4+i*.12}s" transform="translate(${(i%7)*84} ${i<7?66:180})" d="${path}"/>`
 }).join('')
 for(const mobile of [false,true]){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${mobile?'640 970':'1160 540'}">
<title>Shobith MC — Aspiring Software Developer</title>
<style>
@keyframes light{from{opacity:0}to{opacity:1}}
@keyframes pulse{0%,100%{opacity:1}45%{opacity:.91}48%{opacity:.98}51%{opacity:.94}}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes scan{from{transform:translateY(-50px)}to{transform:translateY(540px)}}
@keyframes meter{0%,100%{opacity:.48}50%{opacity:1}}
@media (prefers-reduced-motion:no-preference){
.in{animation:light .38s steps(6) var(--d) backwards}
.pulse{animation:pulse 3.4s infinite}
.arc{transform-origin:240px 240px;animation:turn 7s linear infinite}
.scan{animation:scan 5s linear infinite}
.bar{animation:meter 3s infinite}
}
</style>
<defs>
<pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12V0H12" stroke="#08662b" stroke-width="1.1" fill="none"/></pattern>
<radialGradient id="a"><stop stop-color="#00451a"/><stop offset="1" stop-color="#000502"/></radialGradient>
<clipPath id="disc"><circle cx="240" cy="240" r="224"/></clipPath>
<filter id="halo"><feGaussianBlur stdDeviation="4"/></filter>
<linearGradient id="beam" x2="0" y2="1"><stop stop-color="#39ff87" stop-opacity="0"/><stop offset="1" stop-color="#39ff87" stop-opacity=".13"/></linearGradient>
</defs>
<rect width="100%" height="100%" fill="#000402"/>
<g transform="translate(${mobile?'80 14':'24 30'})">
<rect x="24" y="36" width="432" height="408" fill="url(#a)"/>
<rect x="24" y="36" width="432" height="408" fill="url(#grid)" stroke="#087731"/>
<g clip-path="url(#disc)">${pixels}<rect class="scan" width="480" height="38" fill="url(#beam)"/></g>
<g fill="none" stroke="#00ed57"><circle cx="240" cy="240" r="224" filter="url(#halo)" stroke-width="4" opacity=".45"/><circle cx="240" cy="240" r="224" stroke-width="1.5"/><circle class="arc" cx="240" cy="240" r="224" stroke="#98ffb5" stroke-width="2" stroke-dasharray="86 1322"/></g>
</g>
<g transform="translate(${mobile?'34 506':'544 54'})" fill="#12fc62" font-family="Consolas,monospace" font-weight="bold">
<text y="28" font-size="26" letter-spacing="2">IDENTITY // ONLINE</text>
<g id="name">${name}</g><use href="#name" filter="url(#halo)" opacity=".24"/>
<path d="M0 305H574" stroke="#06dd52" stroke-width="2"/>
<text y="349" font-size="30" letter-spacing="1">ASPIRING SOFTWARE DEVELOPER</text>
<text y="388" fill="#61ce89" font-size="25" letter-spacing="1">CSE STUDENT // AI &amp; FULL STACK</text>
${Array.from({length:25},(_,i)=>`<rect class="bar" style="animation-delay:-${(25-i)*.12}s" x="${i*23.3}" y="424" width="15" height="7"/>`).join('')}
</g></svg>`
 fs.writeFileSync(mobile?'identity-mobile.svg':'identity.svg',svg)
 }
}
render()

