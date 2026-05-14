/* ============================================================
   AutoExpo 2026 - Scripts (versão Bootstrap)
   ------------------------------------------------------------
   No Bootstrap, navbar/carrossel/modal já funcionam SOZINHOS via
   atributos data-bs-* (sem precisar de JS adicional).
   A única coisa que escrevemos manualmente é a validação do form,
   pois ela usa o padrão "needs-validation" do Bootstrap 5.
   ============================================================ */

/* IIFE (Immediately Invoked Function Expression):
   função anônima que se executa sozinha. Cria um escopo isolado,
   impedindo que variáveis vazem para o escopo global. */
(() => {
  'use strict'; // Modo estrito: torna alguns erros mais explícitos

  /* Seleciona todos os formulários com a classe .needs-validation.
     querySelectorAll retorna uma NodeList (parecido com array). */
  const forms = document.querySelectorAll('.needs-validation');

  /* Para cada formulário, registra um listener no evento 'submit' */
  forms.forEach(form => {
    form.addEventListener('submit', event => {
      /* checkValidity(): método nativo do HTML5 que retorna true se
         TODOS os campos required/email/pattern/etc. forem válidos. */
      if (!form.checkValidity()) {
        /* preventDefault: impede o comportamento padrão (enviar o form).
           stopPropagation: impede o evento de "subir" para elementos pais. */
        event.preventDefault();
        event.stopPropagation();
        /* Adiciona was-validated → Bootstrap mostra as mensagens .invalid-feedback */
        form.classList.add('was-validated');
      } else {
        /* Form válido: como é só uma demo (não envia pra servidor),
           prevenimos o envio padrão e mostramos um alerta. */
        event.preventDefault();
        alert('Cadastro enviado com sucesso! Em breve enviaremos novidades sobre a AutoExpo 2026.');
        form.reset();
        form.classList.remove('was-validated');
      }
    }, false);
  });
})();
