// Shared default content and helpers for gallery.html, outreach.html, and admin.html
// Flat root file (no folders) for GitHub Pages compatibility.

window.CAC_DRAFT_STORAGE_KEY = 'cac_site_data_draft_v1';

window.CAC_THEME_MAP = {
  cyan:   { badge: 'bg-cyan-100 text-cyan-700',     btn: 'bg-cyan-500 hover:bg-cyan-600',     swatch: '#06b6d4', label: 'Cyan' },
  blue:   { badge: 'bg-blue-100 text-blue-700',     btn: 'bg-blue-500 hover:bg-blue-600',     swatch: '#3b82f6', label: 'Blue' },
  purple: { badge: 'bg-purple-100 text-purple-700', btn: 'bg-purple-500 hover:bg-purple-600', swatch: '#a855f7', label: 'Purple' },
  pink:   { badge: 'bg-pink-100 text-pink-700',     btn: 'bg-pink-500 hover:bg-pink-600',     swatch: '#ec4899', label: 'Pink' },
  orange: { badge: 'bg-orange-100 text-orange-700', btn: 'bg-orange-500 hover:bg-orange-600', swatch: '#f97316', label: 'Orange' },
  green:  { badge: 'bg-green-100 text-green-700',   btn: 'bg-green-500 hover:bg-green-600',   swatch: '#22c55e', label: 'Green' },
  red:    { badge: 'bg-red-100 text-red-700',       btn: 'bg-red-500 hover:bg-red-600',       swatch: '#ef4444', label: 'Red' },
  amber:  { badge: 'bg-amber-100 text-amber-700',   btn: 'bg-amber-500 hover:bg-amber-600',   swatch: '#f59e0b', label: 'Amber' },
  teal:   { badge: 'bg-teal-100 text-teal-700',     btn: 'bg-teal-500 hover:bg-teal-600',     swatch: '#14b8a6', label: 'Teal' },
  indigo: { badge: 'bg-indigo-100 text-indigo-700', btn: 'bg-indigo-500 hover:bg-indigo-600', swatch: '#6366f1', label: 'Indigo' }
};

window.CAC_ICON_OPTIONS = [
  'sun', 'baby', 'users', 'heart', 'star', 'camera', 'image', 'sparkles',
  'heart-pulse', 'cross', 'graduation-cap', 'crown', 'hand-heart', 'gift',
  'music', 'mic', 'book-open', 'globe', 'flame', 'calendar', 'award', 'home'
];

