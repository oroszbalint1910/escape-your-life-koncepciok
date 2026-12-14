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
const logo='<a class="brand" href="../index.html" aria-label="Koncepcióválasztó"><img src="../assets/logo.png" alt="Escape Your Life"></a>'
const slogan='A szabadulószobáinkban minden korosztály megtalálja a kihívást'
const footer=`<div class="uses"><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/28/csapatepito-program-debrecenben-szabaduloszoba-ami-osszhangot-teremt/">CSAPATÉPÍTÉS</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/28/osztalykirandulas-debrecenben-izgalmas-szabaduloszoba-elmeny-akar-24-fonek/">OSZTÁLYKIRÁNDULÁS</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/28/tokeletes-randi-debrecenben-kozos-elmeny-ami-kozelebb-hoz/">TÖKÉLETES RANDI</a><a target="_blank" rel="noopener" href="https://escapeyourlife.hu/2026/01/27/gyerek-szuletesnapszabaduloszoba/">SZÜLETÉSNAP</a></div><aside id="gift"><a href="https://escapeyourlife.hu/ajandekutalvany-debrecen-szabaduloszoba/" target="_blank" rel="noopener"><img src="../assets/11.webp" alt="Ajándékutalvány"></a></aside>
<section class="faq"><h2>Gyakran Ismételt Kérdések</h2><div>${faq.map(([q,a])=>'<details><summary>'+q+'</summary>'+a+'</details>').join('')}</div></section>
<footer id="kapcsolat">${logo}<div><strong>Kapcsolat</strong>Türk Márk<br>4029 Debrecen, Eötvös u. 28.<br>+3630 162-81-20<br>escapeyourlifedebrecen@gmail.com</div><div><strong>NYÍTVATARTÁS</strong>Hétfő – vasárnap &nbsp; 10.00 – 22.00</div><a href="../index.html">Koncepciók ${up}</a></footer>
<dialog><button class="close" aria-label="Bezárás">×</button><h2>Foglalás</h2><p>Vizuális előnézet</p>+3630 162-81-20<br>escapeyourlifedebrecen@gmail.com</dialog>`
