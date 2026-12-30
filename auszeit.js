'use strict';
const one=(s,root=document)=>root.querySelector(s),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const {reisen,fragen,team,filme,recht}=auszeit;
const icon=(name,dir='')=>'<svg aria-hidden="true" class="ic '+dir+'"><use href="#'+name+'"/></svg>';
const right=icon('arrow'),jump=icon('jump'),play='<span class="round">'+icon('play')+'</span>';
const fwd='<span class="round">'+jump+'</span>';
const pics={
  vietnam:['hoian/boote','Laternenboote am Ufer der Altstadt von Hội An','Hội An · Zwischen Kräutergärten und Altstadt entwirfst du deinen Plan für die ersten 28 Tage zu Hause.'],
  adhs:['ostsee-gras','Dünengras vor der Ostsee','Mecklenburg-Vorpommern · Geplantes Retreat für Erwachsene mit ADHS.'],
  thailand:['thailand-big-buddha','Ein Morgen auf Phuket','Yoga in Rawai und ein gemeinsamer Thai-Kochkurs am Sonntag.'],
  mallorca:['bewegung-mallorca-deia','Im Hinterland von Mallorca','Wandern, auf dem Markt einkaufen und unter Olivenbäumen essen.'],
  bali:['reisfelder','Reisterrassen auf Bali','Mit Ron nach Canggu. Geplant sind Yoga, Einzelcoaching und eine balinesische Wasserzeremonie.'],
  kueche:['kueche-toskana','Landhaus in der Toskana','Mit Simone Panteleit zur Olivenernte in die Toskana.'],
  ungarn:['jamu','Kräuter und Gewürze','Eine Winterwoche mit Thermalwasser, Bewegung und Ruhe in Ungarn.'],
  neustart:['neustart-valle-gran-rey','Berge auf La Gomera','Zeit für einen Neuanfang im Valle Gran Rey.'],
  mitte:['mitte-algarve-castelejo','Die Küste der Algarve','Eine Woche für Frauen in der Lebensmitte.'],
  essen:['essen-meran','Blick auf Meran','Vom Markt bis zum Supermarkt in Meran.'],
  schlaf:['schlaf-allgaeu-tegelberg','Allgäuer Alpen','Den eigenen Schlaf und die innere Uhr verstehen.'],
  atem:['atem-yoga-meer','Yoga am Strand','Yoga, Atem und Meditation am Meer.'],
  sardinien:['sardinien-rosmarin','Frische Kräuter in der Küche','Wandern und mit den Menschen im Dorf kochen.'],
  fasten:['fasten-tee','Tee in den Bergen','Eine Woche begleitet fasten.']
};
const featured=['bali','thailand','mallorca'];
const highlights=[...featured,'vietnam'];
const order=[...highlights,'adhs','kueche','ungarn','neustart','mitte','essen','schlaf','atem','sardinien','fasten'];
const tripURL=(id,n)=>reisen[id].seite||'#reise/'+id+'/'+n;
const date=(t,i=0)=>t.ziel==='Bali'&&i===0?'25. Okt. – 1. Nov. 2027':t.termine[i].replace(' bis ','–');
// Zusagen beziehen sich auf einen einzelnen Reisetermin.
const guestExpert=(t,n)=>team[t.vorOrt?.[n]];
const withExpert=(t,n)=>guestExpert(t,n)?'Mit '+guestExpert(t,n).name:'';
const cost=(t,n=0)=>t.preis==='folgt'||(n&&['Phuket','Bali'].includes(t.ziel))?'Preis folgt':'Programm '+t.preis;
function card(id,n=0){
  const t=reisen[id],[img,alt,copy]=id==='thailand'&&n===0
    ? ['mangosteen/pool','Pool und Palmen im Mangosteen mit Blick über Rawai','Unser Longevity-Programm auf Phuket. Geplanter Ort ist das Mangosteen in Rawai.']
    : pics[id];
  return `<a class="trip" href="${tripURL(id,n)}">
    <div class="print"><img src="bilder/${img}.jpg" loading="lazy" alt="${alt}"><span>${date(t,n)}</span></div>
    <div class="cardline"><h3>${t.ziel}</h3>${fwd}</div>
    ${withExpert(t,n)?'<strong class="hostline">'+withExpert(t,n)+'</strong>':''}
    <p>${copy}</p><div class="meta"><span>${t.naechte}</span><strong>${cost(t,n)}</strong></div>
  </a>`;
}
one('#auswahl').innerHTML=highlights.map(id=>card(id)).join('');
const nav=one('#nav'),burger=one('#hamburger'),drop=one('#reisenMenu'),links=one('#reisenLinks'),header=one('#kopf');
function headTone(){header.classList.toggle('scrolled',window.scrollY>35)}
headTone();window.addEventListener('scroll',headTone,{passive:true});
function showDrop(v){links.hidden=!v;drop.setAttribute('aria-expanded',v)}
function menu(v){
  nav.classList.toggle('open',v);
  burger.setAttribute('aria-expanded',v);burger.setAttribute('aria-label',v?'Menü schließen':'Menü öffnen');
  showDrop(false);
}
burger.onclick=()=>menu(!nav.classList.contains('open'));
drop.onclick=()=>showDrop(links.hidden);
document.addEventListener('click',e=>{
  if(e.target.closest('a')||!header.contains(e.target))menu(false);
  else if(!e.target.closest('.dropdown'))showDrop(false)
});
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))menu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!links.hidden){showDrop(false);drop.focus()}
    else if(nav.classList.contains('open')){menu(false);burger.focus()}
  }
});
matchMedia('(max-width:1000px)').addEventListener('change',()=>menu(false));
const shots=all('.landscape img'),controls=all('.lines button');
let shown=0;
const baliText=one('.cover .deck').textContent;
const springText='Verbringe im Frühjahr 2027 eine Woche mit Ron Perduss und Achim Sam auf Mallorca oder Phuket.';
function showSlide(n){
  shown=(n+shots.length)%shots.length;
  shots.forEach((v,i)=>{v.classList.toggle('active',i===shown);controls[i].setAttribute('aria-pressed',i===shown)});
  const id=highlights[shown];
  one('#heroLink').href=id==='bali'?'#reise/bali':'#reisen';
  one('#heroText').textContent=id==='bali'?'Bali entdecken':'Reisen entdecken';
  one('.cover .deck').textContent=id==='bali'?baliText:id==='vietnam'?'In Hội An beginnt der Tag mit Yoga. Abends leuchten die Laternen auf dem Fluss. Dazwischen ist Zeit für dich und deine Fragen.':guestExpert(reisen[id],0)?springText:'Gemeinsam kochen, in Bewegung kommen und zur Ruhe finden. Was dir guttut, nimmst du mit nach Hause.';
  one('#current').textContent='0'+(shown+1);
  one('#location').href=reisen[id].seite||'#reise/'+id;
  one('#location span').textContent=id==='thailand'?'Südthailand':reisen[id].ziel;
  one('#coverfilm').dataset.film=id==='bali'?'asien':id;
}
controls.forEach((btn,i)=>btn.onclick=()=>showSlide(i));
one('#prev').onclick=()=>showSlide(shown-1);one('#next').onclick=()=>showSlide(shown+1);
let start;
one('.cover').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
one('.cover').addEventListener('touchend',e=>{if(!start)return;const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.6)showSlide(shown-Math.sign(x));start=null},{passive:true});

