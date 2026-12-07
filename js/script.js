document.querySelectorAll('#anuncios video').forEach(v=>v.addEventListener('play',()=>document.querySelectorAll('#anuncios video').forEach(o=>{if(o!==v)o.pause()})))

(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
var sel='.strip li,.ch,.sub,.cat,.mhead,.card,.pc,.dc,.build,.hb,#anuncios .ad';
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);el.classList.add('in');setTimeout(function(){el.classList.remove('rv','in');el.style.transitionDelay=''},1100)})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
function arm(root){root.querySelectorAll(sel).forEach(function(el){if(el.dataset.rv)return;el.dataset.rv=1;var r=el.getBoundingClientRect();if(r.top<innerHeight*.9&&r.bottom>0)return;var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(i,5)*80+'ms';el.classList.add('rv');io.observe(el)})}
arm(document);
var mg=document.getElementById('mg');if(mg)new MutationObserver(function(){arm(mg)}).observe(mg,{childList:true});
var ci=document.querySelector('.icon i');if(ci)new MutationObserver(function(){ci.classList.remove('bump');void ci.offsetWidth;ci.classList.add('bump')}).observe(ci,{childList:true,characterData:true,subtree:true});
})()

const $=s=>document.querySelector(s),d=$('#d'),TEL='+355 123456789';
function show(t,h){$('#dt').textContent=t;$('#db').innerHTML=h;d.showModal()}
const views={
pedido:()=>{show('Faça seu pedido','<p>Ligue ou envie mensagem para a nossa tele-pizza. Nosso número:</p><span class="tel">'+TEL+'</span><p><button class="btn red" id="cp" type="button">Copiar número</button></p>');$('#cp').onclick=e=>{const b=e.currentTarget;const sel=()=>{getSelection().selectAllChildren($('.tel'));b.textContent='Número selecionado'};navigator.clipboard?navigator.clipboard.writeText(TEL).then(()=>b.textContent='Número copiado',sel):sel()}},
cardapio:()=>show('As clássicas','<ul>'+['Calabresa','Margherita','Portuguesa','Quatro Queijos','Frango com Catupiry'].map(n=>'<li><span>'+n+'</span><span>R$ 00,00</span></li>').join('')+'</ul><p>Sabores e preços de exemplo.</p>')};
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>views[b.dataset.open]());
document.querySelectorAll('[data-s]').forEach(a=>a.onclick=e=>{e.preventDefault();$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');const t=a.dataset.s;if(t==='Início')return;if(t==='Cardápio')return views.cardapio();if(t==='Pedir online'||t==='Contato')return views.pedido();show(t,'<p>Esta seção será criada na próxima etapa do site.</p>')});
$('#menu').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
const PIC={'Pizza doce de chocolate':'assets/img-08.webp','Brownie':'assets/img-09.webp','Pudim':'assets/img-10.webp','Combo Casal Econômico':'assets/img-11.webp','Combo Casal Especial':'assets/img-12.webp','Combo Casal Romântico':'assets/img-13.webp','Refrigerante':'assets/img-14.webp','Suco natural':'assets/img-15.webp','Água mineral':'assets/img-16.webp','Batata frita':'assets/img-17.webp','Pão de alho':'assets/img-18.webp','Anéis de cebola':'assets/img-19.webp','Calabresa':'assets/img-20.webp','Margherita':'assets/img-21.webp','Frango com Catupiry':'assets/img-22.webp','Portuguesa':'assets/img-23.webp','Quatro Queijos':'assets/img-24.webp'};
const fmtP=n=>'R$ '+n.toFixed(2).replace('.',',');
const PRICE={'Combo Casal Econômico':49.9,'Combo Casal Especial':79.9,'Combo Casal Romântico':89.9,'Chocolate com Morango':20,'Banana com Canela':20,'Romeu e Julieta':22,'Brigadeiro':30,'Prestígio':25,'Doce de Leite':35,'Calabresa':42,'Margherita':35,'Frango com Catupiry':35,'Portuguesa':25,'Quatro Queijos':50,'Pepperoni':20,'Mexicana':29,'Vegetariana':35,'Atum':40};
const CPIC={'Chocolate com Morango':'assets/img-25.webp','Banana com Canela':'assets/img-26.webp','Romeu e Julieta':'assets/img-27.webp','Brigadeiro':'assets/img-28.webp','Prestígio':'assets/img-29.webp','Doce de Leite':'assets/img-30.webp','Calabresa':'assets/img-31.webp','Margherita':'assets/img-32.webp','Portuguesa':'assets/img-33.webp','Quatro Queijos':'assets/img-34.webp','Frango com Catupiry':'assets/img-35.webp','Pepperoni':'assets/img-36.webp','Mexicana':'assets/img-37.webp','Vegetariana':'assets/img-38.webp','Atum':'assets/img-39.webp'};
const MENU={
pizzas:['Pizzas Populares',[['MAIS VENDIDA','Calabresa','Calabresa fatiada, cebola, muçarela e azeitona.'],['ESCOLHA DO CHEF','Margherita','Molho de tomate, muçarela, tomate fresco e manjericão.'],['NOVA','Frango com Catupiry','Frango desfiado, catupiry cremoso e muçarela.'],['','Portuguesa','Presunto, ovo, cebola, ervilha e muçarela.'],['','Quatro Queijos','Muçarela, provolone, parmesão e gorgonzola.']]],
acomp:['Acompanhamentos',[['','Batata frita','Porção crocante, com sal e orégano.'],['','Pão de alho','Recheado com alho e queijo gratinado.'],['','Anéis de cebola','Empanados e fritos na hora.']]],
bebidas:['Bebidas',[['','Refrigerante','Escolha o seu sabor favorito.'],['','Suco natural','Feito na hora, sabores do dia.'],['','Água mineral','Com ou sem gás.']]],
combos:['Combos',[['','Combo Casal Econômico','1 pizza individual (25 cm), 1 refrigerante lata 350 ml e 1 porção pequena de batatas fritas.'],['','Combo Casal Especial','Pizza, refrigerante e batatas fritas para dividir a dois.'],['','Combo Casal Romântico','2 pizzas grandes (até 2 sabores cada), 1 Guaraná de 2 litros, 1 porção grande de batatas fritas e 1 porção de pão de alho.']]],
doces:['Sobremesas',[['','Pizza doce de chocolate','Chocolate ao leite e granulado.'],['','Brownie','Com calda quente de chocolate.'],['','Pudim','Receita da casa.']]],
promos:['Promoções',[['PROMO','Terça em dobro','Compre 1 pizza e leve 2! Promoção especial de terça-feira.'],['PROMO','Combo da semana','Preço especial por tempo limitado.'],['PROMO','Frete grátis','Em pedidos acima de um valor mínimo.']]]
};
let cat='pizzas',more=false,cart=0;
const ci=$('.icon i'),cartBtn=ci.parentElement;
const f2=n=>Number.isInteger(n)?String(n):n.toFixed(2).replace('.',',');
const rng=(a,b)=>a===b?'R$ '+f2(a):'R$ '+f2(a)+'–'+f2(b);
const big=(a,b)=>a===b?'R$ '+a.toFixed(2).replace('.',','):rng(a,b);
const SIDES={'Batata frita':[['Pequena',12],['Média',18],['Grande',25],['Família',35]],'Pão de alho':[['Pequena',5],['Unidade média',7],['Unidade grande',10],['Porção (4 unidades)',20]],'Anéis de cebola':[['Pequena',12],['Média',16],['Grande',22],['Família',30]],
'Refrigerante':[['Lata 350 ml',4],['Garrafa 600 ml',6],['Garrafa 1 litro',7],['Garrafa 1,5 litro',9],['Garrafa 2 litros',11]],
'Suco natural':[['Copo 300 ml',6],['Copo 400 ml',8],['Garrafa 500 ml',9],['Garrafa 1 litro',15]],
'Pizza doce de chocolate':[['Pequena',20],['Média',30],['Grande',40],['Família',55]],
'Brownie':[['Tradicional',9.9],['Com Nutella',14.9],['Com gelado',17.9]],
'Pudim':[['Fatia pequena',6],['Fatia média',8],['Fatia grande',12],['Pudim inteiro pequeno',25],['Pudim inteiro grande',45]],
'Água mineral':[['Garrafa 300 ml',2,3],['Garrafa 500 ml',2.5,4],['Garrafa 1 litro',4,6],['Garrafa 1,5 litro',5,8],['Garrafa 2 litros',6,10]]};
const def=n=>SIDES[n].length<4?0:1;
const bigz=z=>big(z[1],z[2]===undefined?z[1]:z[2]);
const sideHtml=n=>'<div class="sz" role="group" aria-label="Tamanho">'+SIDES[n].map((z,k)=>{const h=z[2]===undefined?z[1]:z[2];return '<button type="button" class="szb" data-n="'+z[0]+'" data-p="'+z[1]+'" data-h="'+h+'" data-t="'+bigz(z)+'" aria-pressed="'+(k===def(n))+'"><b>'+z[0]+'</b><small>'+rng(z[1],h)+'</small></button>'}).join('')+'</div>';

function render(){const q=$('#q').value.trim().toLowerCase();
let list=q?Object.values(MENU).flatMap(m=>m[1]).filter(i=>(i[1]+' '+i[2]).toLowerCase().includes(q)):MENU[cat][1];
const lim=!q&&!more&&list.length>3?3:list.length;
$('#mt').textContent=q?'Resultados':MENU[cat][0];
$('#all').hidden=q||list.length<=3;$('#all').textContent=more?'Ver menos':'Ver todas →';
$('#mg').innerHTML=list.slice(0,lim).map((i,n)=>'<article class="card"><div class="ph">'+(PIC[i[1]]?'<img src="'+PIC[i[1]]+'" alt="'+i[1]+'">':'')+(i[0]?'<span class="tag'+(n%2?' o':'')+'">'+i[0]+'</span>':'')+'</div><div class="cb"><h3>'+i[1]+'</h3><p>'+i[2]+'</p>'+(SIDES[i[1]]?sideHtml(i[1]):'')+'<div class="rt"></div><div class="pr"><strong>'+(SIDES[i[1]]?bigz(SIDES[i[1]][def(i[1])]):PRICE[i[1]]?fmtP(PRICE[i[1]]):'R$ 00,00')+'</strong><button class="add" type="button" aria-label="Adicionar '+i[1]+' ao pedido">+</button></div></div></article>').join('')||'<p class="none">Nada encontrado para essa busca.</p>'}
document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{cat=b.dataset.c;more=false;$('#q').value='';document.querySelectorAll('.cat').forEach(o=>o.setAttribute('aria-pressed',o===b));render()});
$('#q').oninput=render;
$('#all').onclick=()=>{more=!more;render()};
$('#mg').onclick=e=>{if(!e.target.closest('.add'))return;window.cartFrom&&window.cartFrom(e)};
$('#fb').onclick=()=>show('Filtros','<p>Os filtros (preço, tamanho, vegetariana) serão criados na próxima etapa.</p>');
views.cardapio=()=>$('#cardapio').scrollIntoView({behavior:'smooth'});
render();
const CAT=[['Calabresa','Calabresa fatiada, cebola, muçarela e azeitona.',0],['Margherita','Molho de tomate, muçarela, tomate fresco e manjericão.',1],['Portuguesa','Presunto, ovo, cebola, ervilha e muçarela.',0],['Quatro Queijos','Muçarela, provolone, parmesão e gorgonzola.',0],['Frango com Catupiry','Frango desfiado, catupiry cremoso e muçarela.',0],['Pepperoni','Pepperoni fatiado, muçarela e molho especial.',1],['Mexicana','Carne moída temperada, pimentão, milho e pimenta.',1],['Vegetariana','Pimentão, cogumelo, tomate, cebola e azeitona.',0],['Atum','Atum, cebola, muçarela e orégano.',0]];
const SZ={'Pequena':20,'Média':30,'Grande':40,'Família':55};
const card=i=>'<article class="pc">'+(i[2]?'<span class="rb">Oferta especial</span>':'')+'<div class="pic'+(CPIC[i[0]]?' has':'')+'">'+(CPIC[i[0]]?'<img src="'+CPIC[i[0]]+'" alt="Pizza '+i[0]+'">':'')+'</div><h3>'+i[0]+'</h3><p>'+i[1]+'</p><div class="sz" role="group" aria-label="Tamanho da pizza">'+Object.keys(SZ).map(k=>'<button type="button" class="szb" data-n="'+k+'" data-p="'+SZ[k]+'" aria-pressed="'+(k==='Média')+'"><b>'+k+'</b><small>R$ '+SZ[k]+'</small></button>').join('')+'</div><div class="price">R$ '+SZ['Média']+',00</div><button class="pill" type="button" aria-label="Adicionar '+i[0]+' ao pedido">Adicionar<span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.2 11h10.6L20 7H6.2"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg></span></button></article>';
const DOCES=[['Chocolate com Morango','Chocolate ao leite cremoso e morangos frescos.',1],['Banana com Canela','Banana, canela, açúcar e leite condensado.',0],['Romeu e Julieta','Queijo e goiabada, a combinação clássica.',0],['Brigadeiro','Brigadeiro cremoso e granulado.',1],['Prestígio','Chocolate e coco ralado.',0],['Doce de Leite','Doce de leite cremoso com coco.',0]];
$('#cg').innerHTML=CAT.map(card).join('');
$('#cd').innerHTML=DOCES.map(card).join('');
$('#cg').onclick=$('#cd').onclick=e=>{if(!e.target.closest('.pill'))return;window.cartFrom&&window.cartFrom(e)};
const OPT={tam:['Broto','Média','Grande','Família'],borda:['Sem borda','Catupiry','Cheddar','Chocolate']};
const ING={'Queijos':['Muçarela','Provolone','Parmesão','Gorgonzola','Catupiry'],'Carnes':['Calabresa','Presunto','Bacon','Frango','Pepperoni'],'Vegetais':['Cebola','Tomate','Azeitona','Milho','Pimentão','Cogumelo','Manjericão'],'Doces':['Chocolate','Morango','Banana com canela','Granulado','Leite condensado']};
const B={tam:null,borda:'Sem borda',ing:new Set()};
const chips=(t,g,a)=>'<fieldset class="grp"><legend>'+t+'</legend>'+a.map(v=>'<button type="button" class="chip" data-g="'+g+'" data-v="'+v+'" aria-pressed="false">'+v+'</button>').join('')+'</fieldset>';
$('#bo').innerHTML=chips('1. Tamanho','tam',OPT.tam)+chips('2. Borda','borda',OPT.borda)+Object.keys(ING).map((k,n)=>chips((n+3)+'. '+k+' (escolha quantos quiser)','ing',ING[k])).join('');
function sync(){document.querySelectorAll('#bo .chip').forEach(b=>{const g=b.dataset.g,v=b.dataset.v;b.setAttribute('aria-pressed',g==='ing'?B.ing.has(v):B[g]===v)});
const ing=[...B.ing];$('#bsum').textContent=(B.tam?'Tamanho '+B.tam.toLowerCase():'Escolha o tamanho')+' · borda: '+B.borda.toLowerCase()+' · '+(ing.length?ing.join(', '):'escolha os ingredientes');
$('#badd').disabled=!(B.tam&&ing.length)}
$('#bo').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const g=b.dataset.g,v=b.dataset.v;if(g==='ing'){B.ing.has(v)?B.ing.delete(v):B.ing.add(v)}else B[g]=v;sync()};
function reset(){B.tam=null;B.borda='Sem borda';B.ing.clear();sync()}
$('#bclr').onclick=reset;
$('#badd').onclick=()=>{window.cartCustom&&window.cartCustom();reset();$('#bsum').textContent='Pizza adicionada ao pedido!'};
sync();
const AR='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const DEST=[['Combo','Combo Econômico','1 pizza grande + Guaraná 2 L',1],['Combo','Combo Clássico','2 pizzas grandes + Guaraná 2 L',1],['Combo','Combo Completo','2 pizzas + bebida + batatas',1],['Combo','Combo Especial','2 pizzas + bebida + batatas + brownie',1]];
const DP={'Combo Econômico':'R$ 59,90','Combo Clássico':'R$ 99,90','Combo Completo':'R$ 109,90','Combo Especial':'R$ 119,90'};
$('#dg').innerHTML=DEST.map(i=>'<article class="dc'+(i[4]?'':' nm')+'"><div class="dt"><span class="ex">'+i[0]+'</span><h3>'+i[1]+'</h3><p>'+i[2]+'</p>'+(i[3]?'<div class="dp"><strong>'+(DP[i[1]]||'R$ 00,00')+'</strong></div>':'')+'<button class="go" type="button">Pedir agora<span>'+AR+'</span></button></div>'+(i[4]?'<div class="dimg"><img'+(i[5]?' class="ct"':'')+' src="'+i[4]+'" alt="'+i[1]+'"></div>':'')+'</article>').join('');
$('#dg').onclick=e=>{if(e.target.closest('.go'))window.cartDest(e)};
document.querySelector('[data-s="Promoções"]').onclick=e=>{e.preventDefault();$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#promocoes').scrollIntoView({behavior:'smooth'})};
document.querySelector('[data-s="Contato"]').onclick=e=>{e.preventDefault();$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#contato').scrollIntoView({behavior:'smooth'})};
const sl=[...document.querySelectorAll('.sl')],dots=[...document.querySelectorAll('.dot')];let si=0,st;
function go(n){si=n;sl.forEach((e,k)=>e.classList.toggle('on',k===n));dots.forEach((e,k)=>{e.classList.toggle('on',k===n);e.setAttribute('aria-current',k===n)})}
function auto(){clearInterval(st);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)st=setInterval(()=>go((si+1)%sl.length),5000)}
dots.forEach((d,k)=>d.onclick=()=>{go(k);auto()});auto();
const c=$('#fx'),x=c.getContext('2d');
function draw(){const w=c.width=c.offsetWidth,h=c.height=c.offsetHeight;let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
for(let k=0;k<520;k++){const right=r()<.65;const px=(right?.45+r()*.55:r()*.4)*w,py=(right?r():.55+r()*.45)*h,e=r()<.16;x.globalAlpha=.08+r()*(e?.65:.25);x.fillStyle=e?'#F28A28':'#fff4e4';x.beginPath();x.arc(px,py,r()**3*(e?3:2.2)+.4,0,7);x.fill()}
for(let k=0;k<16;k++){x.save();x.globalAlpha=.75;x.translate((.42+r()*.57)*w,(.12+r()*.62)*h);x.rotate(r()*6);const z=4+r()*9;x.filter='blur('+(r()*2.4).toFixed(1)+'px)';x.fillStyle=r()<.65?'#3f7a2a':'#c9331c';x.beginPath();x.ellipse(0,0,z,z*.45,0,0,7);x.fill();x.restore()}}
draw();addEventListener('resize',draw);

['cg','cd'].forEach(function(id){var g=document.getElementById(id);if(!g)return;g.addEventListener('click',function(e){var b=e.target.closest('.szb');if(!b)return;var c=b.closest('.pc');c.querySelectorAll('.szb').forEach(function(o){o.setAttribute('aria-pressed',o===b)});c.querySelector('.price').textContent='R$ '+b.dataset.p+',00';var p=c.querySelector('.pill'),nm=c.querySelector('h3').textContent;p.setAttribute('aria-label','Adicionar '+nm+' tamanho '+b.dataset.n.toLowerCase()+' ao pedido')})})

(function(){
const WA=TEL.replace(/\D/g,''),WAI='<svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
const fmt=n=>'R$ '+n.toFixed(2).replace('.',',');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let items=[];try{items=JSON.parse(localStorage.getItem('dr-cart')||'[]')}catch(e){}
if(!Array.isArray(items))items=[];
const save=()=>{try{localStorage.setItem('dr-cart',JSON.stringify(items))}catch(e){}};
const qty=()=>items.reduce((a,i)=>a+i.q,0),total=()=>items.reduce((a,i)=>a+(i.p||0)*i.q,0),totalHi=()=>items.reduce((a,i)=>a+((i.hi||i.p)||0)*i.q,0),money=(a,b)=>a===b?fmt(a):fmt(a)+' – '+fmt(b);
const ci=document.querySelector('.icon i'),cb=ci.parentElement;
document.body.insertAdjacentHTML('beforeend',
'<dialog id="cartd" aria-labelledby="ct"><button class="cx" type="button" aria-label="Fechar">×</button><h2 id="ct">Seu pedido</h2><div id="cl"></div>'+
'<div id="cf" hidden><label>Seu nome<input id="cn" autocomplete="name" placeholder="Como podemos te chamar?"></label>'+
'<label>Como prefere receber?<select id="cm"><option value="Entrega">Entrega</option><option value="Retirada">Retirada no local</option></select></label>'+
'<label id="cal">Endereço de entrega<input id="ca" autocomplete="street-address" placeholder="Rua, número, bairro"></label>'+
'<label>Observações (opcional)<textarea id="co" rows="2" placeholder="Ex.: sem cebola, troco para..."></textarea></label>'+
'<p id="cerr" role="alert" hidden></p>'+
'<a class="wab" id="wab" href="#" target="_blank" rel="noopener">'+WAI.replace('width="28" height="28"','width="22" height="22"')+'Enviar pedido pelo WhatsApp</a>'+
'<button id="cclr" type="button">Esvaziar carrinho</button></div></dialog>'+
'<div class="fab"><button class="fcart" id="fcart" type="button" hidden></button><a class="fwa" id="fwa" target="_blank" rel="noopener" aria-label="Falar no WhatsApp" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Olá! Gostaria de fazer um pedido.')+'">'+WAI+'</a></div>'+
'<div id="toast" role="status" aria-live="polite"></div>');
const dlg=$('#cartd'),cl=$('#cl'),cf=$('#cf'),fc=$('#fcart'),toast=$('#toast');let tt;
function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),1900)}
function render(){
 const n=qty();ci.textContent=n;cb.setAttribute('aria-label','Carrinho, '+(n?n+(n>1?' itens':' item'):'vazio'));
 fc.hidden=!n;fc.innerHTML='🛒 Ver pedido · '+n+' · '+money(total(),totalHi());
 cf.hidden=!items.length;
 if(!items.length){cl.innerHTML='<p class="em">Seu carrinho está vazio.<br>Escolha suas pizzas no cardápio e elas aparecem aqui.</p>';return}
 cl.innerHTML=items.map((i,k)=>'<div class="ci"><div><b>'+esc(i.n)+'</b><small>'+(i.s?'Tamanho: '+esc(i.s):'')+(i.note?(i.s?' · ':'')+esc(i.note):'')+(i.p?'':'Preço a confirmar')+'</small></div><div class="lp">'+(i.p?money(i.p*i.q,(i.hi||i.p)*i.q):'—')+'</div><div class="ct"><span class="qty"><button type="button" data-a="-" data-k="'+k+'" aria-label="Diminuir">−</button><span>'+i.q+'</span><button type="button" data-a="+" data-k="'+k+'" aria-label="Aumentar">+</button></span><button class="rm" type="button" data-a="x" data-k="'+k+'">Remover</button></div></div>').join('')+
 '<div class="tot"><span>Total</span><span>'+money(total(),totalHi())+(items.some(i=>!i.p)?'<small>+ itens com preço a confirmar</small>':totalHi()>total()?'<small>faixa de preço · confirmamos o valor final</small>':'')+'</span></div>'}
