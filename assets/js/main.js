/* Bio Oliva · interações do layout (ilustrações SVG provisórias geradas aqui) */
/* ============ Ilustrações (provisórias) ============ */
const BG={
  oliva:["#7C8A4E","#4F5D2F"], warm:["#F6E7CF","#E8C9A0"], lav:["#EDE6F2","#C9BCDB"], ros:["#E5EBD9","#BCCAA3"],
  mel:["#F7E6C4","#DDB574"], terra:["#F2D8C6","#D49A78"], salvia:["#EEF1E4","#CBD5B5"], lim:["#F4F1D2","#D9D18C"],
  figo:["#F1E0E2","#C9A1A9"], creme:["#FBF6EC","#EADFC8"]
};
const leaf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0c10-14 26-18 40-16-6 14-22 22-40 16z" fill="${c}"/><path d="M0 0c12-6 24-10 38-15" stroke="rgba(255,255,255,.45)" stroke-width="1" fill="none"/></g>`;
const branch=(x,y,r,s,c="#6B7B3A")=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C40 -10 90 -8 150 6" stroke="#5a4a2e" stroke-width="2.4" fill="none"/>${leaf(20,-4,-35,1,c)}${leaf(40,-6,25,.9,c)}${leaf(65,-7,-30,1,c)}${leaf(88,-6,30,.95,c)}${leaf(110,-3,-25,.9,c)}${leaf(130,2,20,.8,c)}<ellipse cx="55" cy="6" rx="7" ry="9" fill="#3d4421"/><ellipse cx="100" cy="9" rx="6.5" ry="8.5" fill="#55602e"/></g>`;
const shapes={
  soap:(c)=>`<g><ellipse cx="200" cy="300" rx="120" ry="18" fill="rgba(0,0,0,.10)"/><rect x="90" y="190" width="220" height="110" rx="34" fill="${c}"/><rect x="90" y="190" width="220" height="40" rx="30" fill="rgba(255,255,255,.28)"/><text x="200" y="262" text-anchor="middle" font-family="Fraunces,serif" font-size="22" fill="rgba(60,50,30,.45)" font-weight="700">BIO OLIVA</text></g>`,
  soapR:(c)=>`<g><ellipse cx="200" cy="300" rx="110" ry="16" fill="rgba(0,0,0,.10)"/><ellipse cx="200" cy="250" rx="110" ry="58" fill="${c}"/><ellipse cx="200" cy="232" rx="96" ry="34" fill="rgba(255,255,255,.25)"/><text x="200" y="258" text-anchor="middle" font-family="Fraunces,serif" font-size="18" fill="rgba(60,50,30,.45)" font-weight="700">BIO OLIVA</text></g>`,
  pump:(c)=>`<g><ellipse cx="200" cy="330" rx="80" ry="14" fill="rgba(0,0,0,.10)"/><rect x="186" y="62" width="28" height="30" fill="#3a3a30"/><rect x="160" y="56" width="62" height="14" rx="6" fill="#3a3a30"/><rect x="176" y="90" width="48" height="26" rx="4" fill="#4a4a3c"/><rect x="138" y="114" width="124" height="216" rx="26" fill="${c}"/><rect x="152" y="180" width="96" height="96" rx="8" fill="#F8F4EC"/><text x="200" y="218" text-anchor="middle" font-family="Fraunces,serif" font-size="15" fill="#4F5D2F" font-weight="700">Bio Oliva</text><text x="200" y="240" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#6B7B3A">ESPUMA</text><text x="200" y="254" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#6B7B3A">DE LIMPEZA</text></g>`,
  bottle:(c)=>`<g><ellipse cx="200" cy="332" rx="70" ry="13" fill="rgba(0,0,0,.10)"/><rect x="178" y="70" width="44" height="46" rx="6" fill="#C8963E"/><path d="M168 116h64v30c22 10 30 26 30 46v124a14 14 0 01-14 14h-96a14 14 0 01-14-14V192c0-20 8-36 30-46z" fill="${c}" opacity=".92"/><rect x="152" y="200" width="96" height="86" rx="8" fill="#F8F4EC"/><text x="200" y="236" text-anchor="middle" font-family="Fraunces,serif" font-size="15" fill="#4F5D2F" font-weight="700">Bio Oliva</text><text x="200" y="258" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#6B7B3A">TÔNICO FACIAL</text></g>`,
  creme:(c)=>`<g><ellipse cx="200" cy="318" rx="118" ry="16" fill="rgba(0,0,0,.12)"/><rect x="92" y="150" width="216" height="40" rx="10" fill="#C8963E"/><rect x="92" y="150" width="216" height="12" rx="6" fill="rgba(255,255,255,.3)"/><rect x="98" y="190" width="204" height="124" rx="22" fill="${c}"/><rect x="128" y="214" width="144" height="76" rx="8" fill="#F8F4EC"/><text x="200" y="246" text-anchor="middle" font-family="Fraunces,serif" font-size="17" fill="#4F5D2F" font-weight="700">Bio Oliva</text><text x="200" y="268" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#7A5C2E">MÃOS & PÉS</text></g>`,
  diffuser:(c)=>`<g><ellipse cx="200" cy="332" rx="80" ry="13" fill="rgba(0,0,0,.12)"/><path d="M190 182 160 40M200 182 200 30M210 182 236 44M195 182 178 52M205 182 222 40" stroke="#5a4a2e" stroke-width="3"/><rect x="178" y="166" width="44" height="22" rx="4" fill="#2f2a22"/><path d="M178 188h44c34 14 48 40 48 70v60a14 14 0 01-14 14H144a14 14 0 01-14-14v-60c0-30 14-56 48-70z" fill="${c}" opacity=".9"/><rect x="152" y="240" width="96" height="58" rx="6" fill="#F8F4EC"/><text x="200" y="266" text-anchor="middle" font-family="Fraunces,serif" font-size="14" fill="#4F5D2F" font-weight="700">Bio Oliva</text><text x="200" y="284" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#7A5C2E">DIFUSOR</text></g>`,
  box:(c)=>`<g><ellipse cx="200" cy="322" rx="140" ry="16" fill="rgba(0,0,0,.12)"/><rect x="70" y="170" width="260" height="148" rx="10" fill="#C9A77A"/><rect x="62" y="150" width="276" height="40" rx="8" fill="#B8956A"/><rect x="186" y="150" width="28" height="168" fill="${c}"/><path d="M200 150c-30-40-70-30-56-6 8 12 40 8 56 6zM200 150c30-40 70-30 56-6-8 12-40 8-56 6z" fill="${c}"/><text x="200" y="262" text-anchor="middle" font-family="Fraunces,serif" font-size="20" fill="#F8F4EC" font-weight="700" opacity=".9">Bio Oliva</text></g>`,
  texture:(c)=>`<g>${Array.from({length:14},(_,i)=>`<circle cx="${60+((i*67)%300)}" cy="${90+((i*53)%220)}" r="${14+(i%5)*9}" fill="#fff" opacity="${.35+(i%3)*.15}"/>`).join("")}<path d="M60 300c60-50 120-60 280-30" stroke="${c}" stroke-width="40" stroke-linecap="round" fill="none" opacity=".7"/></g>`,
  hand:(c)=>`<g><path d="M60 360c10-80 40-130 90-150l70-30c20-8 34 14 18 28l-40 30 120-40c22-6 30 22 10 30l-90 34 100-22c22-4 26 24 6 30l-96 26 80-10c20 0 20 26 0 30l-120 24c-50 10-90 20-148 50z" fill="#E7C3A2"/><ellipse cx="230" cy="222" rx="34" ry="14" fill="${c}" opacity=".95"/></g>`,
};
function art(type,bg,color){
  const [a,b]=BG[bg]||BG.creme;
  const id="g"+Math.random().toString(36).slice(2,8);
  const s=shapes[type]?shapes[type](color||"#E9DFC6"):"";
  return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%"><defs><radialGradient id="${id}" cx="30%" cy="25%" r="90%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect width="400" height="400" fill="url(#${id})"/><rect y="300" width="400" height="100" fill="rgba(122,92,46,.10)"/>${branch(-20,70,8,1.1)}${s}</svg>`;
}
/* cenas grandes (banners) */
function scene(kind){
  const P={
    hero1:{g:["#8A9A5B","#3F4B24"],obj:"soap",c:"#E9DDB4",x:520,warm:true},
    hero2:{g:["#A7B07F","#4F5D2F"],obj:"bottle",c:"#D7E1C0",x:540},
    hero3:{g:["#B98A5A","#6A4A2A"],obj:"box",c:"#4F5D2F",x:520,warm:true},
    banho:{g:["#9A7E5C","#4F3E28"],obj:"soap",c:"#C9BCDB",x:300},
    casa:{g:["#7E8C56","#3a4520"],obj:"diffuser",c:"#B5643C",x:300},
    oliveira:{g:["#93A266","#4F5D2F"],obj:"bottle",c:"#C8963E",x:220},
    rosto:{g:["#B5BE95","#5E6C38"],obj:"pump",c:"#EDE8D8",x:520},
    corpo:{g:["#D2A57D","#8A5A36"],obj:"creme",c:"#F3E7D3",x:520},
    kits:{g:["#C49A66","#6A4A2A"],obj:"box",c:"#B5643C",x:520},
    ofertas:{g:["#D08A66","#9C5230"],obj:"creme",c:"#F8F4EC",x:520},
    maes:{g:["#D9A98A","#9C5230"],obj:"box",c:"#C8963E",x:520},
    black:{g:["#4F5D2F","#1f2612"],obj:"creme",c:"#C8963E",x:520,gold:true},
    natal:{g:["#8A3F2A","#3F4B24"],obj:"box",c:"#C8963E",x:520},
    pop:{g:["#9AA86E","#4F5D2F"],obj:"soap",c:"#E9DDB4",x:200},
  }[kind]||{g:["#8A9A5B","#3F4B24"],obj:"soap",c:"#E9DDB4",x:500};
  const id="s"+Math.random().toString(36).slice(2,8);
  const o=shapes[P.obj](P.c);
  const sparks=P.gold?Array.from({length:24},(_,i)=>`<circle cx="${(i*97)%800}" cy="${(i*61)%400}" r="${1+(i%3)}" fill="#E5C27A" opacity=".7"/>`).join(""):"";
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.g[0]}"/><stop offset="1" stop-color="${P.g[1]}"/></linearGradient><radialGradient id="${id}l" cx="80%" cy="10%" r="70%"><stop offset="0" stop-color="#FFE7B8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE7B8" stop-opacity="0"/></radialGradient><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="rgba(30,26,18,.55)"/><stop offset=".6" stop-color="rgba(30,26,18,0)"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/><rect width="800" height="400" fill="url(#${id}l)"/>${sparks}<rect y="300" width="800" height="100" fill="rgba(60,40,20,.25)"/>${branch(430,40,10,1.9,"#8DA05A")}${branch(560,330,-12,1.4,"#6B7B3A")}<g transform="translate(${P.x-200+80} 20) scale(.95)">${o}</g><rect width="800" height="400" fill="url(#${id}s)"/></svg>`;
}

