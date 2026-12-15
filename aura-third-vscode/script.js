(function () {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();

  const contacts = window.AURA_CONTACTS || {};
  const linksRoot = document.getElementById('contact-links');
  const help = document.getElementById('contact-help');

  if (!linksRoot) return;

  const items = [
    {
      key: 'whatsapp',
      title: 'WhatsApp',
      subtitle: 'Открыть личный чат',
      icon: '↗'
    },
    {
      key: 'telegram',
      title: 'Telegram',
      subtitle: 'Написать в Telegram',
      icon: '↗'
    },
    {
      key: 'instagram',
      title: 'Instagram',
      subtitle: 'Перейти в профиль и Direct',
      icon: '↗'
    }
  ];

  const enabledCount = items.filter((item) => typeof contacts[item.key] === 'string' && contacts[item.key].trim()).length;

  help.innerHTML = enabledCount
    ? 'Ссылки уже работают. При желании можно оставить только те контакты, которые тебе нужны.'
    : 'Ссылки пока не добавлены. Открой файл <strong>contacts.js</strong> и вставь свои ссылки.';

  items.forEach((item) => {
    const href = typeof contacts[item.key] === 'string' ? contacts[item.key].trim() : '';
    const link = document.createElement('a');

    if (href) {
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.href = '#';
      link.style.opacity = '0.65';
      link.setAttribute('aria-disabled', 'true');
      link.addEventListener('click', (event) => event.preventDefault());
    }

    link.innerHTML = `
      <div>
        <strong>${item.title}</strong>
        <span>${href ? item.subtitle : 'Ссылка пока не заполнена'}</span>
      </div>
      <span aria-hidden="true">${href ? item.icon : '—'}</span>
    `;

    linksRoot.appendChild(link);
  });
})();
