{
const original = 'https://escapeyourlife.hu'
const voucher = original + '/ajandekutalvany-debrecen-szabaduloszoba/'
const email = 'escapeyourlifedebrecen@gmail.com'
const telephone = '+36301628120'
const foot = document.querySelector('footer')
const promotions = [
  ['../assets/11.webp','Ajándékozz élményt! Minden korosztály számára tökéletes ajándék.','AJÁNDÉKKÁRTYA VÁSÁRLÁS',voucher],
  ['winter.webp','Ők sem szeretnének fázni','AJÁNDÉKKÁRTYA VÁSÁRLÁS',voucher],
  ['splash.webp','SPLASH – Élményfestés','TOVÁBBI INFORMÁCIÓK',roomRoutes[7][0]]
]
const promo = document.querySelector('#gift')
promo.innerHTML = `<div class="promo-track" id="promotions" tabindex="0" role="region" aria-label="Ajándékutalvány és élményfestés">
${promotions.map(([img,alt,label,url])=>`<div class="promo-slide"><a href="${url}"><img src="${img}" alt="${alt}" loading="lazy"></a><a href="${url}" class="book">${label}</a></div>`).join('')}
</div><div class="promo-controls"><button type="button" aria-controls="promotions" aria-label="Előző dia">‹</button><output aria-live="polite">1 / 3</output><button type="button" aria-controls="promotions" aria-label="Következő dia">›</button></div>`
const trackElement = promo.querySelector('.promo-track')
const slides = Array.from(trackElement.children)
let selectedSlide = 0
function scrollToSlide(index) {
  trackElement.scrollTo({left:slides[index].offsetLeft,behavior:motion.matches?'smooth':'instant'})
}
trackElement.addEventListener('scroll',()=>{
  const index = Math.round(trackElement.scrollLeft / trackElement.clientWidth)
  if (index !== selectedSlide && slides[index]) {
    selectedSlide = index
    promo.querySelector('output').textContent = (index+1) + ' / ' + slides.length
  }
},{passive:true})
promo.querySelectorAll('button').forEach((button,index)=>{
  button.addEventListener('click',()=>scrollToSlide((selectedSlide+slides.length+(index ? 1 : -1)) % slides.length))
})
trackElement.addEventListener('keydown',event=>{
  if(event.target!==trackElement || !['ArrowLeft','ArrowRight'].includes(event.key))return
  event.preventDefault()
  scrollToSlide((selectedSlide+slides.length+(event.key==='ArrowRight' ? 1 : -1)) % slides.length)
})
const places = [
  ['4029 Debrecen, Eötvös u. 28.','debrecen, eötvös 28'],
  ['Debrecen, Batthyány u. 16 B','debrecen, batthyány u. 16 b']
]
const maps = places.map(([label,query])=>{
  const address = encodeURIComponent(query)
  return `<div><iframe loading="lazy" title="${label}" src="https://maps.google.com/maps?q=${address}&amp;t=m&amp;z=18&amp;output=embed&amp;iwloc=near"></iframe><a href="https://www.google.com/maps/search/?api=1&amp;query=${address}" target="_blank" rel="noopener">${label}<span aria-hidden="true">↗</span></a></div>`
}).join('')
document.querySelector('#home-extras').innerHTML = `
<ul class="principles"><li>Egyedi feladatok</li><li>Különleges játékmenet</li><li>Magával ragadó design</li><li>Felejthetetlen élmény minden korosztálynak</li></ul>
<section class="how" aria-labelledby="how-title">
<div><h2 id="how-title">Hogyan kezdjünk bele?</h2><img src="spider.png" loading="lazy" alt=""></div>
<ol><li><span>Állítsd össze a csapatodat <br>(2-6fő)</span></li><li><span>Foglald le az időpontot <br>(weboldalon vagy telefonon)</span></li><li><span>Lehetőség szerint játék előtt érkezzetek meg 15 perccel</span></li><li><span>Elkezdődik a felvezető, majd indulhat is a játék.</span></li></ol></section>
<section class="places" aria-labelledby="places-title"><h2 id="places-title">helyszínek:</h2><div class="map-grid">${maps}</div></section>`
foot.removeAttribute('id')
const contactPanel = document.createElement('section')
contactPanel.className = 'contact-section'
contactPanel.id = 'kapcsolat'
contactPanel.innerHTML = `
<div><h2>Kapcsolat</h2><p class="contact-name">Türk Márk</p><dl>
<dt>Cím:</dt><dd>4029 Debrecen, Eötvös u. 28.</dd>
<dt>Email:</dt><dd><a href="mailto:${email}">${email}</a></dd>
<dt>Mobil:</dt><dd><a href="tel:${telephone}">+3630 162-81-20</a></dd></dl></div>
<div class="contact-cta"><h3>Kérdésed, kérésed írd meg nekünk:</h3><a class="book" href="${original}/#kapcsolat" aria-label="Az eredeti Név, Email és Üzenet mezős kapcsolati űrlap megnyitása">Kapcsolati űrlap megnyitása ↗</a></div>`
foot.before(contactPanel)
foot.children[1].innerHTML = `<strong>ELÉRHETŐSÉGEINK</strong>Telefon: <a href="tel:${telephone}">+36-30 162-81-20</a><br>Email: <a href="mailto:${email}">${email}</a>
<div class="social-links"><a href="https://www.facebook.com/Escapeyourlifedebrecen/">Facebook</a><a href="https://www.instagram.com/escapeyourlife_debrecen/">Instagram</a></div>`
foot.children[2].insertAdjacentHTML('beforeend','<img class="barion" loading="lazy" src="barion.png" alt="Barion">')
foot.querySelector('.footbar').insertAdjacentHTML('beforebegin',`<div class="legal"><strong>ADATVÉDELEM</strong>
<a href="${original}/aszf/">ÁSZF</a><a href="${original}/privacy-policy/">Adatvédelmi irányelvek</a><a href="${original}/penztar/">Pénztár</a><a href="${original}/barionrol/">Barionról</a></div>`)
sections.push(contactPanel)
highlight()

}

