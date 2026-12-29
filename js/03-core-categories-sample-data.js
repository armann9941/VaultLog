/*************************************************************************
     * 3. CORE CATEGORIES & SAMPLE DATA
     *************************************************************************/
    const BUILT_IN_CATEGORIES = [
      { id: 'Video Games', name: 'Video Games', icon: '🎮', color: '#6366f1', aspect: 'portrait' },
      { id: 'Movies & TV', name: 'Movies & TV', icon: '🎬', color: '#f43f5e', aspect: 'portrait' },
      { id: 'Books', name: 'Books', icon: '📚', color: '#0ea5e9', aspect: 'portrait' },
      { id: 'Physical Games & Sports', name: 'Physical Games & Sports', icon: '🏸', color: '#10b981', aspect: 'landscape' },
      { id: 'Food', name: 'Food', icon: '🍜', color: '#f59e0b', aspect: 'landscape' },
      { id: 'Travel', name: 'Travel', icon: '✈️', color: '#06b6d4', aspect: 'landscape' },
    ];

    const STATUS_STYLES = {
      'In Progress': 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
      'Completed': 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
      'Wishlist': 'bg-amber-500/20 text-amber-300 border-amber-400/40',
      'Dropped': 'bg-zinc-500/25 text-zinc-300 border-zinc-400/30',
    };

    const SAMPLE_ENTRIES = [
      {
        id: 'smp-1', title: 'Elden Ring: Shadow of the Erdtree', category: 'Video Games', status: 'In Progress', rating: 5, progress: 74,
        startDate: '2026-12-01', endDate: '', tags: ['RPG', 'Masterpiece', 'Solo'], favorite: true, pinned: true, relatedIds: ['smp-8'],
        coverUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'Vertical exploration and boss design are peak FromSoftware.',
      },
      {
        id: 'smp-2', title: 'Dune: Part Two', category: 'Movies & TV', status: 'Completed', rating: 5, progress: 100,
        startDate: '2026-11-18', endDate: '2026-11-18', tags: ['Sci-Fi', 'IMAX', 'Epic'], favorite: true, pinned: false, relatedIds: ['smp-3'],
        coverUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'Sound design rattled the theater floor. Still thinking about the desert sequences.',
      },
      {
        id: 'smp-3', title: 'Project Hail Mary', category: 'Books', status: 'Completed', rating: 5, progress: 100,
        startDate: '2026-10-02', endDate: '2026-10-16', tags: ['Sci-Fi', 'Favorite'], favorite: true, pinned: false, relatedIds: ['smp-2'],
        coverUrl: 'https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg',
        coverAttribution: 'Open Library', notes: 'Smart, funny, and unexpectedly heartwarming. Read the final 150 pages in one night.',
      },
      {
        id: 'smp-4', title: 'Badminton Doubles', category: 'Physical Games & Sports', status: 'In Progress', rating: 5, progress: 85,
        startDate: '2026-09-10', endDate: '', tags: ['Outdoor', 'Friends', 'Cardio'], favorite: true, pinned: false, relatedIds: [],
        coverUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'Fast evening rallies are the best reset after coding all day.',
      },
      {
        id: 'smp-5', title: 'Kyoto Tonkotsu Ramen', category: 'Food', status: 'Completed', rating: 5, progress: 100,
        startDate: '2026-08-14', endDate: '2026-08-14', tags: ['Comfort', 'Japanese'], favorite: false, pinned: false, relatedIds: ['smp-6'],
        coverUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'Rich 18-hour broth, jammy egg, and springy noodles.',
      },
      {
        id: 'smp-6', title: 'Ladakh Road Trip', category: 'Travel', status: 'Wishlist', rating: 5, progress: 20,
        startDate: '2026-12-20', endDate: '', tags: ['Adventure', 'Mountains'], favorite: true, pinned: false, relatedIds: ['smp-5'],
        coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'High-altitude passes, Pangong Lake, and clear night skies.',
      },
      {
        id: 'smp-7', title: 'Severance (Season 2)', category: 'Movies & TV', status: 'In Progress', rating: 5, progress: 60,
        startDate: '2026-12-05', endDate: '', tags: ['Thriller', 'Mind-Bending'], favorite: false, pinned: false, relatedIds: [],
        coverUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'Sharp cinematography and cliffhangers that hurt to wait a week for.',
      },
      {
        id: 'smp-8', title: 'Hades II', category: 'Video Games', status: 'Wishlist', rating: 4, progress: 0,
        startDate: '2026-12-22', endDate: '', tags: ['Roguelike', 'Indie'], favorite: false, pinned: false, relatedIds: ['smp-1'],
        coverUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
        coverAttribution: 'Unsplash', notes: 'Waiting for a calm weekend to dive in.',
      },
    ];
