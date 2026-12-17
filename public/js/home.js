getJSON('/api/movies').then(movies => showMovies(document.getElementById('top'), movies.slice(0, 4)));
