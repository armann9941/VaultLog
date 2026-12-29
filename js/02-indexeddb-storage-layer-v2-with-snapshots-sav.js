/*************************************************************************
     * 2. INDEXEDDB STORAGE LAYER (v2 WITH SNAPSHOTS & SAVED VIEWS)
     *************************************************************************/
    const DB_NAME = 'VaultLog3DB';
    const DB_VERSION = 1;
    const STORES = ['entries', 'customCategories', 'collections', 'goals', 'journal', 'vault', 'settings', 'savedViews', 'snapshots'];

    const VaultDB = {
      db: null,
      open() {
        return new Promise((resolve, reject) => {
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            STORES.forEach((name) => {
              if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: 'id' });
            });
          };
          req.onsuccess = (e) => { this.db = e.target.result; resolve(this.db); };
          req.onerror = (e) => reject(e.target.error);
        });
      },
      getAll(store) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(store, 'readonly');
          const req = tx.objectStore(store).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
      },
      put(store, item) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(store, 'readwrite');
          tx.objectStore(store).put(item);
          tx.oncomplete = () => resolve(item);
          tx.onerror = () => reject(tx.error);
        });
      },
      delete(store, id) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(store, 'readwrite');
          tx.objectStore(store).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      },
      clear(store) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(store, 'readwrite');
          tx.objectStore(store).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }
    };
