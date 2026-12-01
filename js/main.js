import {R,ITEMS,ALL,BY,CH,emblem,chestSVG} from './data.js';
import * as E from './engine.js';
const $=s=>document.querySelector(s),app=$('#app');
let tab='open',cur='wooden',q='',sort='rar',showUnk=true,busy=false;
const TABS=[['open','Abrir'],['chests','Baús'],['bag','Mochila'],['up','Upgrades'],['asc','Ascender'],['quest','Metas'],['stats','Status']];
const SUF=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
const fmt=n=>{n=Math.floor(n);if(n<1000)return''+n;const e=Math.min(11,Math.floor(Math.log10(n)/3));return (n/1000**e).toFixed(2).replace(/\.?0+$/,'')+SUF[e]};
const oddsT=p=>p>=.01?(p*100).toFixed(p>=.1?0:1)+'%':'1 em '+Math.round(1/p).toLocaleString('pt-BR');
const col=r=>`style="--c:${R[r].c}"`,wait=ms=>new Promise(r=>setTimeout(r,ms));
const chestOf=id=>CH.find(c=>c.id===id);
// ---- audio ----
let ac;const beep=(f,d=.15,t='sine',v=.08,dl=0)=>{if(!E.S.set.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+dl;o.type=t;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*1.5,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}};
const fanfare=r=>{for(let i=0;i<=Math.min(r+1,8);i++)beep(220*1.26**i,.35,r>5?'sawtooth':'triangle',.06,i*.09)};
// ---- particles ----
const cv=$('#fx'),cx=cv.getContext('2d');let P=[];
const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
function burst(color,n,pw=6,x=innerWidth/2,y=innerHeight*.45){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*pw;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,l:1,d:.01+Math.random()*.02,c:color,z:1+Math.random()*3})}}
(function loop(){cx.clearRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='lighter';
 if(P.length<250&&Math.random()<.3)P.push({x:Math.random()*cv.width,y:cv.height+5,vx:(Math.random()-.5)*.4,vy:-.6-Math.random(),l:.7,d:.003,c:R[E.S.best].c,z:1.5});
 P=P.filter(p=>p.l>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.02;p.l-=p.d;cx.globalAlpha=Math.max(0,p.l);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.z,0,6.283);cx.fill()}requestAnimationFrame(loop)})();
function ask(t,b,ok,fn,bad){const m=$('#md');m.innerHTML=`<div class="dlg"><h2>${t}</h2><p>${b}</p><div class="row"><button class="b" id="mn">Cancelar</button><button class="b ${bad?'bad':'go'}" id="my">${ok}</button></div></div>`;m.hidden=false;$('#mn').onclick=()=>m.hidden=true;$('#my').onclick=()=>{m.hidden=true;fn()}}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;$('#toasts').append(d);setTimeout(()=>d.remove(),2600)}
function after(){E.check().forEach(n=>toast('Conquista: '+n));E.save();head()}
function head(){const S=E.S;$('#coins').textContent=fmt(S.coins);$('#lvl').textContent='Nv '+S.lvl;$('#xpb').style.width=S.xp/E.xpNeed()*100+'%'}
// ---- opening ----
async function openFlow(n){
 if(busy)return;const c=chestOf(cur),S=E.S,res=E.open(c,n);if(!res){toast('Moedas insuficientes');return}
 busy=true;head();const w=$('.chestwrap'),r=res.best.r,sk=S.set.skip;
 const ms=sk?0:Math.min(3200,450+r*380)*(S.set.fast?.4:1)/(1+.1*E.lv('speed'));
 document.body.style.setProperty('--glow',R[r].c);
 if(ms){w.classList.add('shake');document.body.style.setProperty('--sh',Math.min(8,1+r));if(r>=4)document.body.classList.add('shk');beep(110,ms/1000,'sawtooth',.05);
  setTimeout(()=>burst(R[r].c,20+r*14,3+r*.5),ms*.5);await wait(ms)}
 w.classList.remove('shake');document.body.classList.remove('shk');w.classList.add('open');
 burst(R[r].c,40+r*40,5+r);if(navigator.vibrate)navigator.vibrate(r>=4?[60,40,120]:30);fanfare(r);
 await wait(ms?300:0);reveal(res);busy=false}
