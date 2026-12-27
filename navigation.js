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
 const addRouteClarity=()=>{
  const path=location.pathname.replace(/index\.html$/,'').replace(/\/$/,'')||'/';
  const routes={
   '/angebote':{de:['KURZ ORIENTIERT','Diese Übersicht passt, wenn du noch vergleichst.','Wähle erst deinen Kontext, dann sieh dir Umfang und nächsten Schritt an.','Angebote vergleichen','/angebote/#vertiefen'],en:['AT A GLANCE','This overview is for you if you are still comparing.','Choose your context first, then review scope and the next step.','Compare offers','/angebote/#vertiefen']},
   '/codex':{de:['KURZ ORIENTIERT','Der Codex passt zu einer persönlichen Frage oder einem wiederkehrenden Thema.','Wähle zuerst, was du klarer sehen möchtest. Der Wegweiser zeigt dir anschließend die passende Form der Vertiefung.','Zum Codex-Wegweiser','/codex/#codex-finder'],en:['AT A GLANCE','The Codex suits a personal question or a recurring theme.','First choose what you would like to see more clearly. The guide then shows a fitting way to explore it.','Open the Codex guide','/codex/#codex-finder']},
   '/sessions':{de:['KURZ ORIENTIERT','Sessions passen, wenn du Körperzeit, Berührung oder bewusste Regulation suchst.','Lies die Schwerpunkte in Ruhe und nutze den kurzen Wegweiser, wenn du den Rahmen noch eingrenzen möchtest.','Sessions ansehen','/sessions/#schwerpunkte'],en:['AT A GLANCE','Sessions suit a need for body time, touch or considered regulation.','Review the focus areas at your own pace and use the short guide if you still want to narrow the frame.','View sessions','/sessions/#schwerpunkte']},
   '/sessions/koerperarbeit':{de:['KURZ ORIENTIERT','Körperarbeit passt, wenn Berührung und ein ruhiger, individueller Rahmen für dich stimmig sind.','Die Seite erklärt Ablauf und Möglichkeiten; die persönliche Eignung wird vor einer Buchung gemeinsam geklärt.','Körperarbeit entdecken','/sessions/koerperarbeit/#schwerpunkt'],en:['AT A GLANCE','Bodywork may suit you when touch and a calm individual setting feel appropriate.','This page explains the process and options; personal suitability is clarified together before booking.','Explore bodywork','/sessions/koerperarbeit/#schwerpunkt']},
   '/mihira-ceremonia':{de:['KURZ ORIENTIERT','Mihira Ceremonia ist für Übergänge, Veränderung und bewusst gestaltete persönliche Räume.','Wähle die Situation, die deiner am nächsten kommt. Danach siehst du, ob ein Gespräch oder ein Format sinnvoll ist.','Einstieg finden','/mihira-ceremonia/#guide'],en:['AT A GLANCE','Mihira Ceremonia is for transitions, change and intentionally held personal spaces.','Choose the situation closest to yours. Then you can see whether a conversation or a format makes sense.','Find your entry','/mihira-ceremonia/#guide']},
   '/familien':{de:['KURZ ORIENTIERT','Diese Seite ist für Eltern, Familien und Übergänge im Familienalltag.','Beginne mit dem Thema, das gerade im Vordergrund steht. Die jeweiligen Seiten erklären Rahmen und nächsten Schritt.','Familienangebote ansehen','/familien/#inhalt'],en:['AT A GLANCE','This page is for parents, families and transitions in family life.','Begin with the topic that is most present right now. The relevant pages explain the frame and next step.','View family offers','/familien/#inhalt']},
   '/gruender':{de:['KURZ ORIENTIERT','Diese Seite ist für Gründer:innen und Führungskräfte mit einer konkreten Arbeitssituation.','Beginne mit der Entscheidung, Zusammenarbeit oder Veränderung, die gerade Aufmerksamkeit braucht. Umfang und Rahmen werden erst danach gemeinsam geklärt.','Arbeitsfelder ansehen','/gruender/#arbeit'],en:['AT A GLANCE','This page is for founders and leaders with a concrete working situation.','Begin with the decision, collaboration or change that needs attention now. Scope and framework are clarified together afterwards.','View working areas','/gruender/#arbeit']},
   '/gutscheine':{de:['KURZ ORIENTIERT','Ein Gutschein ist passend, wenn du Zeit, Klarheit oder einen bewussten Übergang verschenken möchtest.','Wähle zuerst den Anlass. Danach klären wir Inhalt, Wert und Übergabe persönlich, bevor ein Gutschein ausgestellt wird.','Gutscheinmöglichkeiten ansehen','/gutscheine/#optionen'],en:['AT A GLANCE','A voucher may fit when you want to give time, clarity or a considered transition.','Choose the occasion first. We then clarify the content, value and handover personally before a voucher is issued.','View voucher options','/gutscheine/#optionen']},
   '/mensch-und-tier':{de:['KURZ ORIENTIERT','Diese Seite ist für Menschen, die ihr Zusammenleben mit einem Tier bewusster betrachten möchten.','Wähle zunächst dein Umfeld. Human Architecture ordnet die menschliche Perspektive; fachliche Einschätzungen zum Tier bleiben bei qualifizierten Fachpersonen.','Umfeld wählen','/mensch-und-tier/#wege'],en:['AT A GLANCE','This page is for people who want to consider life with an animal more deliberately.','Start with your setting. Human Architecture organises the human perspective; professional assessment of the animal remains with qualified specialists.','Choose your setting','/mensch-und-tier/#wege']},
   '/reitsport':{de:['KURZ ORIENTIERT','Diese Seite ist für Reiter:innen, Pferdebesitzer:innen sowie Stall- und Teamverantwortliche.','Wähle, ob es um eine Kaufentscheidung, eine bestehende Partnerschaft oder die Zusammenarbeit im Team geht.','Einstieg wählen','/reitsport/#wege'],en:['AT A GLANCE','This page is for riders, horse owners, and stable or team leads.','Choose whether this concerns a purchase decision, an existing partnership or collaboration within a team.','Choose your entry','/reitsport/#wege']},
   '/schools':{de:['KURZ ORIENTIERT','Diese Seite ist für Schulen und Lernräume mit einem klaren Anlass.','Beginnt mit Zielgruppe, Rahmen und Zuständigkeit. Erst danach wird gemeinsam ein altersgerechtes, verantwortungsvoll umsetzbares Format vereinbart.','Formate ansehen','/schools/#formate'],en:['AT A GLANCE','This page is for schools and learning environments with a clear purpose.','Begin with audience, framework and responsibility. Only then is an age-appropriate, responsibly deliverable format agreed together.','View formats','/schools/#formate']},
   '/women-in-tech':{de:['KURZ ORIENTIERT','Diese Seite ist für Frauen, die in Technologie arbeiten, Produkte entwickeln oder Teams führen.','Wähle den Weg, der deinem aktuellen Arbeitskontext entspricht. Ein erstes Gespräch klärt, ob und welcher Einstieg sinnvoll ist.','Drei Wege ansehen','/women-in-tech/#three-paths'],en:['AT A GLANCE','This page is for women working in technology, building products or leading teams.','Choose the path that reflects your current work context. A first conversation clarifies whether—and which—entry point makes sense.','View three paths','/women-in-tech/#three-paths']},
   '/organizations':{de:['KURZ ORIENTIERT','Diese Seite ist für Teams, Führung und Organisationen mit einem konkreten gemeinsamen Anliegen.','Vergleiche die Formate nach Anlass und Gruppe. Ziel, Rahmen und Zugänglichkeit werden vorab gemeinsam abgestimmt.','Formate ansehen','/organizations/#erlebnisformate'],en:['AT A GLANCE','This page is for teams, leadership and organisations with a concrete shared concern.','Compare formats by occasion and group. Purpose, setting and accessibility are agreed together in advance.','View formats','/organizations/#erlebnisformate']},
   '/kooperationen':{de:['KURZ ORIENTIERT','Diese Seite ist für Orte, Communities und Projekte mit einer konkreten Kooperationsidee.','Beschreibe zuerst Anlass, Menschen und Rahmen. Dann lässt sich gemeinsam prüfen, ob ein passendes Format entsteht.','Kooperationsidee einordnen','/kooperationen/#anfrage'],en:['AT A GLANCE','This page is for venues, communities and projects with a concrete partnership idea.','Start with the occasion, people and setting. Then we can consider together whether a fitting format can emerge.','Frame a partnership idea','/kooperationen/#anfrage']}
  };
  const copy=routes[path];
  const hero=document.querySelector('main > .ha-hero,main > .hero,main > .school-hero');
  if(!copy||!hero||document.querySelector('[data-route-clarity]'))return;
  const rail=document.createElement('aside');
  rail.className='ha-route-clarity';
  rail.dataset.routeClarity='';
  rail.innerHTML=`<p class="ha-route-clarity__eyebrow" data-de="${copy.de[0]}" data-en="${copy.en[0]}">${copy.de[0]}</p><div class="ha-route-clarity__copy"><p data-de="${copy.de[1]}" data-en="${copy.en[1]}">${copy.de[1]}</p><p data-de="${copy.de[2]}" data-en="${copy.en[2]}">${copy.de[2]}</p></div><a class="ha-route-clarity__link" href="${copy.de[4]}" data-de="${copy.de[3]} →" data-en="${copy.en[3]} →">${copy.de[3]} →</a>`;
  hero.after(rail);
 };
 addRouteClarity();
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
  document.querySelectorAll('[data-route-clarity]').forEach(root=>{
   root.querySelectorAll('[data-de][data-en]').forEach(el=>{el.textContent=el.dataset[lang];});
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
