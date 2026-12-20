const free=PROJECTS.filter(p=>p.area==='free'),members=PROJECTS.filter(p=>p.area==='member'&&p.id!=='modular');
const link=(url,label,cls='quiet-link')=>`<a class="${cls}" href="${url}"${url.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>`;
const firmwareTiles=p=>`<div class="firmware-tiles">${p.firmwares.map(([name,focus,desc,color])=>`<div style="--identity:${color}"><strong>${name}</strong><span>${focus}</span><small>${desc}</small></div>`).join('')}</div>`;
function cover(p,member=false){
  return p.id==='fm1'?'<img src="assets/fm1-manufacturer.webp" alt="M-VAVE FM-1 d’origine, photo du fabricant">':p.art?`<img src="assets/${p.art}" alt="${p.screen?'Capture réelle':'Illustration du projet'} — ${p.name}" loading="lazy">`:`<div class="typocover${member?' gold':''}"><strong>${p.cover}</strong><span>ANKS LABS / ${p.kind}</span></div>`;
}
function projectCard(p,member=false){
  const download=p.downloads?.length?link(projectURL(p)+'#downloads','Téléchargements','code-link'):p.repo?link(repo(p.repo),'Code source','code-link'):'';
  return `<article class="project"><a href="${projectURL(p)}" class="project-art${p.screen?' screenshot':''}">${cover(p,member)}</a><div class="project-body"><span class="micro ${member?'gold':'blue'}">${p.kind}</span><h3><a href="${projectURL(p)}">${p.name}</a></h3><p>${p.description}</p><div class="project-actions">${link(projectURL(p),'Fiche détaillée','btn outline')}${member?'<span class="fine">Membre</span>':download||'<span class="fine">À venir</span>'}</div></div></article>`;
}
function featureCard(p){
  return `<article class="featured-project"><div class="featured-media ${p.id==='fm1'?'fm-feature':''}">${p.id==='fm1'?'<img src="assets/fm1-manufacturer.webp" alt="M-VAVE FM-1 d’origine, photo du fabricant">':cover(p)}<span class="media-caption">${p.id==='fm1'?'FM-1 d’origine · photo du fabricant': 'Capture réelle de KICK Lab'}</span></div><div class="featured-copy"><span class="micro blue">${p.kind} · ${p.version}</span><h3>${p.name}</h3><p>${p.description}</p><p class="fine">${p.id==='fm1'?'Sources et documentation ouvertes. Pas encore de firmware flashable.':'Sampler, édition, séquenceur, mixeur et contrôle MIDI.'}</p><div class="project-actions">${link(projectURL(p),'Découvrir le projet','btn solid')}${p.downloads?link(projectURL(p)+'#downloads','Télécharger','code-link'):link(repo(p.repo),'Code source','code-link')}</div></div></article>`;
}
const freeGrid=document.getElementById('free-projects'),featured=document.getElementById('free-featured');
function renderFree(filter='all'){
  featured.innerHTML=filter==='all'?free.filter(p=>p.featured).map(featureCard).join(''):'';
  freeGrid.innerHTML=free.filter(p=>filter==='all'?!p.featured:p.category===filter).map(p=>projectCard(p)).join('');
}
renderFree();document.getElementById('member-projects').innerHTML=members.map(p=>projectCard(p,true)).join('');
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderFree(button.dataset.filter);}));
const dialog=document.getElementById('member-dialog');
// Le dépôt privé conserve l'autorité sur les droits d'accès. Aucun faux contrôle côté navigateur.
const validGitHubURL=value=>{try {const u=new URL(value);return u.protocol==='https:'&&u.hostname==='github.com'&&u.pathname!=='/'&&!u.username&&!u.password?u.href:null;}catch{return null;}};
const monthly=validGitHubURL(ANKS_MEMBERSHIP.monthlyCheckout);
const lifetime=validGitHubURL(ANKS_MEMBERSHIP.lifetimeCheckout);
const memberRepo=validGitHubURL(ANKS_MEMBERSHIP.memberRepository);
if(memberRepo){
  const area=document.querySelector('.membership-intro');
  const access=document.createElement('a');
  access.href=memberRepo;access.className='btn outline';access.textContent='Accéder au laboratoire avec GitHub';access.target='_blank';access.rel='noopener noreferrer';
  area.append(access);
}

document.addEventListener('click',e=>{const target=e.target.closest('[data-membership]');if(!target)return;const tier=target.dataset.membership;document.getElementById('dialog-title').textContent=tier==='monthly'?'Adhésion mensuelle · 1 $':tier==='lifetime'?'Adhésion à vie · 20 $':'Devenir membre';const checkout=tier==='monthly'?monthly:tier==='lifetime'?lifetime:(monthly&&lifetime?validGitHubURL(ANKS_MEMBERSHIP.sponsorProfile):null);
  const c=document.getElementById('dialog-copy'),status=document.getElementById('dialog-status'),cta=document.getElementById('dialog-link');
  if(checkout&&memberRepo){
    c.textContent='Le paiement est effectué directement sur GitHub Sponsors. Utilisez votre compte GitHub pour accéder au dépôt membre.';
    status.textContent='Vous serez redirigé vers GitHub.';
    cta.href=checkout;cta.textContent='Ouvrir GitHub Sponsors';
  } else {
    c.textContent='Cette formule sera ouverte une fois le paiement et les droits d’accès configurés.';
    status.textContent='Aucun paiement ne peut être effectué depuis cette version.';
    cta.href='https://github.com/olivershadd-star';cta.textContent='Voir le profil GitHub ANKS Labs';
  }
  dialog.showModal();});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