window.CAC_DEFAULT_DATA = {
  version: 1,
  gallery: {
    leadership: [
      {
        id: 'patriarch-matriarch',
        src: 'patriarch_matriarch.jpg',
        title: 'Prophet and Late Mrs Sodeke',
        subtitle: 'Patriarch of Faith • Matriarch of Grace'
      },
      {
        id: 'general-overseer',
        src: 'go_deaconess.jpg',
        title: 'Pastor David and Deaconess Grace Sodeke',
        subtitle: 'General Overseer'
      }
    ],
    associatePastors: [
      {
        id: 'pastor-1',
        src: 'pastor1.jpg',
        title: 'Pastor T.A. Ogunniyi',
        subtitle: 'Associate Pastor'
      },
      {
        id: 'pastor-2',
        src: 'pastor2.jpg',
        title: 'Pastor R.O Adebayo',
        subtitle: 'Associate Pastor'
      }
    ],
    sections: [
      {
        id: 'services',
        title: 'Sunday Services',
        badge: 'Worship',
        icon: 'sun',
        theme: 'purple',
        description: 'A glimpse into our uplifting Sunday gatherings filled with worship, word, and unity in Christ',
        images: [
          { src: 'service1.jpg', alt: 'Sunday Service 1' },
          { src: 'service2.jpg', alt: 'Sunday Service 2' },
          { src: 'service3.jpg', alt: 'Sunday Service 3' },
          { src: 'service4.jpg', alt: 'Sunday Service 4' },
          { src: 'service5.jpg', alt: 'Sunday Service 5' }
        ]
      },
      {
        id: 'children',
        title: "Children's Corner",
        badge: 'Kids Ministry',
        icon: 'baby',
        theme: 'pink',
        description: "We are so grateful for every child and volunteer who makes this ministry shine. Here's to another year of sharing God's love!",
        images: [
          { src: 'children1.jpg', alt: 'Children 1' },
          { src: 'children2.jpg', alt: 'Children 2' },
          { src: 'children3.jpg', alt: 'Children 3' },
          { src: 'children4.jpg', alt: 'Children 4' },
          { src: 'children5.jpg', alt: 'Children 5' }
        ]
      },
      {
        id: 'youth',
        title: 'Youth Corner',
        badge: 'Youth Ministry',
        icon: 'users',
        theme: 'orange',
        description: 'Faith, Friendship and fun: A Glimpse into Our Youth Journey',
        images: [
          { src: 'youth1.jpeg', alt: 'Youth 1' },
          { src: 'youth2.jpeg', alt: 'Youth 2' },
          { src: 'youth3.jpeg', alt: 'Youth 3' },
          { src: 'youth4.jpeg', alt: 'Youth 4' },
          { src: 'youth5.jpeg', alt: 'Youth 5' }
        ]
      },
      {
        id: 'life',
        title: 'Church Life',
        badge: 'Community',
        icon: 'heart',
        theme: 'green',
        description: 'Everyday joy, laughter, and love shared among the family of believers in Christ Assets Church',
        images: [
          { src: 'life1.jpg', alt: 'Church Life 1' },
          { src: 'life2.jpg', alt: 'Church Life 2' },
          { src: 'life3.jpg', alt: 'Church Life 3' },
          { src: 'life4.jpg', alt: 'Church Life 4' },
          { src: 'life5.jpg', alt: 'Church Life 5' }
        ]
      }
    ],
    specialEvents: {
      title: 'Special Events',
      badge: 'Celebrations',
      icon: 'star',
      theme: 'red',
      description: 'Celebrations, conferences, and powerful gatherings — honoring the presence and power of God',
      coverImage: 'special_events.jpg',
      coverAlt: 'Special Events',
      subsections: [
        {
          id: 'prophetic',
          title: '7 Prophetic Sundays',
          images: [
            { src: 'prophetic1.jpg', alt: '7 Prophetic Sundays 1' },
            { src: 'prophetic2.jpg', alt: '7 Prophetic Sundays 2' },
            { src: 'prophetic3.jpg', alt: '7 Prophetic Sundays 3' },
            { src: 'prophetic4.jpg', alt: '7 Prophetic Sundays 4' }
          ]
        },
        {
          id: 'jubilee',
          title: 'The Jubilee',
          images: [
            { src: 'jubilee1.jpg', alt: 'The Jubilee 1' },
            { src: 'jubilee2.jpg', alt: 'The Jubilee 2' },
            { src: 'jubilee3.jpg', alt: 'The Jubilee 3' },
            { src: 'jubilee4.jpg', alt: 'The Jubilee 4' }
          ]
        },
        {
          id: 'anniversary',
          title: 'Annual Fellowship Anniversary',
          images: [
            { src: 'anniversary1.jpg', alt: 'Anniversary 1' },
            { src: 'anniversary2.jpg', alt: 'Anniversary 2' },
            { src: 'anniversary3.jpg', alt: 'Anniversary 3' },
            { src: 'anniversary4.jpg', alt: 'Anniversary 4' },
            { src: 'anniversary5.jpg', alt: 'Anniversary 5' },
            { src: 'anniversary6.jpg', alt: 'Anniversary 6' },
            { src: 'anniversary7.jpg', alt: 'Anniversary 7' },
            { src: 'anniversary8.jpg', alt: 'Anniversary 8' },
            { src: 'anniversary9.jpg', alt: 'Anniversary 9' },
            { src: 'anniversary10.jpg', alt: 'Anniversary 10' },
            { src: 'anniversary11.jpg', alt: 'Anniversary 11' },
            { src: 'anniversary12.jpg', alt: 'Anniversary 12' },
            { src: 'anniversary13.jpg', alt: 'Anniversary 13' },
            { src: 'anniversary14.jpg', alt: 'Anniversary 14' },
            { src: 'anniversary15.jpg', alt: 'Anniversary 15' }
          ]
        },
        {
          id: 'harvest',
          title: 'Church Harvest',
          images: [
            { src: 'harvest1.jpg', alt: 'Harvest 1' },
            { src: 'harvest2.jpg', alt: 'Harvest 2' },
            { src: 'harvest3.jpg', alt: 'Harvest 3' },
            { src: 'harvest4.jpg', alt: 'Harvest 4' }
          ]
        }
      ]
    }
  },
  outreach: {
    sections: [
      {
        id: 'medical',
        title: 'Annual Medical Outreach',
        badge: 'Healthcare',
        icon: 'heart-pulse',
        theme: 'cyan',
        description: 'Bringing health, hope, and healing to our community - highlights from our medical outreach show the power of service in action.',
        images: [
          { src: 'medical1.jpg', alt: 'Medical Outreach 1' },
          { src: 'medical2.jpg', alt: 'Medical 2' },
          { src: 'medical3.jpg', alt: 'Medical 3' },
          { src: 'medical4.jpg', alt: 'Medical 4' },
          { src: 'medical5.jpg', alt: 'Medical 5' },
          { src: 'medical6.jpg', alt: 'Medical 6' }
        ]
      },
      {
        id: 'witness',
        title: 'Witnessing for Christ',
        badge: 'Evangelism',
        icon: 'cross',
        theme: 'blue',
        description: 'From streets to souls, these photos reflect our passion for spreading the love of Jesus and reaching out to those who need His light.',
        images: [
          { src: 'witness1.jpg', alt: 'Witness 1' },
          { src: 'witness2.jpg', alt: 'Witness 2' },
          { src: 'witness3.jpg', alt: 'Witness 3' },
          { src: 'witness4.jpg', alt: 'Witness 4' },
          { src: 'witness5.jpg', alt: 'Witness 5' },
          { src: 'witness6.jpg', alt: 'Witness 6' }
        ]
      },
      {
        id: 'education',
        title: 'Educational Support',
        badge: 'Education',
        icon: 'graduation-cap',
        theme: 'green',
        description: 'Over the years, Christ Assets Church has supported numerous educational initiatives from providing scholarships for tertiary institution students to supplying educational materials to children in secondary and primary school.',
        images: [
          { src: 'educational1.jpg', alt: 'Educational 1' },
          { src: 'educational2.jpg', alt: 'Educational 2' },
          { src: 'educational3.jpg', alt: 'Educational 3' },
          { src: 'educational4.jpg', alt: 'Educational 4' },
          { src: 'educational5.jpg', alt: 'Educational 5' },
          { src: 'educational6.jpg', alt: 'Educational 6' },
          { src: 'educational7.jpg', alt: 'Educational 7' }
        ]
      },
      {
        id: 'courtesy',
        title: 'Courtesy Visit to His Royal Majesty',
        badge: 'Royal Visit',
        icon: 'crown',
        theme: 'purple',
        description: 'A courtesy visit to HRM Oba Sulaimon Adeshina Raji-Ashade (The Oniba Ekun of Iba Kingdom).',
        images: [
          { src: 'courtesy1.jpg', alt: 'Courtesy 1' },
          { src: 'courtesy2.jpg', alt: 'Courtesy 2' },
          { src: 'courtesy3.jpg', alt: 'Courtesy 3' },
          { src: 'courtesy4.jpg', alt: 'Courtesy 4' },
          { src: 'courtesy5.jpg', alt: 'Courtesy 5' }
        ]
      }
    ]
  }
};

