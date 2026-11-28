const isArabic = document.documentElement.lang === 'ar';
const previewText = isArabic
  ? { label: 'معاينة الشاشات', previous: 'السابق', next: 'التالي' }
  : { label: 'Screen preview', previous: 'Previous', next: 'Next' };

for (const panel of document.querySelectorAll('.project-panel')) {
  const preview = panel.querySelector('[data-screen-preview]');
  const slides = [...panel.querySelectorAll('.screens-grid a')];
  if (!preview || slides.length < 2) continue;

  const initialImage = preview.querySelector('img');
  let index = slides.findIndex((slide) => slide.href === initialImage.src);
  if (index < 0) index = 0;

  const image = initialImage.cloneNode();
  const frame = document.createElement('button');
  frame.className = 'preview-frame';
  frame.type = 'button';
  frame.append(image);
  const status = document.createElement('span');
  status.className = 'preview-status';
  status.setAttribute('aria-live', 'polite');

  function renderScreen() {
    const thumbnail = slides[index].querySelector('img');
    const title = slides[index].querySelector('span').textContent;
    image.src = thumbnail.src;
    image.alt = thumbnail.alt;
    status.textContent = `${title} · ${index + 1}/${slides.length}`;
  }

  function navButton(title, direction) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => {
      index = (index + direction + slides.length) % slides.length;
      renderScreen();
    });
    return button;
  }

  frame.addEventListener('click', () => slides[index].click());
  frame.setAttribute('aria-label', previewText.label);
  const controls = document.createElement('div');
  controls.className = 'preview-controls';
  controls.append(navButton(previewText.previous, -1), status, navButton(previewText.next, 1));
  preview.classList.add('interactive-preview');
  preview.replaceChildren(frame, controls);
  renderScreen();
}