function add(o){
 const key=[o.n,o.s||'',o.note||''].join('|'),f=items.find(i=>i.key===key);
 if(f)f.q++;else items.push({key:key,n:o.n,s:o.s||'',p:o.p||0,hi:o.hi||o.p||0,note:o.note||'',q:1});
 save();render();say(o.n+(o.s?' ('+o.s+')':'')+' adicionado ao carrinho')}
function openCart(){render();if(!dlg.open)dlg.showModal()}
views.pedido=openCart;
fc.onclick=openCart;
dlg.querySelector('.cx').onclick=()=>dlg.close();
cl.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=+b.dataset.k,i=items[k];if(!i)return;
 if(b.dataset.a==='+')i.q++;else if(b.dataset.a==='-')i.q--;else i.q=0;
 if(i.q<=0)items.splice(k,1);save();render()};
$('#cclr').onclick=()=>{items=[];save();render()};
const cm=$('#cm'),cal=$('#cal');
cm.onchange=()=>{cal.hidden=cm.value!=='Entrega'};
const wab=$('#wab'),err=$('#cerr');
function msg(){
 let m='*Novo pedido – Dom Raffaelo Tele Pizza*\n\n';
 items.forEach(i=>{m+=i.q+'x '+i.n+(i.s?' ('+i.s+')':'')+(i.note?' – '+i.note:'')+' — '+(i.p?money(i.p*i.q,(i.hi||i.p)*i.q):'preço a confirmar')+'\n'});
 m+='\n*Total: '+money(total(),totalHi())+'*'+(items.some(i=>!i.p)?' (+ itens com preço a confirmar)':'')+'\n\n';
 m+='Nome: '+$('#cn').value.trim()+'\nReceber: '+(cm.value==='Entrega'?'Entrega':'Retirada no local');
 if(cm.value==='Entrega')m+='\nEndereço: '+$('#ca').value.trim();
 const o=$('#co').value.trim();if(o)m+='\nObservações: '+o;
 return m}