// Wünsche sind redaktionell den Inhalten der jeweiligen Woche zugeordnet.
const wishes={
  bewegen:['Mehr Bewegung im Alltag',{vietnam:'Zwei Bewegungschecks und Krafttraining in Hội An.',mallorca:'Eine Yogafolge für den Morgen und ein Training ohne Studio.',bali:'Zwei Fitness-Checks und ein persönlicher Plan zum Weiterüben.',thailand:'Vier Yogamorgen und ein eigener Plan für die nächsten 30 Tage.',atem:'Eine eigene Übungsfolge mit Yoga und Atemtechniken.'}],
  essen:['Neue Ideen für meine Küche',{vietnam:'Kräuter in Hội An kennenlernen, auf dem Markt einkaufen und gemeinsam kochen.',kueche:'Ein Rezeptheft mit den Gerichten, die du selbst gekocht hast.',mallorca:'Auf dem Markt einkaufen und das Gemüse gemeinsam zubereiten.',thailand:'Thai-Kochkurs am Sonntag und Rezepte zum Mitnehmen.',essen:'Ein Wochenplan mit Einkaufsliste und ein genauer Blick aufs Etikett.',sardinien:'Mit den Menschen im Dorf kochen und Rezepte mitnehmen.'}],
  ruhe:['Besser schlafen und abschalten',{vietnam:'Freiwilliges Yoga und ein Tag ganz für dich in Hội An.',schlaf:'Eine Abendroutine und Ideen für dein Schlafzimmer.',ungarn:'Eine ruhige Woche mit Thermalwasser in Hévíz.',atem:'Zwei Yoga-Einheiten am Tag, Atem und Meditation.',thailand:'Meditation am Morgen und ein ganzer freier Tag für dich.'}],
  anfang:['Klarheit für den nächsten Schritt',{vietnam:'Vertrauliches Einzelcoaching und ein Plan für die ersten 28 Tage zu Hause.',adhs:'Mit ADHS im Alltag umgehen und einen konkreten ersten Schritt ausprobieren.',neustart:'Ein persönliches Gespräch und drei erste Schritte für die nächsten 90 Tage.',mitte:'Wechseljahre, Krafttraining und Zeit für deine Fragen.',bali:'Einzelgespräche und ein konkreter Plan für zu Hause.'}],
  wissen:['Meine Gesundheit besser verstehen',{vietnam:'In Hội An einen Beispielbefund im ärztlichen Online-Workshop lesen.',adhs:'ADHS im Erwachsenenalter verstehen und Fragen anonym stellen.',mitte:'Eine Woche rund um Wechseljahre, Knochen, Muskeln und Schlaf.',schlaf:'Lerne deine innere Uhr kennen und entwickle deine Abendroutine.',thailand:'Vorträge zu Ernährung und Medizin und ein Begleitheft für zu Hause.',essen:'Finde heraus, was in deiner Einkaufstasche landet.'}]
};
one('#wishes').innerHTML=Object.entries(wishes).map(([id,[label]])=>`<a href="#katalog/${id}">${label}${right}</a>`).join('');
const fold=(title,text,cl='')=>`<details class="${cl}"><summary>${title}${icon('plus')}</summary>${text}</details>`;
one('#answers').innerHTML=fragen.map(([q,a])=>fold(q,'<p>'+a+'</p>')).join('');
const clips=one('#clips'),pBack=one('#vprev'),pNext=one('#vnext');
clips.innerHTML=filme.map((q,i)=>`<button class="clip" data-film="gast-${i+1}" aria-label="Film ${i+1} abspielen. ${q}"><img src="bilder/gast-${i+1}.jpg" alt="" loading="lazy">${play}<span class="quote">„${q}“</span></button>`).join('');
function clipState(){pBack.disabled=clips.scrollLeft<=1;pNext.disabled=clips.scrollLeft+clips.clientWidth>=clips.scrollWidth-1}
function moveClips(dir){clips.scrollBy({left:dir*(clips.children[1].offsetLeft-clips.firstElementChild.offsetLeft)})}
pBack.onclick=()=>moveClips(-1);pNext.onclick=()=>moveClips(1);
clips.addEventListener('scroll',clipState,{passive:true});new ResizeObserver(clipState).observe(clips);clipState();

