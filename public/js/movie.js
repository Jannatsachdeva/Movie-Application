const detail = document.getElementById('detail');
const id = Number(new URLSearchParams(location.search).get('id'));

getJSON(`/api/movies/${id}`).then(m => {
  detail.innerHTML = `
    <div class="detail">
      <div class="poster p${m.id % 4}">${m.icon}</div>
      <div>
        <h1>${m.title}</h1>
        <p>${m.genre}, ${m.year}, ${m.duration} min</p>
        <p class="score">★ ${m.rating} / 10</p>
        <p>${m.description}</p>
        <button class="btn" id="fav"></button>
      </div>
    </div>`;
  const button = document.getElementById('fav');
  const label = () => button.textContent =
    getFavorites().includes(m.id) ? 'Remove from favorites' : 'Add to favorites';
  button.onclick = () => { toggleFavorite(m.id); label(); };
  label();
}).catch(() => detail.textContent = 'Movie not found. Pick one from the Movies page.');
