const fs = require("fs");
const file = "assets/index-CgtScmUm.js";
let j = fs.readFileSync(file, "utf8");

// Fix broken brackets from previous patch if present
const broken =
  'children:"Junte-se ao Grupo Alvim e tenha o suporte de quem entende de fast food como ninguém."})]})},m.jsx("button",{type:"button",className:"site-scroll-cue"';

const fixed =
  'children:"Junte-se ao Grupo Alvim e tenha o suporte de quem entende de fast food como ninguém."})]}),m.jsx("button",{type:"button",className:"site-scroll-cue"';

if (j.includes(broken)) {
  j = j.replace(broken, fixed);
  console.log("fixed extra brace");
} else if (j.includes("site-scroll-cue")) {
  console.log("scroll cue present, checking parse...");
} else {
  // apply clean patch from original-like state
  const from =
    'm.jsx("p",{className:"text-xs font-semibold uppercase tracking-[0.4em] text-primary mb-6 border border-primary/30 inline-block px-5 py-1.5 rounded-full",children:"Seja um investidor"}),m.jsxs("h1",{className:"text-4xl md:text-6xl font-extrabold leading-[1.05] mb-6",style:{color:"hsl(0,0%,98%)"},children:["Faça parte de uma holding que"," ",m.jsx("span",{className:"text-gradient-orange",children:"transforma o mercado."})]}),m.jsx("p",{className:"text-lg max-w-xl leading-relaxed",style:{color:"hsl(0,0%,65%)"},children:"Junte-se ao Grupo Alvim e tenha o suporte de quem entende de fast food como ninguém."})]})]})';
  const to =
    'm.jsx("p",{className:"text-xs font-semibold uppercase tracking-[0.4em] text-white/90 mb-6 border border-white/35 inline-block px-5 py-1.5 rounded-full",children:"Seja um investidor"}),m.jsxs("h1",{className:"text-4xl md:text-6xl font-extrabold leading-[1.05] mb-6",style:{color:"hsl(0,0%,98%)"},children:["Faça parte de uma holding que"," ",m.jsx("span",{className:"italic",style:{color:"hsl(40,20%,90%)"},children:"transforma o mercado."})]}),m.jsx("p",{className:"text-lg max-w-xl leading-relaxed",style:{color:"hsl(0,0%,82%)"},children:"Junte-se ao Grupo Alvim e tenha o suporte de quem entende de fast food como ninguém."})]}),m.jsx("button",{type:"button",className:"site-scroll-cue",onClick:()=>window.scrollBy({top:Math.round(window.innerHeight*0.88),behavior:"smooth"}),children:[m.jsx("span",{children:"Role para descer"}),m.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[m.jsx("path",{d:"M12 5v14"}),m.jsx("path",{d:"m19 12-7 7-7-7"})]})]})]})';
  if (!j.includes(from)) {
    console.error("neither broken nor original found");
    const i = j.indexOf("Faça parte de uma holding");
    console.log(JSON.stringify(j.substring(i + 240, i + 320)));
    process.exit(1);
  }
  j = j.replace(from, to);
  console.log("applied clean patch");
}

fs.writeFileSync(file, j);
try {
  new Function(j);
  console.log("PARSE OK");
} catch (e) {
  console.error("PARSE FAIL", e.message);
  process.exit(1);
}

console.log("has cue", j.includes("site-scroll-cue"));
console.log("has white badge", j.includes('children:"Seja um investidor"') && j.includes("text-white/90 mb-6 border border-white/35"));
console.log("no orange in investidor title", !j.includes('text-gradient-orange",children:"transforma o mercado.'));