window.cacEscapeHtml = function (str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

window.cacSafeImgSrc = function (src) {
  const s = String(src == null ? '' : src).trim();
  if (!s) return '';
  if (/^(https?:\/\/|data:image\/)/i.test(s)) return s;
  // Disallow javascript: or unexpected schemes, keep flat relative filenames
  if (/^[a-z]+:/i.test(s)) return '';
  return s;
};

window.cacGetTheme = function (themeName) {
  return window.CAC_THEME_MAP[themeName] || window.CAC_THEME_MAP.cyan;
};

window.cacLoadSiteData = async function () {
  const params = new URLSearchParams(window.location.search);
  const isPreview = params.get('preview') === '1';

  if (isPreview) {
    try {
      const rawDraft = localStorage.getItem(window.CAC_DRAFT_STORAGE_KEY);
      if (rawDraft) {
        const parsed = JSON.parse(rawDraft);
        if (parsed && parsed.gallery && parsed.outreach) {
          return { data: parsed, source: 'draft' };
        }
      }
    } catch (err) {
      console.warn('Could not load preview draft:', err);
    }
  }

  // 1. Try Supabase live database first
  if (typeof window.cacGetSupabaseClient === 'function') {
    try {
      const sb = window.cacGetSupabaseClient();
      if (sb) {
        const contentId = (window.CAC_SUPABASE_CONFIG && window.CAC_SUPABASE_CONFIG.contentId) || 'main';
        const { data: row, error } = await sb
          .from('site_content')
          .select('data, updated_at')
          .eq('id', contentId)
          .maybeSingle();
        if (!error && row && row.data && row.data.gallery && row.data.outreach) {
          return { data: row.data, source: 'supabase', updatedAt: row.updated_at || null };
        }
        if (error) {
          console.warn('Supabase content fetch error, falling back:', error.message);
        }
      }
    } catch (err) {
      console.warn('Supabase unreachable, falling back:', err);
    }
  }

  // 2. Fallback to static site-data.json
  try {
    const res = await fetch('site-data.json?t=' + Date.now(), { cache: 'no-store' });
    if (res.ok) {
      const parsed = await res.json();
      if (parsed && parsed.gallery && parsed.outreach) {
        return { data: parsed, source: 'json' };
      }
    }
  } catch (err) {
    console.warn('Falling back to default site data:', err);
  }

  // 3. Offline / file:// fallback
  return {
    data: JSON.parse(JSON.stringify(window.CAC_DEFAULT_DATA)),
    source: 'default'
  };
};

window.cacShowPreviewBanner = function () {
  if (document.getElementById('cac-preview-banner')) return;
  const bar = document.createElement('div');
  bar.id = 'cac-preview-banner';
  bar.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 z-[120] bg-amber-500 text-slate-950 px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3 text-sm font-semibold';
  bar.innerHTML = '<span>Previewing unsaved Admin draft</span><a href="admin.html" class="underline hover:opacity-80">Back to Admin</a>';
  document.body.appendChild(bar);
};