wab.onclick=e=>{
 let t='';
 if(!items.length)t='Seu carrinho está vazio.';
 else if(!$('#cn').value.trim())t='Digite seu nome para enviar o pedido.';
 else if(cm.value==='Entrega'&&!$('#ca').value.trim())t='Digite o endereço de entrega.';
 if(t){e.preventDefault();err.textContent=t;err.hidden=false;return}
 err.hidden=true;wab.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg())};
window.cartFrom=e=>{
 const p=e.target.closest('.pill'),a=e.target.closest('.add');
 if(p){const c=p.closest('.pc');if(!c)return;const sb=c.querySelector('.szb[aria-pressed="true"]');
  add({n:'Pizza '+c.querySelector('h3').textContent,s:sb?sb.dataset.n:'',p:sb?+sb.dataset.p:0})}
 else if(a){const c=a.closest('.card');if(!c)return;const n=c.querySelector('h3').textContent,sb=c.querySelector('.szb[aria-pressed="true"]');add({n:n,s:sb?sb.dataset.n:'',p:sb?+sb.dataset.p:(PRICE[n]||0),hi:sb?+sb.dataset.h:0})}};
window.cartDest=e=>{
 const c=e.target.closest('.dc');if(!c)return openCart();
 const n=c.querySelector('h3').textContent,v=DP[n];
 if(v){add({n:n,p:parseFloat(v.replace(/[^\d,]/g,'').replace(',','.'))});openCart()}else openCart()};
