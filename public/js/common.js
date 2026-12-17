const links = [['/', 'Home'], ['/movies', 'Movies'], ['/favorites', 'Favorites'],
  ['/about', 'About us'], ['/faq', 'FAQ'], ['/contact', 'Contact']];

document.getElementById('header').innerHTML = `
  <a class="logo" href="/">CineVerse</a>
  <nav>${links.map(([url, text]) =>
    `<a href="${url}" class="${location.pathname === url ? 'active' : ''}">${text}</a>`).join('')}</nav>`;
document.getElementById('footer').textContent = `© ${new Date().getFullYear()} CineVerse`;

function getFavorites() {
  try { return JSON.parse(localStorage.getItem('favorites')) || []; } catch { return []; }
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  localStorage.setItem('favorites', JSON.stringify(next));
}

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Request failed');
  return res.json();
}

function showMovies(element, movies, emptyText = 'No movies found. Try another search.') {
  element.innerHTML = movies.length ? movies.map(m => `
    <a class="card" href="/movie?id=${m.id}">
      <div class="poster p${m.id % 4}">${m.icon}</div>
      <div class="info">
        <h3>${m.title}</h3>
        <p>${m.genre}, ${m.year}</p>
        <strong>★ ${m.rating}</strong>
      </div>
    </a>`).join('') : `<p>${emptyText}</p>`;
}
