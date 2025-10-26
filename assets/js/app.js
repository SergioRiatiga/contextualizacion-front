const MOVIES = [
  {
    id: 'm1',
    title: 'Sherlock Holmes',
    year: '2009',
    genres: ['Accion', 'Aventura', 'Misterio'],
    runtime: 128,
    poster: 'assets/img/poster_1.png',
    synopsis:
      'El detective Sherlock Holmes y su compañero Watson montan una batalla de ingeniosos ataques contra su némesis, cuya trama amenaza a toda Inglaterra.',
  },
  {
    id: 'm2',
    title: 'Mente indomable',
    year: '1997',
    genres: ['Drama', 'Romance', 'Psicologico'],
    runtime: 122,
    poster: 'assets/img/poster_2.png',
    synopsis:
      'Will Hunting, un conserje del MIT, tiene un don para las matemáticas, pero necesitará la ayuda de un psicólogo para encontrar orientación en su vida.',
  },
  {
    id: 'm3',
    title: 'El dictador',
    year: '2012',
    genres: ['Satira', 'Comedia'],
    runtime: 83,
    poster: 'assets/img/poster_3.png',
    synopsis:
      'La heroica historia de un dictador que arriesgó su vida para asegurarse de que la democracia nunca llegara al país que oprimió con tanto amor.',
  },
  {
    id: 'm4',
    title: 'Mad Max: Furia en el camino',
    year: '2015',
    genres: ['Ciencia ficcion', 'Accion', 'Aventura'],
    runtime: 83,
    poster: 'assets/img/poster_4.png',
    synopsis:
      'En un lugar post-apocalíptico, una mujer se rebela contra un gobernante tiránico en busca de su tierra natal con la ayuda de un grupo de mujeres prisioneras, un devoto psicótico y un vagabun... ',
  },
  {
    id: 'm5',
    title: 'Orgullo y prejuicio',
    year: '2005',
    genres: ['Romance', 'Drama'],
    runtime: 129,
    poster: 'assets/img/poster_5.png',
    synopsis:
      'Cuando la animada Elizabeth Bennet se encuentra con el soltero, rico y orgulloso Sr. Darcy, las chispas del amor florecerán, pero ambos deberán superar su propio orgullo y prejuicio.',
  },
  {
    id: 'm6',
    title: 'Snatch. Cerdos y diamantes',
    year: '2000',
    genres: ['Comedia', 'Crimen'],
    runtime: 104,
    poster: 'assets/img/poster_6.png',
    synopsis:
      'En la lucha para localizar un diamante robado que no tiene precio, boxeadores, corredores de apuesta, un gángster ruso, y un joyero judío deberán enfrentarse.',
  },
]

// Estado para los filtros
const state = {
  search: '',
  genre: '',
  year: '',
  sortBy: '',
  onlyfavs: false,
}

// llenar las opciones de genero
function populateGenreSelect() {
  const sel = document.getElementById('genreFilter')
  if (!sel) return

  sel.innerHTML = `
  <option value="">Todos</option>
  <option value="Accion">Accion</option>
  <option value="Aventura">Aventura</option>
  <option value="Misterio">Misterio</option>
  <option value="Drama">Drama</option>
  <option value="Romance">Romance</option>
  <option value="Psicologico">Psicologico</option>
  <option value="Satira">Satira</option>
  <option value="Comedia">Comedia</option>
  <option value="Ciencia ficcion">Ciencia ficcion</option>
  `
}

// llenar las opciones de año
function populateYearsSelect() {
  const sel = document.getElementById('yearFilter')
  if (!sel) return

  sel.innerHTML = `<option value="">Todos</option>`

  const years = [...new Set(MOVIES.map((m) => m.year))].sort((a, b) => b - a)

  years.forEach((y) => {
    const opt = document.createElement('option')
    opt.value = y
    opt.textContent = y
    sel.appendChild(opt)
  })
}

