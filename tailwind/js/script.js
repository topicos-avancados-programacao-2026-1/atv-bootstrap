/* ============================================================
   AutoExpo 2026 - Scripts (versão Tailwind)
   ------------------------------------------------------------
   Diferente do Bootstrap, o Tailwind NÃO traz JavaScript pronto.
   Por isso aqui implementamos manualmente:
     1) Menu mobile (abrir/fechar com o hamburger)
     2) Carrossel (slides, prev/next, dots, auto-play)
     3) Modal (abrir/fechar com clique fora ou tecla ESC)
     4) Validação do formulário (usando a API nativa do HTML5)
   ============================================================ */

(() => {
  'use strict';

  /* ============================================================
     1) MENU MOBILE
     ============================================================
     Quando o hamburger é clicado, alternamos a classe "hidden"
     no menu mobile (Tailwind) e atualizamos o aria-expanded
     (acessibilidade — leitores de tela anunciam o estado). */
  const btnMenu = document.getElementById('btnMenu');
  const menuMobile = document.getElementById('menuMobile');

  if (btnMenu && menuMobile) {
    btnMenu.addEventListener('click', () => {
      const isOpen = !menuMobile.classList.contains('hidden');
      menuMobile.classList.toggle('hidden');
      btnMenu.setAttribute('aria-expanded', String(!isOpen));
    });

    /* UX: fecha o menu automaticamente quando o usuário clica em
       um link interno (navegação por âncoras). */
    menuMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuMobile.classList.add('hidden');
        btnMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ============================================================
     2) CARROSSEL
     ============================================================
     Lógica:
     - Pegamos todos os slides e dots
     - Variável slideAtual guarda o índice do slide visível
     - Funções mostrarSlide / proximoSlide / slideAnterior
       trocam as classes de opacidade
     - setInterval cria o auto-play (a cada 5 segundos) */
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const btnPrev = document.getElementById('carouselPrev');
  const btnNext = document.getElementById('carouselNext');
  let slideAtual = 0;
  let autoPlay;

  /* Mostra o slide do índice informado e esconde os demais.
     Também atualiza visualmente o "dot" ativo. */
  function mostrarSlide(indice) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('opacity-100', i === indice);
      slide.classList.toggle('opacity-0', i !== indice);
      slide.classList.toggle('active', i === indice);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('bg-white', i === indice);
      dot.classList.toggle('bg-white/50', i !== indice);
    });
    slideAtual = indice;
  }

  /* O operador % (módulo) garante looping:
     - Se slideAtual=2 e temos 3 slides, (2+1)%3 = 0 (volta pro início)
     - No prev, somamos length antes do módulo para evitar negativos */
  function proximoSlide() {
    mostrarSlide((slideAtual + 1) % slides.length);
  }

  function slideAnterior() {
    mostrarSlide((slideAtual - 1 + slides.length) % slides.length);
  }

  function iniciarAutoPlay() {
    autoPlay = setInterval(proximoSlide, 5000); // 5000ms = 5 segundos
  }

  function pararAutoPlay() {
    clearInterval(autoPlay);
  }

  /* Ao clicar em prev/next/dot, paramos e reiniciamos o auto-play
     para o tempo "zerar" (senão o próximo slide automático viria muito rápido). */
  if (slides.length > 0) {
    btnNext?.addEventListener('click', () => { proximoSlide(); pararAutoPlay(); iniciarAutoPlay(); });
    btnPrev?.addEventListener('click', () => { slideAnterior(); pararAutoPlay(); iniciarAutoPlay(); });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        /* dataset.slide acessa o atributo data-slide="X" do HTML.
           parseInt converte a string "X" para número. */
        const idx = parseInt(dot.dataset.slide, 10);
        mostrarSlide(idx);
        pararAutoPlay();
        iniciarAutoPlay();
      });
    });

    iniciarAutoPlay(); // dispara o auto-play assim que a página carrega
  }

  /* ============================================================
     3) MODAL
     ============================================================
     Abrir = remove "hidden", adiciona "flex" (para o flexbox centralizar).
     Fechar = inverso.
     Também travamos o scroll do body com overflow:hidden enquanto
     o modal estiver aberto (UX padrão para modais). */
  function abrirModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function fecharModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  /* Registra listeners em TODOS os elementos com data-modal-open.
     O valor do atributo é o ID do modal a ser aberto. */
  document.querySelectorAll('[data-modal-open]').forEach(btn => {
    btn.addEventListener('click', () => abrirModal(btn.dataset.modalOpen));
  });

  /* Mesma lógica para fechar */
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => fecharModal(btn.dataset.modalClose));
  });

  /* Fechar ao clicar fora do conteúdo:
     se o alvo do clique for o próprio overlay (não um filho dele), fechamos. */
  document.querySelectorAll('[role="dialog"]').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal) fecharModal(modal.id);
    });
  });

  /* Fechar com a tecla ESC (acessibilidade) */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('[role="dialog"]').forEach(modal => {
        if (!modal.classList.contains('hidden')) fecharModal(modal.id);
      });
    }
  });

  /* ============================================================
     4) FORMULÁRIO
     ============================================================
     - preventDefault impede o envio padrão (não temos servidor)
     - checkValidity: API nativa do HTML5, valida required/email/etc.
     - reportValidity: mostra os popups nativos do navegador
       com as mensagens de erro de cada campo. */
  const form = document.getElementById('formContato');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      alert('Cadastro enviado com sucesso! Em breve enviaremos novidades sobre a AutoExpo 2026.');
      form.reset();
    });
  }
})();
