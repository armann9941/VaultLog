/*************************************************************************
     * 5. WEB CRYPTO PRIVATE VAULT (PBKDF2 + AES-GCM + TAB-BLUR PANIC LOCK)
     *************************************************************************/
    const VaultCrypto = {
      sessionKey: null,
      inactivityTimer: null,
      async deriveKey(passphrase, salt) {
        const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase), 'PBKDF2', false, ['deriveKey']);
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      },
      async encrypt(plainText, passphrase) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await this.deriveKey(passphrase, salt);
        const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plainText));
        const toB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
        return { salt: toB64(salt), iv: toB64(iv), data: toB64(cipher) };
      },
      async decrypt(payload, passphrase) {
        const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
        const key = await this.deriveKey(passphrase, fromB64(payload.salt));
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(payload.iv) }, key, fromB64(payload.data));
        return new TextDecoder().decode(plain);
      },
      lock() {
        this.sessionKey = null;
        state.vaultPassphrase = null;
        clearTimeout(this.inactivityTimer);
      },
      touch() {
        clearTimeout(this.inactivityTimer);
        if (this.sessionKey) {
          this.inactivityTimer = setTimeout(() => {
            this.lock();
            if (state.view === 'vault') renderView();
            showToast('Private Vault auto-locked (5 min idle)', 'info');
          }, 5 * 60 * 1000);
        }
      }
    };

    // Panic-lock on tab switch / blur
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && VaultCrypto.sessionKey) {
        VaultCrypto.lock();
        if (state.view === 'vault') renderView();
        showToast('Private Vault locked (tab hidden)', 'info');
      }
    });
