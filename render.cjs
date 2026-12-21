// Run with Node.js to rebuild both profile banners.
const fs=require('node:fs')
const glyphs={
 S:[15,16,16,14,1,1,30], H:[17,17,17,31,17,17,17],
 O:[14,17,17,17,17,17,14], B:[30,17,17,30,17,17,30],
 I:[31,4,4,4,4,4,31], T:[31,4,4,4,4,4,4],
 M:[17,27,21,21,17,17,17], C:[15,16,16,16,16,16,15]
}
function render(){
 const portrait=fs.readFileSync('portrait.png').toString('base64')
 const name=[...'SHOBITHMC'].map((letter,i)=>{
   let path=''
   glyphs[letter].forEach((row,y)=>{for(let x=0;x<5;x++)if(row&(16>>x))path+='M'+x*14+' '+y*14+'h13v13h-13Z'})
   return `<path class="in" style="--d:${.4+i*.12}s" transform="translate(${(i%7)*84} ${i<7?66:180})" d="${path}"/>`
 }).join('')
 for(const mobile of [false,true]){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${mobile?'640 930':'1160 540'}">
<title>Shobith MC — Aspiring Software Developer</title>
<style>
@keyframes light{from{opacity:0}to{opacity:1}}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes meter{0%,100%{opacity:.48}50%{opacity:1}}
@media (prefers-reduced-motion:no-preference){
.in{animation:light .38s steps(6) var(--d) backwards}
.arc{transform-origin:240px 240px;animation:turn 7s linear infinite}
.bar{animation:meter 3s infinite}
}
</style>
<defs>
<pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12V0H12" stroke="#08662b" stroke-width="1.1" fill="none"/></pattern>
<radialGradient id="a"><stop stop-color="#00451a"/><stop offset="1" stop-color="#000502"/></radialGradient>
<clipPath id="disc"><circle cx="240" cy="240" r="218"/></clipPath>
<filter id="halo"><feGaussianBlur stdDeviation="4"/></filter>
</defs>
<rect width="100%" height="100%" fill="#000402"/>
<g transform="translate(${mobile?'80 14':'24 30'})">
<rect x="24" y="36" width="432" height="408" fill="url(#a)"/>
<rect x="24" y="36" width="432" height="408" fill="url(#grid)" stroke="#087731"/>
<g clip-path="url(#disc)"><image x="-22" y="-14" width="514" height="514" href="data:image/png;base64,${portrait}"/></g>
<g fill="none" stroke="#00ed57"><circle cx="240" cy="240" r="224" filter="url(#halo)" stroke-width="4" opacity=".45"/><circle cx="240" cy="240" r="224" stroke-width="1.5"/><circle class="arc" cx="240" cy="240" r="224" stroke="#98ffb5" stroke-width="2" stroke-dasharray="86 1322"/></g>
</g>
<g transform="translate(${mobile?'34 456':'544 22'})" fill="#12fc62" font-family="Consolas,monospace" font-weight="bold">
<g id="name" fill="#fff">${name}</g><use href="#name" filter="url(#halo)" opacity=".12"/>
<path d="M0 305H574" stroke="#06dd52" stroke-width="2"/>
<text y="349" font-size="30" letter-spacing="1">ASPIRING SOFTWARE DEVELOPER</text>
<text y="388" fill="#61ce89" font-size="25" letter-spacing="1">CSE STUDENT // AI &amp; FULL STACK</text>
${Array.from({length:25},(_,i)=>`<rect class="bar" style="animation-delay:-${(25-i)*.12}s" x="${i*23.3}" y="424" width="15" height="7"/>`).join('')}
</g></svg>`
 fs.writeFileSync(mobile?'identity-mobile.svg':'identity.svg',svg)
 }
}
render()

