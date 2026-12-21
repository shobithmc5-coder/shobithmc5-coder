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
 // Group tiles by reveal time so only 24 paths need animation.
 const tiles=Array(24).fill('')
 let seed=73
 for(let y=0;y<480;y+=8)for(let x=0;x<480;x+=8){
   seed=seed*16807%2147483647
   const frame=Math.floor(y/480*14+seed/2147483647*10)
   tiles[frame]+='M'+x+' '+y+'h8.5v8.5h-8.5Z'
 }
 const reveal=tiles.map((d,i)=>'<path class="tile" style="--d:'+i*65+'ms" d="'+d+'"/>').join('')
 const name=[...'SHOBITHMC'].map((letter,i)=>{
   let pixels=''
   glyphs[letter].forEach((row,y)=>{
     for(let x=0;x<5;x++)if(row&(16>>x)){
       const delay=250+i*155+y*54+x*19
       pixels+='<rect class="in" style="--d:'+delay+'ms" x="'+((i%7)*84+x*14)+'" y="'+y*14+'" width="13" height="13"/>'
     }
   })
   return '<g fill="url(#'+(i<7?'metal':'initials')+')" transform="translate(0 '+(i<7?66:180)+')">'+pixels+'</g>'
 }).join('')
 for(const mobile of [false,true]){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${mobile?'640 930':'1160 540'}">
<title>Shobith MC — Aspiring Software Developer</title>
<style>
@keyframes light{from{opacity:0}to{opacity:1}}
@keyframes gleam{0%,22%,100%{opacity:1}8%{opacity:.76}}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes meter{0%,100%{opacity:.48}50%{opacity:1}}
.tile{opacity:0}
@keyframes uncover{0%{opacity:1}35%{opacity:.65;fill:#eebc57}100%{opacity:0}}
.tile{animation:uncover .32s var(--d) backwards}
.in{animation:light .32s steps(5) var(--d) backwards}
.bar{animation:meter 3s 1}
@media (prefers-reduced-motion:no-preference){
.in{animation:light .32s steps(5) var(--d) backwards,gleam 5s var(--d) infinite}
.arc{transform-origin:240px 240px;animation:turn 7s linear infinite}
.bar{animation:meter 3s infinite}
}
</style>
<defs>
<linearGradient id="metal" href="#gold" gradientUnits="userSpaceOnUse" x2="573" y2="24"/>
<linearGradient id="initials" href="#gold" gradientUnits="userSpaceOnUse" x2="153" y2="24"/>
<linearGradient id="gold" x2="1" y2=".25"><stop stop-color="#ce9138"/><stop offset=".45" stop-color="#fff0b3"/><stop offset="1" stop-color="#e5aa41"/></linearGradient>
<pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12V0H12" stroke="#614719" stroke-width="1.1" fill="none"/></pattern>
<radialGradient id="a"><stop stop-color="#51320c"/><stop offset="1" stop-color="#090705"/></radialGradient>
<clipPath id="disc"><circle cx="240" cy="240" r="218"/></clipPath>
<filter id="halo"><feGaussianBlur stdDeviation="4"/></filter>
</defs>
<rect width="100%" height="100%" fill="#050504"/>
<g transform="translate(${mobile?'80 14':'24 30'})">
<rect x="24" y="36" width="432" height="408" fill="url(#a)"/>
<rect x="24" y="36" width="432" height="408" fill="url(#grid)" stroke="#896329"/>
<g clip-path="url(#disc)"><image x="-22" y="-14" width="514" height="514" href="data:image/png;base64,${portrait}"/><g fill="#090705" opacity="1" shape-rendering="crispEdges">${reveal}</g></g>
<g fill="none" stroke="#eebc57"><circle cx="240" cy="240" r="224" filter="url(#halo)" stroke-width="4" opacity=".45"/><circle cx="240" cy="240" r="224" stroke-width="1.5"/><circle class="arc" cx="240" cy="240" r="224" stroke="#fff6cb" stroke-width="2" stroke-dasharray="86 1322"/></g>
</g>
<g transform="translate(${mobile?'34 456':'544 22'})" fill="#ffcf70" font-family="Consolas,monospace" font-weight="bold">
<g id="name" fill="#e5aa41">${name}</g><use href="#name" filter="url(#halo)" opacity=".12"/>
<path d="M0 305H574" stroke="#ba8c40" stroke-width="2"/>
<text fill="url(#gold)" y="349" font-size="30" letter-spacing="1">ASPIRING SOFTWARE DEVELOPER</text>
<text y="388" fill="#e2cfaa" font-size="25" letter-spacing="1">CSE STUDENT // AI &amp; FULL STACK</text>
${Array.from({length:25},(_,i)=>`<rect class="bar" style="animation-delay:-${(25-i)*.12}s" x="${i*23.3}" y="424" width="15" height="7"/>`).join('')}
</g></svg>`
 fs.writeFileSync(mobile?'identity-gold-mobile.svg':'identity-gold.svg',svg)
 }
}
render()
