/*************************************************************************
     * 6. APPLICATION STATE & SNAPSHOTS
     *************************************************************************/
    const state = {
      view: 'dashboard',
      theme: 'dark',
      density: 'large',
      entries: [],
      customCategories: [],
      collections: [],
      goals: [],
      journal: [],
      vaultItems: [],
      savedViews: [],
      snapshots: [],
      vaultPassphrase: null,
      filters: { search: '', category: 'All', status: 'All', rating: 'All', tag: 'All', sort: 'newest', favOnly: false },
      selectedIds: new Set(),
      calDate: new Date(),
      charts: {},
    };

    const getAllCategories = () => [...BUILT_IN_CATEGORIES, ...state.customCategories];
    const getCatMeta = (id) => getAllCategories().find((c) => c.id === id) || { id, name: id, icon: '📌', color: '#8b5cf6', aspect: 'landscape' };

    async function createSnapshot(reason = 'Manual') {
      const snap = {
        id: uid('snap'),
        createdAt: new Date().toISOString(),
        reason,
        entryCount: state.entries.length,
        entries: JSON.parse(JSON.stringify(state.entries)),
      };
      state.snapshots.unshift(snap);
      await VaultDB.put('snapshots', snap);
      // Keep only rolling last 5 snapshots
      while (state.snapshots.length > 5) {
        const old = state.snapshots.pop();
        await VaultDB.delete('snapshots', old.id);
      }
    }