const panel=one('#panel'),inside=one('#inside'),player=one('#player'),video=one('video',player);
const films={thailand:'Südthailand',mallorca:'Mallorca',asien:'Bali und Thailand',vietnam:'Hội An · Vietnam'};
function openFilm(id){
  one('#filmtitle').textContent=films[id]||team[id.split('-')[1]]?.name||'Bali · Oktober 2026';
  player.classList.toggle('portrait',!Object.hasOwn(films,id));
  video.src='filme/'+id+'.mp4';player.showModal();video.play().catch(()=>{});
}
one('#filmclose').onclick=()=>player.close();
player.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load()});
for(const dlg of [panel,player]){
  let fromBackdrop;
  const outside=e=>{const r=dlg.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
  dlg.addEventListener('pointerdown',e=>{fromBackdrop=outside(e)});
  dlg.addEventListener('click',e=>{if(e.target===dlg&&fromBackdrop&&outside(e)){if(dlg===panel)closePanel();else player.close()}});
}
document.addEventListener('click',e=>{const target=e.target.closest('button[data-film]');if(target)openFilm(target.dataset.film)});
function subhead(kicker,title){return `<p class="label">${kicker}</p><h2 id="dialogtitle" tabindex="-1">${title}</h2>`}
function options(values,select){return values.map(([key,label])=>`<option value="${key}"${String(key)===String(select)?' selected':''}>${label}</option>`).join('')}
function setRoute(hash){
  try{history.replaceState(null,'',hash);present=hash}catch{location.replace(hash)}
}
const years=['2027','2028','2029'];
function buildCatalog(key,year){
  if(!Object.hasOwn(wishes,key))key='';
  if(!years.includes(year))year='';
  inside.innerHTML=`<div class="page catalogue">${subhead('Reisefinder','Deine <em>Auszeiten.</em>')}
    <div class="choose">
      <label>Mein Wunsch<select id="wish">${options([['','Alle Themen'],...Object.entries(wishes).map(([k,v])=>[k,v[0]])],key)}</select></label>
      <label>Reisejahr<select id="year">${options([['','Alle Jahre'],...years.map(y=>[y,y])],year)}</select></label>
    </div>
    <div class="count"><span id="results" role="status"></span><a class="textlink" href="#termine">${icon('cal')}Termine</a></div>
    <div class="choices"></div>
  </div>`;
  const wish=one('#wish'),y=one('#year');
  function filter(update){
    const focus=wishes[wish.value]?.[1],allIDs=focus?Object.keys(focus):order;
    const matches=allIDs.map(id=>[id,y.value?reisen[id].termine.findIndex(d=>d.includes(y.value)||(d==='Winter 2027/28'&&y.value==='2028')):0]).filter(([,n])=>n>=0);
    one('#results').textContent=matches.length===1?'Eine passende Reise':matches.length+' Reisen'+(focus?' für deinen Wunsch':'');
    one('.choices').innerHTML=matches.map(([id,n])=>{
      const t=reisen[id];
      return `<a class="choice" href="${tripURL(id,n)}"><img src="bilder/${pics[id][0]}.jpg" alt=""><div><small>${date(t,n)}${!y.value&&t.termine.length>1?' · weiterer Termin 2028':''}</small><h3>${t.ziel}</h3>${withExpert(t,n)?'<strong class="hostline">'+withExpert(t,n)+(t.termine.length>1?' im Mai 2027':'')+'</strong>':''}<p>${focus?focus[id]:pics[id][2]}</p><strong>${cost(t,n)} · ${t.naechte}</strong></div>${fwd}</a>`;
    }).join('')||'<div class="none"><p>Zu diesem Wunsch ist für das gewählte Jahr keine Reise geplant.</p><button class="textlink" id="resetYear">Andere Jahre zeigen '+right+'</button></div>';
    if(one('#resetYear'))one('#resetYear').onclick=()=>{y.value='';filter(true);y.focus()};
    if(update)setRoute('#katalog/'+wish.value+'/'+y.value);
  }
  wish.onchange=y.onchange=()=>filter(true);filter(false);
}
const timeline=[['mallorca',0],['thailand',0],['adhs',0],['bali',0],['vietnam',0],['kueche',0],['ungarn',0],['neustart',0],['mitte',0],['thailand',1],['essen',0],['bali',1],['kueche',1],['schlaf',0],['fasten',0],['atem',0],['sardinien',0]];
const tentative=(id,n)=>Boolean(reisen[id].grob||reisen[id].spaeter||(id==='thailand'&&Number(n)>0));
function calendar(){
  inside.innerHTML=`<div class="page calendar">${subhead('Alle Termine','Der <em>Reisekalender.</em>')}
  <p>Wähle einen Termin für den Wochenplan und die Kosten. Bei einer Vormerkung melden wir uns, sobald die Details feststehen.</p>
  ${years.map(y=>`<h3>${y}${y==='2029'?' · Ausblick':''}</h3>`+timeline.filter(([id,n])=>reisen[id].termine[n].includes(y)).map(([id,n])=>{
    const t=reisen[id];return `<a href="${tripURL(id,n)}"><span>${date(t,n)}</span><b>${id==='vietnam'?'Vietnam · Hội An':t.ziel}${withExpert(t,n)?'<span class="hostline">'+withExpert(t,n)+'</span>':''}</b><small>${tentative(id,n)?'Vormerken':'Anfragen'}</small>${jump}</a>`;
  }).join('')).join('')}</div>`;
}

const list=rows=>'<ul>'+rows.map(r=>'<li>'+r+'</li>').join('')+'</ul>';
const mangoSection=`<section class="mango" aria-labelledby="villaHeading">
<p class="label">Rawai · Phuket</p>
<h3 id="villaHeading">Ein Blick ins Mangosteen</h3>
<p>Von der Terrasse schaust du in den Garten. In der 58 m² großen Superior Jacuzzi Villa trennen wenige Stufen den Wohnbereich vom Bett. Im offenen Bad hast du eine Regendusche und einen eigenen Whirlpool.</p>
<div class="villaGrid"><a href="bilder/mangosteen/villa.jpg" aria-label="Superior Jacuzzi Villa – Foto vergrößern"><img loading="lazy" decoding="async" src="bilder/mangosteen/villa.jpg" alt="Wohnbereich und Bett auf zwei Ebenen unter einer hohen Holzdecke"><span>Superior Jacuzzi Villa</span></a>
<a href="bilder/mangosteen/whirlpool.jpg" aria-label="Privater Whirlpool – Foto vergrößern"><img loading="lazy" decoding="async" src="bilder/mangosteen/whirlpool.jpg" alt="Whirlpool und Regendusche im offenen Bad der Villa"><span>Privater Whirlpool</span></a>
<a href="bilder/mangosteen/yoga.jpg" aria-label="Yogaraum – Foto vergrößern"><img loading="lazy" decoding="async" src="bilder/mangosteen/yoga.jpg" alt="Runder Yogaraum mit hoher Holzdecke und Blick ins Grüne"><span>Yogaraum</span></a>
<a href="bilder/mangosteen/garten.jpg" aria-label="Gartenwege – Foto vergrößern"><img loading="lazy" decoding="async" src="bilder/mangosteen/garten.jpg" alt="Roter Weg zwischen Palmen und großen tropischen Blättern"><span>Gartenwege</span></a>
<a href="bilder/mangosteen/restaurant.jpg" aria-label="Restaurant am Abend – Foto vergrößern"><img loading="lazy" decoding="async" src="bilder/mangosteen/restaurant.jpg" alt="Beleuchtetes Restaurant am Wasser in der Dämmerung"><span>Restaurant am Abend</span></a>
<a href="bilder/mangosteen/resort.jpg" aria-label="Das Resort von oben – Foto vergrößern"><img loading="lazy" decoding="async" src="bilder/mangosteen/resort.jpg" alt="Pool, Sonnenschirme und Pavillons inmitten der Bäume"><span>Das Resort von oben</span></a>
</div>
<p class="note">Beispielbilder der Superior-Kategorie und der Anlage. Fotos © Mangosteen Ayurveda &amp; Wellness Resort.</p>
<p class="villaStatus"><strong>Unterkunft separat</strong>Bei uns fragst du nur das Programm an. Für Mai 2027 ist die Direktbuchung beim Hotel vorgesehen. Buchungsweg, Preise und Verfügbarkeit sind noch offen. Bitte warte mit deiner Zimmerbuchung, bis der Termin bestätigt ist.</p>
</section>`;
function villaViewer(){
  const links=all('.villaGrid a',inside);
  const viewer=document.createElement('dialog');
  viewer.className='villaView';
  viewer.setAttribute('aria-label','Fotos aus dem Mangosteen');
  viewer.innerHTML=`<div><button aria-label="Schließen" autofocus>${icon('x')}</button>
    <img alt=""><div><button aria-label="Vorheriges Foto">${icon('arrow','back')}</button>
    <span aria-live="polite"></span><button aria-label="Nächstes Foto">${right}</button></div></div>`;
  document.body.append(viewer);
  const [close,prev,next]=all('button',viewer),img=one('img',viewer);
  let current=0;
  function show(n){
    current=(n+links.length)%links.length;
    const link=links[current];
    img.alt=one('img',link).alt;img.src=link.href;
    one('span',viewer).textContent=(current+1)+' / '+links.length+' · '+link.textContent.trim();
  }
  links.forEach((a,i)=>a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();show(i);viewer.showModal();
  });
  close.onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
  prev.onclick=()=>show(current-1);
  next.onclick=()=>show(current+1);
  viewer.onkeydown=e=>{
    if(e.key==='ArrowLeft')prev.click();
    if(e.key==='ArrowRight')next.click();
  };
}
function removeViewer(){one('.villaView')?.remove()}
function tripPage(id,n){
  removeViewer();
  const t=reisen[id],phuket=id==='thailand'&&n===0,later=n>0&&['thailand','bali'].includes(id);
  const bali=id==='bali'&&n===0;
  const expert=guestExpert(t,n);
  const title=t.ziel,media=id==='bali'?'asien':id;
  const dayList=t.tage?t.tage.map(([day,story,am,pm],i)=>`<div class="day"><span>${phuket?['Di 4.','Mi 5.','Do 6.','Fr 7.','Sa 8.','So 9.','Mo 10.','Di 11.'][i]+' Mai':day}</span><div><h4>${story}</h4><p>${am}</p><p>${pm}</p></div></div>`).join(''):'';
  const timing=t.termine.length>1?`<div class="dates" role="group" aria-label="Reisetermin">${t.termine.map((d,i)=>`<button data-index="${i}" aria-pressed="${i===n}">${date(t,i)}</button>`).join('')}</div>`:'';
  const desc=later?'Wir planen eine weitere Woche im '+t.termine[n]+'. Du kannst dich schon vormerken. Reisetage, Kosten und Programm für 2028 folgen.':phuket?'Wir verbinden Bewegung, Ernährung, Medizin und Mindset – vom Yoga am Morgen bis zum persönlichen Coaching.':t.fuer;
  const country={thailand:'Thailand',mallorca:'Spanien',bali:'Indonesien',kueche:'Italien',ungarn:'Ungarn',neustart:'Spanien',mitte:'Portugal',essen:'Italien',schlaf:'Deutschland',sardinien:'Italien'};
  const note=bali?`<p class="price">1.390 € Programm pro Person</p><p class="note">7 Nächte · Termin in Planung. Unterkunft und Flug zahlst du separat. Die Zimmerpreise folgen.</p>`:phuket?`<dl class="total"><div><dt>Programm pro Person</dt><dd>1.790 €</dd></div></dl><p class="note">Zwei Mittagessen sind enthalten, in der Altstadt und beim Kochkurs. Unterkunft, Anreise, Transfers und weitere Mahlzeiten zahlst du separat.</p>`:
    `<p class="price">${cost(t,n)}${cost(t,n)==='Preis folgt'?'':' pro Person'}</p><p class="note">${later?'Die Angaben aus 2027 gelten nur für die erste Reise.':id==='mallorca'?'Der Termin ist vorläufig. Unterkunft und Preis stehen noch nicht fest.':t.preis==='folgt'?'Den Preis für Programm und Unterkunft teilen wir dir mit dem genauen Termin mit.':(t.spaeter?'Geplanter Preis. ':'')+'Unterkunft und Anreise kommen hinzu.'}</p>`;
  inside.innerHTML=`<article class="detail">
    <div class="scene">${phuket?'<picture><source media="(max-width: 850px)" srcset="bilder/mangosteen/pool.jpg"><img src="bilder/mangosteen/ausblick.jpg" alt="Blick über den Pool des Mangosteen und die Palmen bis zum Meer"></picture>':`<img src="bilder/${pics[id][0]}.jpg" alt="${pics[id][1]}">`}
    ${featured.includes(id)?`<button class="watch" data-film="${media}">${play}${phuket?'Phuket-Film ansehen':'Film ansehen'}</button>`:''}</div>
    <div class="intro">${subhead(country[id]||'In Planung',title)}
      ${timing||`<div class="tripdate">${date(t,n)}</div>`}
      <div class="shortfacts">${phuket?'Geplant in Rawai · Mangosteen Ayurveda &amp; Wellness Resort<br><button id="villaJump" class="textlink">Villa und Resort ansehen ↓</button>':bali?'Geplant rund um Canggu · Mit Ron Perduss':t.naechte}</div>
      ${expert?'<div class="triphost"><strong>Mit Ron Perduss und '+expert.name+'</strong><p>'+(phuket?'Du frühstückst um acht und hast um zehn schon wieder Hunger? Mit Achim kannst du besprechen, was dich morgens länger satt macht.':'Wie viel Eiweiß brauchen deine Muskeln? Im Gespräch mit Achim gehst du durch, was bei dir an einem ganz normalen Tag auf den Tisch kommt.')+'</p></div>':''}
      <p>${desc}</p>
      ${note}
      ${n===0&&['mallorca','thailand'].includes(id)?'<a class="textlink listenlink" href="interesse.html">Auf die Interessentenliste 2027 '+jump+'</a>':''}
      <div class="tripButtons"><a class="btn solid" href="${bali?'interesse.html#bali':'#anfrage/'+id+'/'+n}">${bali?'Bali-Infos per E-Mail':tentative(id,n)?'Unverbindlich vormerken':phuket?'Programm anfragen':'Reise anfragen'} ${jump}</a>
      ${dayList&&!later?`<button id="weekjump" class="textlink">Wochenplan ${icon('arrow','down')}</button>`:''}</div>
      ${bali?'<p class="note">Kostenlos und unverbindlich. Wähle im Formular „Bali“. Du bekommst einmal Post von uns.</p><div class="triphost"><strong>Noch eine Woche auf Bali?</strong><p>Vom 1. bis 8. November kannst du auf eigene Faust bleiben. Für diese Woche fragen wir Sonderpreise bei Hotels an.</p></div>':''}
      ${phuket?mangoSection:''}
      <div class="bring"><h3>Das nimmst du <em>mit.</em></h3><p>${t.mit}</p></div>
      ${!later&&dayList?fold('Deine Beispielwoche',`<p>${t.rhythmus||'So planen wir die Tage. Einzelne Programmpunkte können sich noch ändern.'}</p>${dayList}`,'week'):''}
      ${!later&&t.drin?fold(bali?'Das planen wir für die Woche':'Im Programm enthalten',list(t.drin)):''}
      ${!later&&t.nicht?fold('Das kommt noch dazu',list(t.nicht)):''}
      ${!later&&!phuket?fold('Ort und Unterkunft',`<p>${t.ort_lang}</p><p>${t.zimmer||'Die Einzelheiten zur Unterkunft folgen.'}</p>`):''}
      ${id==='bali'?fold('Wer dich begleitet','<p>Ron Perduss ist dein Gastgeber. Für das tägliche Yoga ist Stefan vorgesehen, für die Einzelgespräche Tatjana. Die medizinische Einheit planen wir per Video.</p>'):fold('Wer die Reise begleitet',`<p>${expert?'Ron Perduss und '+expert.name+' begleiten dich vor Ort. Weitere Beiträge sind geplant von ':'Geplant sind Beiträge von '}${t.gastgeber.filter(k=>!expert||k!=='ron').map(k=>team[k].name).join(', ')}. Je nach Thema sind einige Fachleute per Video dabei.</p><a class="textlink" href="#team">Zum Team ${right}</a>`)}
      ${phuket?'<a class="inline" href="#agb">Teilnahmebedingungen für Phuket</a>':''}
    </div></article>`;
  if(phuket){
    villaViewer();
    one('#villaJump').onclick=()=>{
      const title=one('#villaHeading');
      title.tabIndex=-1;
      title.focus({preventScroll:true});
      one('.mango').scrollIntoView({block:'start'});
    };
  }
  all('.dates button').forEach(button=>button.onclick=()=>{
    if(n===Number(button.dataset.index))return;
    setRoute('#reise/'+id+'/'+button.dataset.index);tripPage(id,Number(button.dataset.index));
    one('.dates [aria-pressed=true]').focus({preventScroll:true});
  });
  const button=one('#weekjump');
  if(button)button.onclick=()=>{const week=one('.week');week.open=true;one('summary',week).focus({preventScroll:true});week.scrollIntoView({block:'start'})};
}