// Funcion para aplicar filtors
function applyFilters() {
  let data = [...MOVIES]

  // Buscar por titulo
  if (state.search) {
    const q = state.search.toLowerCase()
    data = data.filter((m) => m.title.toLowerCase().includes(q))
  }

  // Buscar por genero
  if (state.genre) {
    data = data.filter((m) => m.genres.includes(state.genre))
  }

  // Buscar por año
  if (state.year) {
    data = data.filter((m) => m.year === state.year)
  }

  // Ordenar
  switch (state.sortBy) {
    case 'dateDesc':
      data.sort((a, b) => b.year - a.year)
      break
    case 'dateAsc':
      data.sort((a, b) => a.year - b.year)
      break
    case 'titleAsc':
      data.sort((a, b) => a.title.localeCompare(b.title))
      break
    case 'titleDesc':
      data.sort((a, b) => b.title.localeCompare(a.title))
      break
  }

  return data
}

// Mostrar listado de peiculas en el HTML
function renderMovies() {
  const container = document.getElementById('movieGrid')
  container.innerHTML = ''

  const filtered = applyFilters()

  filtered.forEach((movie) => {
    container.innerHTML += `
    <div class="col-12 col-sm-6 col-md-4">
      <div class="card h-100">
        <img src="${movie.poster} " class="card-img-top poster" alt="${
      movie.title
    } " />
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${movie.title} </h5>
          <p class="card-text small text-muted">${
            movie.year
          } -${movie.genres.join(', ')} </p>
          <a href=movie.html?id=${
            movie.id
          } class="btn btn-primary mt-auto"> Ver detalle </a>
        </div>
      </div>
    </div>
    `
  })
}

// Mostrar detalle de pelicula
function renderMoviesDetail() {
  const params = new URLSearchParams(window.location.search)
  const movieId = params.get('id')
  const movie = MOVIES.find((m) => m.id === movieId)
  const container = document.getElementById('detailRoot')

  if (movie) {
    container.innerHTML = `
    <div class="row g-4">
      <div class="col-md-4">
        <img src="${movie.poster} " class="w-100 rounded poster" alt="${
      movie.title
    } " />
      </div>
      <div class="col-md-8">
        <h2>${movie.title} </h2>
        <p><strong>Año: </strong>${movie.year} </p>
        <p><strong>Generos: </strong>${movie.genres.join(', ')} </p>
        <p><strong>Duracion: </strong>${movie.runtime} </p>
        <p><strong>Sinopsis: </strong>${movie.synopsis} </p>
        <button id="likeBtn" class="btn btn-outline-danger"> Me gusta</button>
        <div id="likeMsg" class="mt-2 text-muted"></div>
        </div>
    </div>
    `
  }
}

// boton de me gusta
function setupLikeButton() {
  const btn = document.getElementById('likeBtn')
  const msg = document.getElementById('likeMsg')

  if (btn) {
    btn.onclick = () => {
      msg.innerHTML = '¡Gracias por tu like!'
      btn.disabled = true
    }
  }
}

// Para que se ejecuten las funciones
document.addEventListener('DOMContentLoaded', () => {
  // peliculas en index.html
  if (document.getElementById('movieGrid')) {
    populateGenreSelect()
    populateYearsSelect()
    renderMovies()

    // Relacionar los eventos con los controles

    // Buscar
    document.getElementById('searchBtn').onclick = () => {
      state.search = document.getElementById('searchInput').value.trim()
      renderMovies()
    }

    // Genero
    document.getElementById('genreFilter').onchange = (e) => {
      state.genre = e.target.value
      renderMovies()
    }

    // Añño
    document.getElementById('yearFilter').onchange = (e) => {
      state.year = e.target.value
      renderMovies()
    }

    // Ordenar
    document.getElementById('sortBy').onchange = (e) => {
      state.sortBy = e.target.value
      renderMovies()
    }

    // limpiar
    document.getElementById('clearFilters').onclick = () => {
      state.search = ''
      state.genre = ''
      state.year = ''
      state.sortBy = ''
      document.getElementById('searchInput').value = ''
      document.getElementById('genreFilter').value = ''
      document.getElementById('yearFilter').value = ''
      document.getElementById('sortBy').value = ''
      renderMovies()
    }
  }
  // pelicula en movie.html
  if (document.getElementById('detailRoot')) {
    renderMoviesDetail()
    setupLikeButton()
  }
})
