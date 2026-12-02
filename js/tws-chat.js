/*! TWS — The Web Studio · Chat assistant (waving robot launcher → WhatsApp / call / email) */
(function () {
  'use strict';
  if (window.__twsChat) return;
  window.__twsChat = true;

  var WA_NUMBER = '919090209026';
  var PHONE_LINK = 'tel:+919090209026';
  var PHONE_LABEL = '+91 90 90 20 90 26';
  var EMAIL = 'hello@thewebstudio.agency';

  function waLink(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }
  function store(method, key, val) {
    try { return window.sessionStorage[method](key, val); } catch (e) { return null; }
  }

  var robot = function (cls) {
    return '' +
      '<svg class="' + cls + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="twsChrome" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#dfe3ea"/><stop offset="1" stop-color="#9aa1ae"/>' +
          '</linearGradient>' +
          '<radialGradient id="twsGlow" cx=".5" cy=".5" r=".5">' +
            '<stop offset="0" stop-color="#e6edff"/><stop offset="1" stop-color="#6d98ff"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<g class="tws-bot__body">' +
          '<line x1="32" y1="9" x2="32" y2="15" stroke="#e6e9ef" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle class="tws-bot__antenna" cx="32" cy="7.5" r="3.2" fill="url(#twsGlow)"/>' +
          '<rect x="20" y="40" width="24" height="17" rx="6.5" fill="url(#twsChrome)"/>' +
          '<circle cx="32" cy="48.5" r="3" fill="#2f5bff"/>' +
          '<rect x="12.5" y="42" width="6" height="12" rx="3" fill="url(#twsChrome)"/>' +
          '<g class="tws-bot__arm">' +
            '<line x1="45" y1="45" x2="53" y2="32" stroke="url(#twsChrome)" stroke-width="6" stroke-linecap="round"/>' +
            '<circle cx="54" cy="30" r="4.2" fill="#ffffff"/>' +
          '</g>' +
          '<rect x="13" y="14" width="38" height="27" rx="11" fill="url(#twsChrome)"/>' +
          '<rect x="18" y="19.5" width="28" height="15" rx="7.5" fill="#0a0c18"/>' +
          '<rect class="tws-bot__eye" x="23" y="24" width="5" height="6" rx="2.5" fill="url(#twsGlow)"/>' +
          '<rect class="tws-bot__eye" x="36" y="24" width="5" height="6" rx="2.5" fill="url(#twsGlow)"/>' +
          '<path d="M29 31.5 q3 2.2 6 0" stroke="#6d98ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '</g>' +
      '</svg>';
  };

  var chips = [
    { icon: 'ph-rocket-launch', label: 'Start a project', text: "Hi TWS! I'd like to start a new website project." },
    { icon: 'ph-currency-inr', label: 'Get a quote', text: "Hi TWS! I'd like a quote for a website." },
    { icon: 'ph-shopping-bag', label: 'E-commerce store', text: "Hi TWS! I'm looking to build an e-commerce store." },
    { icon: 'ph-calendar-check', label: 'Book a call', text: "Hi TWS! I'd like to book a call to discuss a project." }
  ];

  var root = document.createElement('div');
  root.className = 'tws-chat';
  root.innerHTML = '' +
    '<div class="tws-chat__hint" role="status">' +
      '<strong>Hi there! 👋</strong> Planning a website? Chat with us.' +
      '<button class="tws-chat__hint-x" type="button" aria-label="Dismiss message">×</button>' +
    '</div>' +
    '<div class="tws-chat__panel" id="tws-chat-panel" role="dialog" aria-modal="false" aria-labelledby="tws-chat-title">' +
      '<div class="tws-chat__head">' +
        '<div class="tws-chat__avatar">' + robot('tws-chat__avatar-bot') + '</div>' +
        '<div>' +
          '<div class="tws-chat__title" id="tws-chat-title">TWS Assistant</div>' +
          '<div class="tws-chat__status">Usually replies within minutes</div>' +
        '</div>' +
        '<button class="tws-chat__x" type="button" aria-label="Close chat">' +
          '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="tws-chat__body" data-lenis-prevent>' +
        '<div class="tws-chat__msg" style="--d:.05s">Hi! 👋 I\'m the TWS assistant.</div>' +
        '<div class="tws-chat__msg" style="--d:.35s">We design &amp; build premium websites from Kerala, India. How can we help you today?</div>' +
        '<div class="tws-chat__label">Quick options</div>' +
        '<div class="tws-chat__chips">' +
          chips.map(function (c, i) {
            return '<button class="tws-chat__chip" type="button" data-chip="' + i + '"><i class="ph-bold ' + c.icon + '"></i>' + c.label + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="tws-chat__foot">' +
        '<form class="tws-chat__form" novalidate>' +
          '<label class="visually-hidden" for="tws-chat-input" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Your message</label>' +
          '<input class="tws-chat__input" id="tws-chat-input" type="text" placeholder="Type a message…" autocomplete="off" maxlength="500">' +
          '<button class="tws-chat__send" type="submit" aria-label="Send on WhatsApp">' +
            '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2.5 9.2 17 2.6c.6-.3 1.2.3.9.9L11.3 18c-.3.6-1.2.5-1.3-.2l-1.1-5.4a1 1 0 0 0-.7-.7L2.8 10.6c-.7-.2-.8-1.1-.3-1.4Z"/></svg>' +
          '</button>' +
        '</form>' +
        '<a class="tws-chat__wa" href="' + waLink("Hi TWS! 👋 I'd like to know more.") + '" target="_blank" rel="noopener">' +
          '<i class="ph-bold ph-whatsapp-logo"></i>Chat on WhatsApp</a>' +
        '<div class="tws-chat__alt">' +
          '<a class="tws-chat__chip" href="' + PHONE_LINK + '"><i class="ph-bold ph-phone"></i>Call us</a>' +
          '<a class="tws-chat__chip" href="mailto:' + EMAIL + '?subject=Project%20enquiry"><i class="ph-bold ph-envelope-simple"></i>Email</a>' +
        '</div>' +
        '<div class="tws-chat__note">' + PHONE_LABEL + ' · ' + EMAIL + '</div>' +
      '</div>' +
    '</div>' +
    '<button class="tws-chat__launcher" type="button" aria-controls="tws-chat-panel" aria-expanded="false" aria-label="Chat with TWS">' +
      robot('tws-chat__bot') +
      '<svg class="tws-chat__close-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>' +
    '</button>';

  // the avatar robot reuses gradient ids; give it its own so both render reliably
  var avatar = root.querySelector('.tws-chat__avatar-bot');
  avatar.innerHTML = avatar.innerHTML.replace(/twsChrome/g, 'twsChromeA').replace(/twsGlow/g, 'twsGlowA');

  function mount() {
    document.body.appendChild(root);

    var launcher = root.querySelector('.tws-chat__launcher');
    var panel = root.querySelector('.tws-chat__panel');
    var input = root.querySelector('.tws-chat__input');
    var body = root.querySelector('.tws-chat__body');
    var hintTimer;

    function setOpen(open) {
      root.classList.toggle('is-open', open);
      launcher.setAttribute('aria-expanded', String(open));
      launcher.setAttribute('aria-label', open ? 'Close chat' : 'Chat with TWS');
      if (open) {
        hideHint(true);
        setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } }, 350);
      }
    }
    function hideHint(remember) {
      root.classList.remove('show-hint');
      clearTimeout(hintTimer);
      if (remember) store('setItem', 'tws-chat-hint', '1');
    }
    function sendToWhatsApp(text) {
      var bubble = document.createElement('div');
      bubble.className = 'tws-chat__msg is-user';
      bubble.textContent = text;
      body.appendChild(bubble);
      var reply = document.createElement('div');
      reply.className = 'tws-chat__msg';
      reply.style.setProperty('--d', '.3s');
      reply.textContent = 'Opening WhatsApp so we can reply to you directly… 🚀';
      body.appendChild(reply);
      body.scrollTop = body.scrollHeight;
      window.open(waLink(text), '_blank', 'noopener');
    }

    launcher.addEventListener('click', function () { setOpen(!root.classList.contains('is-open')); });
    root.querySelector('.tws-chat__x').addEventListener('click', function () { setOpen(false); launcher.focus(); });
    root.querySelector('.tws-chat__hint').addEventListener('click', function (e) {
      if (e.target.closest('.tws-chat__hint-x')) { hideHint(true); return; }
      setOpen(true);
    });
    root.querySelectorAll('[data-chip]').forEach(function (btn) {
      btn.addEventListener('click', function () { sendToWhatsApp(chips[+btn.getAttribute('data-chip')].text); });
    });
    root.querySelector('.tws-chat__form').addEventListener('submit', function (e) {
      e.preventDefault();
      var text = input.value.trim();
      if (!text) { input.focus(); return; }
      input.value = '';
      sendToWhatsApp(text);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('is-open')) { setOpen(false); launcher.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (root.classList.contains('is-open') && !root.contains(e.target)) setOpen(false);
    });

    if (!store('getItem', 'tws-chat-hint')) {
      setTimeout(function () {
        if (root.classList.contains('is-open')) return;
        root.classList.add('show-hint');
        hintTimer = setTimeout(function () { hideHint(false); }, 12000);
      }, 4500);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