/* ============ Dados ============ */
const BRL=v=>"R$ "+v.toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".");
const P={
  lavanda:{n:"Sabonete Oliva & Lavanda",cat:"Banho",t:"soap",bg:"lav",c:"#D8CCE6",p:29.9,s:5,r:214,tags:["mais"]},
  alecrim:{n:"Sabonete Oliva & Alecrim",cat:"Banho",t:"soap",bg:"ros",c:"#C9D6B0",p:29.9,s:5,r:162},
  pura:{n:"Sabonete Oliva Pura",cat:"Banho · Pele sensível",t:"soap",bg:"creme",c:"#EFE6C8",p:27.9,s:5,r:98},
  capim:{n:"Sabonete Oliva & Capim-limão",cat:"Banho",t:"soap",bg:"lim",c:"#E8E2A6",p:29.9,s:5,r:76,tags:["novo"]},
  espuma:{n:"Espuma de Limpeza Facial",cat:"Rosto",t:"pump",bg:"salvia",c:"#E6EBD8",p:69.9,s:5,r:143,tags:["mais"]},
  tonico:{n:"Tônico Facial Oliva & Camomila",cat:"Rosto",t:"bottle",bg:"mel",c:"#E9D59C",p:64.9,s:5,r:121},
  facial:{n:"Sabonete Facial Oliva & Argila Verde",cat:"Rosto",t:"soapR",bg:"ros",c:"#A9B98A",p:39.9,s:5,r:88},
  creme:{n:"Creme Hidratante Mãos e Pés",cat:"Corpo, mãos e pés",t:"creme",bg:"warm",c:"#EAD7B4",p:49.9,o:59.9,s:5,r:128,tags:["mais","off"]},
  figo:{n:"Difusor Oliveira & Figo",cat:"Casa e aromas",t:"diffuser",bg:"figo",c:"#B9895A",p:89.9,s:5,r:67},
  capimD:{n:"Difusor Capim-limão & Alecrim",cat:"Casa e aromas",t:"diffuser",bg:"lim",c:"#C8963E",p:89.9,s:4,r:41},
  kitRosto:{n:"Kit Rotina Facial",cat:"Kits",t:"box",bg:"salvia",c:"#4F5D2F",p:149.9,o:174.7,s:5,r:56,tags:["off","frete"]},
  kitBanho:{n:"Kit Ritual do Banho",cat:"Kits",t:"box",bg:"lav",c:"#8E7FB0",p:99.9,o:119.6,s:5,r:73,tags:["off"]},
  kitPresente:{n:"Caixa Presente Bio Oliva",cat:"Kits",t:"box",bg:"terra",c:"#B5643C",p:189.9,o:229.5,s:5,r:39,tags:["off","frete"]},
  kitMaos:{n:"Kit Maciez Mãos e Pés",cat:"Kits",t:"box",bg:"warm",c:"#C8963E",p:74.9,o:79.8,s:5,r:22,tags:["novo"]},
};
function card(k){
  const p=P[k]; const off=p.o?Math.round((1-p.p/p.o)*100):0;
  const tg=(p.tags||[]).map(t=>({mais:'<span class="tag tag-mel">Mais amado</span>',off:`<span class="tag tag-terra">-${off}%</span>`,frete:'<span class="tag tag-frete">Frete grátis</span>',novo:'<span class="tag tag-oliva">Lançamento</span>'}[t])).join("");
  return `<div class="card"><div class="ph" data-go="produto"><div class="tags">${tg}</div><button class="fav" onclick="event.stopPropagation();this.classList.toggle('on')"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/></svg></button><div class="a">${art(p.t,p.bg,p.c)}</div><div class="b">${art("texture",p.bg,p.c)}</div><div class="quick"><button onclick="event.stopPropagation();addCart('${k}')">+ Compra rápida</button></div></div><div class="info"><small>${p.cat}</small><h4 data-go="produto">${p.n}</h4><div class="stars">${"★".repeat(p.s)}${"☆".repeat(5-p.s)}<em>(${p.r})</em></div><div class="price">${p.o?`<del>${BRL(p.o)}</del>`:""}<strong>${BRL(p.p)}</strong><span class="pix">${BRL(p.p*.9)} no Pix</span></div></div></div>`;
}
const CATS={
  rosto:{t:"Rosto",l:"Pele limpa, macia e em paz, todos os dias.",art:"rosto",subs:["Todos","Limpeza","Tonificação","Hidratação"],items:["espuma","tonico","facial","kitRosto","pura","creme"],seoT:"Cuidados faciais naturais à base de oliva",seoP:"Espuma de limpeza, tônico e sabonete facial artesanais com azeite de oliva e ativos vegetais. Uma rotina simples, em 3 passos, para pele limpa, equilibrada e luminosa."},
  banho:{t:"Banho",l:"O banho vira o melhor momento do seu dia.",art:"banho",subs:["Todos","Sabonetes em barra","Sabonetes líquidos"],items:["lavanda","alecrim","capim","pura","kitBanho","facial"],seoT:"Sabonetes artesanais de oliva",seoP:"Sabonetes artesanais de azeite de oliva, feitos à mão em pequenos lotes e curados por 40 dias. Limpam sem ressecar e deixam a pele macia e perfumada, em aromas como lavanda, alecrim e capim-limão."},
  corpo:{t:"Corpo, mãos e pés",l:"Maciez que dura, do primeiro toque ao fim do dia.",art:"corpo",subs:["Todos"],items:["creme","kitMaos","lavanda","pura"],seoT:"Hidratante natural para mãos e pés",seoP:"Creme artesanal com azeite de oliva e manteigas vegetais que devolve o conforto a mãos ressecadas e pés cansados."},
  casa:{t:"Casa e aromas",l:"Sua casa com cheiro de abraço.",art:"casa",subs:["Todos","Difusores","Refis"],items:["figo","capimD","kitPresente"],seoT:"Difusores de ambiente artesanais",seoP:"Difusores de varetas com fragrâncias inspiradas na natureza mediterrânea, para deixar cada canto da casa aconchegante."},
  kits:{t:"Kits e presentes",l:"Presentes feitos à mão para quem você ama (inclusive você).",art:"kits",subs:["Todos","Kits de rotina","Presentes"],items:["kitRosto","kitBanho","kitPresente","kitMaos"],seoT:"Kits de presente de cosméticos naturais",seoP:"Kits artesanais embalados com carinho, com até 20% de desconto em relação aos produtos separados. Ideais para Dia das Mães, aniversários e Natal."},
  ofertas:{t:"Ofertas",l:"Seu cuidado favorito por menos.",art:"ofertas",subs:["Todos"],items:["creme","kitRosto","kitBanho","kitPresente"],seoT:"Ofertas Bio Oliva",seoP:"Cosméticos artesanais à base de oliva com preços especiais por tempo limitado."},
};

