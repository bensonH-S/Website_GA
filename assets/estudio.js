(function () {
  var path = location.pathname.replace(/\/$/, "") || "/";
  if (path === "/franqueado") {
    location.replace("/");
    return;
  }

  var routes = {
    "/": "home",
    "/holding": "holding",
    "/infraestrutura": "infra",
    "/operacoes": "operacoes",
    "/tecnologia": "tecnologia",
    "/meridian": "meridian",
    "/tyron": "tyron",
    "/historia": "historia",
    "/sobre": "historia",
    "/contato": "contato",
    "/lojas": "lojas"
  };
  var params = new URLSearchParams(location.search);
  if (params.get("pagina") === "lojas") path = "/lojas";
  var view = routes[path];
  if (!view) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var houses = [
    ["/assets/bk-fachada-dia.png", "Fachada de dia"],
    ["/assets/bk-fachada-entrada.png", "Entrada"],
    ["/assets/Popeyes.png", "Unidade Popeyes"],
    ["/assets/bk-salao.png", "Salão"],
    ["/assets/bk-fachada-noite.jpg", "Fachada à noite"],
    ["/assets/bk-neon-interior.png", "Interior da unidade"],
    ["/assets/restaurant-interior-CQzb3hdb.png", "Salão"],
    ["/assets/restaurant-exterior-CAgvdwTf.png", "Fachada"],
    ["/assets/bk-banner-fogo-grelha.jpg", "Operação de cozinha"]
  ];

  var meta = {
    home: ["Grupo Alvim | R$ 200 milhões em 24 meses", "Holding que administra Burger King e Popeyes. R$ 200 milhões de faturamento nos últimos 24 meses."],
    holding: ["A Holding | Grupo Alvim", "Posicionamento, governança operacional e estrutura do Grupo Alvim."],
    infra: ["Infraestrutura | Grupo Alvim", "Infraestrutura corporativa, tecnológica e operacional que sustenta as unidades administradas pelo Grupo Alvim."],
    operacoes: ["Operações | Grupo Alvim", "Burger King e Popeyes como operações administradas pelo Grupo Alvim no Distrito Federal, em Goiás e em Minas Gerais."],
    tecnologia: ["Tecnologia | Grupo Alvim", "Autonomia tecnológica do Grupo Alvim, com o ecossistema Meridian 360° e o Tyron."],
    meridian: ["Meridian 360° | Grupo Alvim", "Ecossistema tecnológico proprietário desenvolvido para as operações Burger King administradas pelo Grupo Alvim."],
    tyron: ["Tyron | Grupo Alvim", "Inteligência artificial nativa, desenvolvida para integrar o ecossistema Meridian 360°."],
    historia: ["Nossa História | Grupo Alvim", "Trajetória do Grupo Alvim, de Brasília à operação de Burger King e Popeyes."],
    contato: ["Contato | Grupo Alvim", "Fale com o Grupo Alvim. Contato institucional em Brasília."],
    lojas: ["Unidades | Grupo Alvim", "Mapa das unidades Burger King e Popeyes administradas pelo Grupo Alvim."]
  };

  function applyMeta() {
    var item = meta[view];
    var canonicalPath = view === "historia" ? "/historia" : path === "/lojas" ? "/lojas" : path;
    var url = "https://www.grupoalvim.com.br" + (canonicalPath === "/" ? "/" : canonicalPath);
    document.title = item[0];
    setMeta("description", item[1]);
    setMeta("og:title", item[0], true);
    setMeta("og:description", item[1], true);
    setMeta("twitter:title", item[0]);
    setMeta("twitter:description", item[1]);
    setMeta("og:url", url, true);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
  }

  function setMeta(name, content, property) {
    var selector = property ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]';
    var node = document.querySelector(selector);
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute(property ? "property" : "name", name);
      document.head.appendChild(node);
    }
    node.setAttribute("content", content);
  }

  function navItems() {
    return [
      ["/", "Início", "home"],
      ["/holding", "A Holding", "holding"],
      ["/infraestrutura", "Infraestrutura", "infra"],
      ["/operacoes", "Operações", "operacoes"],
      ["/tecnologia", "Tecnologia", "tecnologia"],
      ["/meridian", "Meridian 360°", "meridian"],
      ["/historia", "Nossa História", "historia"],
      ["/contato", "Contato", "contato"]
    ];
  }

  function bar() {
    function link(href, label, key) {
      return '<a href="' + href + '"' + (view === key ? ' class="is-on" aria-current="page"' : "") + ">" + label + "</a>";
    }
    var links = navItems().map(function (item) { return link(item[0], item[1], item[2]); }).join("");
    return (
      '<a class="gx-skip" href="#conteudo-principal">Ir para o conteúdo</a>' +
      '<header class="gx-bar">' +
        '<div class="gx-bar-inner">' +
          '<a class="gx-logo" href="/" aria-label="Grupo Alvim">' +
            '<img src="/assets/logo-central-ga.png" alt="Grupo Alvim Central GA">' +
          "</a>" +
          '<div class="gx-links" role="navigation" aria-label="Principal">' + links + "</div>" +
          '<a class="gx-cta" href="/contato">Contato</a>' +
          '<button class="gx-menu" type="button" aria-expanded="false" aria-controls="gx-drawer" aria-label="Abrir menu"><span></span></button>' +
        "</div>" +
        '<div class="gx-drawer" id="gx-drawer" hidden>' + links + '<a href="/lojas">Unidades</a></div>' +
      "</header>"
    );
  }

  function foot() {
    return (
      '<footer class="gx-foot">' +
        '<div class="gx-foot-slim">' +
          '<a class="gx-foot-logo" href="/" aria-label="Grupo Alvim"><img src="/assets/logo-central-ga.png" alt="Grupo Alvim Central GA"></a>' +
          '<div class="gx-foot-nav">' +
            '<a href="/holding">A Holding</a>' +
            '<a href="/tecnologia">Tecnologia</a>' +
            '<a href="/lojas">Unidades</a>' +
            '<a href="/contato">Contato</a>' +
          "</div>" +
          '<a href="mailto:contato@grupoalvim.com.br">contato@grupoalvim.com.br</a>' +
        "</div>" +
        '<p class="gx-copy"><span>© 2026 Grupo Alvim · Brasília</span></p>' +
      "</footer>"
    );
  }

  function cards(list) {
    return list.concat(list).map(function (item) {
      return '<figure><img alt="' + item[1] + '" src="' + item[0] + '" loading="lazy"></figure>';
    }).join("");
  }

  function marquee() {
    return (
      '<div class="gx-marquee" aria-label="Fotografias das unidades">' +
        '<div class="gx-marquee-track">' + cards(houses) + "</div>" +
        '<div class="gx-marquee-track is-rev">' + cards(houses.slice().reverse()) + "</div>" +
      "</div>"
    );
  }

  function kicker(text) {
    return '<p class="gx-kicker">' + text + "</p>";
  }

  function counters() {
    return (
      '<dl class="gx-stats gx-counters">' +
        '<div><dd data-count="200">200</dd><dt>R$ milhões em 24 meses</dt></div>' +
        '<div><dd data-count="5">5</dd><dt>R$ milhões em infraestrutura e tecnologia</dt></div>' +
        '<div><dd data-count="400" data-prefix="+">+400</dd><dt>Colaboradores</dt></div>' +
        '<div><dd data-count="2" data-prefix="0">02</dd><dt>Marcas</dt></div>' +
      "</dl>"
    );
  }

  function pageHead(label, title, lead) {
    return (
      '<section class="gx-pagehead" id="conteudo-principal">' +
        kicker(label) +
        "<h1>" + title + "</h1>" +
        (lead ? '<p class="gx-lead">' + lead + "</p>" : "") +
      "</section>"
    );
  }

  var modules = [
    ["frotas", "Gestão de frotas", "Monitoramento dos veículos utilizados nas operações do grupo, com controle sobre mobilidade e logística operacional."],
    ["monitoramento", "Monitoramento inteligente", "Sistemas de câmeras com inteligência artificial integrada, voltados ao acompanhamento operacional."],
    ["freelancers", "Gestão de freelancers", "Sistema proprietário para organização, controle e acompanhamento dos profissionais freelancers vinculados às operações."],
    ["ponto", "Controle de ponto", "Tecnologia destinada ao gerenciamento de jornadas e registros de frequência."],
    ["rh", "Recursos humanos", "Centralização dos processos de gestão de pessoas e administração das equipes."],
    ["financeiro", "Inteligência financeira", "Sistema financeiro proprietário, desenvolvido para substituir uma solução de custo elevado que não atendia ao padrão exigido pelo grupo."]
  ];

  function meridianBoard() {
    return (
      '<div class="mx-board">' +
        '<div class="mx-board-top"><span>Meridian 360°</span><span>Operações Burger King · Grupo Alvim</span></div>' +
        '<div class="mx-board-grid">' +
          '<div class="mx-board-nav" role="tablist" aria-label="Módulos do Meridian 360°">' +
            modules.map(function (item, index) {
              return '<button type="button" role="tab" data-module="' + item[0] + '" aria-selected="' + (index === 0 ? "true" : "false") + '">' + item[1] + "</button>";
            }).join("") +
          "</div>" +
          '<div class="mx-board-panel" id="mx-detail" role="tabpanel">' +
            "<p class=\"gx-kicker\">Módulo</p>" +
            "<h3>" + modules[0][1] + "</h3>" +
            "<p>" + modules[0][2] + "</p>" +
            "<p class=\"mx-scope\">Desenvolvido para as operações Burger King administradas pelo Grupo Alvim.</p>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function home() {
    return (
      '<section class="gx-cinema" id="conteudo-principal">' +
        '<figure class="gx-cinema-shot">' +
          '<img src="/assets/impact/hero.jpg" width="1600" height="1078" alt="Fachada noturna de unidade Burger King administrada pelo Grupo Alvim" fetchpriority="high">' +
        "</figure>" +
        '<div class="gx-cinema-veil" aria-hidden="true"></div>' +
        '<div class="gx-cinema-copy">' +
          kicker("Grupo Alvim · Brasília") +
          '<p class="gx-meter" aria-label="Faturamento de R$ 200 milhões nos últimos 24 meses">' +
            '<span class="gx-meter-kicker">Faturamento</span>' +
            '<span class="gx-meter-row">' +
              '<span class="gx-meter-currency">R$</span>' +
              '<strong class="gx-meter-value" data-count="200" data-duration="1700">0</strong>' +
            "</span>" +
            '<span class="gx-meter-unit">milhões<br>últimos 24 meses</span>' +
            '<span class="gx-meter-line" aria-hidden="true"></span>' +
          "</p>" +
          "<h1>Operação em escala.<br>Experiência em cada casa.</h1>" +
          '<p class="gx-lead">Holding que administra Burger King e Popeyes no Distrito Federal, em Goiás e em Minas Gerais.</p>' +
          '<div class="gx-actions">' +
            '<a class="gx-btn gx-btn-ember" href="#numeros">Ver os números</a>' +
            '<a class="gx-btn gx-btn-ghost" href="/contato">Fale conosco</a>' +
          "</div>" +
        "</div>" +
        '<a class="gx-scrollhint" href="#numeros"><span>Rolar</span><i></i></a>' +
      "</section>" +
      '<section class="gx-scrollnum" id="numeros" data-scrollnum>' +
        '<p class="gx-sr">R$ 200 milhões de faturamento nos últimos 24 meses. R$ 5 milhões investidos em infraestrutura, tecnologia e inteligência empresarial. +400 colaboradores. Fundação em 2008. 02 marcas: Burger King e Popeyes.</p>' +
        '<div class="gx-scrollnum-sticky">' +
          '<p class="gx-kicker" data-sn-kicker>01 — Faturamento</p>' +
          '<p class="gx-scrollnum-value" data-sn-value>200</p>' +
          '<p class="gx-scrollnum-unit" data-sn-unit>R$ milhões</p>' +
          '<h2 data-sn-title>de faturamento nos últimos 24 meses.</h2>' +
          '<div class="gx-scrollnum-progress" aria-hidden="true"><span data-sn-bar></span></div>' +
          '<ol class="gx-scrollnum-dots" data-sn-dots>' +
            "<li>01</li><li>02</li><li>03</li><li>04</li><li>05</li>" +
          "</ol>" +
        "</div>" +
      "</section>" +
      '<section class="gx-section gx-brands-intro" id="marcas">' +
        '<div class="gx-wrap gx-head">' +
          kicker("Marcas") +
          "<h2>Duas marcas globais. Uma operação.</h2>" +
          '<p class="gx-lead">O grupo administra Burger King e Popeyes. O padrão é o mesmo: equipe, processo e casa.</p>' +
        "</div>" +
        '<div class="gx-brandwall">' +
          '<article>' +
            '<img class="gx-brandwall-photo" src="/assets/impact/bk.jpg" width="1200" height="688" alt="Fachada de unidade Burger King administrada pelo Grupo Alvim" loading="lazy" decoding="async">' +
            '<div class="gx-brandwall-copy">' +
              '<img class="gx-brandwall-logo" src="/assets/impact/bk-logo.png" alt="Burger King">' +
              "<h3>Burger King</h3>" +
              "<p>Operação administrada pelo Grupo Alvim no Distrito Federal, em Goiás e em Minas Gerais.</p>" +
              '<a class="gx-btn gx-btn-ghost" href="/operacoes">Ver as operações</a>' +
            "</div>" +
          "</article>" +
          '<article>' +
            '<img class="gx-brandwall-photo" src="/assets/impact/popeyes.jpg" width="1200" height="958" alt="Unidade Popeyes administrada pelo Grupo Alvim" loading="lazy" decoding="async">' +
            '<div class="gx-brandwall-copy">' +
              '<img class="gx-brandwall-logo is-popeyes" src="/assets/impact/popeyes-logo.png" alt="Popeyes">' +
              "<h3>Popeyes</h3>" +
              "<p>Operação administrada pelo Grupo Alvim, com unidade em Valparaíso de Goiás.</p>" +
              '<a class="gx-btn gx-btn-ghost" href="/lojas">Ver as unidades</a>' +
            "</div>" +
          "</article>" +
        "</div>" +
      "</section>" +
      '<section class="gx-section is-alt" id="presenca">' +
        '<div class="gx-wrap">' +
          kicker("Presença") +
          "<h2>O Distrito Federal é a base.</h2>" +
          '<p class="gx-lead">Goiás e Minas Gerais seguem na rota. Taquari acabou de abrir. Trindade ainda vai abrir.</p>' +
          '<div class="gx-territory">' +
            "<article><span>DF</span><b>DF</b><h3>Distrito Federal</h3><p>Coração da operação, onde o grupo nasceu.</p></article>" +
            "<article><span>GO</span><b>GO</b><h3>Goiás</h3><p>Valparaíso e Caldas Novas.</p></article>" +
            "<article><span>MG</span><b>MG</b><h3>Minas Gerais</h3><p>Unaí.</p></article>" +
          "</div>" +
          '<p class="gx-actions"><a class="gx-btn gx-btn-ghost" href="/lojas">Ver as unidades no mapa</a></p>' +
        "</div>" +
      "</section>" +
      '<section class="gx-section" id="cultura">' +
        '<div class="gx-wrap gx-split">' +
          "<div>" +
            kicker("Cultura") +
            "<h2>Gente que sustenta o padrão.</h2>" +
            '<p class="gx-lead">+400 colaboradores. A mesma exigência no balcão, no escritório e na tecnologia.</p>' +
            '<ul class="gx-pills">' +
              "<li>Transparência</li><li>Responsabilidade</li><li>Respeito</li><li>Ética</li><li>Inclusão</li><li>Excelência</li>" +
            "</ul>" +
            '<div class="gx-careers">' +
              "<h3>Carreiras</h3>" +
              "<p>Quer construir com o grupo? Escreva pelo canal institucional.</p>" +
              '<a class="gx-btn gx-btn-ember" href="/contato">Entrar em contato</a>' +
            "</div>" +
          "</div>" +
          '<figure class="gx-frame"><img src="/assets/impact/salao.jpg" width="1200" height="960" alt="Salão de unidade Burger King administrada pelo Grupo Alvim" loading="lazy" decoding="async"></figure>' +
        "</div>" +
      "</section>" +
      '<section class="gx-section is-alt">' +
        '<div class="gx-wrap">' +
          kicker("Tecnologia") +
          "<h2>Quando a tecnologia do mercado não atende aos nossos padrões, desenvolvemos a nossa.</h2>" +
          '<p class="gx-lead">O Meridian 360° centraliza a gestão das operações Burger King administradas pela holding. O Tyron é a inteligência artificial nativa desse ecossistema.</p>' +
          '<p class="gx-actions"><a class="gx-btn gx-btn-ghost" href="/meridian">Meridian 360°</a> <a class="gx-btn gx-btn-ghost" href="/tyron">Tyron</a> <a class="gx-btn gx-btn-ghost" href="/holding">A Holding</a></p>' +
        "</div>" +
      "</section>" +
      '<section class="gx-section" id="contato-home">' +
        '<div class="gx-wrap gx-contact">' +
          "<div>" +
            kicker("Contato") +
            "<h2>Fale com o Grupo Alvim.</h2>" +
            '<p class="gx-lead">Brasília · Distrito Federal</p>' +
            '<p><a href="mailto:contato@grupoalvim.com.br">contato@grupoalvim.com.br</a></p>' +
          "</div>" +
          '<form class="gx-form" id="gx-contact" novalidate>' +
            '<label>Nome<input name="name" autocomplete="name" required></label>' +
            '<label>E-mail<input name="email" type="email" autocomplete="email" required></label>' +
            '<label>Telefone<input name="phone" autocomplete="tel" required></label>' +
            '<label>Mensagem<textarea name="message" rows="5"></textarea></label>' +
            '<button class="gx-btn gx-btn-ember" type="submit">Enviar mensagem</button>' +
            '<p class="gx-form-status" role="status" aria-live="polite"></p>' +
          "</form>" +
        "</div>" +
      "</section>" +
      foot()
    );
  }

  function holding() {
    return (
      pageHead("A Holding", "Uma holding preparada para operar, governar e expandir.", "O Grupo Alvim integra gestão empresarial, infraestrutura própria e tecnologia para sustentar operações de grande escala.") +
      '<section class="gx-section"><div class="gx-wrap">' +
        counters() +
        '<div class="gx-purpose">' +
          "<article><h3>Missão</h3><p>Oferecer produtos e serviços de excelência, com experiências que superem a expectativa de quem é atendido nas operações do grupo.</p></article>" +
          "<article><h3>Visão</h3><p>Ser referência em gestão de franquias e gerar valor nas comunidades onde a holding atua.</p></article>" +
        "</div>" +
        '<p class="gx-values-line">Transparência · Responsabilidade · Respeito · Ética · Inclusão · Responsabilidade socioambiental · Compromisso com as pessoas · Excelência</p>' +
      "</div></section>" +
      '<section class="gx-section is-alt"><div class="gx-wrap gx-split">' +
        "<div>" +
          kicker("Governança operacional") +
          "<h2>A operação é administrada com padrão, equipe e processo.</h2>" +
          '<p class="gx-lead">A holding organiza as unidades, as equipes e os sistemas que mantêm o mesmo padrão no Distrito Federal, em Goiás e em Minas Gerais.</p>' +
        "</div>" +
        '<figure class="gx-frame"><img src="/assets/bk-fachada-dia.png" alt="Fachada durante o dia" loading="lazy"></figure>' +
      "</div></section>" +
      foot()
    );
  }

  function infra() {
    return (
      pageHead("Infraestrutura", "Estrutura própria para sustentar a operação.", "O investimento institucional contempla infraestrutura corporativa, tecnologia e modernização da gestão. Valores individuais não são divulgados.") +
      '<section class="gx-section"><div class="gx-wrap">' +
        "<h2>Mais de R$ 5 milhões investidos em infraestrutura, tecnologia e inteligência empresarial.</h2>" +
        '<ul class="gx-invest">' +
          "<li>Infraestrutura corporativa</li>" +
          "<li>Escritórios administrativos</li>" +
          "<li>Estrutura tecnológica</li>" +
          "<li>Desenvolvimento de sistemas proprietários</li>" +
          "<li>Inteligência artificial</li>" +
          "<li>Modernização dos processos de gestão</li>" +
        "</ul>" +
      "</div></section>" +
      '<section class="gx-section is-alt"><div class="gx-wrap">' +
        kicker("Infraestrutura operacional") +
        "<h2>As unidades são a base visível da operação.</h2>" +
        '<p class="gx-lead">Unidades no Distrito Federal, em Goiás e em Minas Gerais. Taquari acabou de abrir. Trindade ainda vai abrir.</p>' +
        '<div class="gx-territory">' +
          "<article><h3>Distrito Federal</h3><p>Centro da operação.</p></article>" +
          "<article><h3>Goiás</h3><p>Valparaíso e Caldas Novas.</p></article>" +
          "<article><h3>Minas Gerais</h3><p>Unaí.</p></article>" +
        "</div>" +
        '<p class="gx-actions"><a class="gx-btn gx-btn-ghost" href="/lojas">Abrir o mapa das unidades</a></p>' +
      "</div></section>" +
      foot()
    );
  }

  function operacoes() {
    return (
      pageHead("Operações", "Marcas administradas como operações empresariais.", "O foco está na capacidade de administrar equipes, processos e estruturas. Burger King e Popeyes integram o ecossistema operacional da holding.") +
      '<section class="gx-section"><div class="gx-wrap gx-ops">' +
        '<article><img src="/assets/bk-fachada-entrada.png" alt="Entrada de unidade Burger King" loading="lazy"><h3>Burger King</h3><p>Operação administrada pelo Grupo Alvim no Distrito Federal, em Goiás e em Minas Gerais.</p></article>' +
        '<article><img src="/assets/Popeyes.png" alt="Unidade Popeyes" loading="lazy"><h3>Popeyes</h3><p>Operação administrada pelo Grupo Alvim, com unidade em Valparaíso de Goiás.</p></article>' +
      "</div></section>" +
      '<section class="gx-section is-alt"><div class="gx-wrap gx-head">' + kicker("Unidades") + "<h2>Estrutura real, fotografada nas casas.</h2></div>" + marquee() +
        '<div class="gx-wrap"><p class="gx-actions"><a class="gx-btn gx-btn-ghost" href="/lojas">Ver o mapa</a></p></div>' +
      "</section>" +
      foot()
    );
  }

  function tecnologia() {
    return (
      pageHead("Tecnologia", "A holding desenvolve o que a operação exige.", "Quando a solução disponível no mercado não atende ao padrão interno, o Grupo Alvim desenvolve a própria.") +
      '<section class="gx-section"><div class="gx-wrap gx-split">' +
        "<div>" +
          kicker("Meridian 360°") +
          "<h2>Um ambiente para centralizar a gestão operacional.</h2>" +
          '<p class="gx-lead">O ecossistema conecta departamentos e recursos tecnológicos usados nas operações Burger King administradas pelo grupo.</p>' +
          '<p class="gx-actions"><a class="gx-btn gx-btn-ember" href="/meridian">Abrir o Meridian 360°</a></p>' +
        "</div>" +
        '<div class="mx-mark"><img src="/assets/logo-meridian.png" alt="Meridian Gestão Operacional"></div>' +
      "</div></section>" +
      '<section class="gx-section is-alt gx-tyron"><div class="gx-wrap">' +
        kicker("Tyron") +
        "<h2>Inteligência artificial nativa.</h2>" +
        '<p class="gx-lead">Desenvolvida para integrar o ecossistema Meridian 360°.</p>' +
        '<div class="ty-field" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<p class="gx-actions"><a class="gx-btn gx-btn-ghost" href="/tyron">Abrir o Tyron</a></p>' +
      "</div></section>" +
      foot()
    );
  }

  function meridian() {
    return (
      pageHead("Meridian 360°", "Quando a tecnologia do mercado não atende aos nossos padrões, desenvolvemos a nossa própria.", "O Meridian 360° é o ecossistema tecnológico proprietário do Grupo Alvim. Ele centraliza informações, automatiza processos e eleva o padrão de eficiência das operações administradas pela holding.") +
      '<section class="gx-section"><div class="gx-wrap">' +
        '<div class="mx-brand"><img src="/assets/logo-meridian.png" alt="Meridian Gestão Operacional"><p class="gx-lead">A plataforma conecta diferentes departamentos e recursos tecnológicos em um único ambiente de inteligência empresarial.</p></div>' +
        meridianBoard() +
        '<div class="mx-cards">' +
          modules.map(function (item) {
            return '<article><h3>' + item[1] + "</h3><p>" + item[2] + "</p></article>";
          }).join("") +
        "</div>" +
        '<p class="mx-scope">As soluções apresentadas foram desenvolvidas para as operações Burger King administradas pelo Grupo Alvim.</p>' +
      "</div></section>" +
      foot()
    );
  }

  function tyron() {
    return (
      '<section class="gx-pagehead gx-tyron" id="conteudo-principal">' +
        kicker("Tyron") +
        "<h1>Inteligência artificial nativa.</h1>" +
        '<p class="gx-lead">Desenvolvida para integrar o ecossistema Meridian 360°.</p>' +
        '<div class="ty-field" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
      "</section>" +
      '<section class="gx-section"><div class="gx-wrap gx-split">' +
        "<div>" +
          "<h2>Um agente incorporado à estrutura tecnológica da holding.</h2>" +
          '<p class="gx-lead">O Tyron integra o Meridian 360° e a estrutura tecnológica da holding.</p>' +
        "</div>" +
        '<p class="gx-actions"><a class="gx-btn gx-btn-ghost" href="/meridian">Voltar ao Meridian 360°</a></p>' +
      "</div></section>" +
      foot()
    );
  }

  function historia() {
    return (
      '<section class="gx-sobre-hero" id="conteudo-principal">' +
        '<figure class="gx-hero-shot"><img src="/assets/bk-fachada-noite.jpg" alt="Fachada à noite"></figure>' +
        '<div class="gx-hero-veil" aria-hidden="true"></div>' +
        '<div class="gx-sobre-copy">' +
          kicker("Nossa História") +
          "<h1>De estagiário a CEO de uma das maiores holdings de franquias do Brasil.</h1>" +
          '<p class="gx-lead">A trajetória do Grupo Alvim começa em Brasília e segue pela operação de Burger King e Popeyes.</p>' +
        "</div>" +
      "</section>" +
      '<section class="gx-section"><div class="gx-wrap gx-story-stage">' +
        '<figure><img src="/assets/bk-salao.png" alt="Salão de unidade administrada pelo Grupo Alvim" loading="lazy"></figure>' +
        '<div class="gx-story">' +
          kicker("Origem") +
          "<h2>Uma família, um padrão de excelência.</h2>" +
          "<p>A família Alvim deixou o Rio de Janeiro e se instalou em Brasília. Os cinco filhos construíram uma rede de perfumarias que virou referência na capital.</p>" +
          "<p>Felipe Alvim começou pelos eventos e pelo negócio da família. Em 2008, o sonho do fast food virou empresa.</p>" +
        "</div>" +
      "</div></section>" +
      '<section class="gx-section is-alt"><div class="gx-wrap">' +
        kicker("Trajetória") +
        "<h2>A trajetória.</h2>" +
        '<ol class="gx-line">' +
          "<li><b>Antes</b><p>A família sai do Rio e se instala em Brasília. Os cinco filhos constroem uma rede de perfumarias que vira referência na capital.</p></li>" +
          "<li><b>2001</b><p>Felipe Alvim começa pelos eventos e pelo negócio da família. O sonho, desde criança, era o fast food.</p></li>" +
          "<li><b>2007</b><p>A expansão no mercado de franquias já estava sendo preparada.</p></li>" +
          "<li><b>2008</b><p>O sonho vira empresa. Uma pizzaria e, em seguida, as primeiras franquias de fast food.</p></li>" +
          "<li><b>Agora</b><p>Burger King e Popeyes no Distrito Federal, em Goiás e em Minas. Taquari acabou de abrir. Trindade ainda vai.</p></li>" +
        "</ol>" +
      "</div></section>" +
      foot()
    );
  }

  function contato() {
    return (
      pageHead("Contato", "Fale com o Grupo Alvim.", "O canal institucional é contato@grupoalvim.com.br.") +
      '<section class="gx-section"><div class="gx-wrap gx-contact">' +
        '<div><p class="gx-lead">Brasília · Distrito Federal</p><p><a href="mailto:contato@grupoalvim.com.br">contato@grupoalvim.com.br</a></p></div>' +
        '<form class="gx-form" id="gx-contact" novalidate>' +
          '<label>Nome<input name="name" autocomplete="name" required></label>' +
          '<label>E-mail<input name="email" type="email" autocomplete="email" required></label>' +
          '<label>Telefone<input name="phone" autocomplete="tel" required></label>' +
          '<label>Mensagem<textarea name="message" rows="5"></textarea></label>' +
          '<button class="gx-btn gx-btn-ember" type="submit">Enviar mensagem</button>' +
          '<p class="gx-form-status" role="status" aria-live="polite"></p>' +
        "</form>" +
      "</div></section>" +
      foot()
    );
  }

  function lojas() {
    return (
      '<section class="gx-atlas" id="conteudo-principal">' +
        '<div class="gx-atlas-map" id="gx-atlas-map"></div>' +
        '<div class="gx-atlas-panel">' +
          kicker("Unidades") +
          "<h1>As casas no mapa.</h1>" +
          '<p class="gx-lead">Distrito Federal, Goiás e Minas. Taquari acabou de abrir. Trindade ainda vai abrir.</p>' +
          '<div class="gx-atlas-pick" id="gx-atlas-pick"></div>' +
          '<div class="gx-atlas-filters" role="tablist">' +
            '<button type="button" class="is-on" data-filter="all">Todas</button>' +
            '<button type="button" data-filter="DF">DF</button>' +
            '<button type="button" data-filter="GO">GO</button>' +
            '<button type="button" data-filter="MG">MG</button>' +
          "</div>" +
          '<div class="gx-atlas-list" id="gx-atlas-list"></div>' +
          '<p class="gx-atlas-soon">Trindade · ainda vai abrir</p>' +
        "</div>" +
      "</section>" +
      foot()
    );
  }

  var pages = {
    home: home,
    holding: holding,
    infra: infra,
    operacoes: operacoes,
    tecnologia: tecnologia,
    meridian: meridian,
    tyron: tyron,
    historia: historia,
    contato: contato,
    lojas: lojas
  };

  applyMeta();
  window.setTimeout(applyMeta, 400);
  window.setTimeout(applyMeta, 1200);
  document.body.classList.add(view === "lojas" ? "gx-prep" : "gx-on");
  if (view === "lojas") document.body.classList.add("gx-lojas");

  var theme = document.querySelector('meta[name="theme-color"]');
  if (!theme) {
    theme = document.createElement("meta");
    theme.setAttribute("name", "theme-color");
    document.head.appendChild(theme);
  }
  theme.setAttribute("content", "#050506");

  var page = document.createElement("div");
  page.className = "gx";
  page.id = "conteudo";
  page.innerHTML = '<div class="gx-progress" data-progress aria-hidden="true"></div>' + bar() + pages[view]();
  document.body.appendChild(page);

  var header = page.querySelector(".gx-bar");
  var menu = page.querySelector(".gx-menu");
  var drawer = page.querySelector(".gx-drawer");
  menu.addEventListener("click", function () {
    var open = drawer.hasAttribute("hidden");
    drawer.toggleAttribute("hidden", !open);
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    if (!drawer.hasAttribute("hidden")) {
      drawer.setAttribute("hidden", "");
      menu.setAttribute("aria-expanded", "false");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!reduce && window.Lenis && window.innerWidth >= 960 && view !== "lojas" && view !== "home") {
    var lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false, autoRaf: true });
    lenis.on("scroll", onScroll);
  }

  if (view === "lojas") mountStores(page);
  if (view === "home" || view === "historia") fitHeroPhoto(page);
  animateCounts(page);
  mountScrollNum(page);
  mountProgress();
  mountMeridian(page);
  mountContact(page);

  function mountMeridian(root) {
    var tabs = root.querySelectorAll("[data-module]");
    var panel = root.querySelector("#mx-detail");
    if (!tabs.length || !panel) return;
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var item = modules.filter(function (entry) { return entry[0] === tab.getAttribute("data-module"); })[0];
        if (!item) return;
        tabs.forEach(function (other) { other.setAttribute("aria-selected", other === tab ? "true" : "false"); });
        panel.innerHTML = '<p class="gx-kicker">Módulo</p><h3>' + item[1] + "</h3><p>" + item[2] + '</p><p class="mx-scope">Desenvolvido para as operações Burger King administradas pelo Grupo Alvim.</p>';
      });
    });
  }

  function mountContact(root) {
    var form = root.querySelector("#gx-contact");
    if (!form) return;
    var status = form.querySelector(".gx-form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        message: form.message.value.trim()
      };
      if (!data.name || !data.email || !data.phone) {
        status.textContent = "Preencha nome, e-mail e telefone.";
        return;
      }
      status.textContent = "Enviando…";
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (response) {
        return response.json().then(function (body) {
          if (!response.ok) throw new Error(body.error || "Não foi possível enviar.");
          status.textContent = "Mensagem enviada.";
          form.reset();
        });
      }).catch(function (error) {
        status.textContent = error.message || "Não foi possível enviar a mensagem.";
      });
    });
  }

  function animateCounts(root) {
    var nodes = root.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    function paint(el, value) {
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      var shown = String(value);
      if (prefix === "0" && value < 10) shown = "0" + value;
      else if (prefix) shown = prefix + value;
      el.textContent = shown + suffix;
    }
    function run(el) {
      var target = Number(el.getAttribute("data-count"));
      var duration = Number(el.getAttribute("data-duration")) || 1100;
      if (reduce) {
        paint(el, target);
        return;
      }
      var start = performance.now();
      function tick(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        paint(el, Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(run);
      return;
    }
    var seen = [];
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || seen.indexOf(entry.target) !== -1) return;
        seen.push(entry.target);
        run(entry.target);
      });
    }, { threshold: 0.35 });
    nodes.forEach(function (el) { observer.observe(el); });
  }

  function mountProgress() {
    var bar = document.querySelector("[data-progress]");
    if (!bar || reduce) return;
    var frame = 0;
    function paint() {
      frame = 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = "scaleX(" + progress + ")";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    paint();
  }

  function mountScrollNum(root) {
    var section = root.querySelector("[data-scrollnum]");
    if (!section) return;
    var beats = [
      { kicker: "01 — Faturamento", to: 200, unit: "R$ milhões", title: "de faturamento nos últimos 24 meses." },
      { kicker: "02 — Infraestrutura", to: 5, unit: "R$ milhões", title: "investidos em infraestrutura, tecnologia e inteligência empresarial." },
      { kicker: "03 — Pessoas", to: 400, plus: true, unit: "colaboradores", title: "na operação do grupo." },
      { kicker: "04 — Origem", to: 2008, hold: true, unit: "fundação", title: "o ano em que o Grupo Alvim nasceu." },
      { kicker: "05 — Marcas", to: 2, pad: true, unit: "marcas", title: "Burger King e Popeyes, administradas pelo grupo." }
    ];

    function formatBeat(beat, n) {
      if (beat.pad) return (n < 10 ? "0" : "") + n;
      if (beat.plus) return "+" + n;
      return String(n);
    }

    if (reduce) {
      section.classList.add("is-static");
      section.innerHTML =
        '<div class="gx-scrollnum-static">' +
        beats.map(function (beat) {
          return '<article><p class="gx-kicker">' + beat.kicker + '</p><p class="gx-scrollnum-value">' + formatBeat(beat, beat.to) + '</p><p class="gx-scrollnum-unit">' + beat.unit + '</p><h2>' + beat.title + '</h2></article>';
        }).join("") +
        "</div>";
      return;
    }

    var kicker = section.querySelector("[data-sn-kicker]");
    var valueEl = section.querySelector("[data-sn-value]");
    var unitEl = section.querySelector("[data-sn-unit]");
    var title = section.querySelector("[data-sn-title]");
    var bar = section.querySelector("[data-sn-bar]");
    var dots = section.querySelectorAll("[data-sn-dots] li");
    var index = -1;
    var frame = 0;
    var scheduled = 0;

    function animateTo(beat) {
      cancelAnimationFrame(frame);
      if (beat.hold) {
        valueEl.textContent = formatBeat(beat, beat.to);
        return;
      }
      var start = performance.now();
      var duration = beat.to > 20 ? 900 : 650;
      function tick(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        valueEl.textContent = formatBeat(beat, Math.round(beat.to * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }

    function render(i, progress) {
      if (bar) bar.style.transform = "scaleX(" + Math.max(progress, 0.04) + ")";
      if (i === index) return;
      index = i;
      var beat = beats[i];
      kicker.textContent = beat.kicker;
      unitEl.textContent = beat.unit;
      title.textContent = beat.title;
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-on", dotIndex === i);
      });
      valueEl.classList.remove("is-swap");
      void valueEl.offsetWidth;
      valueEl.classList.add("is-swap");
      animateTo(beat);
    }

    function onScroll() {
      scheduled = 0;
      var rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.45) return;
      var total = section.offsetHeight - window.innerHeight;
      var passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 0));
      var progress = total > 0 ? passed / total : 0;
      var i = Math.min(beats.length - 1, Math.floor(progress * beats.length));
      render(i, progress);
    }

    function schedule() {
      if (!scheduled) scheduled = requestAnimationFrame(onScroll);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    onScroll();
  }

  function mountStores(root) {
    var houses = [
      { id: "taquari", brand: "bk", name: "Burger King Taquari", place: "Taquari", state: "DF", address: "SHTQ Trecho 1, Avenida Comercial, Lote 20", city: "Brasília, DF", lat: -15.6985049, lng: -47.8782625, note: "Acabou de abrir" },
      { id: "706", brand: "bk", name: "Burger King 706/707 Norte", place: "Asa Norte", state: "DF", address: "SCRN Quadra 706/707 Bloco E Loja 32", city: "Brasília, DF", lat: -15.7695131, lng: -47.8907787 },
      { id: "201", brand: "bk", name: "Burger King 201 Norte", place: "Asa Norte", state: "DF", address: "Quadra CLN 201 Bloco C", city: "Brasília, DF", lat: -15.766, lng: -47.883 },
      { id: "noroeste", brand: "bk", name: "Burger King Noroeste", place: "Noroeste", state: "DF", address: "Área Especial CRENW 3", city: "Brasília, DF", lat: -15.7394502, lng: -47.9123827 },
      { id: "408", brand: "bk", name: "Burger King 408 Sul", place: "Asa Sul", state: "DF", address: "Quadra CLS 408 Bloco D LJ 33 E 35", city: "Brasília, DF", lat: -15.8239071, lng: -47.8998972 },
      { id: "venancio", brand: "bk", name: "Burger King Venâncio Shopping", place: "Asa Sul", state: "DF", address: "SCS Quadra 7 Bloco A", city: "Brasília, DF", lat: -15.7956291, lng: -47.8927207 },
      { id: "sudoeste", brand: "bk", name: "Burger King Sudoeste", place: "Sudoeste", state: "DF", address: "SIG Quadra 6 Número 15. Edifício Office 300.", city: "Brasília, DF", lat: -15.7927852, lng: -47.9121424 },
      { id: "terraco", brand: "bk", name: "Burger King Terraço Shopping", place: "Cruzeiro", state: "DF", address: "Quadra SHCES Quadra 707 Bloco E", city: "Brasília, DF", lat: -15.8036417, lng: -47.9403558 },
      { id: "lago", brand: "bk", name: "Burger King Lago Sul", place: "Lago Sul", state: "DF", address: "Quadra SHIS QI 5 Bloco A Gilberto Salomão", city: "Brasília, DF", lat: -15.8484669, lng: -47.9037148 },
      { id: "estrutural", brand: "bk", name: "Burger King Estrutural", place: "SCIA", state: "DF", address: "Setor SCIA Quadra 10 Conjunto 1 LT 09 LJ 01", city: "Brasília, DF", lat: -15.7874609, lng: -47.9793009 },
      { id: "plaza", brand: "bk", name: "Burger King DF Plaza", place: "Águas Claras", state: "DF", address: "Rua Copaíba Lote 01", city: "Brasília, DF", lat: -15.837153, lng: -48.043768 },
      { id: "ceilandia", brand: "bk", name: "Burger King Ceilândia", place: "Ceilândia", state: "DF", address: "Quadra CNM 1, Bloco K, Loja 05, 05E, 01C", city: "Brasília, DF", lat: -15.8181639, lng: -48.1023775 },
      { id: "samambaia", brand: "bk", name: "Burger King Samambaia", place: "Samambaia Norte", state: "DF", address: "Quadra 201 Conjunto 1", city: "Brasília, DF", lat: -15.8755, lng: -48.086 },
      { id: "recanto", brand: "bk", name: "Burger King Recanto das Emas", place: "Recanto das Emas", state: "DF", address: "Quadra 103", city: "Brasília, DF", lat: -15.907, lng: -48.064 },
      { id: "gama", brand: "bk", name: "Burger King Gama", place: "Ponte Alta", state: "DF", address: "SH Ponte de Terra Ponte Alta Mall", city: "Brasília, DF", lat: -15.992, lng: -48.071 },
      { id: "sobradinho", brand: "bk", name: "Burger King Sobradinho", place: "Sobradinho", state: "DF", address: "Comper Sobradinho Q 14 AREA ESPECIAL LT DE 12 A16 SL 01", city: "Brasília, DF", lat: -15.6533, lng: -47.795 },
      { id: "planaltina", brand: "bk", name: "Burger King Planaltina", place: "Planaltina", state: "DF", address: "Quadra 3 Conjunto A", city: "Brasília, DF", lat: -15.6181947, lng: -47.6555703 },
      { id: "saosebastiao", brand: "bk", name: "Burger King São Sebastião", place: "Morro Azul", state: "DF", address: "Quadra 1 Conjunto 3 LT 04", city: "Brasília, DF", lat: -15.8956837, lng: -47.7863923 },
      { id: "valparaiso", brand: "popeyes", name: "Popeyes Valparaíso", place: "Valparaíso de Goiás", state: "GO", address: "QUADRA 1 S N LT 01 LJ", city: "Valparaíso de Goiás, GO", lat: -16.0769367, lng: -47.9802014 },
      { id: "caldas", brand: "bk", name: "Burger King Caldas Novas", place: "Caldas Novas", state: "GO", address: "Avenida Orcalino Santos Quadra 11 - loja 297", city: "Caldas Novas, GO", lat: -17.73908, lng: -48.6244337 },
      { id: "unai", brand: "bk", name: "Burger King Unaí", place: "Unaí", state: "MG", address: "Rua Nossa Senhora do Carmo", city: "Unaí, MG", lat: -16.3620756, lng: -46.8998296 }
    ];
    var mapEl = root.querySelector("#gx-atlas-map");
    var listEl = root.querySelector("#gx-atlas-list");
    var pickEl = root.querySelector("#gx-atlas-pick");
    var filter = "all";
    var selected = houses[0];
    var map;
    var markers = {};

    function visible() {
      return houses.filter(function (house) { return filter === "all" || house.state === filter; });
    }

    function paintPick() {
      pickEl.innerHTML =
        "<span>" + (selected.brand === "popeyes" ? "Popeyes" : "Burger King") + " · " + selected.place + "</span>" +
        "<strong>" + selected.name + "</strong>" +
        "<p>" + selected.address + "</p>" +
        "<em>" + selected.city + (selected.note ? " · " + selected.note : "") + "</em>";
    }

    function paintList() {
      listEl.innerHTML = visible().map(function (house) {
        return '<button type="button" data-id="' + house.id + '"' + (house.id === selected.id ? ' class="is-on"' : "") + ">" +
          "<b>" + house.name.replace("Burger King ", "").replace("Popeyes ", "") + "</b>" +
          "<span>" + house.place + " · " + house.state + "</span>" +
        "</button>";
      }).join("");
    }

    function select(id, fly) {
      var house = houses.filter(function (item) { return item.id === id; })[0];
      if (!house) return;
      selected = house;
      paintPick();
      paintList();
      Object.keys(markers).forEach(function (key) {
        var el = markers[key].getElement();
        if (el) el.classList.toggle("is-on", key === id);
      });
      if (fly && map) map.flyTo([house.lat, house.lng], 13, { duration: reduce ? 0 : 0.8 });
    }

    function fit() {
      if (!map) return;
      var points = visible().map(function (house) { return [house.lat, house.lng]; });
      houses.forEach(function (house) {
        var el = markers[house.id] && markers[house.id].getElement();
        if (el) el.style.display = filter === "all" || house.state === filter ? "" : "none";
      });
      if (points.length === 1) map.setView(points[0], 12);
      else map.fitBounds(points, { padding: [36, 36] });
    }

    function draw() {
      map = window.L.map(mapEl, { zoomControl: false, attributionControl: true, scrollWheelZoom: true });
      window.L.control.zoom({ position: "bottomleft" }).addTo(map);
      window.L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri",
        maxZoom: 16
      }).addTo(map);
      window.L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
        attribution: "",
        maxZoom: 16
      }).addTo(map);
      houses.forEach(function (house) {
        var icon = window.L.divIcon({
          className: "gx-pin gx-pin-" + house.brand,
          html: '<img src="/assets/pin-' + house.brand + '.png" alt="">',
          iconSize: [34, 42],
          iconAnchor: [17, 42]
        });
        var marker = window.L.marker([house.lat, house.lng], { icon: icon, title: house.name }).addTo(map);
        marker.on("click", function () { select(house.id, true); });
        markers[house.id] = marker;
      });
      fit();
      select(selected.id, false);
      window.setTimeout(function () { map.invalidateSize(); fit(); }, 250);
    }

    function loadLeaflet(done) {
      if (window.L) return done();
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);
      var script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = done;
      document.head.appendChild(script);
    }

    listEl.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (button) select(button.getAttribute("data-id"), true);
    });
    root.querySelector(".gx-atlas-filters").addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      filter = button.getAttribute("data-filter");
      Array.prototype.forEach.call(root.querySelectorAll(".gx-atlas-filters button"), function (item) {
        item.classList.toggle("is-on", item === button);
      });
      if (filter !== "all" && selected.state !== filter) selected = visible()[0];
      paintPick();
      paintList();
      fit();
    });

    paintPick();
    paintList();
    document.body.classList.remove("gx-prep");
    document.body.classList.add("gx-on");
    if (new URLSearchParams(location.search).get("pagina") === "lojas") {
      history.replaceState(null, "", "/lojas");
    }
    loadLeaflet(draw);
  }

  function fitHeroPhoto(root) {
    var shot = root.querySelector(".gx-hero-shot");
    var img = shot && shot.querySelector("img");
    if (!shot || !img) return;
    function fit() {
      img.style.maxHeight = "";
      img.style.maxWidth = "";
    }
    fit();
    if (img.complete) fit();
    else img.addEventListener("load", fit);
    window.addEventListener("resize", fit);
  }
})();
