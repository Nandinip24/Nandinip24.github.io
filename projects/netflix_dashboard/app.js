let dataset = null;
let filteredTitles = [];
let currentPage = 1;
const pageSize = 24;

// Chart instances
let typeChartInstance = null;
let genreChartInstance = null;
let timeChartInstance = null;
let ratingChartInstance = null;
let countryChartInstance = null;

document.addEventListener('DOMContentLoaded', async () => {
  await loadDataset();
  setupEventListeners();
});

async function loadDataset() {
  try {
    const res = await fetch('netflix_data.json');
    dataset = await res.json();
    
    // Initialize Dashboard Components
    renderKPIs(dataset.summary);
    initCharts(dataset.summary);
    populateFilterOptions(dataset.titles);
    
    filteredTitles = [...dataset.titles];
    applyFiltersAndSort('HINDI');
  } catch (err) {
    console.error('Error loading dataset:', err);
  }
}

function applyFiltersAndSort(activeTab = 'HINDI') {
  const searchVal = document.getElementById('searchInput').value.toLowerCase().trim();
  const typeVal = document.getElementById('typeFilter').value;
  const genreVal = document.getElementById('genreFilter').value;
  const ratingVal = document.getElementById('ratingFilter').value;
  const countryVal = document.getElementById('countryFilter').value;
  const sortVal = document.getElementById('sortSelect').value;

  filteredTitles = dataset.titles.filter(t => {
    // Language Tab Filter logic
    if (activeTab === 'HINDI' && t.language !== 'Hindi') return false;
    if (activeTab === 'MARATHI' && t.language !== 'Marathi') return false;
    if (activeTab === 'DESI_ALL' && (t.language !== 'Hindi' && t.language !== 'Marathi')) return false;
    if (activeTab === 'ENGLISH_FEW' && (t.language !== 'English' || (t.release_year || 0) < 2018)) return false;

    // Type Filter
    if (typeVal !== 'ALL' && t.type !== typeVal) return false;
    
    // Genre Filter
    if (genreVal !== 'ALL' && !t.genres.includes(genreVal)) return false;
    
    // Rating Filter
    if (ratingVal !== 'ALL' && t.rating !== ratingVal) return false;
    
    // Country Filter
    if (countryVal !== 'ALL' && !t.country.includes(countryVal)) return false;

    // Search Filter
    if (searchVal) {
      const titleMatch = t.title && t.title.toLowerCase().includes(searchVal);
      const directorMatch = t.director && t.director.some(d => d.toLowerCase().includes(searchVal));
      const castMatch = t.cast && t.cast.some(c => c.toLowerCase().includes(searchVal));
      if (!titleMatch && !directorMatch && !castMatch) return false;
    }

    return true;
  });

  // Sorting
  if (sortVal === 'newest') {
    filteredTitles.sort((a, b) => (b.release_year || 0) - (a.release_year || 0));
  } else if (sortVal === 'oldest') {
    filteredTitles.sort((a, b) => (a.release_year || 0) - (b.release_year || 0));
  } else if (sortVal === 'title_asc') {
    filteredTitles.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortVal === 'title_desc') {
    filteredTitles.sort((a, b) => b.title.localeCompare(a.title));
  }

  document.getElementById('visibleCount').innerText = filteredTitles.length.toLocaleString();
  document.getElementById('totalCount').innerText = dataset.summary.total_titles.toLocaleString();

  updateDynamicKPIs(filteredTitles);
  renderCatalog();
}