function people(){
  inside.innerHTML=`<div class="page people">${subhead('Ron und sein Team','Wer dich <em>begleitet.</em>')}
    <p>Ron ist auf jeder Reise dabei. Je nach Thema kommen Fachleute vor Ort oder per Video dazu.</p>
    ${Object.entries(team).map(([k,p])=>`<div class="bio">
      ${p.bild?`<img src="bilder/${p.bild}" alt="">`:`<span aria-hidden="true">${p.ini}</span>`}
      <div><small>${p.rolle}</small><h3>${p.name}</h3><p>${p.text}</p>
      ${['ron','stefan','danny','tatjana'].includes(k)?`<button class="textlink" data-film="team-${k}">${icon('play')}Film ansehen</button>`:''}</div></div>`).join('')}</div>`;
}
function hotels(){
  inside.innerHTML=`<div class="page hotel">${subhead('Für Hotels','Eine Auszeit <em>in Ihrem Haus.</em>')}
    <img src="bilder/mallorca-tafel.jpg" alt="Gemeinsame Tafel im Olivenhain">
    <p>Ron Perduss und sein Team gestalten mit Ihnen ein Retreat für Ihre Gäste. In vier, fünf oder sieben Tagen verbinden wir Bewegung, Ernährung, mentale Gesundheit und medizinisches Wissen.</p>
    <h3>Ihre Gäste oder unsere Gruppe?</h3>
    <p>Sie können das Programm zusammen mit Ihren Zimmern anbieten. Oder wir bringen unsere Gruppe mit, die ihr Zimmer direkt bei Ihnen bucht.</p>
    <h3>Was wir brauchen</h3>
    <p>Räume für Bewegung, Vorträge und Workshops, eine Küche, die zum Programm passt, und Zimmer für Gäste und Team.</p>
    <p>Schreiben Sie Ron, wo Ihr Haus liegt, wie viele Zimmer es hat und welcher Zeitraum infrage kommt.</p>
    <a class="btn solid" href="mailto:ron@perduss.media?subject=Longevity%20im%20Hotel">ron@perduss.media ${jump}</a></div>`;
}
function request(id,n){
  const optionsTrip=options([['','Noch offen'],...order.map(k=>[k,k==='adhs'?'Mecklenburg-Vorpommern · September':k==='vietnam'?'Vietnam · Hội An':reisen[k].ziel])],id);
  inside.innerHTML=`<div class="page request">
    ${subhead('Kontakt mit Ron','Erzähl uns von <em>deiner Reise.</em>')}
    <p>Wir lernen uns in Ruhe kennen und schauen gemeinsam, ob die Woche zu dir passt. Deine Anfrage ist unverbindlich.</p>
    ${!id||(n===0&&highlights.includes(id))?'<a class="textlink listenlink" href="interesse.html">Nur Infos für 2027? Zur Interessentenliste '+jump+'</a>':''}
    <form id="mailform" method="dialog">
      <div class="fields">
        <label>Wohin?<select id="target">${optionsTrip}</select></label>
        <label>Wann?<select id="time"></select></label>
        <label>Dein Name<input type="text" autocomplete="name" id="name" maxlength="80" required pattern=".*[^ ].*" placeholder="Vor- und Nachname"></label>
        <label>Deine E-Mail-Adresse<input type="email" autocomplete="email" id="email" maxlength="120" placeholder="name@beispiel.de" required></label>
        <label>Personen<select id="people">${options([['1','Ich reise allein'],['2','Wir sind zu zweit'],['3 oder mehr','Wir sind mehr als zwei']],'1')}</select></label>
        <div><span id="kind" role="status"></span></div>
      </div>
      <label>Was möchtest du wissen? <span>(optional)</span><textarea rows="3" maxlength="650" id="message" placeholder="Schreib Ron gern ein paar Zeilen."></textarea></label>
      <p class="note">Du siehst zuerst den Entwurf. Erst wenn du ihn in deinem E-Mail-Programm abschickst, erreicht er uns. <a href="#datenschutz">Datenschutz</a></p>
      <div class="formButtons"><button class="btn solid" type="submit">Anfrage vorbereiten ${right}</button><button class="reset" type="reset">Zurücksetzen</button></div>
      <section id="draft" hidden>
        <h3 tabindex="-1">Deine E-Mail</h3>
        <p id="subject"></p><pre id="body" tabindex="0"></pre>
        <div class="formButtons"><a class="btn solid" id="mailto">E-Mail öffnen ${jump}</a><button type="button" class="textlink" id="copy">Text kopieren</button></div>
        <span id="status" role="status"></span>
      </section>
      <p class="direct">Du kannst auch direkt an <a href="mailto:ron@perduss.media">ron@perduss.media</a> schreiben.</p>
    </form>
  </div>`;
  const form=one('#mailform'),target=one('#target'),time=one('#time'),draft=one('#draft'),body=one('#body'),link=one('#mailto'),status=one('#status'),subject=one('#subject'),email=one('#email'),name=one('#name');
  let epoch=0;
  function clearDraft(){epoch++;draft.hidden=true;link.removeAttribute('href');body.textContent=subject.textContent=status.textContent='';email.setCustomValidity('');name.setCustomValidity('')}
  const reserve=()=>target.value&&tentative(target.value,time.value);
  function hint(){
    const north=target.value==='adhs';
    one('#message').closest('label').hidden=north;
    one('#message').disabled=north;
    one('#kind').textContent=north?'Unverbindliche Vormerkung · Bitte keine Gesundheitsdaten senden.':target.value==='thailand'&&time.value==='0'?'Unverbindliche Programmanfrage ohne Unterkunft':reserve()?'Vormerkung · Wir melden uns, wenn die Details feststehen.':'Unverbindliche Anfrage'}
  function dates(i=0){
    const t=reisen[target.value];
    time.innerHTML=options(t?[...t.termine.map((dt,j)=>[j,dt]),['','Noch offen']]:[['','Noch offen']],i);
    time.disabled=!t;hint();
  }
  dates(n);
  form.oninput=clearDraft;
  form.onchange=e=>{clearDraft();if(e.target===target)dates();if(e.target===time)hint()};
  form.onreset=()=>{clearDraft();target.value=id;dates(n);panel.scrollTo({top:0,behavior:'instant'})};
  form.onsubmit=e=>{
    e.preventDefault();clearDraft();
    if(!name.value.trim())name.setCustomValidity('Bitte gib deinen Namen an.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))email.setCustomValidity('Bitte prüfe deine E-Mail-Adresse.');
    if(!form.reportValidity())return;
    const topic=reserve()?'Vormerkung':'Anfrage',where=target.value==='adhs'?reisen.adhs.ort:target.value?reisen[target.value].ziel:'Reiseziel noch offen',when=time.value===''?'Termin noch offen':time.selectedOptions[0].text;
    subject.textContent=topic+' · '+where+' · '+when;
    const lines=['Hallo Ron,','',reserve()?'ich möchte mich unverbindlich vormerken lassen.':target.value==='thailand'&&time.value==='0'?'ich interessiere mich unverbindlich für das Retreat-Programm auf Phuket ohne Unterkunft.':'ich interessiere mich für eine Auszeit mit euch.',where+' · '+when,'Personen: '+one('#people').value];
    if(!one('#message').disabled&&one('#message').value.trim())lines.push('',one('#message').value.trim());
    lines.push('','Viele Grüße',name.value.trim(),email.value.trim());
    body.textContent=lines.join('\n');
    link.href='mailto:ron@perduss.media?subject='+encodeURIComponent(subject.textContent)+'&body='+encodeURIComponent(body.textContent);
    draft.hidden=false;one('h3',draft).focus({preventScroll:true});draft.scrollIntoView({block:'start'});
  };
  one('#copy').onclick=async()=>{
    if(draft.hidden)return;
    const ticket=epoch;
    try{await navigator.clipboard.writeText(body.textContent);if(ticket===epoch)status.textContent='Text kopiert.'}
    catch{
      if(ticket!==epoch)return;
      const range=document.createRange(),selection=getSelection();
      body.focus();range.selectNodeContents(body);selection.removeAllRanges();selection.addRange(range);
      status.textContent='Der Text ist markiert. Du kannst ihn jetzt von Hand kopieren.';
    }
  };
}

// Die Auswahl bleibt in der URL. Persönliche Angaben bleiben im Formular.
const screenNames=new Set(['termine','katalog','reise','anfrage','team','hotels','impressum','datenschutz','agb']);
const titleOriginal=document.title;
const returnBtn=one('#return');
let layers=[],origin='',present='',focusReturn;
function restore(){
  removeViewer();
  document.title=titleOriginal;
  if(panel.open)panel.close();
  present='';layers=[];inside.replaceChildren();
  if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true});
  focusReturn=null;
}
function closePanel(){
  setRoute(origin||'#start');
  restore()
}
one('#close').onclick=closePanel;
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
function fromURL(){
  removeViewer();
  if(player.open)player.close();
  const [kind,p1,p2]=location.hash.slice(1).split('/');
  if(kind==='reise'&&Object.hasOwn(reisen,p1)&&reisen[p1].seite){location.replace(reisen[p1].seite);return}
  if(!screenNames.has(kind)){
    if(panel.open)restore();
    origin=location.hash;return;
  }
  const id=Object.hasOwn(reisen,p1)?p1:'';
  const n=id&&p2==='1'&&reisen[id].termine.length>1?1:0;
  const last=layers.at(-1),goingBack=last?.hash===location.hash;
  if(!panel.open){focusReturn=document.activeElement;layers=[]}
  else if(goingBack)layers.pop();
  else if(location.hash!==present)layers.push({hash:present,top:panel.scrollTop});
  present=location.hash;
  panel.className=kind;
  returnBtn.hidden=!layers.length;
  if(kind==='katalog')buildCatalog(p1,p2);
  if(kind==='termine')calendar();
  if(kind==='reise')id?tripPage(id,n):buildCatalog();
  if(kind==='anfrage')request(id,n);
  if(kind==='team')people();
  if(kind==='hotels')hotels();
  if(Object.hasOwn(recht,kind))inside.innerHTML='<div class="page prose">'+subhead('Longevity Retreat by Ron Perduss',({agb:'Teilnahmebedingungen',datenschutz:'Datenschutz',impressum:'Impressum'})[kind])+recht[kind]+'</div>';
  if(!panel.open)panel.showModal();
  one('#dialogtitle').focus({preventScroll:true});
  panel.scrollTop=goingBack?last.top:0;
  document.title=one('#dialogtitle').textContent+' · Longevity Retreat by Ron Perduss';
}
returnBtn.onclick=()=>{if(layers.length){location.hash=layers.at(-1).hash}else closePanel()};
window.addEventListener('hashchange',fromURL);
fromURL();
