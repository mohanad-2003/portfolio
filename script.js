const lightbox = document.querySelector('.lightbox');

if (lightbox && typeof lightbox.showModal === 'function') {
  const title = lightbox.querySelector('#lightbox-title');
  const image = lightbox.querySelector('.lightbox-image');
  const status = lightbox.querySelector('.screen-status');
  let activeLinks = [];
  let currentIndex = 0;

  let opener;

  function showScreen(index) {
    currentIndex = (index + activeLinks.length) % activeLinks.length;
    const link = activeLinks[currentIndex];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    status.textContent = `${link.querySelector('span').textContent} · ${currentIndex + 1}/${activeLinks.length}`;
  }

  for (const gallery of document.querySelectorAll('[data-gallery]')) {
    const links = [...gallery.querySelectorAll('a')];
    links.forEach((link, index) => {
      link.addEventListener('click', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        opener = document.activeElement;
        activeLinks = links;
        lightbox.classList.toggle('wide', gallery.classList.contains('wide-gallery'));
        title.textContent = gallery.dataset.gallery;
        showScreen(index);
        lightbox.showModal();
      });
    });
  }

  lightbox.querySelector('.previous').addEventListener('click', () => showScreen(currentIndex - 1));
  lightbox.querySelector('.next').addEventListener('click', () => showScreen(currentIndex + 1));
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => opener?.focus());

  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showScreen(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showScreen(currentIndex + 1);
    }
  });
}

const stepRight = document.documentElement.dir === 'rtl' ? -1 : 1;
const projectNav = document.querySelector('[data-project-nav]');

if (projectNav) {
  const tabs = [...projectNav.querySelectorAll('a')];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));

  function selectProject(index) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
  }

  function selectFromHash() {
    const destination = document.getElementById(location.hash.slice(1));
    const index = panels.findIndex((panel) => destination && panel.contains(destination));
    if (index !== -1) selectProject(index);
    return index;
  }

  projectNav.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      selectProject(index);
      history.replaceState(null, '', tab.hash);
    });
    tab.addEventListener('keydown', (event) => {
      const targets = {
        ArrowLeft: (index + tabs.length - stepRight) % tabs.length,
        ArrowRight: (index + tabs.length + stepRight) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (event.key === ' ') {
        event.preventDefault();
        tab.click();
        return;
      }
      const next = targets[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    });
  });

  if (selectFromHash() === -1) selectProject(0);
  window.addEventListener('hashchange', selectFromHash);
}

document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