function updateDynamicKPIs(currentSet) {
  const total = currentSet.length;
  if (total === 0) return;

  const movies = currentSet.filter(t => t.type === 'Movie').length;
  const tvs = currentSet.filter(t => t.type === 'TV Show').length;

  document.getElementById('kpiTotalTitles').innerText = total.toLocaleString();
  document.getElementById('kpiMovies').innerText = movies.toLocaleString();
  document.getElementById('kpiMoviesPct').innerText = `${((movies / total) * 100).toFixed(1)}% of selection`;
  
  document.getElementById('kpiTvShows').innerText = tvs.toLocaleString();
  document.getElementById('kpiTvShowsPct').innerText = `${((tvs / total) * 100).toFixed(1)}% of selection`;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = '';

  const startIndex = (currentPage - 1) * pageSize;
  const pageTitles = filteredTitles.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.max(1, Math.ceil(filteredTitles.length / pageSize));

  document.getElementById('pageIndicator').innerText = `Page ${currentPage} of ${totalPages}`;
  document.getElementById('prevPage').disabled = currentPage === 1;
  document.getElementById('nextPage').disabled = currentPage >= totalPages;

  if (pageTitles.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
      <i class="ri-film-line" style="font-size: 3rem; margin-bottom: 1rem; display: block; color: var(--accent-red);"></i>
      <h3>No titles match your current language / filter selection</h3>
    </div>`;
    return;
  }

  pageTitles.forEach(t => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    let typeBadgeClass = t.type === 'Movie' ? 'movie' : 'tv-show';
    let badgeLabel = t.type;
    
    if (t.language === 'Marathi') {
      typeBadgeClass = 'badge-marathi';
      badgeLabel = `🚩 MARATHI | ${t.type}`;
    } else if (t.language === 'Hindi') {
      typeBadgeClass = 'badge-hindi';
      badgeLabel = `🎥 HINDI | ${t.type}`;
    }

    const posterUrl = getPosterUrl(t);
    const genreTagsHtml = t.genres.slice(0, 3).map(g => `<span class="tag">${g}</span>`).join('');

    card.innerHTML = `
      <div>
        <div class="movie-poster-wrapper">
          <img src="${posterUrl}" alt="${escapeHtml(t.title)}" class="card-poster-img" loading="lazy">
          <div class="poster-gradient-overlay"></div>
          <div class="play-overlay">
            <i class="ri-play-circle-fill play-btn-icon"></i>
          </div>
        </div>
        <div class="movie-card-header">
          <h4 class="movie-title">${escapeHtml(t.title)}</h4>
          <span class="badge-type ${typeBadgeClass}">${badgeLabel}</span>
        </div>
        <div class="movie-meta">
          <span>${t.release_year || 'N/A'}</span> •
          <span class="meta-rating">${t.rating || 'NR'}</span> •
          <span>${t.duration || ''}</span>
        </div>
        <p class="movie-description">${escapeHtml(t.description)}</p>
      </div>
      <div class="genre-tags">
        ${genreTagsHtml}
      </div>
    `;

    card.addEventListener('click', () => openModal(t));
    grid.appendChild(card);
  });
}

function openModal(t) {
  const modal = document.getElementById('detailModal');
  const typeBadge = document.getElementById('modalTypeBadge');
  
  if (t.language === 'Marathi') {
    typeBadge.innerText = `🚩 Marathi | ${t.type}`;
    typeBadge.className = 'badge-type badge-marathi';
  } else if (t.language === 'Hindi') {
    typeBadge.innerText = `🎥 Hindi | ${t.type}`;
    typeBadge.className = 'badge-type badge-hindi';
  } else {
    typeBadge.innerText = t.type;
    typeBadge.className = `badge-type ${t.type === 'Movie' ? 'movie' : 'tv-show'}`;
  }
  
  document.getElementById('modalTitle').innerText = t.title;
  document.getElementById('modalYear').innerText = t.release_year || 'N/A';
  document.getElementById('modalRating').innerText = t.rating || 'NR';
  document.getElementById('modalDuration').innerText = t.duration || 'N/A';
  document.getElementById('modalDescription').innerText = t.description || 'No description available.';
  
  const videoScreen = document.getElementById('videoScreen');
  if (videoScreen) {
    const poster = getPosterUrl(t);
    videoScreen.style.backgroundImage = `url('${poster}')`;
  }

  // Update audio chips based on language
  const chipsContainer = document.querySelector('.audio-selector');
  if (chipsContainer) {
    if (t.language === 'Marathi') {
      chipsContainer.innerHTML = `
        <span class="audio-chip active" data-lang="Marathi">Marathi (Original)</span>
        <span class="audio-chip" data-lang="Hindi">Hindi Dub</span>
        <span class="audio-chip" data-lang="English">English Subtitles</span>
      `;
    } else {
      chipsContainer.innerHTML = `
        <span class="audio-chip active" data-lang="Hindi">Hindi (Original)</span>
        <span class="audio-chip" data-lang="English">English Dub</span>
        <span class="audio-chip" data-lang="Tamil">Tamil</span>
        <span class="audio-chip" data-lang="Telugu">Telugu</span>
      `;
    }
  }

  // Reset player state
  isPlaying = false;
  playSeconds = 42;
  clearInterval(playerInterval);
  const centerBtn = document.getElementById('playerCenterBtn');
  const ctrlPlayBtn = document.getElementById('ctrlPlayBtn');
  const statusText = document.getElementById('playerStatusText');
  if (centerBtn) centerBtn.innerHTML = '<i class="ri-play-fill"></i>';
  if (ctrlPlayBtn) ctrlPlayBtn.innerHTML = '<i class="ri-play-fill"></i>';
  if (statusText) statusText.innerText = `Click to Play ${t.language} HD Trailer`;
  updatePlayerTimeline();

  const genresContainer = document.getElementById('modalGenres');
  genresContainer.innerHTML = t.genres.map(g => `<span class="tag" style="font-size:0.85rem; padding: 0.3rem 0.75rem;">${g}</span>`).join('');

  document.getElementById('modalDirector').innerText = t.director.length ? t.director.join(', ') : 'Not Specified';
  document.getElementById('modalCast').innerText = t.cast.length ? t.cast.join(', ') : 'Not Specified';
  
  const countryStr = t.country.length ? t.country.join(', ') : 'India';
  const addedStr = t.date_added ? ` | Added: ${t.date_added}` : '';
  document.getElementById('modalCountryDate').innerText = `${countryStr}${addedStr}`;

  modal.classList.add('active');
}

function renderKPIs(summary) {
  document.getElementById('kpiTotalTitles').innerText = summary.total_titles.toLocaleString();
  document.getElementById('kpiMovies').innerText = summary.movies_count.toLocaleString();
  document.getElementById('kpiMoviesPct').innerText = `${((summary.movies_count / summary.total_titles) * 100).toFixed(1)}% of library`;
  
  document.getElementById('kpiTvShows').innerText = summary.tv_shows_count.toLocaleString();
  document.getElementById('kpiTvShowsPct').innerText = `${((summary.tv_shows_count / summary.total_titles) * 100).toFixed(1)}% of library`;
  
  const topGenre = Object.keys(summary.top_genres)[0] || 'N/A';
  document.getElementById('kpiTopGenre').innerText = topGenre;
  document.getElementById('kpiTopGenreCount').innerText = `${summary.top_genres[topGenre].toLocaleString()} titles`;
  
  const topCountry = Object.keys(summary.top_countries)[0] || 'N/A';
  document.getElementById('kpiTopCountry').innerText = topCountry;
  document.getElementById('kpiTopCountryCount').innerText = `${summary.top_countries[topCountry].toLocaleString()} titles`;
  
  document.getElementById('kpiYearSpan').innerText = `${summary.min_year} - ${summary.max_year}`;
}

function initCharts(summary) {
  Chart.defaults.color = '#a0a0ab';
  Chart.defaults.font.family = "'Inter', sans-serif";

  // 1. Type Donut Chart
  const typeCtx = document.getElementById('typeChart').getContext('2d');
  typeChartInstance = new Chart(typeCtx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(summary.type_breakdown),
      datasets: [{
        data: Object.values(summary.type_breakdown),
        backgroundColor: ['#E50914', '#00A8E1'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { padding: 15, font: { weight: '600' } } }
      },
      cutout: '70%'
    }
  });

  // 2. Top 10 Genres Chart
  const top10Genres = Object.entries(summary.top_genres).slice(0, 10);
  const genreCtx = document.getElementById('genreChart').getContext('2d');
  genreChartInstance = new Chart(genreCtx, {
    type: 'bar',
    data: {
      labels: top10Genres.map(g => g[0]),
      datasets: [{
        label: 'Titles',
        data: top10Genres.map(g => g[1]),
        backgroundColor: '#E50914',
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { grid: { display: false } }
      }
    }
  });

  // 3. Time Series Chart (Added by Year)
  const distObj = summary.added_year_distribution || summary.release_year_distribution || {};
  const addedYears = Object.entries(distObj).filter(([yr]) => yr !== 'null' && yr >= 2008);
  const timeCtx = document.getElementById('timeChart').getContext('2d');
  timeChartInstance = new Chart(timeCtx, {
    type: 'line',
    data: {
      labels: addedYears.map(y => y[0]),
      datasets: [{
        label: 'Titles Added',
        data: addedYears.map(y => y[1]),
        borderColor: '#E50914',
        backgroundColor: 'rgba(229, 9, 20, 0.15)',
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#E50914'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' } }
      }
    }
  });

  // 4. Ratings Chart
  const topRatings = Object.entries(summary.ratings_breakdown)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const ratingCtx = document.getElementById('ratingChart').getContext('2d');
  ratingChartInstance = new Chart(ratingCtx, {
    type: 'bar',
    data: {
      labels: topRatings.map(r => r[0]),
      datasets: [{
        label: 'Count',
        data: topRatings.map(r => r[1]),
        backgroundColor: '#222228',
        borderColor: '#E50914',
        borderWidth: 1.5,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' } }
      }
    }
  });

  // 5. Countries Chart
  const topCountries = Object.entries(summary.top_countries).slice(0, 10);
  const countryCtx = document.getElementById('countryChart').getContext('2d');
  countryChartInstance = new Chart(countryCtx, {
    type: 'bar',
    data: {
      labels: topCountries.map(c => c[0]),
      datasets: [{
        label: 'Titles',
        data: topCountries.map(c => c[1]),
        backgroundColor: '#00A8E1',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' } }
      }
    }
  });
}

function populateFilterOptions(titles) {
  const genresSet = new Set();
  const ratingsSet = new Set();
  const countriesSet = new Set();

  titles.forEach(t => {
    t.genres.forEach(g => genresSet.add(g));
    if (t.rating) ratingsSet.add(t.rating);
    t.country.forEach(c => countriesSet.add(c));
  });

  populateSelect('genreFilter', Array.from(genresSet).sort());
  populateSelect('ratingFilter', Array.from(ratingsSet).sort());
  populateSelect('countryFilter', Array.from(countriesSet).sort().slice(0, 50));
}

function populateSelect(id, items) {
  const select = document.getElementById(id);
  items.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item;
    opt.innerText = item;
    select.appendChild(opt);
  });
}

function setupEventListeners() {
  // Category tab button listener
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      
      const tabType = target.getAttribute('data-type');
      const typeSelect = document.getElementById('typeFilter');
      
      if (tabType === 'Movie' || tabType === 'TV Show') {
        typeSelect.value = tabType;
      } else {
        typeSelect.value = 'ALL';
      }
      
      currentPage = 1;
      applyFiltersAndSort(tabType);
    });
  });

  document.getElementById('searchInput').addEventListener('input', () => {
    currentPage = 1;
    applyFiltersAndSort();
  });

  document.getElementById('typeFilter').addEventListener('change', (e) => {
    // Sync tab button
    const val = e.target.value;
    document.querySelectorAll('.tab-btn').forEach(b => {
      if (b.getAttribute('data-type') === val) b.classList.add('active');
      else b.classList.remove('active');
    });
    currentPage = 1;
    applyFiltersAndSort();
  });

  document.getElementById('genreFilter').addEventListener('change', () => {
    currentPage = 1;
    applyFiltersAndSort();
  });

  document.getElementById('ratingFilter').addEventListener('change', () => {
    currentPage = 1;
    applyFiltersAndSort();
  });

  document.getElementById('countryFilter').addEventListener('change', () => {
    currentPage = 1;
    applyFiltersAndSort();
  });

  document.getElementById('sortSelect').addEventListener('change', () => {
    applyFiltersAndSort();
  });

  document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderCatalog();
    }
  });

  document.getElementById('nextPage').addEventListener('click', () => {
    const maxPage = Math.ceil(filteredTitles.length / pageSize);
    if (currentPage < maxPage) {
      currentPage++;
      renderCatalog();
    }
  });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('detailModal').addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') closeModal();
  });

  document.getElementById('exportCsvBtn').addEventListener('click', exportToCsv);

  // Setup Video Player Controls
  setupVideoPlayerControls();
}

const POSTER_PRESETS = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=500&q=80'
];

function getPosterUrl(titleObj) {
  const hash = Math.abs(hashString(titleObj.title || '')) % POSTER_PRESETS.length;
  return POSTER_PRESETS[hash];
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

let playerInterval = null;
let isPlaying = false;
let playSeconds = 42;
const totalDurationSec = 150;

function setupVideoPlayerControls() {
  const centerBtn = document.getElementById('playerCenterBtn');
  const ctrlPlayBtn = document.getElementById('ctrlPlayBtn');
  const ctrlMuteBtn = document.getElementById('ctrlMuteBtn');
  const chips = document.querySelectorAll('.audio-chip');

  if (centerBtn) centerBtn.addEventListener('click', togglePlayState);
  if (ctrlPlayBtn) ctrlPlayBtn.addEventListener('click', togglePlayState);
  
  if (ctrlMuteBtn) {
    ctrlMuteBtn.addEventListener('click', () => {
      const icon = ctrlMuteBtn.querySelector('i');
      if (icon.classList.contains('ri-volume-up-fill')) {
        icon.className = 'ri-volume-mute-fill';
      } else {
        icon.className = 'ri-volume-up-fill';
      }
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      chips.forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
      const lang = e.target.getAttribute('data-lang');
      const statusText = document.getElementById('playerStatusText');
      if (statusText) statusText.innerText = `Audio Language: ${lang}`;
    });
  });
}

function togglePlayState() {
  isPlaying = !isPlaying;
  const centerBtn = document.getElementById('playerCenterBtn');
  const ctrlPlayBtn = document.getElementById('ctrlPlayBtn');
  const statusText = document.getElementById('playerStatusText');

  if (isPlaying) {
    if (centerBtn) centerBtn.innerHTML = '<i class="ri-pause-fill"></i>';
    if (ctrlPlayBtn) ctrlPlayBtn.innerHTML = '<i class="ri-pause-fill"></i>';
    if (statusText) statusText.innerText = 'Now Playing HD Trailer...';

    clearInterval(playerInterval);
    playerInterval = setInterval(() => {
      playSeconds++;
      if (playSeconds >= totalDurationSec) playSeconds = 0;
      updatePlayerTimeline();
    }, 1000);
  } else {
    if (centerBtn) centerBtn.innerHTML = '<i class="ri-play-fill"></i>';
    if (ctrlPlayBtn) ctrlPlayBtn.innerHTML = '<i class="ri-play-fill"></i>';
    if (statusText) statusText.innerText = 'Trailer Paused';
    clearInterval(playerInterval);
  }
}

function updatePlayerTimeline() {
  const fill = document.getElementById('progressFill');
  const timeDisp = document.getElementById('timeDisplay');
  if (fill) fill.style.width = `${(playSeconds / totalDurationSec) * 100}%`;
  
  const m = Math.floor(playSeconds / 60);
  const s = playSeconds % 60;
  const strM = String(m).padStart(2, '0');
  const strS = String(s).padStart(2, '0');
  if (timeDisp) timeDisp.innerText = `${strM}:${strS} / 02:30`;
}

function closeModal() {
  isPlaying = false;
  clearInterval(playerInterval);
  document.getElementById('detailModal').classList.remove('active');
}

function exportToCsv() {
  if (!filteredTitles.length) return;

  const headers = ['id', 'type', 'title', 'release_year', 'rating', 'duration', 'genres', 'director', 'country'];
  const csvRows = [];
  csvRows.push(headers.join(','));

  filteredTitles.forEach(t => {
    const row = [
      t.id,
      `"${t.type}"`,
      `"${(t.title || '').replace(/"/g, '""')}"`,
      t.release_year,
      `"${t.rating}"`,
      `"${t.duration}"`,
      `"${(t.genres || []).join('; ')}"`,
      `"${(t.director || []).join('; ')}"`,
      `"${(t.country || []).join('; ')}"`
    ];
    csvRows.push(row.join(','));
  });

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', 'netflix_filtered_dataset.csv');
  a.click();
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
