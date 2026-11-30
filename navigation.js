document.addEventListener('DOMContentLoaded',()=>{
 if(location.pathname.replace(/\/$/,'')==='/orientierung'){
  const refinement=document.createElement('link');
  refinement.rel='stylesheet';
  refinement.href='/orientierung/orientation-refinement.css';
  document.head.append(refinement);
 }
 // Keep the visible site navigation in the same state as the page itself.
 // This matters most when someone is comparing adjacent offers: the current
 // location must remain recognisable without relying on colour alone.
 const roots=document.querySelectorAll('header,.ha-wayfinding,.ha-site-directory,.ha-entry,.ha-footer');
 const addCustomGptTermsLink=()=>{
  document.querySelectorAll('.ha-footer nav').forEach(nav=>{
   if(nav.querySelector('[data-custom-gpt-terms-link]'))return;
   const link=document.createElement('a');
   link.href='/custom-gpt-terms/';
   link.dataset.customGptTermsLink='';
   link.dataset.de='Custom-GPT-Nutzung';
   link.dataset.en='Custom GPT use';
   nav.append(link);
  });
 };
 addCustomGptTermsLink();
 const header=document.querySelector('.site-header');
 const wayfinding=document.querySelector('.ha-wayfinding');
 if(wayfinding&&!wayfinding.querySelector('[data-site-events-wayfinding]')){
  const eventsLink=document.createElement('a');
  eventsLink.href='/events/';
  eventsLink.dataset.siteEventsWayfinding='';
  eventsLink.dataset.de='Nächste Termine';
  eventsLink.dataset.en='Upcoming events';
  wayfinding.append(eventsLink);
 }
 const retainEquestrianRoute=()=>{
  document.querySelectorAll('.ha-domain-menu a[href="/mensch-und-tier/"]').forEach(link=>{
   link.href='/reitsport/';
   link.dataset.de='Pferde & Reitsport';
   link.dataset.en='Horses & equestrian';
  });
 document.querySelectorAll('.ha-site-directory details').forEach(section=>{
   const summary=section.querySelector('summary');
   if(!summary||summary.dataset.de!=='Mensch & Tier')return;
   summary.dataset.de='Pferde & Reitsport';
   summary.dataset.en='Horses & equestrian';
   const list=section.querySelector('ul');
   if(list)list.innerHTML='<li><a href="/reitsport/" data-de="Pferde &amp; Reitsport" data-en="Horses &amp; equestrian life">Pferde &amp; Reitsport</a></li><li><a href="/reitsport/pferdekauf/" data-de="Pferdekauf vorbereiten" data-en="Prepare a horse purchase">Pferdekauf vorbereiten</a></li><li><a href="/reitsport/partnerschaft/" data-de="Bestehende Partnerschaft" data-en="Existing partnership">Bestehende Partnerschaft</a></li>';
  });
  document.querySelectorAll('.ha-entry-card[href="/mensch-und-tier/"]').forEach(card=>{
   card.href='/reitsport/';
   const title=card.querySelector('h3'),copy=card.querySelector('p');
   if(title){title.dataset.de='Pferde & Reitsport';title.dataset.en='Horses & equestrian';}
   if(copy){copy.dataset.de='Den eigenen Alltag, die Verbindung und den nächsten Schritt rund um Pferde klarer betrachten.';copy.dataset.en='Bring more clarity to your relationship, everyday life and next step with horses.';}
  });
 };
 retainEquestrianRoute();
 const primaryNav=header&&header.querySelector('nav[aria-label="Primary navigation"]');
 if(primaryNav&&!primaryNav.querySelector('[data-site-events-link]')){
  const eventsLink=document.createElement('a');
  eventsLink.href='/events/';
  eventsLink.dataset.siteEventsLink='';
  primaryNav.append(eventsLink);
 }
 const addSearchControl=siteHeader=>{
  if(!siteHeader||siteHeader.querySelector('[data-site-search-link]'))return;
  const nav=siteHeader.querySelector('nav[aria-label="Primary navigation"]');
  const controls=siteHeader.querySelector('.ha-controls');
  const searchLink=document.createElement('a');
  searchLink.href='/search/';
  searchLink.dataset.siteSearchLink='';
  searchLink.className='site-search-control';
  searchLink.setAttribute('aria-label','Search the Human Architecture site');
  searchLink.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><circle cx="10.8" cy="10.8" r="5.8"></circle><path d="m15.2 15.2 5 5"></path></svg><span class="site-search-control__label">Search</span>';
  if(controls)controls.insertBefore(searchLink,controls.querySelector('.ha-menu')||null); else if(nav)nav.append(searchLink); else siteHeader.append(searchLink);
 };
 document.querySelectorAll('header').forEach(addSearchControl);
 const addSharedRefinement=()=>{
  if(document.querySelector('[data-shared-luxury-styles]'))return;
  const stylesheet=document.createElement('link');
  stylesheet.rel='stylesheet';
  stylesheet.href='/site-luxury-refinement.css';
  stylesheet.dataset.sharedLuxuryStyles='';
  document.head.append(stylesheet);
 };
 const addExperienceSystem=()=>{
  if(document.querySelector('[data-site-experience-system]'))return;
  const stylesheet=document.createElement('link');
  stylesheet.rel='stylesheet';
  stylesheet.href='/site-experience-system.css';
  stylesheet.dataset.siteExperienceSystem='';
  document.head.append(stylesheet);
 };
 addSharedRefinement();
 addExperienceSystem();
 const addAppShell=()=>{
  const currentPath=location.pathname.replace(/\/$/,'');
  const documentOnlyPaths=new Set(['/datenschutz','/impressum','/widerruf','/rechtliches','/vertraege','/custom-gpt-terms']);
  if(documentOnlyPaths.has(currentPath)||document.body.classList.contains('codex-reading'))return;
  if(!document.querySelector('[data-app-shell-styles]')){
   const stylesheet=document.createElement('link');
   stylesheet.rel='stylesheet';
   stylesheet.href='/app-shell.css';
   stylesheet.dataset.appShellStyles='';
   document.head.append(stylesheet);
  }
  const progress=document.createElement('div');
  progress.className='ha-reading-progress';
  progress.setAttribute('aria-hidden','true');
  progress.innerHTML='<i></i>';
  const top=document.createElement('button');
  top.type='button';
  top.className='ha-return-top';
  top.hidden=true;
  top.dataset.backToTop='';
  top.setAttribute('aria-label',document.documentElement.lang.toLowerCase().startsWith('en')?'Back to top':'Nach oben');
  top.textContent='↑';
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  document.body.append(progress,top);
  let queued=false;
  const update=()=>{
   queued=false;
   const range=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);
   const value=Math.min(100,Math.max(0,(window.scrollY/range)*100));
   progress.style.setProperty('--ha-reading-progress',`${value}%`);
   const visible=window.scrollY>window.innerHeight*.7;
   top.hidden=!visible;
   top.classList.toggle('is-visible',visible);
  };
  const requestUpdate=()=>{if(!queued){queued=true;requestAnimationFrame(update);}};
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate,{passive:true});
  update();
 };
 const addOrientationLauncher=()=>{
  const currentPath=location.pathname.replace(/\/$/,'');
  const documentOnlyPaths=new Set(['/datenschutz','/impressum','/widerruf','/rechtliches','/vertraege','/custom-gpt-terms']);
  // The Codex has its own decision guide. A second floating guide would obscure
  // its results and give visitors two competing next steps. Legal and contract
  // pages remain document-focused rather than introducing a conversion prompt.
  if(currentPath==='/orientierung'||currentPath==='/codex'||documentOnlyPaths.has(currentPath)||document.querySelector('[data-orientation-launcher]'))return null;
  const stylesheet=document.createElement('link');
  stylesheet.rel='stylesheet';
  stylesheet.href='/orientierung/launcher.css';
  document.head.append(stylesheet);
  const launcher=document.createElement('a');
  launcher.href='/orientierung/';
  launcher.className='orientation-launcher';
  launcher.dataset.orientationLauncher='';
  launcher.dataset.de='Passenden Einstieg finden';
  launcher.dataset.en='Find your next step';
  launcher.setAttribute('aria-label','Find your next step');
  launcher.innerHTML='<span class="orientation-launcher__mark" aria-hidden="true">↗</span><span class="orientation-launcher__label">Find your next step</span>';
  launcher.querySelector('.orientation-launcher__label').style.color='#f9f3e9';
  document.body.append(launcher);
  return launcher;
 };
 const orientationLauncher=addOrientationLauncher();
 addAppShell();
 const orientationSource=()=>{
  const page=document.body?.dataset?.page;
  if(page&&/^[a-z0-9-]{1,48}$/i.test(page))return page;
  const segment=location.pathname.split('/').filter(Boolean)[0]||'website';
  return /^[a-z0-9-]{1,48}$/i.test(segment)?segment:'website';
 };
 const protectEcosystemMap=()=>{
  const ecosystem=document.querySelector('.ecosystem');
  if(!orientationLauncher||!ecosystem||typeof IntersectionObserver==='undefined')return;
  new IntersectionObserver(entries=>{
   orientationLauncher.classList.toggle('is-map-obscured',entries.some(entry=>entry.isIntersecting));
  },{threshold:.12}).observe(ecosystem);
 };
 protectEcosystemMap();
 if(header&&wayfinding){
  const placeNavigation=()=>{wayfinding.style.marginTop=getComputedStyle(header).position==='fixed'?header.getBoundingClientRect().height+'px':'';};
  placeNavigation();
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(placeNavigation).observe(header);
  else window.addEventListener('resize',placeNavigation);
 }
 const normalize=p=>p.replace(/index\.html$/,'').replace(/\/$/,'')||'/';
 const configureDirectory=()=>{
  document.querySelectorAll('.ha-directory-grid').forEach(grid=>{
   const sections=Array.from(grid.querySelectorAll('details'));
   const active=sections.find(section=>Array.from(section.querySelectorAll('a[href]')).some(link=>{
    const url=new URL(link.href,location.href);
    return url.origin===location.origin&&normalize(url.pathname)===normalize(location.pathname);
   }));
   if(active){active.open=true;active.classList.add('is-current');}
   sections.forEach(section=>{
    if(section.dataset.directoryAccordion)return;
    section.dataset.directoryAccordion='';
    section.addEventListener('toggle',()=>{
     if(!section.open)return;
     sections.forEach(other=>{if(other!==section)other.open=false;});
    });
   });
  });
 };
 function sync(){
  const lang=document.documentElement.lang.toLowerCase().startsWith('en')?'en':'de';
  roots.forEach(root=>{
   root.querySelectorAll('[data-de][data-en]').forEach(el=>{el.textContent=el.dataset[lang];});
   root.querySelectorAll('a[href]').forEach(a=>{
    const u=new URL(a.getAttribute('href'),location.href);
    if(u.origin===location.origin && normalize(u.pathname)===normalize(location.pathname)&&!u.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
   });
  });
   document.querySelectorAll('a[data-de-href][data-en-href]').forEach(link=>{link.setAttribute('href',link.dataset[lang==='en'?'enHref':'deHref']);});
   document.querySelectorAll('[data-site-events-link]').forEach(link=>{link.textContent=lang==='en'?'Upcoming events':'Nächste Termine';link.setAttribute('aria-label',lang==='en'?'View upcoming events':'Nächste Veranstaltungen ansehen');});
   document.querySelectorAll('[data-site-search-link]').forEach(link=>{const label=lang==='en'?'Search':'Suche';const labelNode=link.querySelector('.site-search-control__label');if(labelNode)labelNode.textContent=label;link.setAttribute('aria-label',lang==='en'?'Search the Human Architecture site':'Human-Architecture-Website durchsuchen');});
   document.querySelectorAll('[data-orientation-launcher]').forEach(link=>{const label=lang==='en'?'Find your next step':'Passenden Einstieg finden';const labelNode=link.querySelector('.orientation-launcher__label');if(labelNode)labelNode.textContent=label;link.setAttribute('aria-label',label);link.href=`/orientierung/?${new URLSearchParams({lang,source:orientationSource()})}`;});
   document.querySelectorAll('[data-back-to-top]').forEach(button=>button.setAttribute('aria-label',lang==='en'?'Back to top':'Nach oben'));
  document.querySelectorAll('a[data-en="Explore workshop (German)"]').forEach(link=>{link.dataset.en='Explore workshop';link.textContent=link.dataset[lang];link.setAttribute('href',lang==='en'?'/body-language/en/':'/body-language/');});
  document.querySelectorAll('[data-de*="90-minütige Workshop"]').forEach(el=>{el.dataset.de=el.dataset.de.replace('90-minütige','90–120-minütige');el.dataset.en=el.dataset.en.replace('90-minute','90–120 minute').replace(' The workshop page is in German.','');el.textContent=el.dataset[lang];});
  document.querySelectorAll('a[href]').forEach(a=>{
   const raw=a.getAttribute('href');
   if(!raw||raw.startsWith('#')||a.hasAttribute('download'))return;
   const u=new URL(raw,location.href);
   if(u.origin!==location.origin || !/\/$|\.html$/.test(u.pathname))return;
   const fixedLanguage=['/organizations/international/','/what-is-human-architecture/','/performance/intake/','/impressum/','/datenschutz/','/custom-gpt-terms/','/organizations/hr-brief.html'];
   if(u.pathname==='/body-language/book/'){
    u.pathname=lang==='en'?'/body-language/en/book/':'/body-language/book/';
    u.searchParams.delete('lang');
   }else if(fixedLanguage.some(path=>u.pathname.startsWith(path)))u.searchParams.delete('lang');else u.searchParams.set('lang',lang);
   a.href=u.href;
  });
 }
 document.querySelectorAll('.ha-domain-menu').forEach(menu=>{menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});});
 configureDirectory();
 sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
});
