/*************************************************************************
     * 8. COMMAND PALETTE (Cmd/Ctrl + K)
     *************************************************************************/
    const cmdModal = document.getElementById('cmdModal');
    const cmdInput = document.getElementById('cmdInput');
    const cmdResults = document.getElementById('cmdResults');

    function openCmd() {
      cmdModal.classList.remove('hidden'); cmdModal.classList.add('flex');
      cmdInput.value = ''; renderCmdResults(''); cmdInput.focus();
    }
    function closeCmd() { cmdModal.classList.add('hidden'); cmdModal.classList.remove('flex'); }

    function renderCmdResults(q) {
      const term = q.trim().toLowerCase();
      const actions = [
        { label: 'Add New Entry', icon: 'plus-circle', run: () => { closeCmd(); openAddModal(); } },
        { label: 'Surprise Me (Random Discovery)', icon: 'shuffle', run: () => { closeCmd(); navigate('discover'); } },
        { label: 'Toggle Dark / Light Theme', icon: 'sun-moon', run: () => { closeCmd(); document.getElementById('themeToggleBtn').click(); } },
        { label: 'Lock Private Vault Now', icon: 'lock', run: () => { VaultCrypto.lock(); closeCmd(); showToast('Vault locked'); if (state.view === 'vault') renderView(); } },
        { label: 'Export JSON Backup', icon: 'download', run: () => { closeCmd(); exportAllJson(); } },
      ];
      const navMatches = NAV_ITEMS.map((n) => ({ label: `Go to ${n.label}`, icon: n.icon, run: () => { closeCmd(); navigate(n.id); } }));
      const entryMatches = state.entries.filter((e) => !term || e.title.toLowerCase().includes(term)).slice(0, 6)
        .map((e) => ({ label: e.title, sub: e.category, icon: 'bookmark', run: () => { closeCmd(); openDrawer(e.id); } }));

      const all = [...actions, ...navMatches].filter((a) => !term || a.label.toLowerCase().includes(term)).slice(0, 8);
      cmdResults.innerHTML = [
        ...all.map((a, i) => `<button type="button" data-cmd-a="${i}" class="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-indigo-500/15 text-left"><i data-lucide="${a.icon}" class="w-4 h-4 text-indigo-400"></i><span class="font-medium">${esc(a.label)}</span></button>`),
        entryMatches.length ? `<div class="px-3 pt-2 pb-1 text-[10px] font-bold uppercase text-slate-400">Entries</div>` : '',
        ...entryMatches.map((e, i) => `<button type="button" data-cmd-e="${i}" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-500/15 text-left"><span class="font-medium truncate">${esc(e.label)}</span><span class="text-[10px] text-slate-400 shrink-0 ml-2">${esc(e.sub)}</span></button>`)
      ].join('');
      lucide.createIcons();

      cmdResults.querySelectorAll('[data-cmd-a]').forEach((b) => b.addEventListener('click', () => all[b.dataset.cmdA].run()));
      cmdResults.querySelectorAll('[data-cmd-e]').forEach((b) => b.addEventListener('click', () => entryMatches[b.dataset.cmdE].run()));
    }

    document.getElementById('openCmdBtn').addEventListener('click', openCmd);
    cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
    cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
      if (e.key === 'Escape') { closeCmd(); closeEntryModal(); closeDrawer(); }
    });
