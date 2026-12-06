document.addEventListener('DOMContentLoaded', () => {

  // =========================================
  // 1. MENU MOBILE
  // =========================================
  const menuToggle = document.querySelector('.menu-toggle');
  const navMobile = document.getElementById('mobile-menu');
  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      navMobile.classList.toggle('active');
    });
  }

  // =========================================
  // 2. BANNER DE COOKIES + OVERLAY
  // =========================================
  const cookieBanner = document.getElementById('cookie-banner');
  const acceptCookies = document.getElementById('accept-cookies');
  if (cookieBanner) {
    let overlay = document.getElementById('cookie-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'cookie-overlay';
      overlay.className = 'cookie-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(overlay, cookieBanner);
    }
    if (!localStorage.getItem('germax_cookies_aceitos')) {
      setTimeout(() => {
        cookieBanner.classList.add('show');
        overlay.classList.add('show');
      }, 1200);
    }
    function closeCookieBanner() {
      cookieBanner.classList.remove('show');
      overlay.classList.remove('show');
    }
    if (acceptCookies) {
      acceptCookies.addEventListener('click', () => {
        localStorage.setItem('germax_cookies_aceitos', 'true');
        closeCookieBanner();
      });
    }
    overlay.addEventListener('click', closeCookieBanner);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cookieBanner.classList.contains('show')) closeCookieBanner();
    });
  }

  // =========================================
  // 3. FORMULÁRIO DE COTAÇÃO (envio)
  // =========================================
  const formCotacao = document.getElementById('form-cotacao');
  if (formCotacao) {
    formCotacao.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome').value;
      const whatsapp = document.getElementById('whatsapp').value;
      const email = document.getElementById('email').value;
      const produto = document.getElementById('produto').value;
      const cidade = document.getElementById('cidade').value;
      const mensagem = document.getElementById('mensagem').value;

      let texto = `*Nova Solicitação de Cotação - Site GERMAX*%0A%0A`;
      texto += `*Nome:* ${nome}%0A*WhatsApp:* ${whatsapp}%0A*E-mail:* ${email}%0A*Produto:* ${produto}%0A*Cidade/UF:* ${cidade}%0A`;
      if (mensagem.trim() !== '') texto += `*Mensagem:* ${mensagem}%0A`;

      window.open(`https://wa.me/5566984261760?text=${texto}`, '_blank');
    });
  }

  // =========================================
  // 4. MODO ESCURO E TROCA DE LOGOS
  // =========================================
  const themeToggle = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  const logos = document.querySelectorAll('.logo-img, .footer-logo');
  const currentTheme = localStorage.getItem('germax_theme');

  function updateLogos(theme) {
    logos.forEach(logo => {
      const lightSrc = logo.getAttribute('data-logo-light');
      const darkSrc = logo.getAttribute('data-logo-dark');
      if (theme === 'dark' && darkSrc) logo.src = darkSrc;
      else if (lightSrc) logo.src = lightSrc;
    });
  }

  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (iconSun && iconMoon) { iconSun.style.display = 'block'; iconMoon.style.display = 'none'; }
    updateLogos('dark');
  } else {
    updateLogos('light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('germax_theme', 'light');
        if (iconSun) iconSun.style.display = 'none';
        if (iconMoon) iconMoon.style.display = 'block';
        updateLogos('light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('germax_theme', 'dark');
        if (iconSun) iconSun.style.display = 'block';
        if (iconMoon) iconMoon.style.display = 'none';
        updateLogos('dark');
      }
    });
  }

  // =========================================
  // 5. VFX — REVEAL, HEADER INTELIGENTE E 3D TILT
  // =========================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });
  revealElements.forEach(el => revealObserver.observe(el));

  let lastScrollY = window.scrollY;
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        header.classList.add('header-hidden');
      } else {
        header.classList.remove('header-hidden');
      }
      lastScrollY = window.scrollY;
    }, { passive: true });
  }

  if (window.matchMedia("(hover: hover)").matches) {
    const cards = document.querySelectorAll('.card-solucao');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
      });
    });
  }

  // =========================================
  // 6. PRÉ-SELEÇÃO DO PRODUTO NA COTAÇÃO
  // =========================================
  // Esta função é executada em TODAS as páginas, mas só faz efeito
  // quando existe o <select id="produto"> na página (ou seja, em cotacao.html)
  
  const produtoSelect = document.getElementById('produto');
  
  if (produtoSelect) {
    // --- Função auxiliar: normaliza texto (remove acentos, espaços, caixa) ---
    function normalizar(texto) {
      return texto
        .toLowerCase()
        .normalize('NFD')                   // separa letras dos acentos
        .replace(/[\u0300-\u036f]/g, '')    // remove os acentos
        .replace(/[^a-z0-9]/g, '')          // remove tudo que não é letra ou número
        .trim();
    }

    // --- Função auxiliar: encontra a melhor opção para um texto ---
    function encontrarOpcao(texto) {
      if (!texto) return null;
      const alvo = normalizar(texto);
      const opcoes = Array.from(produtoSelect.options);

      // 1) Correspondência exata (normalizada)
      let encontrada = opcoes.find(o => normalizar(o.value) === alvo);
      if (encontrada) return encontrada;

      // 2) Correspondência parcial (um contém o outro)
      encontrada = opcoes.find(o => {
        const valor = normalizar(o.value);
        return valor.includes(alvo) || alvo.includes(valor);
      });
      if (encontrada) return encontrada;

      // 3) Correspondência por palavras-chave (ex: "rural" → "Rural / Agronegócio")
      encontrada = opcoes.find(o => {
        const valor = normalizar(o.value);
        return alvo.split(/\s+/).some(p => p.length > 2 && valor.includes(p));
      });

      return encontrada || null;
    }

    // --- Função principal: aplica a pré-seleção ---
    function aplicarProduto(texto) {
      if (!texto) return false;
      const opcao = encontrarOpcao(texto);
      if (opcao && opcao.value !== '') {
        produtoSelect.value = opcao.value;
        produtoSelect.dispatchEvent(new Event('change', { bubbles: true }));
        // Log opcional (remova em produção)
        // console.log(`[GERMAX] Produto pré-selecionado: ${opcao.value}`);
        return true;
      }
      return false;
    }

    // --- Estratégia 1: Ler o parâmetro ?produto= da URL ---
    const params = new URLSearchParams(window.location.search);
    const produtoNaURL = params.get('produto');
    
    if (produtoNaURL) {
      aplicarProduto(decodeURIComponent(produtoNaURL));
    }

    // --- Estratégia 2: Interceptar cliques em botões com data-produto ---
    // (Para casos onde o botão está em outra página, já tratado via URL,
    //  ou onde o botão está na própria página de cotação.)
    document.querySelectorAll('[data-produto]').forEach(botao => {
      botao.addEventListener('click', (e) => {
        const produto = botao.getAttribute('data-produto');
        if (produto) {
          // Se for link para a página de cotação, deixa o navegador redirecionar
          // (o parâmetro já vai na URL). Se for botão na própria cotação, aplica.
          const href = botao.getAttribute('href') || '';
          if (!href.includes('cotacao.html')) {
            e.preventDefault();
            aplicarProduto(produto);
          }
        }
      });
    });

    // --- Estratégia 3: Se a URL não tinha parâmetro mas o usuário veio ---
    // de outra página com o mesmo domínio (fallback via sessionStorage)
    if (!produtoNaURL) {
      const produtoSalvo = sessionStorage.getItem('germax_produto_pre_selecionado');
      if (produtoSalvo) {
        aplicarProduto(produtoSalvo);
        sessionStorage.removeItem('germax_produto_pre_selecionado');
      }
    }
  }

  // --- Salvar o produto no sessionStorage quando o usuário clicar ---
  // em qualquer link que leve para cotacao.html?produto=XXX
  // (Garante que funcione mesmo se a URL for perdida)
  document.querySelectorAll('a[href*="cotacao.html"]').forEach(link => {
    link.addEventListener('click', () => {
      try {
        const url = new URL(link.href, window.location.origin);
        const produto = url.searchParams.get('produto');
        if (produto) {
          sessionStorage.setItem('germax_produto_pre_selecionado', decodeURIComponent(produto));
        }
      } catch (err) {
        // Silencioso — não quebra a navegação se algo falhar
      }
    });
  });

});