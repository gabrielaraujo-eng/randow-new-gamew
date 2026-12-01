export const R=[
{n:'Comum',c:'#9aa3b8',v:2},{n:'Incomum',c:'#5be37d',v:6},{n:'Raro',c:'#4aa8ff',v:25},
{n:'Épico',c:'#b25cff',v:150},{n:'Lendário',c:'#ffc861',v:1500},{n:'Mítico',c:'#ff4d6d',v:2e4},
{n:'Divino',c:'#fff3b0',v:3e5},{n:'Secreto',c:'#14f1c0',v:5e6},{n:'Celestial',c:'#7df0ff',v:1e8},{n:'Transcendente',c:'#ff3df0',v:3e9}];
// luck sensitivity per rarity: extreme tiers get small bonuses, never "common"
export const SENS=[0,.6,.9,1.3,1.8,2.4,3,3.6,4.2,4.8];
const ADJ=['de Cinza','de Musgo','de Vidro','de Brasa','de Ouro','de Sangue Lunar','de Luz Santa','do Silêncio','das Estrelas','do Vazio'];
const NOUN=['Seixo Graveto Botão Caco','Lanterna Pluma Moeda Chave','Bússola Espelho Sino Ampulheta','Coroa Cálice Adaga Orbe','Espada Fênix Tomo Égide','Serpente Eclipse Cetro Selo','Serafim Trono Relicário Coro','Portal Sussurro Cifra Máscara','Nebulosa Cometa Tear Hino','Paradoxo Eco Origem Zero'].map(s=>s.split(' '));
export const ITEMS=R.map((_,r)=>NOUN[r].map((n,k)=>({id:`r${r}i${k}`,r,n:`${n} ${ADJ[r]}`,m:1+k*.12,d:`Relíquia de raridade ${R[r].n.toLowerCase()}, arrancada de uma dimensão quebrada.`})));
export const ALL=ITEMS.flat(), BY=Object.fromEntries(ALL.map(i=>[i.id,i]));
// o[i] = "1 in N" for rarity i (0 = impossible). Common takes the remainder.
export const CH=[
{id:'wooden',n:'Baú de Madeira',unlock:0,hue:28,o:[0,2.5,15,150,0,0,0,0,0,0]},
{id:'bronze',n:'Baú de Bronze',unlock:250,hue:20,o:[0,3,8,60,1500,0,0,0,0,0]},
{id:'silver',n:'Baú de Prata',unlock:2500,hue:210,o:[0,3,6,35,500,2e4,0,0,0,0]},
{id:'gold',n:'Baú de Ouro',unlock:3e4,hue:45,o:[0,4,6,30,300,3000,1e5,0,0,0]},
{id:'crystal',n:'Baú de Cristal',unlock:4e5,hue:185,o:[0,4,5,20,150,1000,3e4,1e6,0,0]},
{id:'mythic',n:'Baú Mítico',unlock:6e6,hue:350,o:[0,4,5,15,100,500,1e4,3e5,1e7,0]},
{id:'void',n:'Baú do Vazio',unlock:1e8,hue:275,o:[0,4,5,12,60,300,3000,1e5,3e6,1e8]},
{id:'celestial',n:'Baú Celestial',unlock:2e9,hue:300,o:[0,4,4,10,40,150,1000,3e4,1e6,1e7]}];
export function emblem(it,size=64){let h=0;for(const ch of it.id)h=(h*31+ch.charCodeAt(0))>>>0;
const c=R[it.r].c,s=3+h%6,rot=(h>>3)%360;
const P=(rad,o=0)=>Array.from({length:s},(_,i)=>{const a=i/s*6.2832+o;return (50+rad*Math.cos(a)).toFixed(1)+','+(50+rad*Math.sin(a)).toFixed(1)}).join(' ');
return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" class="emb"><g transform="rotate(${rot} 50 50)"><polygon points="${P(44)}" fill="${c}22" stroke="${c}" stroke-width="3"/><polygon points="${P(26,3.1416/s)}" fill="${c}" opacity=".85"/><circle cx="50" cy="50" r="${6+h%7}" fill="#0a0714"/></g></svg>`}
export function chestSVG(h,t){const L=(s,l)=>`hsl(${h} ${s}% ${l}%)`,st=L(90,72),o='stroke="#0b0916" stroke-width="4" stroke-linejoin="round"';
const rings=Array.from({length:Math.min(3,Math.ceil(t/3))},(_,i)=>`<ellipse class="ring" cx="100" cy="104" rx="92" ry="${24+i*10}" stroke="${st}" stroke-dasharray="${5+i*3} ${9+i*4}" style="animation-duration:${6+i*3}s;animation-direction:${i%2?'reverse':'normal'}"/>`).join('');
const shards=Array.from({length:2+t},(_,i)=>{const x=100+(i%2?1:-1)*(78+(i*13)%26),y=44+(i*37)%100;return `<polygon class="fl" style="animation-delay:${i*.35}s" points="${x},${y-9} ${x+6},${y+5} ${x-6},${y+5}" fill="${L(100,75)}"/>`}).join('');
return `<svg viewBox="0 20 200 170" class="csvg"><defs><linearGradient id="b${t}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${L(100,85)}"/><stop offset="1" stop-color="${L(100,70)}" stop-opacity="0"/></linearGradient></defs>${rings}
<g class="body"><polygon points="40,90 100,118 100,170 40,142" fill="${L(55,34)}" ${o}/><polygon points="100,118 160,90 160,142 100,170" fill="${L(55,22)}" ${o}/><polyline points="55,114 63,128 54,137 68,144" fill="none" stroke="${st}" stroke-width="1.5" opacity=".8"/><polyline points="132,130 140,120 134,142" fill="none" stroke="${st}" stroke-width="1.5" opacity=".8"/></g>
<polygon points="40,90 100,62 160,90 100,118" fill="${L(60,12)}"/><polygon class="beam" points="82,104 118,104 160,-30 40,-30" fill="url(#b${t})"/><circle class="gem" cx="100" cy="98" r="9" fill="${L(100,88)}"/>
<g class="lid"><polygon points="40,66 100,94 100,118 40,90" fill="${L(55,38)}" ${o}/><polygon points="100,94 160,66 160,90 100,118" fill="${L(55,28)}" ${o}/><polygon points="100,38 160,66 100,94 40,66" fill="${L(65,52)}" ${o}/><polyline points="100,50 128,66 100,82 72,66 100,50" fill="none" stroke="${st}" stroke-width="1.2" opacity=".8"/><polyline points="44,68 100,40 156,68" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".55"/></g>${shards}</svg>`}