/* ============ Render ============ */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$$("[data-art]").forEach(e=>{ if(!e.classList.contains("slide")) e.innerHTML=scene(e.dataset.art)});
$$(".slide").forEach(s=>s.querySelector(".art").innerHTML=scene(s.dataset.art));
$$("[data-ph]").forEach(e=>e.innerHTML=art(e.dataset.ph,e.dataset.bg,e.dataset.ph==="creme"?"#EAD7B4":e.dataset.ph==="soap"?"#D8CCE6":"#B9895A"));
$("#cats").innerHTML=[["rosto","Rosto","Limpeza e tônico","pump","salvia","#E6EBD8"],["banho","Banho","Sabonetes artesanais","soap","lav","#D8CCE6"],["corpo","Corpo","Mãos e pés","creme","warm","#EAD7B4"],["casa","Casa e aromas","Difusores","diffuser","figo","#B9895A"],["kits","Kits","Presentes prontos","box","terra","#B5643C"]].map(([k,n,s,t,bg,c])=>`<div class="cat" data-go="categoria" data-cat="${k}"><div class="c">${art(t,bg,c)}</div><b>${n}</b><span>${s}</span></div>`).join("");
$("#carMais").innerHTML=["creme","lavanda","espuma","tonico","kitRosto","figo","facial","alecrim"].map(card).join("");
$("#gridKits").innerHTML=["kitRosto","kitBanho","kitPresente","kitMaos"].map(card).join("");
$("#gridRel").innerHTML=["lavanda","kitMaos","pura","figo"].map(card).join("");
$("#insta").innerHTML=[["soap","lav","#D8CCE6"],["creme","warm","#EAD7B4"],["diffuser","figo","#B9895A"],["texture","salvia","#6B7B3A"],["bottle","mel","#E9D59C"],["box","terra","#B5643C"]].map(([t,b,c])=>`<div>${art(t,b,c)}</div>`).join("");

