(() => {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const pageTitle = document.title;
const chapters = $$('main article');
const search = $('#searchbox'), input = $('#query'), results = $('#hits');
const gallery = $('#viewer'), photo = $('#viewer img');
const rail = $('#chapters'), menu = $('#menu'), contents = $('#toc');
const fallback = contents.innerHTML;
const activeNav = $$('nav a[href^="#"]');
const narrow = matchMedia('(max-width:780px)');
const text = document.body.dataset;
const dlg = () => $('dialog[open]');
let selection = 0, current, headings = [];
function inView(element, container) {
  if (!element) return;
  const {top, bottom} = element.getBoundingClientRect();
  const rect = container.getBoundingClientRect();
  if (top < rect.top + 12 || bottom > rect.bottom - 12) {
    container.scrollTop += top - rect.top - rect.height * .35;
  }
}
function drawer(open) {
  document.body.classList.toggle('drawer',open);
  menu.setAttribute('aria-expanded',String(open));
  if (open) {
    const active = $('nav a[aria-current]');
    inView(active,rail);
    active?.focus({preventScroll:true});
  }
}
function onScroll() {
  if (!headings.length) return;
  const selected = headings.filter(el => el.getBoundingClientRect().top <= 125).at(-1);
  contents.querySelectorAll('a').forEach(a => a.classList.toggle('active',a.hash === '#'+selected?.id));
}
function show(focus) {
  const target = document.getElementById(location.hash.slice(1));
  const article = target?.closest('article') || chapters[0];
  current = article;
  for (const a of chapters) a.hidden = a !== article;
  for (const link of activeNav) {
    if (link.hash === '#' + article.id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  drawer(false);
  inView($('nav a[aria-current]'),rail);
  document.title = article === chapters[0] ? pageTitle : article.dataset.nav + ' · ' + pageTitle;
  headings = [...article.querySelectorAll('h3')];
  const tocTitle = $('#toc-title');
  tocTitle.textContent = headings.length ? tocTitle.dataset.here : tocTitle.dataset.tasks;
  contents.innerHTML = fallback;
  if (headings.length) {
    contents.replaceChildren();
    for (const h of headings) {
      const a = document.createElement('a');
      a.href = '#'+h.id;
      a.textContent = h.textContent;
      contents.append(a);
    }
  } else {
    contents.querySelector('a[href="#'+article.id+'"]')?.remove();
  }
  if (focus) article.querySelector('h1').focus({preventScroll:true});
  if (target?.matches('h3')) target.scrollIntoView();
  else window.scrollTo(0,0);
  onScroll();
}
show(false);
addEventListener('scroll',onScroll,{passive:true});
addEventListener('hashchange',()=>show(true));
addEventListener('pageshow',()=>{ $('#lang').value=root.lang; $('#version').value=root.dataset.version; });
menu.onclick=()=>drawer(!document.body.classList.contains('drawer'));
narrow.addEventListener('change',()=>drawer(false));
$('#scrim').onclick=()=>drawer(false);
$('#theme').onclick=()=>{
  const theme=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=theme;
  try { localStorage.setItem('suteki-docs-theme',theme); } catch {}
};
for (const picker of [$('#lang'),$('#version')]) {
  picker.onchange=()=>{
    const key=location.hash.slice(1) || 'overview';
    const v=$('#version').value;
    const valid=chapters.some(c => c.id===key.split('--')[0]) &&
      !(v==='0.22.1' && ['offline','v-updates'].includes(key.split('--')[0])) &&
      !(['0.22.1','0.23.0.1','0.23.1.1'].includes(v) && ['replay','review-changes','accessibility'].includes(key.split('--')[0]));
    location.assign('../../'+v+'/'+$('#lang').value+'/#'+(valid?key:'overview'));
  };
}
for(const button of $$('.print'))button.onclick=()=>{drawer(false);window.print();};
for (const dialog of $$('dialog')) {
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  });
}
gallery.onclose=()=>{ photo.removeAttribute('src'); gallery.classList.remove('zoom'); };
photo.onclick=()=>gallery.classList.toggle('zoom');
document.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if(link.matches('.picture,.demo,.shot')){
    event.preventDefault();
    photo.src=link.href;
    photo.alt=link.querySelector('img')?.alt || link.textContent;
    gallery.showModal();
  } else if (link.getAttribute('href')?.startsWith('#') && link.hash!=='#content') {
    if(search.open) search.close();
    if(location.hash===link.hash){event.preventDefault();show(true);}
  }
});
const norm = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f\u064b-\u065f]/gu,'').replace(/[’']/g,'').replace(/\s+/gu,' ').trim();
const index = chapters.map(a=>{
  const parts=[...a.querySelectorAll('.text p,.text li,.text tr,.text pre,.text h3')].map(el=>el.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);
  return {id:a.id, name:a.dataset.nav, title:norm(a.dataset.nav+' '+a.querySelector('h1').textContent),
    parts:parts.map(p=>({p,clean:norm(p)})), all:norm(a.dataset.nav+' '+parts.join(' '))};
});
function select(n) {
  const links=Array.from(results.children).filter(e=>e.tagName==='A');
  if(!links.length)return;
  selection=(n+links.length)%links.length;
  links.forEach((link,i)=>{
    if(i===selection)link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  });
  inView(links[selection],results);
}
function find(){
  const q=norm(input.value);
  const words=[...new Set(q.split(' ').filter(Boolean))];
  const hits=index.filter(r=>words.every(w=>r.all.includes(w))).map(r=>{
    const score=words.filter(w=>r.title.includes(w)).length*5 + (r.title.includes(q)?12:0)+(r.all.includes(q)?2:0);
    return {r,score};
  }).sort((a,b)=>b.score-a.score);
  results.replaceChildren();
  for(const {r} of hits) {
    const link=document.createElement('a');
    link.href='#'+r.id;
    const title=document.createElement('strong');
    title.textContent=r.name;
    link.append(title);
    if(q){
      const part=r.parts.find(e=>e.clean.includes(q)) || r.parts.find(e=>words.every(w=>e.clean.includes(w))) || r.parts.find(e=>words.some(w=>e.clean.includes(w)));
      if(part){
        const start=Math.max(0,Math.min(...words.map(w=>part.clean.indexOf(w)).filter(i=>i>=0))-40);
        const span=document.createElement('span');
        span.textContent=(start?'…':'')+part.p.slice(start,start+148)+(part.p.length>start+148?'…':'');
        link.append(span);
      }
    }
    results.append(link);
  }
  $('#count').textContent=hits.length?String(hits.length):text.empty;
  if(!hits.length){
    const p=document.createElement('p');p.textContent=text.empty;results.append(p);
  }
  results.scrollTop=0;
  select(0);
}
function startSearch(){
  drawer(false);
  input.value='';
  search.showModal();
  find(); input.focus();
}
$('#find').onclick=startSearch;
input.addEventListener('input',find);
input.addEventListener('keydown',ev=>{
  if(ev.isComposing)return;
  if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();select(selection+(ev.key==='ArrowDown'?1:-1));}
  if(ev.key==='Enter'){ev.preventDefault();results.querySelector('[aria-current]')?.click();}
});
addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing)return;
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault(); if(search.open)search.close();else if(!dlg())startSearch();
  }else if(!dlg()&&e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.matches('select,input,textarea')){
    e.preventDefault();startSearch();
  }else if(!dlg()&&e.key==='Escape'&&document.body.classList.contains('drawer')){
    drawer(false);menu.focus();
  }
});
for(const snippet of $$('.snippet')){
  const button=document.createElement('button');
  button.type='button';
  button.title=text.copy;
  button.setAttribute('aria-label',text.copy);
  button.append($('#copy').content.cloneNode(true));
  button.onclick=async()=>{
    const pre=snippet.querySelector('pre');
    try {
      await navigator.clipboard.writeText(pre.textContent.trimEnd());
      button.classList.add('done');
      button.setAttribute('aria-label',text.done);
      setTimeout(()=>{button.classList.remove('done');button.setAttribute('aria-label',text.copy);},1600);
    } catch {
      const range=document.createRange();
      range.selectNodeContents(pre);
      const selected=window.getSelection();selected.removeAllRanges();selected.addRange(range);
    }
  };
  snippet.append(button);
}
})();
