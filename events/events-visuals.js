document.addEventListener('DOMContentLoaded', () => {
  const german = new URLSearchParams(window.location.search).get('lang') === 'de';
  const posters = {
    'event-card--body-language': ['/assets/events/body-language-flex-poster.jpg', 'BODY LANGUAGE flexible workshop poster', 'BODY LANGUAGE · Workshop'],
    'event-card--astrology': ['/assets/events/posters/astrology-poster.jpg', 'Advent of Astrology course poster', 'Advent of Astrology · Live online'],
    'event-card--deep-rest': ['/assets/events/deep-rest-january-2027-poster.jpg', 'DEEP REST poster for 31 January 2027, Zen Center Regensburg', german ? 'DEEP REST · Atem, Ruhe & Klang' : 'DEEP REST · Breath, rest & sound']
  };

  Object.entries(posters).forEach(([cardClass, poster]) => {
    const image = document.querySelector(`.${cardClass} .event-image`);
    if (!image) return;
    image.classList.add('event-poster');
    image.innerHTML = `<img src="${poster[0]}" alt="${poster[1]}" loading="lazy"><figcaption>${poster[2]}</figcaption>`;
  });
});