function reveal(res){const b=res.best,r=b.r,it=b.it,el=$('#rv');
 const others=res.list.filter(x=>x!==b),big=r>=4;
 el.className='rv'+(r>=7?' mega':'');el.style.setProperty('--c',R[r].c);
 el.innerHTML=`<div class="twin">${big?emblem(it,70):''}${emblem(it,big?150:110).replace('class="emb"','class="emb main"')}${big?emblem(it,70):''}</div>
 <div class="rar">${R[r].n}${b.isNew?' · Novo':''}</div><h1>${it.n}</h1><div class="dim">Chance: ${oddsT(b.p)} · vale ${fmt(E.sellVal(it))}</div>
 ${b.ex?`<div class="toast">Achado recorde! Após ${fmt(E.S.opens)} baús abertos</div>`:''}
 ${others.length?`<div class="dim">+${others.length} a mais: ${others.map(o=>`<span style="color:${R[o.r].c}">${o.it.n}</span>`).join(', ')}</div>`:''}
 <button class="b go" id="ok">Continuar</button>`;
 el.hidden=false;if(r>=7){burst(R[r].c,300,12);beep(55,1.2,'sawtooth',.1)}
 $('#ok').onclick=()=>{el.hidden=true;go(tab);after()}}
// ---- views ----
const oddsTable=c=>{const w=E.weights(c);return `<div class="odds">${R.map((x,i)=>w[i]?`<div class="o" ${col(i)}><span>${x.n}</span><b>${oddsT(w[i]/1e9)}</b></div>`:'').join('')}</div>`};
const V={
open(){const c=chestOf(cur),S=E.S,i=CH.indexOf(c),n=Math.min(E.multiN(),Math.max(1,Math.floor(S.coins/E.openCost(c)))),cost=E.openCost(c);
 return `<div class="stage"><svg class="rift" viewBox="0 0 100 300" preserveAspectRatio="none"><polyline points="52,0 44,38 58,80 42,122 57,166 46,208 58,254 50,300"/><polyline points="44,38 30,52 M58,80 74,96 M42,122 26,138 M57,166 70,176" /></svg><div class="row" style="width:100%"><button class="b" data-a="prev">‹</button><div style="text-align:center"><h2>${c.n}</h2><div class="dim">${fmt(cost)} por abertura · sorte ${(E.leff()*100).toFixed(1)}%</div></div><button class="b" data-a="next">›</button></div>
 <div class="chestwrap" data-a="open1" style="--glow:hsl(${c.hue} 80% 55%)">${chestSVG(c.hue,i)}</div>
 <div class="row" style="margin-top:14px;gap:8px"><button class="b go" data-a="open1" ${S.coins<cost?'disabled':''}>Abrir</button>${E.multiN()>1?`<button class="b" data-a="openN" ${S.coins<cost?'disabled':''}>Abrir x${n}</button>`:''}</div></div>
 <details class="panel"><summary>Chances de drop (com a sua sorte)</summary>${oddsTable(c)}</details>
 <div class="panel"><div class="row"><span>Últimos achados</span></div><div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:4px;margin-top:6px">${S.recent.slice(0,10).map(x=>emblem(BY[x.id],34)).join('')||'<span class="dim">Abra seu primeiro baú.</span>'}</div></div>`},
chests(){const S=E.S;return '<h2>Baús</h2>'+CH.map((c,i)=>{const own=S.ch[c.id],p=E.unlockCost(c);
 return `<div class="panel"><div class="row"><div style="width:70px">${chestSVG(c.hue,i)}</div><div style="flex:1"><h3>${c.n}</h3><div class="dim">${fmt(E.openCost(c))} por abertura</div></div>
 ${own?`<button class="b" data-a="sel" data-id="${c.id}">Selecionar</button>`:`<button class="b go" data-a="unl" data-id="${c.id}" ${S.coins<p?'disabled':''}>Desbloquear ${fmt(p)}</button>`}</div>
 <details><summary class="dim">Recompensas possíveis</summary>${oddsTable(c)}<div class="dim" style="margin-top:6px">${R.map((x,r)=>c.o[r]||r==0?`<span style="color:${x.c}">${ITEMS[r].map(i=>i.n).join(', ')}</span>`:'').join('<br>')}</div></details></div>`}).join('')},
bag(){const S=E.S;let l=ALL.filter(i=>(q?i.n.toLowerCase().includes(q.toLowerCase()):true));
 const have=i=>(S.inv[i.id]||{q:0}).q,seen=i=>S.inv[i.id]&&S.inv[i.id].seen;
 if(!showUnk)l=l.filter(seen);
 l.sort((a,b)=>sort=='rar'?b.r-a.r:sort=='val'?E.sellVal(b)-E.sellVal(a):sort=='qty'?have(b)-have(a):((S.inv[b.id]||{}).nw||0)-((S.inv[a.id]||{}).nw||0));
 return `<h2>Mochila</h2><div class="panel"><div class="row" style="flex-wrap:wrap"><input id="q" placeholder="Buscar" value="${q}" style="flex:1;min-width:120px"><select id="so"><option value="rar" ${sort=='rar'?'selected':''}>Raridade</option><option value="val" ${sort=='val'?'selected':''}>Valor</option><option value="qty" ${sort=='qty'?'selected':''}>Quantidade</option><option value="new" ${sort=='new'?'selected':''}>Novos primeiro</option></select></div>
 <div class="row" style="margin-top:8px;flex-wrap:wrap"><span class="dim">${Object.values(S.inv).filter(e=>e.seen).length}/${ALL.length} encontrados · mochila vale ${fmt(E.invValue())}</span><span><button class="b" data-a="unk">${showUnk?'Ocultar':'Mostrar'} não encontrados</button> <button class="b" data-a="sellb">Vender repetidos até Raro</button></span></div></div>
 <div class="grid">${l.map(i=>{const e=S.inv[i.id];if(!e||!e.seen)return `<div class="item q" ${col(i.r)}>${emblem(i,56)}<b>???</b><small>${R[i.r].n}</small></div>`;
 return `<div class="item ${i.r>=3?'hi':''} ${e.lock?'lock':''}" ${col(i.r)}>${e.nw?'<span class="tag">NOVO</span>':''}${emblem(i,56)}<b>${i.n}</b><small>${R[i.r].n} · x${e.q}</small><div class="dim">${fmt(E.sellVal(i))} cada</div>
 <div class="mini"><button class="b" data-a="lk" data-id="${i.id}">${e.lock?'Destravar':'Travar'}</button><button class="b" data-a="sell" data-id="${i.id}" ${e.lock||!e.q?'disabled':''}>Vender</button></div></div>`}).join('')}</div>`},
up(){const S=E.S;return '<h2>Upgrades</h2>'+E.UP.map(u=>{const l=E.lv(u.id),p=E.upCost(u),mx=l>=u.max,lk=u.pres&&S.pn<u.pres;
 return `<div class="panel"><div class="row"><div><h3>${u.n} · Nv ${l}/${u.max}</h3><div class="dim">Agora: ${u.e(l)}</div><div class="dim">${mx?'Máximo':'Próximo: '+u.e(l+1)}</div></div>
 <button class="b go" data-a="buy" data-id="${u.id}" ${mx||lk||S.coins<p?'disabled':''}>${lk?'Requer Ascensão':mx?'Máx':fmt(p)}</button></div></div>`}).join('')},
asc(){const S=E.S,ok=E.canPres();return `<h2>Ascensão</h2><div class="panel"><p>Colapse a rodada para ganhar Essência: sorte permanente, +5% de moedas e −2% no preço dos upgrades por ponto (máx. −40%).</p>
 <div class="bar"><i style="width:${Math.min(100,S.run/E.presReq()*100)}%"></i></div><div class="dim">Moedas ganhas nesta rodada: ${fmt(S.run)} / ${fmt(E.presReq())}</div></div>
 <div class="kv"><div>Essência atual<b>${S.ess}</b></div><div>Ganho ao ascender<b>+${ok?E.presGain():0}</b></div></div>
 <div class="panel" style="margin-top:10px"><h3>Reinicia</h3><div class="dim">Moedas, upgrades e baús desbloqueados</div><h3 style="margin-top:8px">Mantém</h3><div class="dim">Mochila, nível, metas, estatísticas, recordes e Essência</div></div>
 <button class="b go" data-a="asc" ${ok?'':'disabled'} style="width:100%">${ok?'Ascender':'Requisitos não atingidos'}</button>`},
quest(){const S=E.S;return '<h2>Metas</h2>'+E.Q.map(g=>{const p=Math.min(g.g,g.p(S)),done=S.qd[g.id];return `<div class="panel"><div class="row"><div><h3>${g.n}</h3><div class="dim">${fmt(p)}/${fmt(g.g)} · ${fmt(g.r)} moedas + 50 XP</div></div><button class="b go" data-a="cl" data-id="${g.id}" ${done||p<g.g?'disabled':''}>${done?'Resgatado':'Resgatar'}</button></div><div class="bar"><i style="width:${p/g.g*100}%"></i></div></div>`}).join('')
 +'<h2>Conquistas</h2><div class="panel">'+E.ACH.map(a=>`<div class="row"><span ${S.ach[a.id]?'':'class="dim"'}>${S.ach[a.id]?'✔':'○'} ${a.n}</span></div>`).join('')+'</div>'},
stats(){const S=E.S;const kv=[['Baús abertos',S.opens],['Itens encontrados',S.items],['Maior raridade',R[S.best].n],['Item mais raro',S.bestItem?BY[S.bestItem.id].n+' ('+oddsT(S.bestItem.p)+')':'-'],['Moedas ganhas',fmt(S.total)],['Moedas gastas',fmt(S.spent)],['Ascensões',S.pn],['Sorte',(E.leff()*100).toFixed(1)+'%'],['Melhor sequência (Raro+)',S.bestStreak],['Valor da mochila',fmt(E.invValue())]];
 return `<h2>Estatísticas</h2><div class="kv">${kv.map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')}</div>
 <h2 style="margin-top:14px">Recordes</h2><div class="panel">${S.rec.slice(0,8).map(r=>`<div class="row" ${col(BY[r.id].r)}><span style="color:var(--c)">${BY[r.id].n}</span><span class="dim">${oddsT(r.p)} · baú nº ${r.at.toLocaleString('pt-BR')}</span></div>`).join('')||'<span class="dim">Encontre algo mais raro que 1 em 100.000.</span>'}</div>
 <h2>Configurações</h2><div class="panel"><div class="row" style="flex-wrap:wrap"><button class="b" data-a="set" data-id="fast">Animações rápidas: ${S.set.fast?'ligado':'desligado'}</button><button class="b" data-a="set" data-id="skip">Pular animações: ${S.set.skip?'ligado':'desligado'}</button><button class="b" data-a="set" data-id="snd">Som: ${S.set.snd?'ligado':'desligado'}</button></div>
 <div style="margin-top:10px"><button class="b bad" data-a="rst">Resetar progresso</button></div><div class="dim" style="margin-top:8px">O progresso é salvo automaticamente neste navegador.</div></div>
 <h2>Créditos</h2><div class="panel"><div class="dim">Criado por</div><h3 style="margin-top:4px">Gabriel Lúcio de Araújo</h3><div class="dim">Randow New Gamew · versão v1.3</div></div>`}};
