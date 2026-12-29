/*************************************************************************
     * 9. RENDERING VIEWS
     *************************************************************************/
    function renderView() {
      VaultCrypto.touch();
      const main = document.getElementById('mainView');
      Object.values(state.charts).forEach((c) => c?.destroy?.());
      state.charts = {};

      switch (state.view) {
        case 'dashboard': renderDashboard(main); break;
        case 'library': renderLibrary(main); break;
        case 'timeline': renderTimeline(main); break;
        case 'calendar': renderCalendar(main); break;
        case 'goals': renderGoals(main); break;
        case 'achievements': renderAchievements(main); break;
        case 'wrapped': renderWrapped(main); break;
        case 'journal': renderJournal(main); break;
        case 'collections': renderCollections(main); break;
        case 'memory': renderMemoryLane(main); break;
        case 'discover': renderRandomDiscovery(main); break;
        case 'recommendations': renderRecommendations(main); break;
        case 'vault': renderVault(main); break;
        case 'data': renderDataManagement(main); break;
      }
      lucide.createIcons();
    }

    /* ---------------- 1. DASHBOARD ---------------- */
    function renderDashboard(el) {
      const total = state.entries.length;
      const completed = state.entries.filter((e) => e.status === 'Completed').length;
      const inProg = state.entries.filter((e) => e.status === 'In Progress').length;
      const wishlist = state.entries.filter((e) => e.status === 'Wishlist').length;
      const avg = total ? (state.entries.reduce((a, b) => a + (Number(b.rating) || 0), 0) / total).toFixed(1) : '0.0';
      const recent = [...state.entries].sort((a, b) => (b.startDate || '').localeCompare(a.startDate || '')).slice(0, 5);
      const topRated = [...state.entries].filter((e) => e.rating >= 4).sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4);

      el.innerHTML = `
        <div class="space-y-6">
          <div class="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            ${[
              { label: 'Total Entries', val: total, icon: 'layers', color: 'text-indigo-400' },
              { label: 'Completed', val: completed, icon: 'check-circle-2', color: 'text-emerald-400' },
              { label: 'In Progress', val: inProg, icon: 'flame', color: 'text-violet-400' },
              { label: 'Wishlist', val: wishlist, icon: 'bookmark', color: 'text-amber-400' },
              { label: 'Avg Rating', val: `${avg} ★`, icon: 'star', color: 'text-amber-400' },
            ].map((k) => `
              <div class="glass rounded-2xl p-4 flex flex-col justify-between">
                <div class="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-medium"><span>${k.label}</span><i data-lucide="${k.icon}" class="w-4 h-4 ${k.color}"></i></div>
                <div class="mt-2 font-display text-2xl font-extrabold">${k.val}</div>
              </div>`).join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            <div class="glass rounded-2xl p-5 lg:col-span-5 flex flex-col">
              <h3 class="font-display font-bold text-sm mb-3">Category Distribution</h3>
              <div class="relative flex-1 min-h-[220px]"><canvas id="dashCatChart"></canvas></div>
            </div>
            <div class="glass rounded-2xl p-5 lg:col-span-7 flex flex-col">
              <h3 class="font-display font-bold text-sm mb-3">Monthly Activity (${new Date().getFullYear()})</h3>
              <div class="relative flex-1 min-h-[220px]"><canvas id="dashMonthChart"></canvas></div>
            </div>
          </div>

          <div class="glass rounded-2xl p-5">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-display font-bold text-sm">Yearly Activity Heatmap</h3>
              <span class="text-[11px] text-slate-500 dark:text-zinc-400">Real dates from entries &amp; journal</span>
            </div>
            <div id="dashHeatmap" class="overflow-x-auto pb-1"></div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            <div class="glass rounded-2xl p-5 lg:col-span-7">
              <div class="flex items-center justify-between mb-3">
                <h3 class="font-display font-bold text-sm">Recent Additions</h3>
                <button type="button" onclick="navigate('library')" class="text-xs font-medium text-indigo-400 hover:underline">Open Library →</button>
              </div>
              <div class="space-y-2.5">
                ${recent.map((e) => {
                  const cat = getCatMeta(e.category);
                  return `<div data-open="${esc(e.id)}" class="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] cursor-pointer transition">
                    <img src="${esc(e.coverUrl || fallbackSvg(e.title, cat.color))}" onerror="this.src='${fallbackSvg(e.title, cat.color)}'" class="w-11 h-14 object-cover rounded-lg shrink-0" loading="lazy" />
                    <div class="min-w-0 flex-1"><div class="text-sm font-semibold truncate">${esc(e.title)}</div><div class="text-[11px] text-slate-500 dark:text-zinc-400">${esc(cat.icon)} ${esc(cat.name)} • ${esc(e.startDate || '')}</div></div>
                    <span class="text-xs font-bold text-amber-400 shrink-0">${renderStars(e.rating)}</span>
                  </div>`;
                }).join('') || '<p class="text-xs text-slate-500">No entries yet.</p>'}
              </div>
            </div>
            <div class="glass rounded-2xl p-5 lg:col-span-5">
              <h3 class="font-display font-bold text-sm mb-3">Highest Rated Shelf</h3>
              <div class="grid grid-cols-2 gap-3">
                ${topRated.map((e) => {
                  const cat = getCatMeta(e.category);
                  return `<div data-open="${esc(e.id)}" class="cover-card relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer">
                    <img src="${esc(e.coverUrl || fallbackSvg(e.title, cat.color))}" onerror="this.src='${fallbackSvg(e.title, cat.color)}'" class="cover-img w-full h-full object-cover" loading="lazy" />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                    <div class="absolute bottom-2 left-2.5 right-2.5"><div class="text-xs font-bold text-white truncate">${esc(e.title)}</div><div class="text-[10px] text-amber-300">★ ${e.rating}.0</div></div>
                  </div>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      bindOpenCards(el);
      renderHeatmap(document.getElementById('dashHeatmap'));
      const isDark = state.theme === 'dark';
      const cats = getAllCategories();
      state.charts.cat = new Chart(document.getElementById('dashCatChart'), {
        type: 'doughnut',
        data: { labels: cats.map((c) => `${c.icon} ${c.name}`), datasets: [{ data: cats.map((c) => state.entries.filter((e) => e.category === c.id).length), backgroundColor: cats.map((c) => c.color), borderWidth: 2, borderColor: isDark ? '#12151e' : '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom', labels: { color: isDark ? '#a1a1aa' : '#475569', font: { size: 11 }, usePointStyle: true } } } }
      });

      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const year = new Date().getFullYear();
      const monthCounts = Array(12).fill(0);
      state.entries.forEach((e) => { const d = e.endDate || e.startDate; if (d && d.startsWith(String(year))) { const m = Number(d.split('-')[1]) - 1; if (m >= 0 && m < 12) monthCounts[m]++; } });
      state.charts.month = new Chart(document.getElementById('dashMonthChart'), {
        type: 'bar',
        data: { labels: months, datasets: [{ label: 'Entries', data: monthCounts, backgroundColor: '#6366f1', borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: isDark ? '#a1a1aa' : '#475569' }, grid: { display: false } }, y: { beginAtZero: true, ticks: { stepSize: 1, color: isDark ? '#a1a1aa' : '#475569' }, grid: { color: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' } } } }
      });
    }

    function renderHeatmap(container) {
      const counts = {};
      state.entries.forEach((e) => { if (e.startDate) counts[e.startDate] = (counts[e.startDate] || 0) + 1; if (e.endDate) counts[e.endDate] = (counts[e.endDate] || 0) + 1; });
      state.journal.forEach((j) => { if (j.date) counts[j.date] = (counts[j.date] || 0) + 1; });
      const cells = [];
      const today = new Date();
      for (let i = 180; i >= 0; i--) {
        const d = new Date(today); d.setDate(today.getDate() - i);
        const key = d.toISOString().split('T')[0];
        const c = counts[key] || 0;
        const bg = c === 0 ? 'bg-slate-200/80 dark:bg-white/[0.06]' : c === 1 ? 'bg-indigo-500/45' : c === 2 ? 'bg-indigo-500/75' : 'bg-emerald-400';
        cells.push(`<div class="hm-cell ${bg}" title="${key}: ${c} activity"></div>`);
      }
      container.innerHTML = `<div class="grid grid-flow-col grid-rows-7 gap-1 w-max">${cells.join('')}</div>`;
    }

    /* ---------------- 2. ADVANCED LIBRARY ---------------- */
    function getFilteredLibrary() {
      const f = state.filters;
      const list = state.entries.filter((e) => {
        if (f.category !== 'All' && e.category !== f.category) return false;
        if (f.status !== 'All' && e.status !== f.status) return false;
        if (f.rating !== 'All' && Number(e.rating) < Number(f.rating)) return false;
        if (f.favOnly && !e.favorite) return false;
        if (f.search.trim()) {
          const hay = `${e.title} ${e.category} ${(e.tags||[]).join(' ')} ${e.notes||''}`.toLowerCase();
          if (!hay.includes(f.search.trim().toLowerCase())) return false;
        }
        return true;
      });
      list.sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        if (f.sort === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (f.sort === 'alpha') return a.title.localeCompare(b.title);
        if (f.sort === 'completed') return (b.endDate || '').localeCompare(a.endDate || '');
        return (b.startDate || '').localeCompare(a.startDate || '');
      });
      return list;
    }

    function renderLibrary(el) {
      const items = getFilteredLibrary();
      const cats = [{ id: 'All', name: 'All', icon: '✨' }, ...getAllCategories()];

      el.innerHTML = `
        <div class="space-y-5">
          <div class="glass rounded-2xl p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 flex-1">
                ${cats.map((c) => {
                  const active = state.filters.category === c.id;
                  return `<button type="button" data-fcat="${esc(c.id)}" class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                    active ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-zinc-300 border-transparent hover:border-white/10'
                  }">${esc(c.icon)} ${esc(c.name)}</button>`;
                }).join('')}
              </div>
              <button id="pinSavedViewBtn" type="button" class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25" title="Save current filter as Smart Shelf">
                <i data-lucide="bookmark-plus" class="w-3.5 h-3.5"></i> Save View
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
              <div class="relative lg:col-span-4">
                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="libSearch" type="text" value="${esc(state.filters.search)}" placeholder="Search titles, tags, notes..." class="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
              </div>
              <select id="libStatus" class="lg:col-span-2 px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10">
                <option value="All">All Statuses</option>
                ${['In Progress','Completed','Wishlist','Dropped'].map((s) => `<option ${state.filters.status===s?'selected':''}>${s}</option>`).join('')}
              </select>
              <select id="libSort" class="lg:col-span-2 px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10">
                <option value="newest" ${state.filters.sort==='newest'?'selected':''}>Newest</option>
                <option value="rating" ${state.filters.sort==='rating'?'selected':''}>Highest Rated</option>
                <option value="alpha" ${state.filters.sort==='alpha'?'selected':''}>A–Z</option>
                <option value="completed" ${state.filters.sort==='completed'?'selected':''}>Completed Date</option>
              </select>
              <button id="libFavBtn" type="button" class="lg:col-span-1 px-3 py-2 rounded-xl text-xs font-semibold border transition ${state.filters.favOnly ? 'bg-amber-500/20 text-amber-400 border-amber-400/40' : 'bg-slate-100 dark:bg-[#0b0d12] border-slate-200 dark:border-white/10'}">★</button>
              <div class="lg:col-span-3 flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10">
                ${['large','compact','list'].map((d) => `<button type="button" data-density="${d}" class="flex-1 py-1 rounded-lg text-[11px] font-semibold capitalize transition ${state.density===d ? 'bg-indigo-600 text-white' : 'text-slate-500 dark:text-zinc-400'}">${d}</button>`).join('')}
              </div>
            </div>
          </div>

          ${state.selectedIds.size > 0 ? `
            <div class="glass rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 border-indigo-500/40 bg-indigo-500/10">
              <span class="text-xs font-semibold">${state.selectedIds.size} selected</span>
              <div class="flex items-center gap-2">
                <button id="bulkFavBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-300">Toggle Fav</button>
                <button id="bulkCompleteBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-300">Mark Completed</button>
                <button id="bulkDeleteBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/20 text-rose-300">Delete</button>
                <button id="bulkClearBtn" type="button" class="px-2 py-1.5 text-xs text-slate-400">Clear</button>
              </div>
            </div>` : ''}

          <div id="libGridArea"></div>
        </div>
      `;

      const area = document.getElementById('libGridArea');
      if (!items.length) {
        area.innerHTML = `<div class="glass rounded-2xl p-14 text-center"><div class="text-4xl mb-2">🗂️</div><p class="text-sm font-semibold">No matching entries</p></div>`;
      } else if (state.density === 'list') {
        area.innerHTML = `<div class="glass rounded-2xl overflow-hidden overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead><tr class="border-b border-slate-200 dark:border-white/[0.08] text-[11px] uppercase text-slate-500"><th class="p-3 w-8"></th><th class="p-3">Title</th><th class="p-3">Category</th><th class="p-3">Status</th><th class="p-3">Rating</th><th class="p-3 hidden sm:table-cell">Date</th></tr></thead>
          <tbody class="divide-y divide-slate-100 dark:divide-white/[0.05]">
            ${items.map((e) => {
              const cat = getCatMeta(e.category);
              return `<tr data-open="${esc(e.id)}" class="hover:bg-slate-100/70 dark:hover:bg-white/[0.04] cursor-pointer">
                <td class="p-3" onclick="event.stopPropagation()"><input type="checkbox" data-sel="${esc(e.id)}" ${state.selectedIds.has(e.id)?'checked':''} class="accent-indigo-500" /></td>
                <td class="p-3 font-semibold flex items-center gap-2.5"><img src="${esc(e.coverUrl || fallbackSvg(e.title, cat.color))}" onerror="this.src='${fallbackSvg(e.title, cat.color)}'" class="w-8 h-10 object-cover rounded" loading="lazy" /><span>${e.pinned?'📌 ':''}${esc(e.title)}</span></td>
                <td class="p-3 text-xs">${esc(cat.icon)} ${esc(cat.name)}</td>
                <td class="p-3"><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_STYLES[e.status]||''}">${esc(e.status)}</span></td>
                <td class="p-3 text-xs">${renderStars(e.rating)}</td>
                <td class="p-3 text-xs text-slate-500 hidden sm:table-cell">${esc(e.endDate || e.startDate || '')}</td>
              </tr>`;
            }).join('')}
          </tbody></table></div>`;
      } else {
        const gridCls = state.density === 'large' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5';
        area.innerHTML = `<div class="grid ${gridCls}">${items.map((e) => {
          const cat = getCatMeta(e.category);
          const aspectCls = state.density === 'large'
            ? (cat.aspect === 'portrait' ? 'aspect-[2/3]' : 'aspect-[16/10]')
            : 'aspect-[3/4]';
          return `<article data-open="${esc(e.id)}" class="cover-card glass group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col">
            <div class="relative ${aspectCls} w-full overflow-hidden bg-zinc-900">
              <img src="${esc(e.coverUrl || fallbackSvg(e.title, cat.color))}" onerror="this.src='${fallbackSvg(e.title, cat.color)}'" class="cover-img w-full h-full object-cover" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
              <div class="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                <label onclick="event.stopPropagation()" class="p-1 rounded-md bg-black/50 backdrop-blur"><input type="checkbox" data-sel="${esc(e.id)}" ${state.selectedIds.has(e.id)?'checked':''} class="accent-indigo-500" /></label>
                <div class="flex items-center gap-1">
                  ${e.pinned ? '<span class="text-xs bg-black/55 px-1.5 py-0.5 rounded-full">📌</span>' : ''}
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full border backdrop-blur ${STATUS_STYLES[e.status]||''}">${esc(e.status)}</span>
                </div>
              </div>
              <div class="absolute bottom-3 left-3 right-3">
                <span class="text-[10px] font-semibold text-white/80">${esc(cat.icon)} ${esc(cat.name)}</span>
                <h3 class="font-display font-bold text-white ${state.density==='large'?'text-lg':'text-sm'} leading-tight line-clamp-1">${esc(e.title)}</h3>
                <div class="flex items-center justify-between mt-1"><span class="text-xs">${renderStars(e.rating)}</span><span class="text-[10px] text-white/70">${esc(e.endDate || e.startDate || '')}</span></div>
              </div>
            </div>
            ${state.density === 'large' ? `<div class="p-3.5 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400"><p class="truncate">${esc(e.notes || 'Click to open full archive view')}</p><span class="shrink-0 font-semibold text-indigo-400">${e.progress || 0}%</span></div>` : ''}
          </article>`;
        }).join('')}</div>`;
      }

      el.querySelectorAll('[data-fcat]').forEach((b) => b.addEventListener('click', () => { state.filters.category = b.dataset.fcat; renderLibrary(el); }));
      el.querySelectorAll('[data-density]').forEach((b) => b.addEventListener('click', () => { state.density = b.dataset.density; renderLibrary(el); }));
      el.querySelector('#libSearch').addEventListener('input', (ev) => { state.filters.search = ev.target.value; renderLibrary(el); });
      el.querySelector('#libStatus').addEventListener('change', (ev) => { state.filters.status = ev.target.value; renderLibrary(el); });
      el.querySelector('#libSort').addEventListener('change', (ev) => { state.filters.sort = ev.target.value; renderLibrary(el); });
      el.querySelector('#libFavBtn').addEventListener('click', () => { state.filters.favOnly = !state.filters.favOnly; renderLibrary(el); });
      el.querySelector('#pinSavedViewBtn').addEventListener('click', async () => {
        const label = `${state.filters.category}${state.filters.status !== 'All' ? ' • ' + state.filters.status : ''}${state.filters.favOnly ? ' ★' : ''}`;
        const sv = { id: uid('sv'), name: label, filters: { ...state.filters } };
        state.savedViews.push(sv); await VaultDB.put('savedViews', sv);
        renderSidebarNav(); showToast(`Pinned "${label}" to sidebar`);
      });

      el.querySelectorAll('[data-sel]').forEach((cb) => cb.addEventListener('change', () => {
        if (cb.checked) state.selectedIds.add(cb.dataset.sel); else state.selectedIds.delete(cb.dataset.sel);
        renderLibrary(el);
      }));
      el.querySelector('#bulkClearBtn')?.addEventListener('click', () => { state.selectedIds.clear(); renderLibrary(el); });
      el.querySelector('#bulkFavBtn')?.addEventListener('click', async () => {
        for (const id of state.selectedIds) { const item = state.entries.find((x) => x.id === id); if (item) { item.favorite = !item.favorite; await VaultDB.put('entries', item); } }
        state.selectedIds.clear(); renderLibrary(el); showToast('Updated favorites');
      });
      el.querySelector('#bulkCompleteBtn')?.addEventListener('click', async () => {
        for (const id of state.selectedIds) { const item = state.entries.find((x) => x.id === id); if (item) { item.status = 'Completed'; item.progress = 100; item.endDate = todayStr(); await VaultDB.put('entries', item); } }
        state.selectedIds.clear(); renderLibrary(el); showToast('Marked as Completed');
      });
      el.querySelector('#bulkDeleteBtn')?.addEventListener('click', async () => {
        await createSnapshot('Before Bulk Delete');
        for (const id of state.selectedIds) await VaultDB.delete('entries', id);
        state.entries = state.entries.filter((x) => !state.selectedIds.has(x.id));
        state.selectedIds.clear(); renderLibrary(el); showToast('Deleted selected entries (snapshot saved)');
      });
      bindOpenCards(el);
    }

    /* ---------------- 3. TIMELINE ---------------- */
    function renderTimeline(el) {
      const events = [
        ...state.entries.map((e) => ({ date: e.endDate || e.startDate || todayStr(), type: e.status === 'Completed' ? 'Completed' : 'Logged', title: e.title, sub: e.category, id: e.id })),
        ...state.journal.map((j) => ({ date: j.date || todayStr(), type: 'Journal', title: j.title, sub: 'Personal Note', id: null })),
      ].sort((a, b) => b.date.localeCompare(a.date));
      const grouped = {};
      events.forEach((ev) => { const key = ev.date.slice(0, 7); (grouped[key] = grouped[key] || []).push(ev); });
      el.innerHTML = `<div class="space-y-6">${Object.entries(grouped).map(([ym, list]) => `<div class="glass rounded-2xl p-5"><h3 class="font-display font-bold text-sm text-indigo-400 mb-3">${ym}</h3><div class="space-y-3 border-l-2 border-indigo-500/30 pl-4">${list.map((ev) => `<div ${ev.id ? `data-open="${esc(ev.id)}" class="cursor-pointer hover:opacity-80"` : ''}><div class="text-[10px] font-semibold uppercase text-slate-400">${esc(ev.date)} • ${esc(ev.type)}</div><div class="text-sm font-semibold">${esc(ev.title)}</div><div class="text-xs text-slate-500 dark:text-zinc-400">${esc(ev.sub)}</div></div>`).join('')}</div></div>`).join('') || '<p class="text-sm text-slate-500">No timeline events yet.</p>'}</div>`;
      bindOpenCards(el);
    }

    /* ---------------- 4. CALENDAR ---------------- */
    function renderCalendar(el) {
      const y = state.calDate.getFullYear(), m = state.calDate.getMonth();
      const firstDay = new Date(y, m, 1).getDay();
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const monthName = state.calDate.toLocaleString('default', { month: 'long', year: 'numeric' });
      const byDate = {};
      state.entries.forEach((e) => { [e.startDate, e.endDate].filter(Boolean).forEach((d) => { (byDate[d] = byDate[d] || []).push(e); }); });

      el.innerHTML = `<div class="space-y-5"><div class="glass rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4"><button id="calPrev" type="button" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] text-xs font-semibold">← Prev</button><h3 class="font-display font-bold text-base">${monthName}</h3><button id="calNext" type="button" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] text-xs font-semibold">Next →</button></div>
        <div class="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-slate-400 mb-2">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => `<div>${d}</div>`).join('')}</div>
        <div class="grid grid-cols-7 gap-1.5">${Array(firstDay).fill('<div></div>').join('')}${Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1; const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`; const list = byDate[key] || [];
          return `<button type="button" data-calday="${key}" class="h-14 rounded-xl p-1.5 text-left border transition ${list.length ? 'bg-indigo-500/15 border-indigo-500/40' : 'bg-slate-50 dark:bg-white/[0.03] border-transparent hover:border-white/10'}"><div class="text-xs font-bold">${day}</div>${list.length ? `<div class="text-[10px] text-emerald-400 font-semibold">${list.length} item${list.length>1?'s':''}</div>` : ''}</button>`;
        }).join('')}</div></div><div id="calDetail" class="glass rounded-2xl p-5 hidden"></div></div>`;
      el.querySelector('#calPrev').addEventListener('click', () => { state.calDate.setMonth(m - 1); renderCalendar(el); });
      el.querySelector('#calNext').addEventListener('click', () => { state.calDate.setMonth(m + 1); renderCalendar(el); });
      el.querySelectorAll('[data-calday]').forEach((b) => b.addEventListener('click', () => {
        const list = byDate[b.dataset.calday] || []; const box = el.querySelector('#calDetail'); box.classList.remove('hidden');
        box.innerHTML = `<h4 class="font-bold text-sm mb-2">${b.dataset.calday}</h4>` + (list.length ? list.map((e) => `<div data-open="${esc(e.id)}" class="py-1.5 text-sm cursor-pointer hover:text-indigo-400">${esc(e.title)} (${esc(e.category)})</div>`).join('') : '<p class="text-xs text-slate-500">No activity on this date.</p>');
        bindOpenCards(box);
      }));
    }

    /* ---------------- 5. GOALS ---------------- */
    function renderGoals(el) {
      el.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="glass rounded-2xl p-5 lg:col-span-4 h-fit"><h3 class="font-display font-bold text-sm mb-3">Create Goal / Challenge</h3>
          <form id="goalForm" class="space-y-3">
            <input id="gTitle" required placeholder="e.g., Complete 5 Books" class="w-full px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" />
            <select id="gCat" class="w-full px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10"><option value="All">All Categories</option>${getAllCategories().map((c) => `<option value="${esc(c.id)}">${esc(c.icon)} ${esc(c.name)}</option>`).join('')}</select>
            <div class="grid grid-cols-2 gap-2"><input id="gTarget" type="number" min="1" value="5" required class="px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" /><input id="gDeadline" type="date" class="px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" /></div>
            <button type="submit" class="w-full py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500">Add Goal</button>
          </form></div>
        <div class="lg:col-span-8 space-y-3">${state.goals.map((g) => {
          const current = state.entries.filter((e) => e.status === 'Completed' && (g.category === 'All' || e.category === g.category)).length;
          const pct = Math.min(100, Math.round((current / (g.target || 1)) * 100));
          return `<div class="glass rounded-2xl p-4 space-y-2"><div class="flex items-center justify-between"><div><h4 class="font-bold text-sm">${esc(g.title)}</h4><p class="text-[11px] text-slate-500">${esc(g.category)} ${g.deadline ? `• Due ${g.deadline}` : ''}</p></div><button data-delgoal="${esc(g.id)}" class="text-xs text-rose-400">Delete</button></div><div class="w-full h-2.5 rounded-full bg-slate-200 dark:bg-white/[0.08] overflow-hidden"><div class="h-full bg-emerald-400 rounded-full" style="width:${pct}%"></div></div><div class="text-xs font-semibold text-emerald-400">${current} / ${g.target} completed (${pct}%)</div></div>`;
        }).join('') || '<div class="glass rounded-2xl p-10 text-center text-xs text-slate-500">No goals created yet.</div>'}</div></div>`;
      el.querySelector('#goalForm').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const g = { id: uid('goal'), title: el.querySelector('#gTitle').value.trim(), category: el.querySelector('#gCat').value, target: Number(el.querySelector('#gTarget').value) || 1, deadline: el.querySelector('#gDeadline').value };
        state.goals.push(g); await VaultDB.put('goals', g); renderGoals(el); showToast('Goal created!');
      });
      el.querySelectorAll('[data-delgoal]').forEach((b) => b.addEventListener('click', async () => { await VaultDB.delete('goals', b.dataset.delgoal); state.goals = state.goals.filter((g) => g.id !== b.dataset.delgoal); renderGoals(el); }));
    }

    /* ---------------- 6. ACHIEVEMENTS ---------------- */
    function renderAchievements(el) {
      const completed = state.entries.filter((e) => e.status === 'Completed').length;
      const fiveStars = state.entries.filter((e) => Number(e.rating) === 5).length;
      const uniqueCats = new Set(state.entries.map((e) => e.category)).size;
      const badges = [
        { name: 'First Entry', desc: 'Log your first archive item.', ok: state.entries.length >= 1, icon: '🌱' },
        { name: 'First Completion', desc: 'Mark any entry as Completed.', ok: completed >= 1, icon: '✅' },
        { name: 'Collector', desc: 'Reach 10+ total entries.', ok: state.entries.length >= 10, icon: '🗂️' },
        { name: 'Explorer', desc: 'Track items across 4+ categories.', ok: uniqueCats >= 4, icon: '🧭' },
        { name: 'Five-Star Taste', desc: 'Award 5 stars to 3+ entries.', ok: fiveStars >= 3, icon: '⭐' },
        { name: 'Journal Keeper', desc: 'Write your first journal note.', ok: state.journal.length >= 1, icon: '📓' },
        { name: 'Goal Setter', desc: 'Create a personal goal.', ok: state.goals.length >= 1, icon: '🎯' },
        { name: 'Smart Curator', desc: 'Pin a Saved View shelf.', ok: state.savedViews.length >= 1, icon: '🔖' },
      ];
      el.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${badges.map((b) => `<div class="glass rounded-2xl p-5 flex flex-col gap-2 ${b.ok ? 'border-emerald-500/40' : 'opacity-55 grayscale'}"><div class="text-3xl">${b.icon}</div><h4 class="font-display font-bold text-sm">${b.name}</h4><p class="text-xs text-slate-500 dark:text-zinc-400">${b.desc}</p><span class="mt-auto text-[10px] font-bold uppercase ${b.ok ? 'text-emerald-400' : 'text-slate-400'}">${b.ok ? 'Unlocked' : 'Locked'}</span></div>`).join('')}</div>`;
    }

    /* ---------------- 7. PERSONAL WRAPPED ---------------- */
    function renderWrapped(el) {
      const total = state.entries.length;
      const completed = state.entries.filter((e) => e.status === 'Completed').length;
      const catCounts = {}; state.entries.forEach((e) => { catCounts[e.category] = (catCounts[e.category] || 0) + 1; });
      const topCat = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';
      const topEntry = [...state.entries].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];

      el.innerHTML = `<div class="max-w-2xl mx-auto space-y-5"><div class="rounded-3xl p-8 text-white bg-gradient-to-br from-indigo-600 via-violet-700 to-emerald-600 shadow-2xl space-y-5"><div class="text-xs font-bold uppercase tracking-widest opacity-80">VaultLog Wrapped • ${new Date().getFullYear()}</div><h3 class="font-display text-3xl sm:text-4xl font-extrabold leading-tight">Your Life Archive Recap</h3><div class="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2"><div class="bg-white/15 rounded-2xl p-4"><div class="text-xs opacity-80">Total Logged</div><div class="text-3xl font-black">${total}</div></div><div class="bg-white/15 rounded-2xl p-4"><div class="text-xs opacity-80">Completed</div><div class="text-3xl font-black">${completed}</div></div><div class="bg-white/15 rounded-2xl p-4 col-span-2 sm:col-span-1"><div class="text-xs opacity-80">Top Category</div><div class="text-lg font-bold truncate">${esc(topCat)}</div></div></div>${topEntry ? `<div class="bg-black/25 rounded-2xl p-4 flex items-center gap-3"><span class="text-2xl">🏆</span><div><div class="text-[11px] uppercase opacity-75">Highest Rated</div><div class="font-bold">${esc(topEntry.title)} (${topEntry.rating}★)</div></div></div>` : ''}</div><div class="text-center"><button id="downloadWrappedPng" type="button" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg"><i data-lucide="download" class="w-4 h-4"></i> Download Summary Card (PNG)</button></div></div>`;
      el.querySelector('#downloadWrappedPng').addEventListener('click', () => {
        const c = document.createElement('canvas'); c.width = 1080; c.height = 1080; const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, '#4f46e5'); g.addColorStop(0.55, '#6d28d9'); g.addColorStop(1, '#059669');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1080); ctx.fillStyle = '#fff';
        ctx.font = 'bold 42px sans-serif'; ctx.fillText(`VaultLog 3.0 Wrapped • ${new Date().getFullYear()}`, 80, 140);
        ctx.font = 'bold 110px sans-serif'; ctx.fillText(`${total} Entries`, 80, 340);
        ctx.font = 'bold 72px sans-serif'; ctx.fillText(`${completed} Completed`, 80, 460);
        ctx.font = '50px sans-serif'; ctx.fillText(`Top Category: ${topCat}`, 80, 580);
        if (topEntry) ctx.fillText(`Favorite: ${topEntry.title}`, 80, 680);
        const a = document.createElement('a'); a.download = 'vaultlog-3-wrapped.png'; a.href = c.toDataURL('image/png'); a.click();
        showToast('Downloaded Wrapped PNG!');
      });
    }

    /* ---------------- 8. JOURNAL ---------------- */
    function renderJournal(el) {
      el.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="glass rounded-2xl p-5 lg:col-span-5 h-fit"><h3 class="font-display font-bold text-sm mb-3">New Journal Note</h3>
          <form id="jForm" class="space-y-3">
            <input id="jTitle" required placeholder="Note title" class="w-full px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" />
            <input id="jDate" type="date" value="${todayStr()}" class="w-full px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" />
            <select id="jLink" class="w-full px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10"><option value="">Link to library entry (optional)</option>${state.entries.map((e)=>`<option value="${esc(e.id)}">${esc(e.title)}</option>`).join('')}</select>
            <textarea id="jBody" rows="5" required placeholder="Supports **bold**, *italic*, - bullets, and [links](https://...)" class="w-full px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10"></textarea>
            <button type="submit" class="w-full py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500">Save Note</button>
          </form></div>
        <div class="lg:col-span-7 space-y-3">${state.journal.map((j) => {
          const linked = j.linkedEntryId ? state.entries.find((e) => e.id === j.linkedEntryId) : null;
          return `<div class="glass rounded-2xl p-5 space-y-2"><div class="flex items-center justify-between"><div><h4 class="font-bold text-sm">${esc(j.title)}</h4><span class="text-[11px] text-slate-500">${esc(j.date)}</span></div><button data-delj="${esc(j.id)}" class="text-xs text-rose-400">Delete</button></div>${linked ? `<button type="button" data-open="${esc(linked.id)}" class="text-[11px] text-indigo-400 hover:underline">🔗 Linked: ${esc(linked.title)}</button>` : ''}<div class="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${renderMarkdownLite(j.body)}</div></div>`;
        }).join('') || '<div class="glass rounded-2xl p-10 text-center text-xs text-slate-500">No journal notes yet.</div>'}</div></div>`;
      el.querySelector('#jForm').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const j = { id: uid('jr'), title: el.querySelector('#jTitle').value.trim(), date: el.querySelector('#jDate').value || todayStr(), linkedEntryId: el.querySelector('#jLink').value, body: el.querySelector('#jBody').value.trim() };
        state.journal.unshift(j); await VaultDB.put('journal', j); renderJournal(el); showToast('Journal note saved!');
      });
      el.querySelectorAll('[data-delj]').forEach((b) => b.addEventListener('click', async () => { await VaultDB.delete('journal', b.dataset.delj); state.journal = state.journal.filter((x) => x.id !== b.dataset.delj); renderJournal(el); }));
      bindOpenCards(el);
    }

    /* ---------------- 9. COLLECTIONS ---------------- */
    function renderCollections(el) {
      el.innerHTML = `<div class="space-y-5"><div class="glass rounded-2xl p-5"><form id="colForm" class="flex flex-wrap gap-2"><input id="colName" required placeholder="New collection name" class="flex-1 min-w-[200px] px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" /><input id="colDesc" placeholder="Short description" class="flex-1 min-w-[200px] px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" /><button type="submit" class="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600">Create</button></form></div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${state.collections.map((c) => `<div class="glass rounded-2xl p-5 space-y-2"><div class="flex items-center justify-between"><h4 class="font-bold text-sm">${esc(c.name)}</h4><button data-delcol="${esc(c.id)}" class="text-xs text-rose-400">Delete</button></div><p class="text-xs text-slate-500">${esc(c.description || 'Custom collection')}</p></div>`).join('') || '<p class="text-xs text-slate-500 col-span-full text-center py-6">No custom collections yet.</p>'}</div></div>`;
      el.querySelector('#colForm').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const col = { id: uid('col'), name: el.querySelector('#colName').value.trim(), description: el.querySelector('#colDesc').value.trim(), entryIds: [] };
        state.collections.push(col); await VaultDB.put('collections', col); renderCollections(el); showToast('Collection created!');
      });
      el.querySelectorAll('[data-delcol]').forEach((b) => b.addEventListener('click', async () => { await VaultDB.delete('collections', b.dataset.delcol); state.collections = state.collections.filter((x) => x.id !== b.dataset.delcol); renderCollections(el); }));
    }

    /* ---------------- 10. MEMORY LANE ---------------- */
    function renderMemoryLane(el) {
      const oldFavs = [...state.entries].filter((e) => e.favorite || e.status === 'Completed').sort((a, b) => (a.startDate || '').localeCompare(b.startDate || '')).slice(0, 6);
      el.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${oldFavs.map((e) => {
        const cat = getCatMeta(e.category);
        return `<div data-open="${esc(e.id)}" class="cover-card glass rounded-2xl overflow-hidden cursor-pointer"><div class="h-44 relative"><img src="${esc(e.coverUrl || fallbackSvg(e.title, cat.color))}" onerror="this.src='${fallbackSvg(e.title, cat.color)}'" class="cover-img w-full h-full object-cover" loading="lazy" /><div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div><div class="absolute bottom-3 left-3 text-white font-bold">${esc(e.title)}</div></div><div class="p-4 text-xs text-slate-500 dark:text-zinc-400">${esc(e.startDate || '')} — ${esc(e.notes || 'A favorite from your archive.')}</div></div>`;
      }).join('') || '<p class="text-xs text-slate-500">Add completed or favorite entries to revisit them here.</p>'}</div>`;
      bindOpenCards(el);
    }

    /* ---------------- 11. RANDOM DISCOVERY ---------------- */
    function renderRandomDiscovery(el, pick = null) {
      const item = pick || state.entries[Math.floor(Math.random() * state.entries.length)];
      el.innerHTML = `<div class="max-w-xl mx-auto space-y-5 text-center"><div class="flex flex-wrap justify-center gap-2"><button data-roll="all" class="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white">Random Entry</button><button data-roll="wishlist" class="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">Random Wishlist</button><button data-roll="unfinished" class="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">Random Unfinished</button></div>
        ${item ? `<div data-open="${esc(item.id)}" class="cover-card glass rounded-3xl overflow-hidden cursor-pointer text-left"><div class="h-64 relative"><img src="${esc(item.coverUrl || fallbackSvg(item.title))}" class="cover-img w-full h-full object-cover" /><div class="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div><div class="absolute bottom-4 left-5 right-5"><div class="text-xs text-indigo-300 font-semibold">${esc(item.category)}</div><h3 class="font-display text-2xl font-bold text-white">${esc(item.title)}</h3><div class="text-sm mt-1">${renderStars(item.rating)}</div></div></div><div class="p-5 text-sm text-slate-500 dark:text-zinc-300">${esc(item.notes || 'Click to open full details.')}</div></div>` : '<p class="text-sm text-slate-500">No entries available.</p>'}</div>`;
      el.querySelectorAll('[data-roll]').forEach((b) => b.addEventListener('click', () => {
        const pool = b.dataset.roll === 'wishlist' ? state.entries.filter((e) => e.status === 'Wishlist') : b.dataset.roll === 'unfinished' ? state.entries.filter((e) => e.status === 'In Progress') : state.entries;
        renderRandomDiscovery(el, pool[Math.floor(Math.random() * pool.length)]);
      }));
      bindOpenCards(el);
    }

    /* ---------------- 12. RECOMMENDATIONS ---------------- */
    function renderRecommendations(el) {
      const catScores = {}; state.entries.forEach((e) => { if (e.rating >= 4) catScores[e.category] = (catScores[e.category] || 0) + 1; });
      const topCat = Object.entries(catScores).sort((a, b) => b[1] - a[1])[0]?.[0];
      const picks = state.entries.filter((e) => (e.status === 'Wishlist' || e.status === 'In Progress') && (!topCat || e.category === topCat));
      el.innerHTML = `<div class="space-y-4"><div class="glass rounded-2xl p-4 text-xs text-slate-500 dark:text-zinc-300"><strong>Why these picks?</strong> Based on your highest-rated category (<strong>${esc(topCat || 'All')}</strong>), these are your unfinished or wishlist items worth exploring next.</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${picks.map((e) => `<div data-open="${esc(e.id)}" class="glass rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:border-indigo-500/40"><img src="${esc(e.coverUrl || fallbackSvg(e.title))}" class="w-14 h-16 object-cover rounded-lg" /><div><div class="font-bold text-sm">${esc(e.title)}</div><div class="text-xs text-slate-500">${esc(e.category)} • ${esc(e.status)}</div></div></div>`).join('') || '<p class="text-xs text-slate-500">Add more wishlist items to see tailored picks here.</p>'}</div></div>`;
      bindOpenCards(el);
    }

    /* ---------------- 13. HARDENED PRIVATE VAULT ---------------- */
    function renderVault(el) {
      if (!state.vaultPassphrase) {
        el.innerHTML = `<div class="max-w-md mx-auto glass rounded-2xl p-6 space-y-4 text-center">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><i data-lucide="shield-lock" class="w-6 h-6"></i></div>
          <h3 class="font-display font-bold text-lg">Hardened Private Vault</h3>
          <p class="text-xs text-slate-500 dark:text-zinc-400">Encrypted client-side with <strong>PBKDF2 (100,000 SHA-256)</strong> + <strong>AES-GCM 256-bit</strong>. Auto-locks on inactivity, navigation, and <strong>tab-blur panic-lock</strong>. Forgotten passphrases cannot be recovered.</p>
          <input id="vaultPassInput" type="password" placeholder="Enter passphrase to unlock" class="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" />
          <button id="unlockVaultBtn" type="button" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500">Unlock Vault</button>
        </div>`;
        el.querySelector('#unlockVaultBtn').addEventListener('click', () => {
          const p = el.querySelector('#vaultPassInput').value;
          if (p.length < 4) { showToast('Passphrase must be at least 4 characters', 'error'); return; }
          state.vaultPassphrase = p; VaultCrypto.sessionKey = true; VaultCrypto.touch(); renderVault(el);
        });
        return;
      }

      el.innerHTML = `<div class="max-w-2xl mx-auto space-y-4">
        <div class="glass rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-semibold text-emerald-400">🔓 Unlocked • Panic-lock active on tab hide</span>
          <div class="flex gap-2">
            <button id="exportVaultBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/20 text-indigo-300">Export Encrypted</button>
            <button id="lockVaultBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/20 text-rose-300">Lock Now</button>
          </div>
        </div>
        <div class="glass rounded-2xl p-5 space-y-3">
          <textarea id="vaultSecretInput" rows="3" placeholder="Write a private encrypted note..." class="w-full px-3 py-2 rounded-xl text-sm bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10"></textarea>
          <button id="saveSecretBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500">Encrypt &amp; Save</button>
        </div>
        <div id="vaultNotesList" class="space-y-3"></div></div>`;

      el.querySelector('#lockVaultBtn').addEventListener('click', () => { VaultCrypto.lock(); renderVault(el); });
      el.querySelector('#exportVaultBtn').addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ encryptedVault: state.vaultItems }, null, 2)], { type: 'application/json' }));
        a.download = `vaultlog-encrypted-vault-${todayStr()}.json`; a.click();
        showToast('Exported ciphertext vault file');
      });
      el.querySelector('#saveSecretBtn').addEventListener('click', async () => {
        const txt = el.querySelector('#vaultSecretInput').value.trim(); if (!txt) return;
        const enc = await VaultCrypto.encrypt(txt, state.vaultPassphrase);
        const rec = { id: uid('v'), createdAt: todayStr(), ...enc };
        state.vaultItems.unshift(rec); await VaultDB.put('vault', rec);
        showToast('Encrypted & saved to IndexedDB'); renderVault(el);
      });

      const listEl = el.querySelector('#vaultNotesList');
      Promise.all(state.vaultItems.map(async (item) => {
        try {
          const dec = await VaultCrypto.decrypt(item, state.vaultPassphrase);
          return `<div class="glass rounded-xl p-4 flex justify-between gap-2"><div><div class="text-[10px] text-slate-400">${esc(item.createdAt)}</div><div class="text-sm mt-1">${esc(dec)}</div></div><button data-delv="${esc(item.id)}" class="text-xs text-rose-400">Delete</button></div>`;
        } catch {
          return `<div class="glass rounded-xl p-4 text-xs text-amber-400">Encrypted with a different passphrase (${esc(item.createdAt)})</div>`;
        }
      })).then((htmls) => {
        listEl.innerHTML = htmls.join('') || '<p class="text-xs text-slate-500 text-center">No encrypted notes stored.</p>';
        listEl.querySelectorAll('[data-delv]').forEach((b) => b.addEventListener('click', async () => {
          await VaultDB.delete('vault', b.dataset.delv); state.vaultItems = state.vaultItems.filter((x) => x.id !== b.dataset.delv); renderVault(el);
        }));
      });
    }

    /* ---------------- 14. DATA MANAGEMENT, SNAPSHOTS, DUPLICATES & STORAGE ---------------- */
    function renderDataManagement(el) {
      const approxBytes = new Blob([JSON.stringify(state.entries)]).size;
      const kb = (approxBytes / 1024).toFixed(1);

      // Duplicate detection by normalized title
      const groups = {};
      state.entries.forEach((e) => { const k = normTitle(e.title); if (k) (groups[k] = groups[k] || []).push(e); });
      const duplicates = Object.values(groups).filter((arr) => arr.length > 1);

      el.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- Backups & Exports -->
          <div class="glass rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between"><h3 class="font-display font-bold text-base">Backup &amp; Portability</h3><span class="text-xs text-emerald-400 font-semibold">${kb} KB used</span></div>
            <div class="flex flex-wrap gap-2">
              <button id="expJsonBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white">Export JSON</button>
              <button id="expCsvBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white">Export CSV</button>
              <button id="expMdBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-semibold bg-violet-600 text-white">Export Markdown</button>
              <button id="printBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-white/10">Print View</button>
              <label class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-white/10 cursor-pointer">Import JSON<input id="impJsonInput" type="file" accept="application/json" class="hidden" /></label>
            </div>
            <div class="pt-3 border-t border-slate-200 dark:border-white/[0.08] flex gap-2">
              <button id="takeSnapBtn" type="button" class="px-3 py-2 rounded-xl text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">Save Snapshot Now</button>
              <button id="clearSampleBtn" type="button" class="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">Clear All Entries</button>
            </div>
          </div>

          <!-- Custom Categories -->
          <div class="glass rounded-2xl p-5 space-y-4">
            <h3 class="font-display font-bold text-base">Custom Categories</h3>
            <form id="customCatForm" class="flex gap-2">
              <input id="ccIcon" value="🎸" maxlength="3" class="w-12 text-center px-2 py-2 rounded-xl text-sm bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" />
              <input id="ccName" required placeholder="Category name (e.g., Music)" class="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10" />
              <button type="submit" class="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white">Add</button>
            </form>
            <div class="flex flex-wrap gap-2">${state.customCategories.map((c) => `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-slate-100 dark:bg-white/[0.08]">${esc(c.icon)} ${esc(c.name)} <button data-delcc="${esc(c.id)}" class="text-rose-400">×</button></span>`).join('') || '<span class="text-xs text-slate-500">No custom categories yet.</span>'}</div>
          </div>

          <!-- Rolling Snapshots -->
          <div class="glass rounded-2xl p-5 space-y-3">
            <h3 class="font-display font-bold text-base">Rolling Snapshots (Last 5)</h3>
            <div class="space-y-2">${state.snapshots.map((s) => `
              <div class="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.04]">
                <div><div class="font-semibold">${esc(s.reason)}</div><div class="text-[10px] text-slate-400">${esc(s.createdAt.slice(0,16).replace('T',' '))} • ${s.entryCount} entries</div></div>
                <button data-restoresnap="${esc(s.id)}" class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold">Restore</button>
              </div>`).join('') || '<p class="text-xs text-slate-500">No snapshots yet. Automatic snapshots are saved before destructive actions.</p>'}</div>
          </div>

          <!-- Duplicate & Merge Assistant -->
          <div class="glass rounded-2xl p-5 space-y-3">
            <h3 class="font-display font-bold text-base">Duplicate &amp; Merge Assistant</h3>
            <div class="space-y-2">${duplicates.map((group) => `
              <div class="flex items-center justify-between text-xs p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30">
                <div><div class="font-bold">${esc(group[0].title)}</div><div class="text-[10px] text-amber-300">${group.length} matching entries found</div></div>
                <button data-merge="${esc(normTitle(group[0].title))}" class="px-2.5 py-1 rounded-lg bg-amber-500 text-black font-bold">Merge</button>
              </div>`).join('') || '<p class="text-xs text-emerald-400">✓ No duplicate titles detected.</p>'}</div>
          </div>
        </div>`;

      el.querySelector('#expJsonBtn').addEventListener('click', exportAllJson);
      el.querySelector('#expCsvBtn').addEventListener('click', exportCsv);
      el.querySelector('#expMdBtn').addEventListener('click', exportMarkdown);
      el.querySelector('#printBtn').addEventListener('click', () => window.print());
      el.querySelector('#impJsonInput').addEventListener('change', importJsonFile);
      el.querySelector('#takeSnapBtn').addEventListener('click', async () => { await createSnapshot('Manual Snapshot'); renderDataManagement(el); showToast('Snapshot saved'); });
      el.querySelector('#clearSampleBtn').addEventListener('click', async () => { await createSnapshot('Before Clear All'); await VaultDB.clear('entries'); state.entries = []; renderView(); showToast('Cleared entries (snapshot saved)'); });
      el.querySelector('#customCatForm').addEventListener('submit', async (ev) => {
        ev.preventDefault(); const name = el.querySelector('#ccName').value.trim(); if (!name) return;
        const c = { id: name, name, icon: el.querySelector('#ccIcon').value.trim() || '✨', color: '#8b5cf6', aspect: 'landscape' };
        state.customCategories.push(c); await VaultDB.put('customCategories', c); renderDataManagement(el); showToast(`Added ${name}`);
      });
      el.querySelectorAll('[data-delcc]').forEach((b) => b.addEventListener('click', async () => { await VaultDB.delete('customCategories', b.dataset.delcc); state.customCategories = state.customCategories.filter((x) => x.id !== b.dataset.delcc); renderDataManagement(el); }));
      el.querySelectorAll('[data-restoresnap]').forEach((b) => b.addEventListener('click', async () => {
        const snap = state.snapshots.find((s) => s.id === b.dataset.restoresnap); if (!snap) return;
        await VaultDB.clear('entries');
        state.entries = JSON.parse(JSON.stringify(snap.entries));
        for (const e of state.entries) await VaultDB.put('entries', e);
        renderView(); showToast('Restored snapshot!');
      }));
      el.querySelectorAll('[data-merge]').forEach((b) => b.addEventListener('click', async () => {
        const k = b.dataset.merge;
        const group = state.entries.filter((e) => normTitle(e.title) === k);
        if (group.length < 2) return;
        await createSnapshot('Before Merge');
        const primary = { ...group[0] };
        const mergedTags = new Set(primary.tags || []);
        const notesArr = [primary.notes].filter(Boolean);
        for (let i = 1; i < group.length; i++) {
          primary.rating = Math.max(primary.rating || 0, group[i].rating || 0);
          (group[i].tags || []).forEach((t) => mergedTags.add(t));
          if (group[i].notes && group[i].notes !== primary.notes) notesArr.push(group[i].notes);
          await VaultDB.delete('entries', group[i].id);
        }
        primary.tags = Array.from(mergedTags);
        primary.notes = notesArr.join('\n\n---\n\n');
        await VaultDB.put('entries', primary);
        const dropIds = new Set(group.slice(1).map((x) => x.id));
        state.entries = state.entries.filter((e) => !dropIds.has(e.id)).map((e) => e.id === primary.id ? primary : e);
        renderDataManagement(el); showToast(`Merged ${group.length} entries into "${primary.title}"`);
      }));
    }

    function exportAllJson() {
      const payload = { version: '3.0', exportedAt: new Date().toISOString(), entries: state.entries, customCategories: state.customCategories, collections: state.collections, goals: state.goals, journal: state.journal, savedViews: state.savedViews };
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })); a.download = `vaultlog-3-backup-${todayStr()}.json`; a.click();
      showToast('Exported JSON backup');
    }

    function exportCsv() {
      const rows = [['Title','Category','Status','Rating','StartDate','EndDate','Tags']];
      state.entries.forEach((e) => rows.push([e.title, e.category, e.status, e.rating, e.startDate, e.endDate, (e.tags||[]).join('|')].map((v) => `"${String(v||'').replace(/"/g,'""')}"`)));
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' })); a.download = `vaultlog-3-${todayStr()}.csv`; a.click();
      showToast('Exported CSV');
    }

    function exportMarkdown() {
      const md = `# VaultLog 3.0 Archive (${todayStr()})\n\n` + state.entries.map((e) =>
        `## ${e.title}\n- **Category:** ${e.category}\n- **Status:** ${e.status}\n- **Rating:** ${'★'.repeat(e.rating||0)}\n- **Date:** ${e.startDate || ''}\n- **Tags:** ${(e.tags||[]).join(', ')}\n\n${e.notes || ''}\n`
      ).join('\n---\n\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown' })); a.download = `vaultlog-3-archive-${todayStr()}.md`; a.click();
      showToast('Exported Markdown archive');
    }

    function importJsonFile(ev) {
      const file = ev.target.files?.[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const data = JSON.parse(reader.result);
          if (!Array.isArray(data.entries)) throw new Error('Invalid JSON');
          await createSnapshot('Before JSON Import');
          for (const item of data.entries) { if (!state.entries.some((x) => x.id === item.id)) { state.entries.push(item); await VaultDB.put('entries', item); } }
          renderView(); showToast('Imported JSON successfully (snapshot saved)');
        } catch { showToast('Invalid JSON file', 'error'); }
      };
      reader.readAsText(file);
    }
