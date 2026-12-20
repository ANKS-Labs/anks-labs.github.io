const p=PROJECTS.find(x=>x.id===new URLSearchParams(location.search).get('id'));
const container=document.getElementById('project-detail');
const a=(url,label,cls='quiet-link')=>`<a href="${url}" class="${cls}"${url.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>`;
const docsList=items=>`<ul class="resource-list">${items.map(([label,url])=>`<li>${a(url,label)}<span aria-hidden="true">↗</span></li>`).join('')}</ul>`;
if(!p){container.innerHTML='<section class="section"><h1>Projet introuvable</h1><p>Revenez au catalogue pour découvrir les instruments.</p><a class="btn outline" href="index.html">Retour à l’accueil</a></section>';}
else{
  document.title=p.name+' — ANKS Labs';
  const member=p.area==='member',tone=member?'gold':'blue';
  const screens=p.screens||[];
  const fw=p.firmwares?`<div class="firmware-tiles">${p.firmwares.map(([name,focus,desc,color])=>`<div style="--identity:${color}"><strong>${name}</strong><span>${focus}</span><small>${desc}</small></div>`).join('')}</div>`:'';
  const visual=screens.length?`<button class="zoom-image main-screen" data-screen="0" aria-label="Agrandir ${screens[0][1]}"><img src="assets/${screens[0][0]}" alt="${screens[0][1]} du logiciel ${p.name}"></button><span class="media-caption">Capture réelle du logiciel · cliquer pour agrandir</span>`:fw?'<img class="illustration fm-photo" src="assets/fm1-manufacturer.webp" alt="M-VAVE FM-1 d’origine, photo du fabricant">'+`<span class="media-caption">FM-1 d’origine, photo du fabricant · <a href="https://www.m-vave.com/product?id=fm-1" target="_blank" rel="noopener noreferrer">voir la machine d’origine chez M-VAVE ↗</a></span>`:p.art?`<img class="illustration" src="assets/${p.art}" alt="Illustration du projet ${p.name}"><span class="media-caption">Illustration du projet · capture non disponible</span>`:`<div class="typocover ${tone}"><strong>${p.cover||p.name}</strong><span>ANKS LABS / ${p.kind}</span></div>`;
  const ctas=member?a('index.html#membership','Découvrir l’accès membre','btn solid')+a('#docs','Documentation','btn outline'):p.downloads?a('#downloads','Télécharger','btn solid')+a('#docs','Documentation','btn outline'):a('#docs','Documentation','btn solid')+(p.repo?a(repo(p.repo),'Code source','btn outline'):'');
  const docs=member?`<p class="fine">Contenus prévus pour l’espace membre. Le paiement et les droits d’accès ne sont pas encore activés.</p><ul class="member-content">${p.privateDocs.map(x=>`<li><span>${x}</span><small>MEMBRE</small></li>`).join('')}</ul>${a('index.html#membership','Découvrir les adhésions','btn outline')}`:(p.docs?docsList(p.docs):'')+(p.repo?a(repo(p.repo),'Voir le code source et les licences sur GitHub','btn outline'):'');
  container.innerHTML=`
  <div class="breadcrumb">${a('index.html','Accueil')} <span>/</span> ${a('index.html#'+(member?'lab':'free'),member?'Le laboratoire':'Collection Free')} <span>/</span> <span>${p.name}</span></div>
  <section class="detail-hero"><div class="detail-intro"><span class="micro ${tone}">${member?'MEMBERS LAB':'FREE COLLECTION'} · ${p.kind}</span><h1>${p.name}</h1><p class="detail-lead">${p.description}</p><div class="tags"><span>${p.version}</span><span>${p.platform}</span></div><div class="hero-actions">${ctas}</div></div><div class="detail-visual">${visual}</div></section>
  ${p.notice?`<aside class="notice"><strong>État du projet</strong><p>${p.notice}</p></aside>`:''}
  <nav class="detail-tabs" aria-label="Sections de cette fiche"><a href="#overview">Présentation</a><a href="#features">Fonctionnalités</a><a href="#history">Historique</a>${screens.length>1?'<a href="#gallery">Galerie</a>':''}<a href="#docs">Documentation</a>${p.downloads?'<a href="#downloads">Téléchargements</a>':''}</nav>
  <div class="detail-content"><div class="detail-main">
    <section class="detail-block" id="overview"><span class="micro ${tone}">LE PROJET</span><h2>À quoi sert ${p.name} ?</h2><p>${p.intro}</p>${fw?`<div class="detail-firmwares">${fw}</div>`: ''}</section>
    <section class="detail-block" id="features"><h2>Fonctionnalités</h2><ul class="feature-list">${p.features.map(x=>`<li>${x}</li>`).join('')}</ul></section>
    <section class="detail-block"><h2>Premiers pas</h2><ol class="step-list">${p.usage.map(x=>`<li>${x}</li>`).join('')}</ol></section>
    ${screens.length>1?`<section class="detail-block" id="gallery"><h2>Galerie de l’instrument</h2><p class="fine">Captures authentiques issues du développement, susceptibles de différer de la dernière version.</p><div class="screenshot-grid">${screens.map(([file,label],i)=>`<figure><button class="zoom-image" aria-label="Agrandir ${label}" data-screen="${i}"><img src="assets/${file}" alt="${label} de ${p.name}" loading="lazy"></button><figcaption>${label}</figcaption></figure>`).join('')}</div></section>`:''}
    <section class="detail-block" id="history"><h2>Historique &amp; évolution</h2><div class="timeline">${p.history.map(([version,desc])=>`<div><span class="micro ${tone}">${version}</span><p>${desc}</p></div>`).join('')}</div></section>
  </div><aside class="detail-sidebar">
    <section class="doc-panel" id="docs"><span class="micro ${tone}">${member?'ESPACE MEMBRE':'ACCÈS LIBRE'}</span><h2>Documentation</h2>${docs}</section>
    ${p.downloads?`<section class="doc-panel" id="downloads"><span class="micro blue">VERSION ${p.version}</span><h2>Téléchargements</h2>${docsList(p.downloads)}<p class="fine">Les fichiers sont hébergés sur GitHub.</p></section>`:''}
    <section class="doc-panel"><h2>Plus de ressources</h2><p class="fine">Retrouvez les fiches, guides et ressources de recherche d’ANKS Labs.</p>${a('documentation.html','Bibliothèque documentaire','btn outline')}</section>
  </aside></div>`;
  const dialog=document.getElementById('gallery-dialog');
  document.addEventListener('click',e=>{const button=e.target.closest('[data-screen]');if(!button)return;const [file,label]=screens[Number(button.dataset.screen)];const img=document.getElementById('gallery-full');img.src='assets/'+file;img.alt=label;document.getElementById('gallery-caption').textContent=p.name+' — '+label;dialog.showModal();});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
}
