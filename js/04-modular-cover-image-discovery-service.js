/*************************************************************************
     * 4. MODULAR COVER IMAGE DISCOVERY SERVICE
     *************************************************************************/
    const ImageDiscoveryService = {
      cache: {},
      async search(query, category) {
        const key = `${category}::${query.trim().toLowerCase()}`;
        if (this.cache[key]) return this.cache[key];
        let results = [];
        try {
          if (category === 'Books') results = await this.searchOpenLibrary(query);
          if (results.length < 4) {
            const wiki = await this.searchWikimedia(query, category);
            results = [...results, ...wiki];
          }
        } catch (err) { console.warn('Image discovery error:', err); }
        this.cache[key] = results.slice(0, 12);
        return this.cache[key];
      },
      async searchOpenLibrary(query) {
        const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=8`);
        if (!res.ok) return [];
        const data = await res.json();
        return (data.docs || []).filter((d) => d.cover_i).map((d) => ({
          url: `https://covers.openlibrary.org/b/id/${d.cover_i}-L.jpg`,
          thumb: `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`,
          title: d.title, source: 'Open Library',
        }));
      },
      async searchWikimedia(query, category) {
        const suffix = category === 'Movies & TV' ? ' film' : category === 'Video Games' ? ' video game' : '';
        const res = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query + suffix)}&gsrlimit=8&prop=imageinfo&iiprop=url|mime&iiurlwidth=500&format=json&origin=*`);
        if (!res.ok) return [];
        const data = await res.json();
        return Object.values(data?.query?.pages || {})
          .map((p) => p.imageinfo?.[0])
          .filter((info) => info && /^image\/(jpeg|png|webp)$/.test(info.mime))
          .map((info) => ({ url: info.thumburl || info.url, thumb: info.thumburl || info.url, title: query, source: 'Wikimedia Commons' }));
      }
    };