function renderCat(k){
  const c=CATS[k]||CATS.banho;
  $("#catArt").innerHTML=scene(c.art); $("#catTitle").textContent=c.t; $("#catCrumb").textContent=c.t; $("#catLine").textContent=c.l;
  $("#subcats").innerHTML=c.subs.map((s,i)=>`<button class="chip ${i?"":"on"}">${s}</button>`).join("");
  $("#catGrid").innerHTML=c.items.map(card).join(""); $("#catCount").textContent=c.items.length+" produtos";
  $("#seoT").textContent=c.seoT; $("#seoP").textContent=c.seoP;
  $$("#subcats .chip").forEach(b=>b.onclick=()=>{$$("#subcats .chip").forEach(x=>x.classList.remove("on"));b.classList.add("on")});
}
renderCat("banho");

/* Banners */
const BANNERS=[
 ["hero1","Slide 1 · Home","Feito à mão","Cuidado que nasce da oliva","Conheça a coleção","Topo da home (slideshow). Abre a loja com a promessa da marca.",true],
 ["hero2","Slide 2 · Home","Rotina facial","Sua rotina facial em 3 passos","Montar minha rotina","Topo da home. Leva para a categoria Rosto."],
 ["hero3","Slide 3 · Home","Presentes","Kits com até 20% OFF","Ver kits","Topo da home. Leva para Kits e presentes."],
 ["banho","Banner duplo · Home","Banho","Ritual do Banho","Escolher aroma","Meio da home, lado esquerdo."],
 ["casa","Banner duplo · Home","Casa e aromas","Casa Perfumada","Ver difusores","Meio da home, lado direito."],
 ["rosto","Categoria Rosto","Rosto","Pele em paz","","Topo da página de categoria."],
 ["banho","Categoria Banho","Banho","O melhor momento do dia","","Topo da página de categoria."],
 ["corpo","Categoria Corpo","Corpo, mãos e pés","Maciez do toque","","Topo da página de categoria."],
 ["casa","Categoria Casa e aromas","Casa e aromas","Cheiro de abraço","","Topo da página de categoria."],
 ["kits","Categoria Kits","Kits e presentes","Presentes feitos à mão","","Topo da página de categoria."],
 ["ofertas","Categoria Ofertas","Ofertas","Seu favorito por menos","","Topo da página de categoria."],
 ["maes","Campanha · maio","Dia das Mães","Para quem cuidou de você","Presentear agora","Slide 1 da home durante a campanha."],
 ["black","Campanha · novembro","Black Oliva","Até 30% OFF","Aproveitar","Slide 1 da home + faixa de anúncios. Oliva profundo com dourado, sem preto."],
 ["natal","Campanha · dezembro","Natal artesanal","Natal artesanal","Montar presente","Slide 1 da home durante a campanha."],
];
$("#bgal").innerHTML=BANNERS.map(([a,where,eb,h,btn,desc,wide])=>`<div class="bcard ${wide?"wide":""}"><div class="v"><div class="art">${scene(a)}</div><div class="t"><div class="eyebrow">${eb}</div><h3>${h}</h3>${btn?`<span class="btn btn-terra">${btn} →</span>`:""}</div></div><div class="m"><b>${where}</b> · ${desc}</div></div>`).join("");

