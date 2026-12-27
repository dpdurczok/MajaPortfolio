'use strict';

const $ = selector => document.querySelector(selector);
const viewer = $('dialog');
const stage = $('.stage');
const photo = $('#photo');
const words = {
  discipline: ['Architektura', 'Architecture'],
  drawings: ['Rysunki techniczne', 'Technical drawings'],
  dark: ['Tryb ciemny', 'Dark mode'],
  expand: ['Otwórz na pełnym ekranie', 'Open full screen'],
  top: ['Na górę', 'Back to top'],
  close: ['Zamknij', 'Close'],
  zoom: ['Powiększ', 'Zoom in'],
  reduce: ['Pomniejsz', 'Zoom out'],
  nextPhoto: ['Następny obraz', 'Next image'],
  prevPhoto: ['Poprzedni obraz', 'Previous image']
};
let language = 0;
let index;
let project;
let order;
const translate = key => words[key][language];
const number = n => String(n).padStart(2, '0');
const asset = (key, size) => 'images/' + key + '-' + size + '.webp';

const theme = $('#theme');
const root = document.documentElement;
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
theme.onclick = () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', dark);
  try { localStorage.setItem('maja-theme', root.dataset.theme); } catch {}
};

const compact = matchMedia('(max-width: 760px)');
const selection = new Map();
const caption = key => gallery.images[key][2 + language];
const projectKeys = item => [...item.rows.flat(), ...(item.drawings || [])];

function openViewer(item, key) {
  project = item;
  order = projectKeys(item);
  index = order.indexOf(key);
  showPhoto(0);
  viewer.showModal();
}

function preview(key, size) {
  const img = new Image();
  img.loading = 'lazy';
  img.alt = caption(key);
  img.src = asset(key, size);
  return img;
}

function makeRow(keys, item, size = 'small') {
  const row = document.createElement('div');
  row.className = 'row';
  for (const key of keys) {
    const button = document.createElement('button');
    button.style.flexGrow = ratios[key];
    button.style.aspectRatio = ratios[key];
    button.append(preview(key, size));
    button.onclick = () => openViewer(item, key);
    row.append(button);
  }
  return row;
}

function mobileGallery(views, item) {
  const keys = projectKeys(item);
  const cover = item.mobileCover || keys[0];
  const main = document.createElement('button');
  main.className = 'primary';
  main.style.aspectRatio = ratios[cover];
  const strip = document.createElement('div');
  strip.className = 'thumbs';
  const picture = preview(selection.get(item) || cover, 'small');
  main.append(picture);

  function choose(key) {
    selection.set(item, key);
    picture.alt = caption(key);
    picture.src = asset(key, 'small');
    main.setAttribute('aria-label', translate('expand') + ' — ' + caption(key));
    main.onclick = () => openViewer(item, key);
    [...strip.children].forEach((button, i) => button.setAttribute('aria-pressed', keys[i] === key));
  }

  for (const key of keys) {
    const thumb = document.createElement('button');
    thumb.append(preview(key, 'thumb'));
    if (item.drawings?.includes(key)) thumb.className = 'drawing';
    thumb.onclick = () => choose(key);
    strip.append(thumb);
  }
  choose(selection.get(item) || cover);
  views.append(main, strip);
}

function renderProjects() {
  const sections = Object.entries(gallery.projects).map(([id, item]) => {
    const section = $('#section').content.firstElementChild.cloneNode(true);
    section.id = id;
    section.setAttribute('aria-labelledby', id + '-title');
    section.querySelector('h2').id = id + '-title';
    section.querySelector('h2').textContent = item.title[language];
    section.querySelector('.label').textContent = item.label[language];
    section.querySelector('.description').textContent = item.description[language];
    if (item.role) {
      const role = document.createElement('span');
      role.className = 'role';
      role.textContent = item.role[language];
      section.querySelector('.description').append(role);
    }
    const views = section.querySelector('.views');
    const details = section.querySelector('.drawings');
    if (compact.matches) {
      mobileGallery(views, item);
      details.remove();
      return section;
    }
    for (const keys of item.rows) views.append(makeRow(keys, item));
    if (item.drawings?.length) {
      details.querySelector('h3').textContent = translate('drawings');
      details.append(makeRow(item.drawings, item, 'thumb'));
    } else {
      details.remove();
    }
    return section;
  });
  $('main').replaceChildren(...sections);
}

compact.addEventListener('change', renderProjects);

function setLanguage(lang) {
  language = lang === 'en' ? 1 : 0;
  document.documentElement.lang = lang;
  for (const button of document.querySelectorAll('.languages button')) {
    button.setAttribute('aria-pressed', button.lang === lang);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    node.textContent = translate(node.dataset.text);
  }
  for (const node of document.querySelectorAll('[data-label]')) {
    node.setAttribute('aria-label', translate(node.dataset.label));
  }
  theme.title = translate('dark');
  renderProjects();
}

for (const button of document.querySelectorAll('.languages button')) {
  button.onclick = () => {
    setLanguage(button.lang);
    if (location.protocol === 'file:') return;
    const url = new URL(location.href);
    url.searchParams.set('lang', button.lang);
    history.replaceState(null, '', url);
  };
}

function showPhoto(step) {
  setZoom(false);
  const count = order.length;
  index = (index + step + count) % count;
  const key = order[index];
  $('#project').textContent = project.title[language];
  $('#place').textContent = project.label[language];
  photo.src = asset(key, 'full');
  photo.alt = caption(key);
  $('#caption').textContent = photo.alt;
  $('#count').textContent = number(index + 1) + ' / ' + number(count);
  $('dialog .controls').hidden = count === 1;
}

function setZoom(large, x = .5, y = .5) {
  stage.classList.toggle('large', large);
  const action = large ? 'reduce' : 'zoom';
  $('#enlarge').setAttribute('aria-label', translate(action));
  $('#enlarge use').setAttribute('href', '#' + action);
  if (large) {
    stage.scrollLeft = x * stage.scrollWidth - stage.clientWidth / 2;
    stage.scrollTop = y * stage.scrollHeight - stage.clientHeight / 2;
  }
}

photo.onclick = event => {
  if (!photo.naturalWidth) return;
  const scale = Math.min(photo.width / photo.naturalWidth, photo.height / photo.naturalHeight);
  const x = .5 + (event.offsetX - photo.width / 2) / (photo.naturalWidth * scale);
  const y = .5 + (event.offsetY - photo.height / 2) / (photo.naturalHeight * scale);
  if (x < 0 || x > 1 || y < 0 || y > 1) viewer.close();
  else setZoom(!stage.classList.contains('large'), x, y);
};
$('#enlarge').onclick = () => setZoom(!stage.classList.contains('large'));
$('#exit').onclick = () => viewer.close();

function navigation(container, surface, change) {
  container.querySelector('.prev').onclick = () => change(-1);
  container.querySelector('.next').onclick = () => change(1);
  container.addEventListener('keydown', event => {
    if (viewer.open && stage.classList.contains('large')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      change(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let start;
  surface.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !surface.classList.contains('large')
      ? event.touches[0] : null;
  }, {passive: true});
  surface.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
      if (event.cancelable) event.preventDefault();
      change(dx < 0 ? 1 : -1);
    }
    start = null;
  });
}
navigation(viewer, stage, showPhoto);
setLanguage(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'pl');
