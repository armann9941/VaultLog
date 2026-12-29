/*************************************************************************
     * 1. UTILITIES: XSS ESCAPE, TOAST, SVG FALLBACK, MARKDOWN-LITE, COMPRESS
     *************************************************************************/
    const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    const todayStr = () => new Date().toISOString().split('T')[0];
    const uid = (p = 'id') => `${p}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const normTitle = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');

    let toastTimer;
    function showToast(msg, type = 'success') {
      const el = document.getElementById('toast');
      const dot = document.getElementById('toastDot');
      document.getElementById('toastText').textContent = msg;
      dot.className = `w-2 h-2 rounded-full ${type === 'error' ? 'bg-rose-400' : type === 'info' ? 'bg-indigo-400' : 'bg-emerald-400'}`;
      el.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
    }

    function fallbackSvg(label = 'VaultLog', color = '#6366f1') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.45"/><stop offset="100%" stop-color="#0b0d12"/></linearGradient></defs><rect width="600" height="400" fill="url(#g)"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" fill-opacity="0.7" font-family="sans-serif" font-size="28" font-weight="700">${esc(label.slice(0,22))}</text></svg>`;
      return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
    }

    function renderMarkdownLite(text) {
      let safe = esc(text || '');
      safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      safe = safe.replace(/\*(.+?)\*/g, '<em>$1</em>');
      safe = safe.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-indigo-400 underline">$1</a>');
      safe = safe.replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>');
      safe = safe.replace(/\n/g, '<br/>');
      return safe;
    }

    function renderStars(n) {
      return Array.from({ length: 5 }, (_, i) =>
        `<span class="${i < (Number(n)||0) ? 'text-amber-400' : 'text-slate-300 dark:text-zinc-700'}">★</span>`
      ).join('');
    }

    /**
     * Client-side image compression using HTML5 Canvas (WebP/JPEG resize cap)
     */
    function compressImageFile(file, maxDim = 900, quality = 0.78) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
              if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; }
              else { width = Math.round((width * maxDim) / height); height = maxDim; }
            }
            const c = document.createElement('canvas');
            c.width = width; c.height = height;
            c.getContext('2d').drawImage(img, 0, 0, width, height);
            const webp = c.toDataURL('image/webp', quality);
            resolve(webp.startsWith('data:image/webp') ? webp : c.toDataURL('image/jpeg', quality));
          };
          img.onerror = reject;
          img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