/* ============ Navegação ============ */
function go(p,cat,anchor){
  $$(".page").forEach(x=>x.classList.toggle("on",x.id===p));
  $$(".proto a").forEach(a=>a.classList.toggle("on",a.dataset.p===p));
  if(p==="categoria") renderCat(cat||"banho");
  if(anchor){ setTimeout(()=>document.getElementById(anchor).scrollIntoView(),50) } else window.scrollTo({top:0});
  history.replaceState(null,"","#"+p);
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-go]");
  if(t){ e.preventDefault(); go(t.dataset.go,t.dataset.cat,t.dataset.anchor); }
  const pa=e.target.closest(".proto a");
  if(pa){ e.preventDefault(); go(pa.dataset.p); }
  const ad=e.target.closest("[data-add]");
  if(ad){ e.preventDefault(); addCart(ad.dataset.add, ad.id==="buyBtn"?+$("#qty").value:1); }
});
const start=location.hash.slice(1); if(["categoria","produto","banners"].includes(start)) go(start);

/* Faixa de anúncios */
let ai=0; setInterval(()=>{const d=$$(".ann div");d[ai].classList.remove("on");ai=(ai+1)%d.length;d[ai].classList.add("on")},3800);

/* Slideshow */
let si=0; const slides=$$(".slide"), dots=$(".dots");
dots.innerHTML=slides.map((_,i)=>`<button class="${i?"":"on"}" data-i="${i}"></button>`).join("");
function show(i){ si=(i+slides.length)%slides.length; slides.forEach((s,k)=>s.classList.toggle("on",k===si)); $$(".dots button").forEach((b,k)=>b.classList.toggle("on",k===si)); }
$$(".dots button").forEach(b=>b.onclick=()=>show(+b.dataset.i));
$$(".hero-arrow").forEach(b=>b.onclick=()=>show(si+ +b.dataset.dir));
setInterval(()=>show(si+1),6000);

