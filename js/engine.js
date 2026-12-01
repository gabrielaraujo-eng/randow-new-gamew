import {R,SENS,ITEMS,CH,BY} from './data.js';
const PPB=1e9, KEY='randow.save';
const S0=()=>({v:1,coins:20,total:20,spent:0,run:20,xp:0,lvl:1,inv:{},up:{},ch:{wooden:1},ess:0,pn:0,opens:0,items:0,cnt:Array(10).fill(0),best:0,bestItem:null,streak:0,bestStreak:0,rec:[],recent:[],sold:0,bought:0,qd:{},ach:{},set:{fast:false,skip:false,snd:true}});
const migrate=d=>{const b=S0();const s={...b,...d,set:{...b.set,...(d.set||{})}};s.v=1;return s};
export let S=(()=>{try{return migrate(JSON.parse(localStorage.getItem(KEY)))}catch{return S0()}})();
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
export function reset(){S=S0();save()}
export function rint(n){const lim=Math.floor(4294967296/n)*n,a=new Uint32Array(1);do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n}
// ---- upgrades ----
export const UP=[
{id:'luck',n:'Sorte',b:25,g:1.16,max:200,e:l=>`+${(l*1.2).toFixed(1)} pontos de sorte`},
{id:'speed',n:'Velocidade de Abertura',b:40,g:1.2,max:15,e:l=>`Animações ${Math.round((1-1/(1+.1*l))*100)}% mais rápidas`},
{id:'coin',n:'Multiplicador de Moedas',b:30,g:1.17,max:100,e:l=>`x${(1+.1*l).toFixed(1)} moedas`},
{id:'value',n:'Valor dos Itens',b:60,g:1.18,max:100,e:l=>`+${l*8}% no valor de venda`},
{id:'disc',n:'Descoberta de Baús',b:120,g:1.22,max:20,e:l=>`-${Math.round((1-1/(1+.15*l))*100)}% no custo de desbloqueio`},
{id:'multi',n:'Abertura Múltipla',b:1500,g:3.2,max:4,e:l=>`Abre ${1+l} baús de uma vez`},
{id:'echo',n:'Eco da Fenda',b:5e4,g:1.3,max:30,pres:1,e:l=>`+${l*10}% de Essência por Ascensão`}];
export const lv=id=>S.up[id]||0;
export const luckPts=()=>lv('luck')*1.2+S.ess*.8+(S.lvl-1)*.3;
export const leff=()=>{const L=luckPts();return L/(L+80)};
export const coinMult=()=>(1+.1*lv('coin'))*(1+.05*S.ess);
export const valMult=()=>1+.08*lv('value');
export const upCost=u=>Math.floor(u.b*u.g**lv(u.id)*(1-Math.min(.4,.02*S.ess)));
export const unlockCost=c=>Math.ceil(c.unlock/(1+.15*lv('disc')));
export const multiN=()=>1+lv('multi');
export function weights(c,le=leff()){
 const w=R.map((_,i)=>c.o[i]?Math.round(PPB/c.o[i]*(1+SENS[i]*le)):0);
 let s=w.reduce((a,b)=>a+b,0);
 if(s>.9*PPB){const k=.9*PPB/s;for(let i=1;i<10;i++)w[i]=Math.floor(w[i]*k);s=w.reduce((a,b)=>a+b,0)}
 w[0]=PPB-s;return w}
