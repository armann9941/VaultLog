/*************************************************************************
     * 7. NAVIGATION & SAVED VIEWS
     *************************************************************************/
    const NAV_ITEMS = [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', subtitle: 'Analytics, charts, heatmap & highlights' },
      { id: 'library', label: 'Library', icon: 'library', subtitle: 'Large cover visual gallery & bulk tools' },
      { id: 'timeline', label: 'Timeline', icon: 'clock', subtitle: 'Chronological archive grouped by month' },
      { id: 'calendar', label: 'Calendar', icon: 'calendar', subtitle: 'Monthly activity calendar & clickable dates' },
      { id: 'goals', label: 'Goals', icon: 'target', subtitle: 'Challenges with automatic progress tracking' },
      { id: 'achievements', label: 'Achievements', icon: 'award', subtitle: 'Badges earned from real archive data' },
      { id: 'wrapped', label: 'Personal Wrapped', icon: 'sparkles', subtitle: 'Yearly recap & PNG summary export' },
      { id: 'journal', label: 'Journal', icon: 'book-text', subtitle: 'Markdown-lite notes linked to entries' },
      { id: 'collections', label: 'Collections', icon: 'folder-heart', subtitle: 'Curated shelves & themed lists' },
      { id: 'memory', label: 'Memory Lane', icon: 'history', subtitle: 'Rediscover past favorites & completed gems' },
      { id: 'discover', label: 'Random Discovery', icon: 'shuffle', subtitle: 'Roll something unfinished or wishlist' },
      { id: 'recommendations', label: 'For You', icon: 'compass', subtitle: 'Explainable picks based on your ratings' },
      { id: 'vault', label: 'Private Vault', icon: 'shield-lock', subtitle: 'AES-GCM encrypted notes + panic-lock' },
      { id: 'data', label: 'Data & Categories', icon: 'database', subtitle: 'Snapshots, duplicates, backup & storage' },
    ];

    function renderSidebarNav() {
      const nav = document.getElementById('sidebarNav');
      let html = NAV_ITEMS.map((item) => {
        const active = state.view === item.id;
        return `
          <button type="button" data-nav="${item.id}" class="w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium transition ${
            active
              ? 'bg-indigo-600/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white border border-transparent'
          }">
            <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
            <span class="truncate">${item.label}</span>
          </button>`;
      }).join('');

      if (state.savedViews.length) {
        html += `<div class="pt-4 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Saved Views</div>`;
        html += state.savedViews.map((sv) => `
          <div class="group flex items-center gap-1">
            <button type="button" data-sview="${esc(sv.id)}" class="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] truncate">
              <span>🔖</span><span class="truncate">${esc(sv.name)}</span>
            </button>
            <button type="button" data-delsview="${esc(sv.id)}" class="opacity-0 group-hover:opacity-100 px-1.5 text-rose-400 text-xs">×</button>
          </div>
        `).join('');
      }

      nav.innerHTML = html;
      nav.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.nav)));
      nav.querySelectorAll('[data-sview]').forEach((b) => b.addEventListener('click', () => {
        const sv = state.savedViews.find((x) => x.id === b.dataset.sview);
        if (sv) { state.filters = { ...sv.filters }; navigate('library'); showToast(`Loaded "${sv.name}"`, 'info'); }
      }));
      nav.querySelectorAll('[data-delsview]').forEach((b) => b.addEventListener('click', async () => {
        await VaultDB.delete('savedViews', b.dataset.delsview);
        state.savedViews = state.savedViews.filter((x) => x.id !== b.dataset.delsview);
        renderSidebarNav();
      }));
      lucide.createIcons();
    }

    function navigate(viewId) {
      if (state.view === 'vault' && viewId !== 'vault') VaultCrypto.lock();
      state.view = viewId;
      const meta = NAV_ITEMS.find((n) => n.id === viewId) || NAV_ITEMS[0];
      document.getElementById('pageTitle').textContent = meta.label;
      document.getElementById('pageSubtitle').textContent = meta.subtitle;
      closeMobileSidebar();
      renderSidebarNav();
      renderView();
    }
