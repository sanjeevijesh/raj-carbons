/* ==========================================
   RAJ CARBON — PRODUCTS JS (products.js)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Product Data ---------- */
  const products = [
    {
      id: 1, name: 'GAC RC ECOSORB 4×8', mesh: '4×8 Mesh', size: '4.75mm × 2.36mm',
      category: 'ecosorb', badge: 'GAC ECOSORB',
      iodine: '900 – 1100 mg/g', hardness: '97% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '4×8 (4.75mm × 2.36mm)'], ['Iodine Number', '900 – 1100 mg/g'],
        ['CTC Activity', '55 – 60%'], ['Apparent Density', '0.48 – 0.52 g/cc'],
        ['Ball Pan Hardness', '97% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '3% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 2, name: 'GAC RC ECOSORB 6×12', mesh: '6×12 Mesh', size: '3.35mm × 1.70mm',
      category: 'ecosorb', badge: 'GAC ECOSORB',
      iodine: '900 – 1100 mg/g', hardness: '97% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '6×12 (3.35mm × 1.70mm)'], ['Iodine Number', '900 – 1100 mg/g'],
        ['CTC Activity', '55 – 65%'], ['Apparent Density', '0.48 – 0.54 g/cc'],
        ['Ball Pan Hardness', '97% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '3% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 3, name: 'GAC RC ECOSORB 6×16', mesh: '6×16 Mesh', size: '3.35mm × 1.18mm',
      category: 'ecosorb', badge: 'GAC ECOSORB',
      iodine: '950 – 1100 mg/g', hardness: '96% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '6×16 (3.35mm × 1.18mm)'], ['Iodine Number', '950 – 1100 mg/g'],
        ['CTC Activity', '58 – 65%'], ['Apparent Density', '0.50 – 0.54 g/cc'],
        ['Ball Pan Hardness', '96% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '3% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 4, name: 'GAC RC ECOSORB 8×16', mesh: '8×16 Mesh', size: '2.36mm × 1.18mm',
      category: 'ecosorb', badge: 'GAC ECOSORB',
      iodine: '950 – 1100 mg/g', hardness: '96% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '8×16 (2.36mm × 1.18mm)'], ['Iodine Number', '950 – 1100 mg/g'],
        ['CTC Activity', '60 – 68%'], ['Apparent Density', '0.50 – 0.55 g/cc'],
        ['Ball Pan Hardness', '96% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '3% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 5, name: 'GAC RC AQUASORB 8×30', mesh: '8×30 Mesh', size: '2.36mm × 0.60mm',
      category: 'aquasorb-gac', badge: 'GAC AQUASORB',
      iodine: '1000 – 1200 mg/g', hardness: '95% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '8×30 (2.36mm × 0.60mm)'], ['Iodine Number', '1000 – 1200 mg/g'],
        ['CTC Activity', '55 – 65%'], ['Apparent Density', '0.48 – 0.54 g/cc'],
        ['Ball Pan Hardness', '95% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '4% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 6, name: 'GAC RC AQUASORB 12×30', mesh: '12×30 Mesh', size: '1.70mm × 0.60mm',
      category: 'aquasorb-gac', badge: 'GAC AQUASORB',
      iodine: '1000 – 1200 mg/g', hardness: '95% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '12×30 (1.70mm × 0.60mm)'], ['Iodine Number', '1000 – 1200 mg/g'],
        ['CTC Activity', '55 – 65%'], ['Apparent Density', '0.48 – 0.54 g/cc'],
        ['Ball Pan Hardness', '95% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '4% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 7, name: 'GAC RC AQUASORB 12×40', mesh: '12×40 Mesh', size: '1.70mm × 0.425mm',
      category: 'aquasorb-gac', badge: 'GAC AQUASORB',
      iodine: '1000 – 1200 mg/g', hardness: '95% min', moisture: '5% max',
      specs: [
        ['Mesh Size', '12×40 (1.70mm × 0.425mm)'], ['Iodine Number', '1000 – 1200 mg/g'],
        ['CTC Activity', '55 – 68%'], ['Apparent Density', '0.48 – 0.55 g/cc'],
        ['Ball Pan Hardness', '95% min'], ['Moisture Content', '5% max'],
        ['Ash Content', '4% max'], ['pH', '9 – 11']
      ]
    },
    {
      id: 8, name: 'PAC RC AQUASORB 20×50', mesh: '20×50 Mesh', size: '0.85mm × 0.30mm',
      category: 'aquasorb-pac', badge: 'PAC AQUASORB',
      iodine: '900 – 1100 mg/g', hardness: 'N/A', moisture: '8% max',
      specs: [
        ['Mesh Size', '20×50 (0.85mm × 0.30mm)'], ['Iodine Number', '900 – 1100 mg/g'],
        ['CTC Activity', '50 – 60%'], ['Apparent Density', '0.45 – 0.55 g/cc'],
        ['Ball Pan Hardness', 'N/A'], ['Moisture Content', '8% max'],
        ['Ash Content', '5% max'], ['pH', '7 – 10']
      ]
    },
    {
      id: 9, name: 'PAC RC AQUASORB 30×70', mesh: '30×70 Mesh', size: '0.60mm × 0.212mm',
      category: 'aquasorb-pac', badge: 'PAC AQUASORB',
      iodine: '900 – 1100 mg/g', hardness: 'N/A', moisture: '8% max',
      specs: [
        ['Mesh Size', '30×70 (0.60mm × 0.212mm)'], ['Iodine Number', '900 – 1100 mg/g'],
        ['CTC Activity', '50 – 60%'], ['Apparent Density', '0.40 – 0.50 g/cc'],
        ['Ball Pan Hardness', 'N/A'], ['Moisture Content', '8% max'],
        ['Ash Content', '5% max'], ['pH', '7 – 10']
      ]
    },
    {
      id: 10, name: 'PAC RC AQUASORB 80×325', mesh: '80×325 Mesh', size: '0.177mm × 0.044mm',
      category: 'aquasorb-pac', badge: 'PAC AQUASORB',
      iodine: '800 – 1100 mg/g', hardness: 'N/A', moisture: '10% max',
      specs: [
        ['Mesh Size', '80×325 (0.177mm × 0.044mm)'], ['Iodine Number', '800 – 1100 mg/g'],
        ['CTC Activity', '45 – 60%'], ['Apparent Density', '0.35 – 0.50 g/cc'],
        ['Ball Pan Hardness', 'N/A'], ['Moisture Content', '10% max'],
        ['Ash Content', '6% max'], ['pH', '7 – 10']
      ]
    }
  ];

  /* ---------- Render Product Cards ---------- */
  const grid = document.querySelector('.products-grid');
  const modalOverlay = document.querySelector('.modal-overlay');
  if (!grid) return;

  function renderCards(filter = 'all') {
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    grid.innerHTML = '';
    filtered.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.dataset.category = p.category;
      card.style.animationDelay = `${i * 60}ms`;
      card.innerHTML = `
        <div class="card-image" style="position:relative;overflow:hidden;">
          <img src="assets/shell3.jpg" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;opacity:0.6;">
          <span class="badge">${p.badge}</span>
          <span style="position:relative;z-index:1;font-weight:700;font-size:1.1rem;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.7);">${p.mesh}</span>
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:8px;">${p.size}</p>
          <div class="specs">
            <span><strong>Iodine:</strong> ${p.iodine}</span>
            <span><strong>Hardness:</strong> ${p.hardness}</span>
            <span><strong>Moisture:</strong> ${p.moisture}</span>
          </div>
          <button class="btn-primary view-specs" data-id="${p.id}">View Full Specs</button>
        </div>`;
      grid.appendChild(card);
    });
    // Reattach modal events
    grid.querySelectorAll('.view-specs').forEach(btn => {
      btn.addEventListener('click', () => openModal(parseInt(btn.dataset.id)));
    });
    // Re-trigger ScrollReveal
    if (typeof ScrollReveal !== 'undefined') {
      ScrollReveal().reveal('.product-card', { delay: 80, interval: 80, origin: 'bottom', distance: '40px', duration: 600 });
    }
  }

  /* ---------- Filter Tabs ---------- */
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCards(tab.dataset.filter);
    });
  });

  /* ---------- Modal ---------- */
  function openModal(id) {
    const p = products.find(x => x.id === id);
    if (!p || !modalOverlay) return;
    const modal = modalOverlay.querySelector('.modal');
    modal.querySelector('.modal-header h3').textContent = `${p.name} — ${p.mesh}`;
    const tbody = modal.querySelector('tbody');
    tbody.innerHTML = p.specs.map((s, i) =>
      `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`
    ).join('');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (modalOverlay) {
    modalOverlay.querySelector('.modal-close').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
  }
  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* Initial Render */
  renderCards();
});