/* Carrossel */
$$("[data-car]").forEach(b=>b.onclick=()=>{const c=document.getElementById(b.dataset.car);c.scrollBy({left:c.clientWidth*.5*b.dataset.d,behavior:"smooth"})});

/* Acordeões */
function accInit(){ $$(".fq").forEach(f=>{ const a=f.querySelector(".ans"); if(f.classList.contains("on")) a.style.maxHeight=a.scrollHeight+"px";
  f.querySelector("button").onclick=()=>{ f.classList.toggle("on"); a.style.maxHeight=f.classList.contains("on")?a.scrollHeight+"px":0; }; }); }
accInit();

/* Contador */
let end=Date.now()+((2*24+14)*3600+36*60+20)*1000;
setInterval(()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];$$("#clock b").forEach((b,i)=>b.textContent=String(v[i]).padStart(2,"0"))},1000);

/* ============ Página de produto ============ */
const gal=[["creme","warm","#EAD7B4"],["texture","warm","#C8963E"],["hand","terra","#F3E7D3"],["diffuser","mel","#B9895A"],["creme","terra","#F3E7D3"]];
$("#thumbs").innerHTML=gal.map((g,i)=>`<button class="${i?"":"on"}" data-g="${i}">${art(...g)}</button>`).join("");
$("#mainZoom").innerHTML=art(...gal[0]);
$$("#thumbs button").forEach(b=>b.onclick=()=>{$$("#thumbs button").forEach(x=>x.classList.remove("on"));b.classList.add("on");$("#mainZoom").innerHTML=art(...gal[+b.dataset.g])});
$$("#aromas button").forEach(b=>b.onclick=()=>{$$("#aromas button").forEach(x=>x.classList.remove("on"));b.classList.add("on");$("#aromaName").textContent=b.dataset.a;$("#mainZoom").innerHTML=art("creme","warm",b.dataset.c);});
$$("#sizes button").forEach(b=>b.onclick=()=>{$$("#sizes button").forEach(x=>x.classList.remove("on"));b.classList.add("on");$("#sizeName").textContent=b.dataset.s;const p=+b.dataset.p,o=+b.dataset.o;P.creme.p=p;$("#pPrice").textContent=BRL(p);$(".pprice del").textContent=BRL(o);$(".pprice .off").textContent="Economize "+BRL(o-p);$("#pPix").textContent=BRL(p*.9);$("#pParc").textContent="ou 3x de "+BRL(p/3)+" sem juros";$(".sticky-buy strong").textContent=BRL(p)});
$$("[data-q]").forEach(b=>b.onclick=()=>{const q=$("#qty");q.value=Math.max(1,Math.min(10,+q.value+ +b.dataset.q))});
$("#calcFrete").onclick=()=>{$("#freteRes").style.display="block"};
function junto(){let tot=0;$$("#jrow input").forEach(i=>{i.closest(".jitem").classList.toggle("on",i.checked);if(i.checked)tot+=+i.dataset.j});const n=tot*.9;$("#jOld").textContent=BRL(tot);$("#jNew").textContent=BRL(n);$("#jSave").textContent="Você economiza "+BRL(tot-n)}
$$("#jrow input").forEach(i=>i.onchange=junto); junto();
$("#jBtn").onclick=()=>{addCart("creme");if($$("#jrow input")[1].checked)addCart("lavanda");if($$("#jrow input")[2].checked)addCart("figo")};
window.addEventListener("scroll",()=>{$("#stickyBuy").classList.toggle("show",$("#produto").classList.contains("on")&&scrollY>700)});

