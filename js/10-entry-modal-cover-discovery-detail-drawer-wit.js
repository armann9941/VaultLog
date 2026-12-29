/*************************************************************************
     * 10. ENTRY MODAL, COVER DISCOVERY & DETAIL DRAWER (WITH RELATED LINKS)
     *************************************************************************/
    const entryModal = document.getElementById('entryModal');
    const detailDrawer = document.getElementById('detailDrawer');

    function populateModalCategories() {
      document.getElementById('fCategory').innerHTML = getAllCategories().map((c) => `<option value="${esc(c.id)}">${esc(c.icon)} ${esc(c.name)}</option>`).join('');
    }
    function setStarPicker(val) {
      document.getElementById('fRating').value = val;
      const p = document.getElementById('fStarPicker');
      p.innerHTML = [1,2,3,4,5].map((n) => `<button type="button" data-st="${n}" class="text-lg leading-none ${n<=val?'text-amber-400':'text-slate-300 dark:text-zinc-700'}">★</button>`).join('');
      p.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => setStarPicker(Number(b.dataset.st))));
    }
    function setCoverPreview(url) {
      const img = document.getElementById('fCoverPreview'), ph = document.getElementById('fCoverPlaceholder'), rm = document.getElementById('removeCoverBtn');
      if (url) { img.src = url; img.classList.remove('hidden'); ph.classList.add('hidden'); rm.classList.remove('hidden'); }
      else { img.src = ''; img.classList.add('hidden'); ph.classList.remove('hidden'); rm.classList.add('hidden'); }
    }
    function openAddModal() {
      document.getElementById('entryForm').reset(); populateModalCategories();
      document.getElementById('fId').value = ''; document.getElementById('entryModalTitle').textContent = 'Add Entry';
      document.getElementById('fStartDate').value = todayStr(); document.getElementById('coverDiscoveryPanel').classList.add('hidden');
      setStarPicker(5); setCoverPreview(''); entryModal.classList.remove('hidden'); entryModal.classList.add('flex');
    }
    function openEditModal(id) {
      const e = state.entries.find((x) => x.id === id); if (!e) return;
      closeDrawer(); populateModalCategories();
      document.getElementById('entryModalTitle').textContent = 'Edit Entry'; document.getElementById('fId').value = e.id;
      document.getElementById('fTitle').value = e.title; document.getElementById('fCategory').value = e.category;
      document.getElementById('fStatus').value = e.status; document.getElementById('fStartDate').value = e.startDate || '';
      document.getElementById('fEndDate').value = e.endDate || ''; document.getElementById('fProgress').value = e.progress || 0;
      document.getElementById('fTags').value = (e.tags || []).join(', '); document.getElementById('fNotes').value = e.notes || '';
      document.getElementById('fFavorite').checked = Boolean(e.favorite); document.getElementById('fPinned').checked = Boolean(e.pinned);
      document.getElementById('fCoverUrl').value = e.coverUrl || ''; document.getElementById('fCoverAttribution').value = e.coverAttribution || '';
      setStarPicker(e.rating || 5); setCoverPreview(e.coverUrl || ''); entryModal.classList.remove('hidden'); entryModal.classList.add('flex');
    }
    function closeEntryModal() { entryModal.classList.add('hidden'); entryModal.classList.remove('flex'); }

    function openDrawer(id) {
      const e = state.entries.find((x) => x.id === id); if (!e) return;
      const cat = getCatMeta(e.category);
      const relatedIds = Array.isArray(e.relatedIds) ? e.relatedIds : [];
      const relatedEntries = relatedIds.map((rid) => state.entries.find((x) => x.id === rid)).filter(Boolean);
      const linkable = state.entries.filter((x) => x.id !== e.id && !relatedIds.includes(x.id));

      document.getElementById('drawerBody').innerHTML = `
        <div class="relative h-64 w-full bg-zinc-900">
          <img src="${esc(e.coverUrl || fallbackSvg(e.title, cat.color))}" onerror="this.src='${fallbackSvg(e.title, cat.color)}'" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
          <button id="dClose" type="button" class="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white"><i data-lucide="x" class="w-4 h-4"></i></button>
          <div class="absolute bottom-4 left-5 right-5">
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur text-white">${esc(cat.icon)} ${esc(cat.name)}</span>
            <h2 class="font-display font-extrabold text-2xl text-white mt-1.5">${esc(e.title)}</h2>
          </div>
        </div>
        <div class="p-5 space-y-4">
          <div class="flex items-center justify-between"><span class="text-lg">${renderStars(e.rating)}</span><span class="text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[e.status]||''}">${esc(e.status)}</span></div>
          <div class="glass rounded-xl p-3 space-y-1.5"><div class="flex justify-between text-xs"><span>Progress</span><span class="font-bold text-indigo-400">${e.progress || 0}%</span></div><input id="dProg" type="range" min="0" max="100" value="${e.progress || 0}" class="w-full accent-indigo-500" /></div>
          <p class="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">${esc(e.notes || 'No personal notes yet.')}</p>
          <div class="flex flex-wrap gap-1.5">${(e.tags||[]).map((t)=>`<span class="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06]">#${esc(t)}</span>`).join('')}</div>

          <!-- Related Entries Graph -->
          <div class="glass rounded-xl p-3.5 space-y-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Related Entries</div>
            <div class="space-y-1.5">${relatedEntries.map((r) => `<div class="flex items-center justify-between text-xs"><button type="button" data-open="${esc(r.id)}" class="text-indigo-400 hover:underline truncate">🔗 ${esc(r.title)}</button><button type="button" data-unlink="${esc(r.id)}" class="text-rose-400 ml-2">×</button></div>`).join('') || '<p class="text-[11px] text-slate-500">No linked entries yet.</p>'}</div>
            ${linkable.length ? `<div class="flex gap-1.5 pt-1"><select id="dLinkSel" class="flex-1 px-2 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-[#0b0d12] border border-slate-200 dark:border-white/10"><option value="">Link another entry...</option>${linkable.map((x)=>`<option value="${esc(x.id)}">${esc(x.title)}</option>`).join('')}</select><button id="dLinkBtn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white">Link</button></div>` : ''}
          </div>

          ${e.coverAttribution ? `<p class="text-[10px] text-slate-400">Cover source: ${esc(e.coverAttribution)}</p>` : ''}
          <div class="pt-4 border-t border-slate-200 dark:border-white/[0.08] flex gap-2"><button id="dEdit" type="button" class="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white">Edit</button><button id="dDel" type="button" class="px-4 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/20 text-rose-300">Delete</button></div>
        </div>`;
      detailDrawer.classList.remove('hidden'); requestAnimationFrame(() => detailDrawer.classList.add('drawer-open')); lucide.createIcons();
      document.getElementById('dClose').addEventListener('click', closeDrawer);
      document.getElementById('dEdit').addEventListener('click', () => openEditModal(e.id));
      document.getElementById('dDel').addEventListener('click', async () => { await createSnapshot('Before Entry Delete'); await VaultDB.delete('entries', e.id); state.entries = state.entries.filter((x) => x.id !== e.id); closeDrawer(); renderView(); showToast('Entry deleted (snapshot saved)'); });
      document.getElementById('dProg').addEventListener('change', async (ev) => { e.progress = Number(ev.target.value); if (e.progress === 100) e.status = 'Completed'; await VaultDB.put('entries', e); renderView(); });
      document.getElementById('dLinkBtn')?.addEventListener('click', async () => {
        const targetId = document.getElementById('dLinkSel').value; if (!targetId) return;
        e.relatedIds = Array.from(new Set([...(e.relatedIds || []), targetId]));
        await VaultDB.put('entries', e); openDrawer(e.id); showToast('Linked entry!');
      });
      document.querySelectorAll('[data-unlink]').forEach((b) => b.addEventListener('click', async () => {
        e.relatedIds = (e.relatedIds || []).filter((rid) => rid !== b.dataset.unlink);
        await VaultDB.put('entries', e); openDrawer(e.id);
      }));
      bindOpenCards(document.getElementById('drawerBody'));
    }

    function closeDrawer() { detailDrawer.classList.remove('drawer-open'); setTimeout(() => detailDrawer.classList.add('hidden'), 240); }
    function bindOpenCards(scope) { scope.querySelectorAll('[data-open]').forEach((el) => el.addEventListener('click', () => openDrawer(el.dataset.open))); }

    // Cover Discovery Button
    document.getElementById('findCoverBtn').addEventListener('click', async () => {
      const q = document.getElementById('fTitle').value.trim(), cat = document.getElementById('fCategory').value;
      if (!q) { showToast('Type a title first', 'error'); return; }
      const panel = document.getElementById('coverDiscoveryPanel'), grid = document.getElementById('coverDiscoveryGrid');
      panel.classList.remove('hidden'); grid.innerHTML = `<div class="col-span-full py-4 text-center text-xs text-slate-400">Searching Open Library &amp; Wikimedia Commons...</div>`;
      const results = await ImageDiscoveryService.search(q, cat);
      if (!results.length) { grid.innerHTML = `<div class="col-span-full py-3 text-center text-xs text-slate-400">No covers found. Use manual URL or compressed upload.</div>`; return; }
      grid.innerHTML = results.map((r) => `<button type="button" data-pick-url="${esc(r.url)}" data-pick-src="${esc(r.source)}" class="group relative h-24 rounded-lg overflow-hidden border border-white/10 hover:border-indigo-400 transition"><img src="${esc(r.thumb)}" loading="lazy" class="w-full h-full object-cover" /><span class="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white px-1 py-0.5 truncate">${esc(r.source)}</span></button>`).join('');
      grid.querySelectorAll('[data-pick-url]').forEach((b) => b.addEventListener('click', () => {
        document.getElementById('fCoverUrl').value = b.dataset.pickUrl; document.getElementById('fCoverAttribution').value = b.dataset.pickSrc;
        setCoverPreview(b.dataset.pickUrl); panel.classList.add('hidden');
      }));
    });

    document.getElementById('closeDiscoveryPanel').addEventListener('click', () => document.getElementById('coverDiscoveryPanel').classList.add('hidden'));
    document.getElementById('fCoverUrl').addEventListener('input', (e) => setCoverPreview(e.target.value.trim()));
    document.getElementById('removeCoverBtn').addEventListener('click', () => { document.getElementById('fCoverUrl').value = ''; setCoverPreview(''); });
    document.getElementById('fCoverUpload').addEventListener('change', async (e) => {
      const file = e.target.files?.[0]; if (!file) return;
      try {
        const compressed = await compressImageFile(file);
        document.getElementById('fCoverUrl').value = compressed;
        document.getElementById('fCoverAttribution').value = 'Local Upload (Compressed)';
        setCoverPreview(compressed);
        showToast('Image compressed & ready');
      } catch { showToast('Could not process image', 'error'); }
    });

    document.getElementById('entryForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const id = document.getElementById('fId').value || uid('ent');
      const existing = state.entries.find((x) => x.id === id);
      const item = {
        id,
        title: document.getElementById('fTitle').value.trim(),
        category: document.getElementById('fCategory').value,
        status: document.getElementById('fStatus').value,
        rating: Number(document.getElementById('fRating').value) || 5,
        progress: Number(document.getElementById('fProgress').value) || 0,
        startDate: document.getElementById('fStartDate').value || todayStr(),
        endDate: document.getElementById('fEndDate').value || '',
        tags: document.getElementById('fTags').value.split(',').map((t) => t.trim()).filter(Boolean),
        notes: document.getElementById('fNotes').value.trim(),
        favorite: document.getElementById('fFavorite').checked,
        pinned: document.getElementById('fPinned').checked,
        coverUrl: document.getElementById('fCoverUrl').value.trim(),
        coverAttribution: document.getElementById('fCoverAttribution').value.trim(),
        relatedIds: existing?.relatedIds || [],
      };
      await VaultDB.put('entries', item);
      const idx = state.entries.findIndex((x) => x.id === id);
      if (idx >= 0) state.entries[idx] = item; else state.entries.unshift(item);
      closeEntryModal(); renderView(); showToast(`Saved "${item.title}"`);
    });

    // Global Controls
    document.getElementById('addEntryBtn').addEventListener('click', openAddModal);
    document.getElementById('closeEntryModal').addEventListener('click', closeEntryModal);
    document.getElementById('cancelEntryModal').addEventListener('click', closeEntryModal);
    document.getElementById('drawerBackdrop').addEventListener('click', closeDrawer);
    document.getElementById('quickExportBtn').addEventListener('click', exportAllJson);
    document.getElementById('randomHeaderBtn').addEventListener('click', () => navigate('discover'));

    const openMobileSidebar = () => { document.getElementById('sidebar').classList.remove('-translate-x-full'); document.getElementById('mobileSidebarBackdrop').classList.remove('hidden'); };
    const closeMobileSidebar = () => { document.getElementById('sidebar').classList.add('-translate-x-full'); document.getElementById('mobileSidebarBackdrop').classList.add('hidden'); };
    document.getElementById('openSidebarBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('mobileSidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('themeToggleBtn').addEventListener('click', async () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
      document.getElementById('themeLabel').textContent = state.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
      document.getElementById('themeIcon').setAttribute('data-lucide', state.theme === 'dark' ? 'sun' : 'moon');
      await VaultDB.put('settings', { id: 'theme', value: state.theme });
      renderView();
    });