const BP={'Broto':20,'Média':30,'Grande':40,'Família':55};
window.cartCustom=()=>{const ing=[...B.ing];if(!(B.tam&&ing.length))return;
 add({n:'Pizza personalizada',s:B.tam,p:BP[B.tam],note:'Borda: '+B.borda.toLowerCase()+' · '+ing.join(', ')})};
const bp=()=>{const el=document.querySelector('.bs .price');if(el)el.textContent=B.tam?'R$ '+BP[B.tam]+',00':'R$ 00,00'};
const _s=sync;window.sync=function(){_s();bp()};bp();
render();
})()

(function(){var g=document.getElementById('mg');if(!g)return;g.addEventListener('click',function(e){var b=e.target.closest('.szb');if(!b)return;var c=b.closest('.card');if(!c)return;c.querySelectorAll('.szb').forEach(function(o){o.setAttribute('aria-pressed',o===b)});c.querySelector('.pr strong').textContent=b.dataset.t;c.querySelector('.add').setAttribute('aria-label','Adicionar '+c.querySelector('h3').textContent+' ('+b.dataset.n.toLowerCase()+') ao pedido')})})()

(function(){
var K='dr-reviews',mem={};
function load(){try{return JSON.parse(localStorage.getItem(K))||mem}catch(e){return mem}}
function save(d){mem=d;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function st(n){n=Math.round(n);return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)}
function sum(a){return a.length?'★ '+(a.reduce(function(x,r){return x+r.s},0)/a.length).toFixed(1).replace('.',',')+' ('+a.length+(a.length>1?' avaliações)':' avaliação)'):'Seja o primeiro a avaliar'}
function setup(box,key,rt,label){
 var open=false,rate=0,done=null;
 function draw(){
  var d=load(),a=d[key]||[];box.textContent='';
  if(rt){rt.textContent='';if(a.length){var b=el('b',null,'★');rt.appendChild(b);rt.appendChild(document.createTextNode(' '+sum(a).slice(2)))}else rt.textContent=sum(a)}
  else box.appendChild(el('div','rt',sum(a)));
  var btn=el('button','rb',open?'Fechar':label);btn.type='button';btn.setAttribute('aria-expanded',open);
  btn.onclick=function(){open=!open;done=null;draw()};box.appendChild(btn);
  if(done){var o=el('p','ok','Obrigado pela sua avaliação!');box.appendChild(o);
   var w=document.getElementById('fwa');if(w){var l=el('a','wa','Enviar também ao restaurante pelo WhatsApp');l.target='_blank';l.rel='noopener';
    l.href=w.href.split('?')[0]+'?text='+encodeURIComponent('*Avaliação – '+key+'*\n'+st(done.s)+' ('+done.s+'/5)\n'+(done.n?'De: '+done.n+'\n':'')+done.c);box.appendChild(l)}}
  if(open){var f=el('form'),sp=el('div','stp'),er=el('p','er');er.hidden=true;sp.setAttribute('role','radiogroup');
   for(var i=1;i<=5;i++)(function(i){var q=el('button',i<=rate?'on':'','★');q.type='button';q.setAttribute('aria-label',i+(i>1?' estrelas':' estrela'));
    q.onclick=function(){rate=i;[].forEach.call(sp.children,function(c,k){c.className=k<i?'on':''})};sp.appendChild(q)})(i);
   var n=el('input');n.placeholder='Seu nome (opcional)';n.maxLength=40;n.autocomplete='name';
   var c=el('textarea');c.rows=3;c.maxLength=400;c.placeholder='Conte como foi (sabor, entrega, atendimento)';
   var sb=el('button','sub','Enviar avaliação');sb.type='submit';
   f.append(sp,n,c,er,sb);
   f.onsubmit=function(e){e.preventDefault();if(!rate){er.textContent='Escolha de 1 a 5 estrelas.';er.hidden=false;return}
    var r={s:rate,n:n.value.trim(),c:c.value.trim(),t:Date.now()},d=load();(d[key]=d[key]||[]).unshift(r);save(d);rate=0;open=false;done=r;draw()};
   box.appendChild(f)}
  if(a.length){var u=el('ul');a.slice(0,3).forEach(function(r){var li=el('li'),h=el('div');h.append(el('b',null,st(r.s)),el('span',null,r.n||'Cliente'));li.appendChild(h);if(r.c)li.appendChild(el('p',null,r.c));u.appendChild(li)});box.appendChild(u)}
 }
 draw()}
function arm(){
 document.querySelectorAll('#mg .card:not([data-rv])').forEach(function(c){c.dataset.rv=1;
  var k=c.querySelector('h3').textContent,box=el('div','rv');c.appendChild(box);setup(box,k,c.querySelector('.rt'),'Avaliar')})}
var mg=document.getElementById('mg');if(mg){new MutationObserver(arm).observe(mg,{childList:true});arm()}
var p=document.getElementById('rvp');if(p)setup(p,'Pedido',null,'Avaliar meu pedido');
})()
