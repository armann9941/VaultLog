/*************************************************************************
     * 11. BOOTSTRAP, MIGRATION & OFFLINE PWA HOOK
     *************************************************************************/
    async function bootstrap() {
      await VaultDB.open();
      let dbEntries = await VaultDB.getAll('entries');
      if (dbEntries.length === 0) {
        const legacy = localStorage.getItem('vaultlog_entries_v2');
        if (legacy) {
          try {
            const parsed = JSON.parse(legacy);
            if (Array.isArray(parsed) && parsed.length) {
              for (const e of parsed) await VaultDB.put('entries', e);
              dbEntries = await VaultDB.getAll('entries');
              showToast(`Migrated ${dbEntries.length} legacy entries`);
            }
          } catch {}
        }
      }
      if (dbEntries.length === 0) {
        for (const s of SAMPLE_ENTRIES) await VaultDB.put('entries', s);
        dbEntries = [...SAMPLE_ENTRIES];
      }

      state.entries = dbEntries;
      state.customCategories = await VaultDB.getAll('customCategories');
      state.collections = await VaultDB.getAll('collections');
      state.goals = await VaultDB.getAll('goals');
      state.journal = await VaultDB.getAll('journal');
      state.vaultItems = await VaultDB.getAll('vault');
      state.savedViews = await VaultDB.getAll('savedViews');
      state.snapshots = (await VaultDB.getAll('snapshots')).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

      const settings = await VaultDB.getAll('settings');
      const savedTheme = settings.find((s) => s.id === 'theme')?.value || 'dark';
      state.theme = savedTheme;
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      document.getElementById('themeLabel').textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
      document.getElementById('themeIcon').setAttribute('data-lucide', savedTheme === 'dark' ? 'sun' : 'moon');

      // Graceful Service Worker registration hook (HTTPS / localhost only)
      if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }

      renderSidebarNav();
      renderView();
    }

    bootstrap();