export const itemP=(c,w,r)=>w[r]/PPB/ITEMS[r].length;
export const openCost=c=>{const w=weights(c,0);let ev=0;for(let r=0;r<=4;r++)ev+=w[r]/PPB*R[r].v;return Math.max(3,Math.ceil(ev*.45))};
export const sellVal=i=>Math.floor(R[i.r].v*i.m*valMult()*coinMult());
const need=l=>Math.floor(40*1.3**(l-1));
export const xpNeed=()=>need(S.lvl);
function addXp(x){S.xp+=x;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;gain(S.lvl*15)}}
function gain(n){S.coins+=n;S.total+=n;S.run+=n}
// ---- quests / achievements ----
export const Q=[
{id:'o10',n:'Abra 10 baús',g:10,p:s=>s.opens,r:30},{id:'o100',n:'Abra 100 baús',g:100,p:s=>s.opens,r:400},
{id:'r10',n:'Encontre 10 itens Raros',g:10,p:s=>s.cnt[2],r:150},{id:'l1',n:'Encontre um Lendário',g:1,p:s=>s.cnt[4],r:2500},
{id:'s50',n:'Venda 50 itens',g:50,p:s=>s.sold,r:200},{id:'u5',n:'Compre 5 upgrades',g:5,p:s=>s.bought,r:150},
{id:'a1',n:'Ascenda uma vez',g:1,p:s=>s.pn,r:25000}];
export const ACH=[
{id:'a0',n:'Primeira abertura',t:s=>s.opens>=1},{id:'a1',n:'Primeiro Raro',t:s=>s.cnt[2]>0},{id:'a2',n:'Primeiro Épico',t:s=>s.cnt[3]>0},
{id:'a3',n:'Primeiro Lendário',t:s=>s.cnt[4]>0},{id:'a4',n:'Primeiro Mítico',t:s=>s.cnt[5]>0},{id:'a5',n:'Encontrou um Secreto',t:s=>s.cnt[7]>0},
{id:'a6',n:'1.000 baús abertos',t:s=>s.opens>=1000},{id:'a7',n:'Primeira Ascensão',t:s=>s.pn>=1},{id:'a8',n:'Achado extremamente raro (1 em 100.000+)',t:s=>s.rec.length>0}];
export function check(){const n=[];for(const a of ACH)if(!S.ach[a.id]&&a.t(S)){S.ach[a.id]=1;n.push(a.n)}return n}
export function claim(id){const q=Q.find(x=>x.id===id);if(!q||S.qd[id]||q.p(S)<q.g)return false;S.qd[id]=1;gain(q.r);addXp(50);save();return true}
// ---- actions ----
export function unlockChest(id){const c=CH.find(x=>x.id===id),p=unlockCost(c);if(S.ch[id]||S.coins<p)return false;S.coins-=p;S.spent+=p;S.ch[id]=1;save();return true}
export function buyUp(id){const u=UP.find(x=>x.id===id),p=upCost(u);if(lv(id)>=u.max||S.coins<p||(u.pres&&S.pn<u.pres))return false;S.coins-=p;S.spent+=p;S.up[id]=lv(id)+1;S.bought++;save();return true}
export function open(c,n){
 const cost=openCost(c)*n;if(S.coins<cost||!S.ch[c.id])return null;
 S.coins-=cost;S.spent+=cost;const w=weights(c),list=[];
 for(let k=0;k<n;k++){
  let x=rint(PPB),r=0;while(r<9&&x>=w[r]){x-=w[r];r++}
  const it=ITEMS[r][rint(ITEMS[r].length)],p=itemP(c,w,r),e=S.inv[it.id]||(S.inv[it.id]={q:0,lock:0,nw:0});
  if(!e.q&&!e.seen)e.nw=1;const isNew=!e.seen;e.seen=1;e.q++;
  S.opens++;S.items++;S.cnt[r]++;addXp(4*(1+r*r));
  if(r>=2){S.streak++;S.bestStreak=Math.max(S.bestStreak,S.streak)}else S.streak=0;
  if(r>S.best||(r==S.best&&S.bestItem&&p<S.bestItem.p)){S.best=Math.max(r,S.best);}
  if(!S.bestItem||p<S.bestItem.p)S.bestItem={id:it.id,p};
  const ex=p<=1e-5;if(ex)S.rec.unshift({id:it.id,p,at:S.opens});
  const o={it,r,p,isNew,ex};list.push(o);S.recent.unshift({id:it.id,r,p});
 }
 S.recent.length=Math.min(S.recent.length,25);
 const best=list.reduce((a,b)=>b.r>a.r||(b.r==a.r&&b.p<a.p)?b:a);save();return{list,best}}
export function sell(id,all=true){const e=S.inv[id];if(!e||e.lock||!e.q)return 0;const q=all?e.q:1,g=sellVal(BY[id])*q;e.q-=q;S.sold+=q;gain(g);save();return g}
export function sellBulk(maxR){let g=0;for(const id in S.inv){const e=S.inv[id],it=BY[id];if(it.r<=maxR&&!e.lock&&e.q>1){const q=e.q-1;g+=sellVal(it)*q;e.q=1;S.sold+=q}}gain(g);save();return g}
export const lock=id=>{S.inv[id].lock^=1;save()};
export const invValue=()=>Object.entries(S.inv).reduce((a,[id,e])=>a+sellVal(BY[id])*e.q,0);
export const presReq=()=>2e6*4**S.pn;
export const presGain=()=>Math.floor(Math.sqrt(S.run/2e5)*(1+.1*lv('echo')));
export const canPres=()=>S.run>=presReq()&&presGain()>0;
export function prestige(){if(!canPres())return false;const g=presGain();S.ess+=g;S.pn++;S.coins=20;S.run=20;S.up={};S.ch={wooden:1};save();return true}
