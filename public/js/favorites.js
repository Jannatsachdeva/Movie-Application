getJSON('/api/movies').then(movies => {
  const favs = getFavorites();
  showMovies(document.getElementById('favs'), movies.filter(m => favs.includes(m.id)),
    'No favorites yet. Open a movie and add it.');
});
