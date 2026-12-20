/* ========================================
   CHATBOT GUIADO DE INNOVA TEAM
   Un solo archivo para todas las páginas.
   Construye su propio HTML y arma el mensaje de WhatsApp
   con las respuestas de la persona.
   ======================================== */
(function () {
  'use strict';

  var WA_NUMBER = '56977770556';

  // Respuestas acumuladas para el mensaje de WhatsApp
  var userChoices = { servicio: '', detalle: '', necesidad: '', entrega: '', urgencia: '' };

  var flows = {
    start: {
      msg: 'Hola, soy el asistente de Innova Team. Hacemos sistemas administrables a la medida de tu negocio. ¿Qué necesitas?',
      options: [
        { label: 'Un sistema para mi negocio', next: 'industria', choice: { key: 'servicio', val: 'Sistema administrable a medida' } },
        { label: 'Una página web',             next: 'web',       choice: { key: 'servicio', val: 'Página web' } },
        { label: 'Una tienda online',          next: 'tienda',    choice: { key: 'servicio', val: 'Tienda online' } },
        { label: 'Una app móvil',              next: 'app',       choice: { key: 'servicio', val: 'App móvil' } }
      ]
    },

    /* ── Sistemas (servicio principal) ── */
    industria: {
      msg: 'Perfecto. ¿Qué tipo de negocio tienes?',
      options: [
        { label: 'Clínica o salud',        next: 'necesidad', choice: { key: 'detalle', val: 'clínica o centro de salud' } },
        { label: 'Instituto o academia',   next: 'necesidad', choice: { key: 'detalle', val: 'instituto o academia' } },
        { label: 'Restaurante',            next: 'necesidad', choice: { key: 'detalle', val: 'restaurante' } },
        { label: 'Gimnasio',               next: 'necesidad', choice: { key: 'detalle', val: 'gimnasio' } },
        { label: 'Inmobiliaria',           next: 'necesidad', choice: { key: 'detalle', val: 'inmobiliaria' } },
        { label: 'Veterinaria',            next: 'necesidad', choice: { key: 'detalle', val: 'veterinaria' } },
        { label: 'Otro negocio o Pyme',    next: 'necesidad', choice: { key: 'detalle', val: 'otro negocio o Pyme' } }
      ]
    },
    necesidad: {
      msg: '¿Qué te gustaría controlar principalmente?',
      options: [
        { label: 'Citas y clientes',        next: 'entrega', choice: { key: 'necesidad', val: 'citas y clientes' } },
        { label: 'Inventario y ventas',     next: 'entrega', choice: { key: 'necesidad', val: 'inventario y ventas' } },
        { label: 'Reportes y finanzas',     next: 'entrega', choice: { key: 'necesidad', val: 'reportes y finanzas' } },
        { label: 'Todo en un solo sistema', next: 'entrega', choice: { key: 'necesidad', val: 'varios módulos en un solo sistema' } }
      ]
    },
    entrega: {
      msg: '¿Cómo prefieres usarlo?',
      options: [
        { label: 'Programa instalado en mis computadores', next: 'urgencia', choice: { key: 'entrega', val: 'aplicación instalada en los computadores' } },
        { label: 'En mi red local',                        next: 'urgencia', choice: { key: 'entrega', val: 'instalado en mi red local' } },
        { label: 'En la nube',                             next: 'urgencia', choice: { key: 'entrega', val: 'en la nube' } },
        { label: 'No lo sé aún',                           next: 'urgencia', choice: { key: 'entrega', val: 'por definir' } }
      ]
    },

    /* ── Servicios secundarios ── */
    web: {
      msg: 'Una web profesional es un buen primer paso. ¿Qué tipo de negocio tienes?',
      options: [
        { label: 'Empresa o servicios',      next: 'urgencia', choice: { key: 'detalle', val: 'empresa o negocio de servicios' } },
        { label: 'Colegio o institución',    next: 'urgencia', choice: { key: 'detalle', val: 'colegio o institución educativa' } },
        { label: 'Inmobiliaria',             next: 'urgencia', choice: { key: 'detalle', val: 'inmobiliaria o corredora de propiedades' } },
        { label: 'Restaurante o local',      next: 'urgencia', choice: { key: 'detalle', val: 'restaurante o local gastronómico' } }
      ]
    },
    tienda: {
      msg: 'Con una tienda online vendes las 24 horas. ¿Cuántos productos tienes aproximadamente?',
      options: [
        { label: 'Menos de 50 productos', next: 'urgencia', choice: { key: 'detalle', val: 'menos de 50 productos' } },
        { label: 'Entre 50 y 200',        next: 'urgencia', choice: { key: 'detalle', val: 'entre 50 y 200 productos' } },
        { label: 'Más de 200 productos',  next: 'urgencia', choice: { key: 'detalle', val: 'más de 200 productos' } }
      ]
    },
    app: {
      msg: '¿Para qué plataforma necesitas la app?',
      options: [
        { label: 'Solo iOS',      next: 'urgencia', choice: { key: 'detalle', val: 'iOS (iPhone)' } },
        { label: 'Solo Android',  next: 'urgencia', choice: { key: 'detalle', val: 'Android' } },
        { label: 'iOS y Android', next: 'urgencia', choice: { key: 'detalle', val: 'iOS y Android' } }
      ]
    },

    /* ── Cierre ── */
    urgencia: {
      msg: 'Última pregunta para darte la mejor atención: ¿para cuándo lo necesitas?',
      options: [
        { label: 'Lo antes posible',       next: 'cotizar', choice: { key: 'urgencia', val: 'lo antes posible' } },
        { label: 'En 1 a 2 meses',         next: 'cotizar', choice: { key: 'urgencia', val: 'en 1 a 2 meses' } },
        { label: 'En 3 meses o más',       next: 'cotizar', choice: { key: 'urgencia', val: 'en 3 meses o más' } },
        { label: 'Solo estoy explorando',  next: 'cotizar', choice: { key: 'urgencia', val: 'solo explorando por ahora' } }
      ]
    },
    cotizar: {
      msg: 'Listo, ya tengo lo que necesito. Pulsa el botón verde de abajo y te conecto con nuestro equipo por WhatsApp para darte una propuesta personalizada.',
      options: []
    }
  };

  var chatOpen = false;
  var started = false;

  /* ── HTML ── */
  var HTML =
    '<div class="chat-bubble">' +
      '<div class="chat-bubble__tooltip" id="chatTooltip">' +
        '<p>¿Quieres un <strong>sistema</strong> para controlar tu negocio?</p>' +
      '</div>' +
      '<button class="chat-bubble__btn" id="chatBtn" aria-label="Abrir chat">' +
        '<span class="chat-bubble__dot"></span>' +
        '<svg class="icon-chat" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>' +
        '<svg class="icon-close" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>' +
      '</button>' +
    '</div>' +
    '<div class="chat-window" id="chatWindow" role="dialog" aria-label="Chat de Innova Team">' +
      '<div class="chat-window__header">' +
        '<div class="chat-header__avatar"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>' +
        '<div class="chat-header__info">' +
          '<p class="chat-header__name">Innova Team</p>' +
          '<p class="chat-header__status">En línea ahora</p>' +
        '</div>' +
      '</div>' +
      '<div class="chat-window__messages" id="chatMessages"></div>' +
      '<div class="chat-options" id="chatOptions"></div>' +
      '<div class="chat-window__footer">' +
        '<a id="waBtn" href="https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Hola, quiero más información sobre sistemas para mi negocio') + '" class="chat-wa-btn" target="_blank" rel="noopener">' +
          '<svg viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.524 5.836L.057 23.625a.75.75 0 00.92.92l5.789-1.467A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.715 9.715 0 01-4.964-1.363l-.355-.211-3.686.935.951-3.585-.232-.369A9.718 9.718 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>' +
          'Continuar en WhatsApp' +
        '</a>' +
      '</div>' +
    '</div>';

  /* ── Mensaje de WhatsApp con las respuestas ── */
  function buildWaUrl() {
    var u = userChoices;
    var lines = ['Hola, vengo del chat de su web.', '', 'Resumen de mi consulta:'];
    lines.push('- Necesito: ' + (u.servicio || 'un proyecto digital'));
    if (u.detalle)   lines.push('- Tipo de negocio / detalle: ' + u.detalle);
    if (u.necesidad) lines.push('- Quiero controlar: ' + u.necesidad);
    if (u.entrega)   lines.push('- Forma de uso: ' + u.entrega);
    lines.push('- Plazo: ' + (u.urgencia || 'por definir'));
    lines.push('', 'Quiero recibir una propuesta personalizada.');
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function getTime() {
    return new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  }

  function escapeHtml(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function addMessage(text, type, delay) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        var msgs = document.getElementById('chatMessages');
        var safe = escapeHtml(text);
        if (type === 'bot') {
          var typing = document.createElement('div');
          typing.className = 'typing';
          typing.innerHTML = '<span></span><span></span><span></span>';
          msgs.appendChild(typing);
          msgs.scrollTop = msgs.scrollHeight;
          setTimeout(function () {
            typing.remove();
            var el = document.createElement('div');
            el.className = 'msg msg--bot';
            el.innerHTML = '<div class="msg__bubble">' + safe + '</div><div class="msg__time">' + getTime() + '</div>';
            msgs.appendChild(el);
            msgs.scrollTop = msgs.scrollHeight;
            resolve();
          }, 900);
        } else {
          var el2 = document.createElement('div');
          el2.className = 'msg msg--user';
          el2.innerHTML = '<div class="msg__bubble">' + safe + '</div><div class="msg__time">' + getTime() + '</div>';
          msgs.appendChild(el2);
          msgs.scrollTop = msgs.scrollHeight;
          resolve();
        }
      }, delay || 0);
    });
  }

  function showOptions(options) {
    var container = document.getElementById('chatOptions');
    container.innerHTML = '';
    options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.className = 'chat-option';
      btn.textContent = opt.label;
      btn.addEventListener('click', function () { selectOption(opt); });
      container.appendChild(btn);
    });
  }

  function startFlow(key) {
    var step = flows[key];
    if (!step) return Promise.resolve();
    if (key === 'cotizar') document.getElementById('waBtn').href = buildWaUrl();
    showOptions([]);
    return addMessage(step.msg, 'bot', 300).then(function () {
      if (step.options.length > 0) showOptions(step.options);
    });
  }

  function selectOption(opt) {
    if (opt.choice) userChoices[opt.choice.key] = opt.choice.val;
    showOptions([]);
    return addMessage(opt.label, 'user').then(function () { return startFlow(opt.next); });
  }

  function toggleChat() {
    chatOpen = !chatOpen;
    document.getElementById('chatWindow').classList.toggle('is-open', chatOpen);
    document.getElementById('chatBtn').classList.toggle('is-open', chatOpen);
    if (chatOpen) {
      document.getElementById('chatTooltip').style.display = 'none';
      if (!started) { started = true; startFlow('start'); }
    }
  }

  function init() {
    var wrap = document.createElement('div');
    wrap.innerHTML = HTML;
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
    document.getElementById('chatBtn').addEventListener('click', toggleChat);
    document.getElementById('chatTooltip').addEventListener('click', toggleChat);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
