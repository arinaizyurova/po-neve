const places = [
  {
    title: 'Эрмитаж',
    category: 'ДВОРЦОВАЯ НАБЕРЕЖНАЯ',
    subtitle: 'Парадный фасад Петербурга',
    image: 'assets/hermitage.jpg',
    alt: 'Зелёно-белый фасад Зимнего дворца со стороны Невы',
    description: 'С Невы открывается вид на Зимний дворец — часть Главного музейного комплекса Эрмитажа. Его зелёно-белый фасад с колоннами и скульптурами стал одним из узнаваемых образов города.',
    fact: 'Зимний дворец построен в 1754–1762 годах по проекту Бартоломео Растрелли.',
    source: 'https://hermitagemuseum.org/explore/buildings/building_4',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Winter_Palace_Panorama_4.jpg',
    credit: 'Фото: Алексей Фёдоров ↗'
  },
  {
    title: 'Стрелка Васильевского острова',
    category: 'ВАСИЛЬЕВСКИЙ ОСТРОВ',
    subtitle: 'Там, где Нева разделяется',
    image: 'assets/spit.jpg',
    alt: 'Вид сверху на Стрелку Васильевского острова, здание Биржи и Ростральные колонны',
    description: 'На восточной оконечности Васильевского острова сходятся виды на Большую и Малую Неву. В центре архитектурного ансамбля — здание Биржи и две Ростральные колонны. С воды хорошо видны их силуэты и полукруглая гранитная набережная.',
    fact: 'Ростры — носовые части кораблей. Их изображения украшают колонны и дали им название.',
    source: 'https://visit-petersburg.ru/leisure/places/strelka-vasilevskogo-ostrova/',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Spb_06-2017_img01_Spit_of_Vasilievsky_Island.jpg',
    credit: 'Фото: А.Савин, Википедия ↗'
  },
  {
    title: 'Петропавловская крепость',
    category: 'ЗАЯЧИЙ ОСТРОВ',
    subtitle: 'Место, с которого начался город',
    image: 'assets/fortress.jpg',
    alt: 'Панорама Петропавловской крепости с золотым шпилем собора на берегу Невы',
    description: 'Крепость на Заячьем острове была заложена 27 мая 1703 года. Её история связана с основанием Петербурга. С Невы видны крепостные стены и золотой шпиль Петропавловского собора, возвышающийся над островом.',
    fact: 'Каменный Петропавловский собор возвели в 1712–1732 годах на месте первой деревянной церкви.',
    source: 'https://spbmuseum.ru/themuseum/museum_complex/peterpaul_fortress/ppk.php?lang_ui=ru',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Петропавловская_крепость,_панорама.jpg',
    credit: 'Фото: Комова Анастасия ↗'
  }
];

let currentStop = 0;
const card = document.querySelector('#place-card');
const previous = document.querySelector('#previous-stop');
const next = document.querySelector('#next-stop');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function showPlace(index, scrollToCard = false) {
  if (!Number.isInteger(index) || index < 0 || index >= places.length) return;
  currentStop = index;
  const place = places[index];
  const number = String(index + 1).padStart(2, '0');

  document.querySelectorAll('.route-tab, .map-marker').forEach(button => {
    const stop = Number(button.dataset.stop);
    button.classList.toggle('active', stop === index);
    button.classList.toggle('visited', stop < index);
    button.setAttribute('aria-pressed', String(stop === index));
  });
  document.querySelector('#route-segment-1').classList.toggle('visible', index >= 1);
  document.querySelector('#route-segment-2').classList.toggle('visible', index >= 2);

  document.querySelector('#place-title').textContent = place.title;
  document.querySelector('#place-category').textContent = place.category;
  document.querySelector('#place-subtitle').textContent = place.subtitle;
  document.querySelector('#place-description').textContent = place.description;
  document.querySelector('#place-fact').textContent = place.fact;
  document.querySelector('#place-step').textContent = 'ТОЧКА ' + number;
  document.querySelector('#card-photo-number').textContent = number;
  document.querySelector('#map-count').textContent = number + ' / 03';
  document.querySelector('#card-position').textContent = place.title + ' · ' + (index + 1) + ' из 3';
  document.querySelector('#place-source').href = place.source;
  const credit = document.querySelector('#image-credit');
  credit.href = place.photoSource;
  credit.textContent = place.credit;
  const photo = document.querySelector('#place-image');
  photo.src = place.image;
  photo.alt = place.alt;
  previous.disabled = index === 0;
  next.disabled = index === places.length - 1;

  if (scrollToCard) {
    const mobile = window.matchMedia('(max-width: 800px)').matches;
    (mobile ? card : document.querySelector('#route')).scrollIntoView({ behavior: reduceMotion.matches ? 'instant' : 'smooth', block: 'start' });
  }
}

document.querySelectorAll('[data-stop]').forEach(button => {
  button.addEventListener('click', () => {
    const fromPreview = button.classList.contains('place-preview');
    const fromMap = button.classList.contains('map-marker');
    const fromTab = button.classList.contains('route-tab');
    showPlace(Number(button.dataset.stop), fromPreview || ((fromMap || fromTab) && window.matchMedia('(max-width: 800px)').matches));
  });
});

previous.addEventListener('click', () => showPlace(currentStop - 1));
next.addEventListener('click', () => showPlace(currentStop + 1));

// Фотографии следующих точек загружаются заранее для быстрого переключения.
places.slice(1).forEach(place => { const photo = new Image(); photo.src = place.image; });