function go(t){tab=t;app.innerHTML=V[t]();$('#nav').innerHTML=TABS.map(([k,n])=>`<button class="${k==t?'on':''}" data-t="${k}">${n}</button>`).join('');head();
 const s=$('#q');if(s)s.oninput=e=>{q=e.target.value;const p=e.target.selectionStart;go('bag');const n=$('#q');n.focus();n.setSelectionRange(p,p)};
 const so=$('#so');if(so)so.onchange=e=>{sort=e.target.value;go('bag')}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t)return go(t.dataset.t);
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,id=b.dataset.id,S=E.S;
 const ids=CH.filter(c=>S.ch[c.id]).map(c=>c.id),mv=d=>{cur=ids[(ids.indexOf(cur)+d+ids.length)%ids.length];go('open')};
 if(a=='open1')return openFlow(1);if(a=='openN')return openFlow(Math.min(E.multiN(),Math.floor(S.coins/E.openCost(chestOf(cur)))));
 if(a=='prev')return mv(-1);if(a=='next')return mv(1);
 if(a=='sel'){cur=id;return go('open')}
 if(a=='unl'){E.unlockChest(id)&&toast('Baú desbloqueado')}
 else if(a=='buy'){E.buyUp(id)&&beep(660,.12)}
 else if(a=='sell'){const g=E.sell(id);g&&toast('+'+fmt(g)+' moedas');beep(880,.08)}
 else if(a=='sellb'){toast('+'+fmt(E.sellBulk(2))+' moedas')}
 else if(a=='lk')E.lock(id);else if(a=='unk')showUnk=!showUnk;
 else if(a=='cl'){E.claim(id)&&toast('Recompensa resgatada')}
 else if(a=='asc'){ask('Ascender?',`Você ganha +${E.presGain()} de Essência. Moedas, upgrades e baús desbloqueados são reiniciados. Você mantém a mochila, o nível, as metas e os recordes.`,'Ascender',()=>{E.prestige();cur='wooden';burst('#f0d9a0',200,10);toast('Você ascendeu');go('open');after()});return}
 else if(a=='set')S.set[id]=!S.set[id];
 else if(a=='rst'){ask('Apagar todo o progresso?','Tudo será apagado: moedas, mochila, upgrades, recordes e Essência. Isso não pode ser desfeito.','Apagar tudo',()=>{E.reset();cur='wooden';go('open');toast('Progresso apagado')},1);return}
 const keep=scrollY;go(tab);scrollTo(0,keep);after()});
setInterval(E.save,5000);addEventListener('beforeunload',E.save);
// dev check: window.simulate(chestId,n) compares real vs displayed odds
window.simulate=(id,n=1e6)=>{const c=chestOf(id),w=E.weights(c),k=Array(10).fill(0);for(let i=0;i<n;i++){let x=E.rint(1e9),r=0;while(r<9&&x>=w[r]){x-=w[r];r++}k[r]++}return R.map((r,i)=>({r:r.n,real:k[i]/n,shown:w[i]/1e9}))};
go('open');
