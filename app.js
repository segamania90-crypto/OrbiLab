(()=>{
const L=document.documentElement.lang,N=new Intl.DisplayNames([L],{type:'region'}),Ne=new Intl.DisplayNames(['en'],{type:'region'});
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLocaleLowerCase(L);
const qEl=document.getElementById('q'),listEl=document.getElementById('list'),noneEl=document.getElementById('none');
const errMsg={'en':'Failed to load countries.','es':'Error al cargar países.','kk':'Елдер жүктелмеді.','ru':'Не удалось загрузить страны.'};
fetch('/data.json').then(r=>{if(!r.ok)throw new Error();return r.json()}).then(d=>{
d.countries.map(c=>[((d.o[L]&&d.o[L][c])||(L==='kk'&&d.kk[c])||N.of(c)),c]).sort((a,b)=>a[0].localeCompare(b[0],L)).forEach(([n,c])=>{
const li=document.createElement('li'),s=document.createElement('span');s.textContent=n;li.append(s);
for(const [k,u] of Object.entries(d.links)){const a=document.createElement('a');a.href=u;a.textContent=k;a.rel='sponsored noopener';a.target='_blank';a.setAttribute('aria-label',`${k}, ${n}`);li.append(a)}
li.dataset.search=norm(n)+' '+norm(d.o?.en?.[c] || Ne.of(c))+' '+(d.aliases?.[c]?norm(d.aliases[c]):'');
listEl.append(li)});
qEl.oninput=()=>{const v=norm(qEl.value.trim());let f=0;for(const li of listEl.children){li.hidden=!li.dataset.search.includes(v);if(!li.hidden)f++}noneEl.hidden=f>0}}).catch(()=>{if(listEl)listEl.innerHTML=`<li style="color:var(--a);padding:1rem">${errMsg[L]||errMsg.en}</li>`;if(noneEl)noneEl.hidden=true});
})();