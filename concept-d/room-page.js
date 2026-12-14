const currentRoom = roomContent.find(room => room.slug === document.body.dataset.room)
const site = '../../../assets/'
const imgPath = room => site + room.index + (room.index === 5 ? '.webp' : '.jpg')
const roomLink = room => '../' + room.slug + '/'
const [minutes,players,language,score,ratio] = currentRoom.info
const room = currentRoom
const booking = roomRoutes[room.index][1]
const prices = ['2 fő – 11.000 Ft (5500/fő)','3 fő – 13.500 Ft (4500/fő)','4 fő – 16.000 Ft (4000/fő)','5 fő – 17.000 Ft (3400/fő)','6 fő – 18.000 Ft (3000/fő)','+További játékos:2000/fő']
const icons = {
  arrow:'<span aria-hidden="true">↗</span>',
  right:'<span aria-hidden="true">→</span>'
}
const book = '<a class="book" href="'+booking+'">'+(room.index===8?'Rendelés':'Foglalás')+' '+icons.arrow+'</a>'
const media = room.images.length ? room.images : [imgPath(room)]
const localMedia = file => file.startsWith('../') ? file : '../../room-media/'+file
const facts = [
 ['Játékosok száma',players],['Időtartam (perc)',minutes],['Nyelv',language],
 ['Nehézség','<span class="meter" aria-hidden="true" style="--pct:'+ratio*20+'%"></span>'+score]
]
const more = roomContent.filter(candidate => candidate !== room)
const logo = '<img src="'+site+'logo.png" alt="Escape Your Life">'
const name = room.title
const originalVariant = room.alternate ? '<details class="source-variant"><summary>Az eredeti oldal másik leírása</summary><div class="source-copy">'+room.alternate+'</div></details>' : ''
document.querySelector('header').innerHTML = `<div class="wrap"><a href="../../index.html" aria-label="Szabadulószobák">${logo}</a><nav id="room-menu" aria-label="Főmenü">
<a href="../../index.html">Főoldal</a><a href="../../index.html#szobak">Szabadulószobák</a><a href="https://escapeyourlife.hu/arak/">Árak</a><a href="../../index.html#kapcsolat">Kapcsolat</a>
</nav>${book}<button id="menu" aria-label="Menü" aria-expanded="false" aria-controls="room-menu">☰</button></div>`
const heroChoice = {0:'0-3.webp',4:'4-2.webp',5:'5-2.webp'}
const heroPhoto = heroChoice[room.index] || room.images[0]
const hero = heroPhoto ? localMedia(heroPhoto) : imgPath(room)
document.querySelector('main').innerHTML = `<div class="wrap"><p class="crumb"><a href="../../index.html#szobak">Szabadulószobák</a><span aria-hidden="true">/</span><span>${room.name}</span></p>
<section class="room-hero" data-room="${room.index}"><img class="hero-image" src="${hero}" alt="" fetchpriority="high"><div class="hero-copy">
${room.index<6?`<img class="room-mark" src="${site}${13+room.index}.webp" alt="">`:''}
<h1>${name}</h1>${room.geo?`<a class="room-location" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(room.geo)}">${room.geo} ${icons.arrow}</a>`:''}
${book}</div></section>
<dl class="facts">${facts.filter(([,value])=>value).map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
<div class="room-columns"><section class="story" aria-labelledby="story-title"><h2 id="story-title">A szoba története</h2>${room.description.map(block=>'<div class="source-copy">'+block+'</div>').join('')}${originalVariant}</section>
<aside class="booking" aria-labelledby="booking-title"><h2 id="booking-title">${room.index===8?'Rendelés':room.bookHead}</h2>
${room.notice?`<p>${room.notice.replace('+36301628120','<a href="tel:+36301628120">+36301628120</a>')}</p>`:''}
${book}<details class="price-list"><summary>Árak</summary><ul>${(room.index===8?['7000 Ft / csapat']:prices).map(price=>'<li>'+price+'</li>').join('')}</ul><a href="https://escapeyourlife.hu/arak/">Eredeti árlista ${icons.arrow}</a></details></aside></div>
<section class="room-gallery" aria-labelledby="gallery-title"><h2 id="gallery-title">Képgaléria</h2><div class="room-photos">${media.map((image,index)=>`<a href="${localMedia(image)}" data-photo="${index}" aria-label="${room.name} – ${index+1}. kép nagyítása"><img loading="lazy" decoding="async" src="${localMedia(image)}" alt="${room.name} – ${index+1}. kép"></a>`).join('')}</div></section>
${room.frames.map(([url,label])=>`<section class="room-embed"><h2>${url.includes('maps.google')?'Helyszín':'Videó'}</h2><iframe loading="lazy" title="${label}" src="${url}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe><a href="${url}">${label} ${icons.arrow}</a></section>`).join('')}
<section class="room-related"><h2>További szabadulószobák</h2><div>${more.map(other=>`<a href="${roomLink(other)}"><img src="${imgPath(other)}" alt="" loading="lazy"><strong>${other.name} ${icons.right}</strong></a>`).join('')}</div></section>
</div>`
document.querySelector('footer').innerHTML = `<a class="brand" href="../../index.html">${logo}</a><div><strong>ELÉRHETŐSÉGEINK</strong><a href="tel:+36301628120">+36-30 162-81-20</a><br><a href="mailto:escapeyourlifedebrecen@gmail.com">escapeyourlifedebrecen@gmail.com</a></div><div><strong>NYÍTVATARTÁS</strong>Hétfő – vasárnap &nbsp; 10.00 – 22.00</div><div class="footbar"><a href="../../index.html#szobak">Szabadulószobák</a><a href="#top" aria-label="Vissza az oldal tetejére">↑</a></div>`
const header = document.querySelector('header')
const menu = document.querySelector('#menu')
function toggleMenu(open) {
 header.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',event=>{if(!header.contains(event.target))toggleMenu(false)})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){
  toggleMenu(false)
  menu.focus()
 }
})
function floatHeader(){header.classList.toggle('float',scrollY>94)}
addEventListener('scroll',floatHeader,{passive:true})
floatHeader()
const lightbox = document.querySelector('dialog')
const lightImage = lightbox.querySelector('img')
let photoIndex = 0
function showPhoto(index) {
 photoIndex = (index+media.length)%media.length
 lightImage.src = localMedia(media[photoIndex])
 lightImage.alt = room.name+' – '+(photoIndex+1)+'. kép'
 lightbox.querySelector('output').textContent = (photoIndex+1)+' / '+media.length
}
document.querySelector('.room-photos').addEventListener('click',event=>{
 const link = event.target.closest('a[data-photo]')
 if(!link||event.ctrlKey||event.metaKey||!lightbox.showModal)return
 event.preventDefault()
 showPhoto(Number(link.dataset.photo))
 lightbox.showModal()
})
for(const button of lightbox.querySelectorAll('button[data-step]')){
 button.hidden = media.length<2
 button.addEventListener('click',()=>showPhoto(photoIndex+Number(button.dataset.step)))
}
lightbox.querySelector('.close').addEventListener('click',()=>lightbox.close())
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()})
lightbox.addEventListener('keydown',event=>{
 if(event.key==='ArrowRight')showPhoto(photoIndex+1)
 if(event.key==='ArrowLeft')showPhoto(photoIndex-1)
})