/* ============ Carrinho ============ */
const cart={};
function addCart(k,q=1){ cart[k]=(cart[k]||0)+q; renderCart(); openCart(); toast(P[k].n+" foi para a sacola"); }
function renderCart(){
  const keys=Object.keys(cart); let tot=0, n=0;
  $("#drItems").innerHTML=keys.map(k=>{const p=P[k];tot+=p.p*cart[k];n+=cart[k];return `<div class="ditem"><div class="p">${art(p.t,p.bg,p.c)}</div><div><b>${p.n}</b><span>Qtd: ${cart[k]}</span></div><strong>${BRL(p.p*cart[k])}</strong></div>`}).join("");
  $("#cartCount").textContent=n; $("#drTotal").textContent=BRL(tot);
  const falta=199-tot; $("#shipBar").style.width=Math.min(100,tot/199*100)+"%";
  $("#shipTxt").innerHTML=falta>0?`Faltam <b>${BRL(falta)}</b> para você ganhar <b>frete grátis</b>`:`🎉 Oba! Você ganhou <b>frete grátis</b>`;
}
function openCart(){$("#drawer").classList.add("on");$("#shade").classList.add("on")}
function closeCart(){$("#drawer").classList.remove("on");$("#shade").classList.remove("on")}
$("#openCart").onclick=openCart; $("#closeCart").onclick=closeCart; $("#shade").onclick=closeCart;

/* Toast */
let tt; function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2600)}

/* Pop-up */
setTimeout(()=>{ if(!sessionStorage.getItem("bo_pop")) $("#pop").classList.add("on") },8000);
const closePop=()=>{$("#pop").classList.remove("on");sessionStorage.setItem("bo_pop",1)};
$("#popX").onclick=closePop; $("#pop").onclick=e=>{if(e.target.id==="pop")closePop()};
$("#popOk").onclick=()=>{closePop();toast("Cupom BEMVINDA10 enviado para o seu e-mail 🌿")};
