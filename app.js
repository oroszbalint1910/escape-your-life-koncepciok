const body=document.body, mode=body.className, $=s=>document.querySelector(s)
const rooms=[
['Az Elhagyatott kunyhó','Meneküljetek el, mielőtt a vadász haza nem tér...',3],
['Házibuli','Társasjátéknak indult, majd készakadás...De vajon mi történt?',4.5],
['Olümposz – Az istenek haragja','Szálljatok szembe az isteneitekkel, és teljesítsétek az Olümposz próbáit..',4.3],
['Ghostory','Fogjátok el a szellemet, mielőtt ő kapna el titeket...',5],
['Fogságban','Országunk sorsa a ti kezetekben van!',4],
['Tomb Raider','Találjátok meg a mítikus ereklyét, s fedjétek fel a templom titkait',5],
['Eltemetve','Két koporsóba zárva, csak egymásra számíthattok',3.5],
['Élményfestés','Engedjétek szabadjára kreativitásotokat'],
['Szabadtéri','Találjátok meg az eltűnt reskontót!',3.5],
['Kitelepíthető szabadulószoba','']]
const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="'+d+'"/></svg>'
const arrow=svg('M2 12h19M13 4l8 8-8 8'),up=svg('M4 20L20 4M5 4h15v15'),pin=svg('M12 22S4 14 4 9a8 8 0 1116 0c0 5-8 13-8 13ZM15 9a3 3 0 11-6 0 3 3 0 016 0')
const photo=i=>'<span class="photo p'+i+'"><img draggable="false" alt="" src="../assets/'+i+(i===5?'.webp':'.jpg')+'"></span>'
const num=i=>String(i+1).padStart(2,'0')
const diff=i=>rooms[i][2]?'<div class="diff">Nehézség: <b>'+rooms[i][2]+'/5</b></div>':''
const controls='<div class="controls"><button aria-label="Előző szoba" data-step="-1">'+arrow+'</button><button aria-label="Következő szoba" data-step="1">'+arrow+'</button></div>'
const logo='<a class="brand" href="../index.html" aria-label="Koncepcióválasztó"><img src="../assets/logo.png" alt="Escape Your Life"></a>'
const header='<header>'+logo+'<nav><a href="#szobak">Szabadulószobák</a><a href="#gift">Ajándékutalvány</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/arak/">Árak</a><a href="#kapcsolat">Kapcsolat</a><a href="#room7">Élményfestés</a></nav><button class="cta" data-book>Foglalás '+up+'</button><button class="menu" aria-label="Menü" aria-expanded="false">'+svg('M1 8h22M1 16h22')+'</button></header>'
const slogan='A szabadulószobáinkban minden korosztály megtalálja a kihívást'
const footer=`<div class="uses"><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/28/csapatepito-program-debrecenben-szabaduloszoba-ami-osszhangot-teremt/">CSAPATÉPÍTÉS</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/28/osztalykirandulas-debrecenben-izgalmas-szabaduloszoba-elmeny-akar-24-fonek/">OSZTÁLYKIRÁNDULÁS</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/28/tokeletes-randi-debrecenben-kozos-elmeny-ami-kozelebb-hoz/">TÖKÉLETES RANDI</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/27/gyerek-szuletesnapszabaduloszoba/">SZÜLETÉSNAP</a></div><aside id="gift"><a href="https://escapeyourlife.hu/ajandekutalvany-debrecen-szabaduloszoba/" target="_blank" rel="noopener"><img src="../assets/11.webp" alt="Ajándékutalvány"></a></aside>
<section class="faq"><h2>Gyakran Ismételt Kérdések</h2><div>${faq.map(([q,a])=>'<details><summary>'+q+'</summary>'+a+'</details>').join('')}</div></section>
<footer id="kapcsolat">${logo}<div><strong>Kapcsolat</strong>Türk Márk<br>4029 Debrecen, Eötvös u. 28.<br>+3630 162-81-20<br>escapeyourlifedebrecen@gmail.com</div><div><strong>NYÍTVATARTÁS</strong>Hétfő – vasárnap &nbsp; 10.00 – 22.00</div><a href="../index.html">Koncepciók ${up}</a></footer>
<dialog><button class="close" aria-label="Bezárás">×</button><h2>Foglalás</h2><p>Vizuális előnézet</p>+3630 162-81-20<br>escapeyourlifedebrecen@gmail.com</dialog>`
const book='<button data-book class="cta">Foglalás '+up+'</button>'
const row=(r,i)=>`<article id="room${i}">${photo(i)}<div><h3>${r[0]}</h3><p>${r[1]}</p>${diff(i)}${book}</div></article>`
let active=mode==='b'?2:mode==='c'?1:0
const intro={
 a:`<div class="scene"></div><div class="mist"></div><div class="copy" aria-live="polite"></div><div class="strip">${controls}<div class="ticks">${rooms.slice(0,7).map((r,i)=>'<button data-go="'+i+'" aria-label="'+r[0]+'">'+photo(i)+'</button>').join('')}</div><a href="#szobak">Szabadulószobák ${arrow}</a></div>`,
 b:`<div class="lead"><span>${pin} Debrecen</span><h1>Szabaduló-<br>szobák</h1><p>${slogan}</p><a class="cta" href="#szobak">Megnézem ${arrow}</a></div><div class="poster"><div class="scene"></div><div class="caption"><div aria-live="polite"></div>${controls}</div></div>`,
 c:`<div class="doors"><i></i><i></i></div><h1>Szabadulószobák</h1><div class="board"><img class="keys" alt="" src="../assets/12.png"><div class="deck"></div>${controls}</div><div class="note" aria-live="polite"></div>`
}
if(mode==='home'){
body.innerHTML='<main class="select"><img src="assets/logo.png" alt="Escape Your Life"><h1>Vizuális koncepciók</h1><div>'+['Cinematic Immersive','Modern Premium','Interactive Adventure'].map((n,i)=>'<a href="concept-'+ 'abc'[i]+'/index.html"><img alt="" src="assets/preview'+i+'.jpg"><span>'+'ABC'[i]+' &nbsp; '+n+up+'</span></a>').join('')+'</div></main>'
}else{
body.innerHTML=header+'<main><section class="hero">'+intro[mode]+'</section><section id="szobak"><h2>'+(mode==='b'?'Szabadulószobák':slogan)+'</h2>'+rooms.map((r,i)=>mode==='b'&&i<7?'<details id="room'+i+'"><summary><small>'+num(i)+'</small>'+r[0]+'</summary>'+row(r,i).replace('id="room'+i+'"','')+'</details>':row(r,i)).join('')+'</section></main>'+footer
function draw(){
 const i=active,[title,desc]=rooms[i]
 if(mode!=='c')$('.scene').innerHTML=photo(i)
 if(mode==='a'){
 $('.copy').innerHTML='<div class="eyebrow">'+num(i)+' <i></i> 07</div><h1>'+title+'</h1><p>'+desc+'</p>'+diff(i)+'<a class="cta" href="#room'+i+'">Megnézem '+arrow+'</a>'
 document.querySelectorAll('[data-go]').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 const strip=$('.ticks'),thumb=$('[aria-pressed=true]')
 strip.scrollLeft=thumb.offsetLeft-strip.offsetLeft-strip.clientWidth/2+thumb.offsetWidth/2
 }else if(mode==='b'){
 $('.caption>div').innerHTML='<small>'+num(i)+' / 07</small><strong>'+title+'</strong>'
 }else{
 $('.deck').innerHTML=[-1,1,0].map(k=>{const j=(i+k+7)%7;return '<button class="snap" data-step="'+k+'" style="--k:'+k+'">'+photo(j)+'<span>'+rooms[j][0]+'</span></button>'}).join('')
 $('.note').innerHTML='<p>'+desc+'</p><a class="cta" href="#room'+i+'">Megnézem '+arrow+'</a>'
 }
}
draw()
function change(step){active=(active+step+7)%7;draw()}
const menu=$('.menu'),dialog=$('dialog')
function toggle(on){body.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
body.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 toggle(el===menu&&!body.classList.contains('open'))
 if(el.hasAttribute('data-step')){
 if(el.dataset.step==='0')location.hash='room'+active
 else change(+el.dataset.step)
 }
 if(el.hasAttribute('data-go')){active=Number(el.dataset.go);draw()}
 if(el.hasAttribute('data-book'))dialog.showModal()
 if(el.matches('.close'))dialog.close()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false)
 if(dialog.open||scrollY>innerHeight)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')change(e.key==='ArrowRight'?1:-1)
})
const swipe=$('.deck')||$('.scene'),zone=mode==='a'?$('.hero'):swipe
let start
zone.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.target.closest('.controls,.ticks'))start=[e.clientX,e.timeStamp]})
zone.addEventListener('pointermove',e=>{if(start)swipe.style.translate=e.clientX-start[0]+'px'})
function clearDrag(){start=null;swipe.style.translate=''}
zone.addEventListener('pointercancel',clearDrag)
zone.addEventListener('pointerup',e=>{
 if(!start)return
 const dx=e.clientX-start[0],dt=e.timeStamp-start[1]
 clearDrag()
 if(Math.abs(dx)>Math.min(90,Math.max(28,dt*.45))){
 zone.addEventListener('click',block,true)
 function block(ev){ev.preventDefault();ev.stopPropagation()}
 setTimeout(()=>zone.removeEventListener('click',block,true),300)
 change(dx<0?1:-1)
 }
})
}

