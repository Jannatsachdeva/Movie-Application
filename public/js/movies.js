const search = document.getElementById('search');
const genre = document.getElementById('genre');
const sort = document.getElementById('sort');
let latest = 0;

async function load() {
  const request = ++latest;
  const params = new URLSearchParams({ q: search.value, genre: genre.value, sort: sort.value });
  const movies = await getJSON(`/api/movies?${params}`);
  if (request === latest) showMovies(document.getElementById('list'), movies);
}

getJSON('/api/genres').then(list => list.forEach(g => genre.add(new Option(g, g))));
search.addEventListener('input', load);
genre.addEventListener('change', load);
sort.addEventListener('change', load);
load();
