/* QR menü motoru (mobil öncelikli). Marka verisi: brands/<slug>.js → window.BRAND
   Alanlar: name, logo, colors, fontFace, fonts{body, heading}, menu, contact{instagram,tiktok,phone,whatsapp,address,mapsUrl,hours,rating},
   langs, defaultLang, baseLang (menüdeki 1. ad hangi dilde), currency{ar,en,...},
   qr{cover, logo, wordmark{main,sub}, subtitle{..}, site, imgDir, thumbDir, imgExt, cats[{tr|ar,en, from:[kategori, altBaşlık], icon|glyph}]}
   Ürün: [ad(baseLang), fiyat(sayı veya metin), diğer dildeki ad, görsel?] */
(function () {
  const q = new URLSearchParams(location.search);
  const slug = (q.get('b') || 'snack-port').replace(/[^a-z0-9-]/gi, '');
  const s = document.createElement('script');
  s.src = 'brands/' + slug + '.js?t=' + Date.now();   // marka verisi hep güncel gelsin (küçük dosya)
  s.onload = () => boot(window.BRAND);
  document.head.appendChild(s);

  const STR = {
    tr: { lang: 'Türkçe', list: 'Liste görünümü', grid: 'Izgara görünümü', close: 'Kapat', items: 'ürün', site: 'Web sitesi', note: 'Fiyatlara KDV dahildir.',
      menu: 'Menü', info: 'Bilgiler', hours: 'Çalışma saatleri', address: 'Adres', phone: 'Telefon', call: 'Ara', wa: 'WhatsApp', waMsg: 'WhatsApp\'tan yaz', directions: 'Yol tarifi', reviews: 'Google yorumu', back: 'Geri', cal: 'kalori', share: 'Paylaş', copied: 'Bağlantı kopyalandı', copy: 'Linki kopyala', shareVia: 'Paylaş', email: 'E-posta', rate: 'Değerlendir', rateQ: '{n} hakkında ne düşünüyorsunuz?', mobile: 'Cep telefonu', notes: 'Notlar ve değerlendirme', send: 'Gönder', thanks: 'Görüşünüz için teşekkürler!', thanksSub: 'Görüşünüz bizim için önemli, sizi tekrar ağırlamayı dört gözle bekliyoruz', viewMenu: 'Menüyü gör', pickStar: 'Lütfen yıldız seçin' },
    en: { lang: 'English', list: 'List view', grid: 'Grid view', close: 'Close', items: 'items', site: 'Website', note: 'Prices include VAT.',
      menu: 'Menu', info: 'Info', hours: 'Opening hours', address: 'Address', phone: 'Phone', call: 'Call', wa: 'WhatsApp', waMsg: 'Message on WhatsApp', directions: 'Directions', reviews: 'Google reviews', back: 'Back', cal: 'cal', share: 'Share', copied: 'Link copied', copy: 'Copy link', shareVia: 'Share', email: 'Email', rate: 'Rate us', rateQ: 'What do you think of {n}?', mobile: 'Mobile number', notes: 'Notes and feedback', send: 'Send', thanks: 'Thank you for your feedback!', thanksSub: 'Your opinion matters to us and we look forward to serving you again', viewMenu: 'View menu', pickStar: 'Please choose a rating' },
    ar: { lang: 'العربية', list: 'عرض القائمة', grid: 'عرض الشبكة', close: 'إغلاق', items: 'منتجات', site: 'الموقع', note: 'الأسعار شاملة ضريبة القيمة المضافة.',
      menu: 'المنيو', info: 'معلومات', hours: 'أوقات العمل', address: 'العنوان', phone: 'الهاتف', call: 'اتصال', wa: 'واتساب', waMsg: 'راسلنا واتساب', directions: 'الاتجاهات', reviews: 'تقييم Google', back: 'رجوع', cal: 'سعرة حرارية', share: 'مشاركة', copied: 'تم نسخ الرابط', copy: 'نسخ الرابط', shareVia: 'مشاركة', email: 'البريد', rate: 'قيّمنا', rateQ: 'ما رأيك في {n}؟', mobile: 'رقم الجوال', notes: 'الملاحظات والتقييم', send: 'إرسال', thanks: 'شكرا لك على رأيك!', thanksSub: 'رأيك يهمنا ونتطلع لخدمتك مجدداً في المستقبل', viewMenu: 'عرض القائمة', pickStar: 'يرجى اختيار التقييم' }
  };
  const ICONS = {
    insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    wa: '<path d="M3.6 20.4l1.2-4.3A8.6 8.6 0 1 1 7.9 19.2z"/><path d="M9.1 7.6c.3-.3.7-.3.9 0l1 1.6c.2.3.1.6-.1.8l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.2-.2.5-.3.8-.1l1.6 1c.3.2.3.6 0 .9l-.7.7c-.5.5-1.3.6-2 .3-2.3-1-4.1-2.8-5.1-5.1-.3-.7-.2-1.5.3-2z" fill="currentColor" stroke-width="0.6"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.4 5 4.7"/>',
    phone: '<path d="M5 3h3l2 5-2.5 1.5a11 11 0 006 6L15 13l5 2v3a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3z" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1.2" fill="currentColor"/><circle cx="3.5" cy="12" r="1.2" fill="currentColor"/><circle cx="3.5" cy="18" r="1.2" fill="currentColor"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    coffee: '<path d="M4 8h13v5a6 6 0 01-6 6H10a6 6 0 01-6-6V8z"/><path d="M17 10h1.5a2.5 2.5 0 010 5H17"/><path d="M8 2v3M12 2v3"/>',
    cold: '<path d="M6 5h12l-1.5 15.2a2 2 0 01-2 1.8h-5a2 2 0 01-2-1.8L6 5z"/><path d="M5 5h14"/><path d="M13 5l2-3"/><path d="M8 11h8"/>',
    drip: '<path d="M4 4h16l-6 8h-4L4 4z"/><path d="M12 12v3"/><path d="M6 21h12"/><path d="M8 18h8v3H8z"/>',
    cake: '<path d="M4 21V12h16v9z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 3 1.5 4 0"/><path d="M12 12V8"/><path d="M12 5c-1 1-1 2 0 3 1-1 1-2 0-3z"/>',
    tea: '<path d="M5 9h12v4a6 6 0 01-12 0V9z"/><path d="M17 10h1.5a2.5 2.5 0 010 5H17"/><path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/>',
    chat: '<path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1.1L4 20z"/>',
    send: '<path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z"/><path d="M10 13l5-5"/>',
    xlogo: '<path d="M4 4l16 16M20 4L4 20"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    sms: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h5"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    starO: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3z"/>',
    heartOk: '<path d="M11 19.5l-6.8-6.9A4.6 4.6 0 0111 6.4a4.6 4.6 0 017.6 4.9"/><circle cx="17" cy="17" r="4.6"/><path d="M15 17l1.5 1.5 2.7-2.9"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    web: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'
  };
  const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
  const RTL = ['ar', 'fa', 'he', 'ur'];

  function boot(B) {
    const root = document.documentElement, c = B.colors || {};
    for (const [k, v] of Object.entries({ bg: c.bg, fg: c.fg, muted: c.muted, accent: c.accent, accent2: c.accent2, line: c.line, ink: c.ink })) if (v) root.style.setProperty('--' + k, v);
    if (B.fontFace) {
      const st = document.createElement('style');
      st.textContent = B.fontFace.map(f => `@font-face{font-family:'${f.family}';src:url('brands/${slug}/${f.file}');font-weight:${f.weight || 'normal'};font-style:normal;font-display:swap}`).join('');
      document.head.appendChild(st);
      const f0 = B.fontFace[0];
      root.style.setProperty('--hfont', `'${f0.family}',sans-serif`);
      if (f0.role === 'both') { root.style.setProperty('--bfont', `'${f0.family}',sans-serif`); root.dataset.hcase = 'normal'; }
    }
    const fams = [B.fonts?.body, B.fonts?.heading, ...(B.fonts?.extra || [])].filter(Boolean);
    if (fams.length) {
      const l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?' + [...new Set(fams)].map(f => `family=${f.replace(/ /g, '+')}:wght@400;500;600;700;800`).join('&') + '&display=swap';
      document.head.appendChild(l);
      if (B.fonts.body) root.style.setProperty('--bfont', `'${B.fonts.body}',sans-serif`);
      if (B.fonts.heading) { root.style.setProperty('--hfont', `'${B.fonts.heading}',sans-serif`); root.dataset.hcase = 'normal'; }
    }
    if (B.qr?.theme) root.dataset.qtheme = B.qr.theme;
    const langs = B.langs || ['tr'];
    const KEY = 'lang:' + slug;
    let lang = q.get('lang');
    if (!lang) { try { lang = localStorage.getItem(KEY); } catch (e) {} }
    if (!lang) lang = B.defaultLang || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
    if (!langs.includes(lang)) lang = langs[0];
    const VKEY = 'qrview:' + slug, dv = B.qr?.defaultView || 'grid';   // varsayılan görünüm markaya göre
    let view = dv;
    try { view = localStorage.getItem(VKEY) || dv; } catch (e) {}
    const state = { lang, view };
    const draw = () => render(B, state);
    window.__qr = { setLang: l => { state.lang = l; try { localStorage.setItem(KEY, l); } catch (e) {} draw(); },
      setView: v => { state.view = v; try { localStorage.setItem(VKEY, v); } catch (e) {} document.querySelector('.items-wrap').dataset.view = v; document.querySelectorAll('.vt button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); } };
    draw();
  }

  function render(B, st) {
    const L = st.lang, T = STR[L] || STR.en, Q = B.qr || {}, base = B.baseLang || 'tr', C = B.contact || {};
    const src = p => /^(https?:|\/|data:)/.test(p) ? p : `brands/${slug}/${p}`;
    const tx = o => typeof o === 'string' ? o : (o?.[L] ?? o?.[base] ?? o?.en ?? '');
    const rtl = RTL.includes(L);
    document.documentElement.lang = L;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = `${B.name} — ${T.menu}`;

    // Fiyat: sayı ise para birimiyle biçimle (AR: "11 ر.س", EN: "SAR 11")
    const cur = B.currency || {};
    // cur.symbol === 'sar' → resmî Suudi riyal simgesi (SAMA, public domain, Wikimedia Commons) + "11.00" (referans QR menü biçimi)
    const SAR = '<svg class="sar" viewBox="0 0 1124.14 1256.39" fill="currentColor" aria-label="SAR"><path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg>';
    const rng = typeof cur.decimals === 'number' ? (n => (+n).toFixed(cur.decimals)) : (n => n);
    const price = p => typeof p === 'string' && cur.symbol === 'sar' && /^\d+(\.\d+)?\s*-\s*\d+(\.\d+)?$/.test(p)
      ? `<span class="prn" dir="ltr">${SAR}${p.split('-').map(x => rng(x.trim())).join(' – ')}</span>`
      : typeof p !== 'number' ? p
      : cur.symbol === 'sar' ? `<span class="prn" dir="ltr">${SAR}${p.toFixed(cur.decimals ?? 2)}</span>`
      : (rtl ? `${p} ${cur[L] || cur.en || ''}` : `${cur[L] || cur.en || ''} ${p}`).trim();

    // Kategorileri marka menüsünden topla
    const cats = (Q.cats || []).map((k, i) => {
      const v = B.menu[k.from[0]];
      const list = Array.isArray(v) ? v : v[k.from[1]];
      return { id: 'c' + i, name: tx(k), icon: k.icon, glyph: k.glyph, items: list || [] };
    });
    // Ürün adı: seçili dil ana ad, diğer dil ikinci satır
    const nm = m => L !== base && m[2] ? [m[2], m[0]] : [m[0], m[2]];

    const langSel = langs => `<label class="langsel">${icon('globe')}<select aria-label="Language">${langs.map(l => `<option value="${l}" ${l === L ? 'selected' : ''}>${(STR[l] || {}).lang || l}</option>`).join('')}</select></label>`;
    const file = p => Q.imgExt ? p.replace(/\.\w+$/, Q.imgExt) : p;
    const pimg = p => src((Q.imgDir || '') + file(p));
    const timg = p => src((Q.thumbDir || Q.imgDir || '') + file(p));
    let nImg = 0;   // ilk ekrandaki görseller hemen, gerisi kaydırdıkça
    const thumb = (m, glyph, big) => m[3]
      ? `<img src="${big ? pimg(m[3]) : timg(m[3])}" alt="" width="360" height="360" decoding="async" ${big || nImg++ < 6 ? 'fetchpriority="high"' : 'loading="lazy"'} onload="this.classList.add('ld')">`
      : `<span class="glyph">${icon(glyph || 'coffee')}</span>`;
    const logo = Q.wordmark
      ? `<div class="wordmark"><b>${Q.wordmark.main}</b>${Q.wordmark.sub ? `<span>${Q.wordmark.sub}</span>` : ''}</div>`
      : `<img src="${src(Q.logo || B.logo)}" alt="${B.name}" fetchpriority="high">`;
    const tel = C.phone ? C.phone.replace(/[^\d+]/g, '') : '';
    const wa = C.whatsapp ? C.whatsapp.replace(/[^\d]/g, '') : '';   // sadece doğrulanmış işletme WhatsApp'ı
    const hours = C.hours ? tx(C.hours) : null;

    document.getElementById('app').innerHTML = `
<header class="cover" ${Q.coverSquare ? 'data-sq' : ''} ${Q.coverRatio ? `data-sq style="aspect-ratio:${Q.coverRatio}"` : ''} ${Q.coverText && !Q.cover ? `data-text="${Q.coverText}"` : ''}>${Q.cover ? `<img src="${src(Q.cover)}" alt="" fetchpriority="high" decoding="async" ${Q.coverPos ? `style="object-position:${Q.coverPos}"` : ''}>` : ''}</header>
<div class="brand">
  <div class="logo">${logo}</div>
  <div class="toprow">${langSel(B.langs || ['tr'])}</div>
  <h1>${tx(Q.title) || B.name}</h1>
  ${Q.subtitle ? `<p class="sub">${tx(Q.subtitle)}</p>` : ''}
  ${C.rating ? `<a class="rating" href="${C.mapsUrl || '#'}" target="_blank" rel="noopener">${icon('star')}<b>${C.rating.score}</b><span>(${C.rating.count}) · ${T.reviews}</span></a>` : ''}
  <div class="socials">
    ${tel ? `<a href="tel:${tel}" aria-label="${T.phone}">${icon('phone')}</a>` : ''}
    ${wa ? `<a href="https://wa.me/${wa}" target="_blank" rel="noopener" aria-label="${T.wa}">${icon('wa')}</a>` : ''}
    ${C.instagram ? `<a href="https://www.instagram.com/${C.instagram}/" target="_blank" rel="noopener" aria-label="Instagram">${icon('insta')}</a>` : ''}
    ${C.tiktok ? `<a href="https://www.tiktok.com/@${C.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon('tiktok')}</a>` : ''}
    ${C.mapsUrl ? `<a href="${C.mapsUrl}" target="_blank" rel="noopener" aria-label="${T.directions}">${icon('pin')}</a>` : ''}
    ${Q.site ? `<a href="${Q.site}" aria-label="${T.site}">${icon('web')}</a>` : ''}
    ${Q.feedback ? `<button class="fbopen" aria-label="${T.rate}">${icon('star')}</button>` : ''}
  </div>
</div>
<nav class="cats" aria-label="${T.menu}">${cats.map((c, i) => `<a href="#${c.id}" class="cat ${i ? '' : 'on'}" data-id="${c.id}"><span class="ring">${c.icon ? `<img src="${timg(c.icon)}" alt="" width="80" height="80" fetchpriority="high">` : `<span class="glyph">${icon(c.glyph || 'coffee')}</span>`}</span><span class="cl">${c.name}</span></a>`).join('')}</nav>
<nav class="chips" aria-hidden="true">${cats.map((c, i) => `<a href="#${c.id}" class="chip ${i ? '' : 'on'}" data-id="${c.id}">${c.name}</a>`).join('')}</nav>

<main class="sheet">
  <span class="handle"></span>
  <div class="vt" role="group">
    <button data-v="grid" class="${st.view === 'grid' ? 'on' : ''}" aria-label="${T.grid}">${icon('grid')}</button>
    <button data-v="list" class="${st.view === 'list' ? 'on' : ''}" aria-label="${T.list}">${icon('list')}</button>
  </div>
  <div class="items-wrap" data-view="${st.view}">
  ${cats.map(c => `<section id="${c.id}" class="sec">
    <h2>${c.name}${Q.hideCount ? '' : `<small>${c.items.length} ${T.items}</small>`}</h2>
    <div class="items">${c.items.map((m, j) => { const [a, b] = nm(m); return `<button class="item ${m[3] ? '' : 'noimg'}" data-c="${c.id}" data-i="${j}">
      <span class="ith">${thumb(m, c.glyph)}</span>
      <span class="itx"><b>${a}</b>${m[4] ? `<small class="desc">${tx(m[4])}</small>` : (b ? `<small>${b}</small>` : '')}${m[5] != null ? `<small class="cal">${m[5]} ${T.cal}</small>` : ''}<span class="pr">${price(m[1])}</span></span>
    </button>`; }).join('')}</div>
  </section>`).join('')}
  </div>
  ${hours || C.address ? `<section class="info">
    <h2>${T.info}</h2>
    ${hours ? `<div class="irow">${icon('clock')}<div><small>${T.hours}</small>${hours.map(h => `<p><span>${h[0]}</span><b dir="auto">${h[1]}</b></p>`).join('')}</div></div>` : ''}
    ${C.address ? `<div class="irow">${icon('pin')}<div><small>${T.address}</small><p>${tx(C.address)}</p>${C.mapsUrl ? `<a class="ibtn" href="${C.mapsUrl}" target="_blank" rel="noopener">${T.directions}</a>` : ''}</div></div>` : ''}
    ${tel ? `<div class="irow">${icon('phone')}<div><small>${T.phone}</small><p dir="ltr">${C.phone}</p><a class="ibtn" href="tel:${tel}">${T.call}</a>${wa ? ` <a class="ibtn" href="https://wa.me/${wa}" target="_blank" rel="noopener">${T.waMsg}</a>` : ''}</div></div>` : ''}
  </section>` : ''}
  <p class="foot">${tx(Q.note) || T.note}<br>© ${new Date().getFullYear()} ${B.name}</p>
</main>

<div class="dpage" hidden role="dialog" aria-modal="true">
  <div class="dtop"><button class="dbtn dback" aria-label="${T.back}">${icon('arrow')}</button><button class="dbtn dshare" aria-label="${T.share}">${icon('share')}</button></div>
  <div class="dimg"></div><div class="dbody"></div>
</div>
${Q.feedback ? `<div class="fbp" hidden role="dialog" aria-modal="true">
  <div class="fbform"><div class="dtop"><button class="dbtn fbback" aria-label="${T.back}">${icon('arrow')}</button></div>
    <div class="fbcard"><h3>${T.rateQ.replace('{n}', tx(Q.title) || B.name)}</h3>
      <div class="fbstars" role="radiogroup">${[1,2,3,4,5].map(n => `<button type="button" data-n="${n}" role="radio" aria-label="${n}">${icon('starO')}</button>`).join('')}</div>
      <label>${T.mobile}</label><div class="fbtel" dir="ltr"><span class="flag">${Q.feedback.flag || '🇸🇦'}</span><input type="tel" inputmode="tel" value="${Q.feedback.cc || '+966'} "></div>
      <label>${T.notes}</label><textarea rows="4"></textarea></div>
    <button class="fbsend">${T.send}</button></div>
  <div class="fbdone" hidden><span class="fbicon">${icon('heartOk')}</span><h3>${T.thanks}</h3><p>${T.thanksSub}</p><button class="fbmenu">${T.viewMenu}</button></div>
</div>` : ''}
<div class="toast" hidden></div>
<div class="ssheet" hidden><div class="sscrim"></div><div class="sbox"><span class="handle"></span><b class="stitle">${T.shareVia}</b><div class="sgrid"></div></div></div>
<div class="modal" hidden><div class="scrim"></div><div class="card" role="dialog" aria-modal="true">
  <button class="x" aria-label="${T.close}">${icon('close')}</button><button class="mshare" aria-label="${T.share}">${icon('share')}</button><div class="mc"></div></div></div>`;

    // Olaylar
    document.querySelector('.langsel select').onchange = e => window.__qr.setLang(e.target.value);
    document.querySelectorAll('.vt button').forEach(b => b.onclick = () => window.__qr.setView(b.dataset.v));
    const modal = document.querySelector('.modal');
    const close = () => { modal.classList.remove('open'); setTimeout(() => modal.hidden = true, 250); document.body.style.overflow = ''; };
    // Tam ekran ürün sayfası (referans QR menü düzeni) + paylaşılabilir link (#item=c0-3)
    const dpage = document.querySelector('.dpage');
    const openPage = (cid, i, push) => {
      const c = cats.find(x => x.id === cid), m = c && c.items[i]; if (!m) return;
      const [a, b] = nm(m);
      dpage.querySelector('.dimg').innerHTML = m[3] ? `<img src="${pimg(m[3])}" alt="${a}">` : `<span class="glyph">${icon(c.glyph || 'coffee')}</span>`;
      dpage.querySelector('.dbody').innerHTML = `<h3>${a}</h3>${b ? `<p class="d2">${b}</p>` : ''}<span class="dcat">${c.name}</span>${m[4] ? `<p class="ddesc">${tx(m[4])}</p>` : ''}<span class="pr big">${price(m[1])}</span>`;
      dpage.hidden = false; document.body.classList.add('dopen'); dpage.scrollTop = 0;
      dpage.dataset.cid = cid; dpage.dataset.i = i; dpage.dataset.name = a;
      if (push) history.pushState({ item: cid + '-' + i }, '', '#item=' + cid + '-' + i);
    };
    const closePage = () => { dpage.hidden = true; document.body.classList.remove('dopen'); };
    dpage.querySelector('.dback').onclick = () => { if (history.state?.item) history.back(); else { closePage(); history.replaceState(null, '', location.pathname + location.search); } };
    window.onpopstate = () => { const h = location.hash.match(/item=(c\d+)-(\d+)/); if (h) openPage(h[1], +h[2], false); else closePage(); };
    const toast = msg => { const t = document.querySelector('.toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 1800); };
    // Paylaş: telefonun paylaşım menüsü, yoksa linki kopyala. Link (#item=c0-3) ürünü doğrudan açar.
    const share = async (cid, i, name) => {
      const url = location.origin + location.pathname + location.search + '#item=' + cid + '-' + i;
      const data = { title: `${name} · ${B.name}`, url };
      if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e.name === 'AbortError') return; } }
      openSheet(data);
    };
    // Kendi paylaşım panelimiz (https olmayan ortamlar / paylaşım menüsü olmayan tarayıcılar)
    const ssheet = document.querySelector('.ssheet');
    const copyText = async t => { try { await navigator.clipboard.writeText(t); } catch (_) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } toast(T.copied); };
    const openSheet = ({ title, url }) => {
      const e = encodeURIComponent, msg = title + ' ' + url;
      const opts = [
        ['chat', 'WhatsApp', '#25d366', 'https://wa.me/?text=' + e(msg)],
        ['send', 'Telegram', '#2aa5e0', 'https://t.me/share/url?url=' + e(url) + '&text=' + e(title)],
        ['xlogo', 'X', '#111', 'https://twitter.com/intent/tweet?url=' + e(url) + '&text=' + e(title)],
        ['fb', 'Facebook', '#1877f2', 'https://www.facebook.com/sharer/sharer.php?u=' + e(url)],
        ['mail', T.email, '#6b7280', 'mailto:?subject=' + e(title) + '&body=' + e(msg)],
        ['sms', 'SMS', '#34c759', 'sms:?&body=' + e(msg)],
        ['link', T.copy, 'var(--accent)', '']
      ];
      ssheet.querySelector('.sgrid').innerHTML = opts.map(o => o[3]
        ? `<a href="${o[3]}" target="_blank" rel="noopener" class="sopt"><span style="background:${o[2]}">${icon(o[0])}</span>${o[1]}</a>`
        : `<button class="sopt scopy"><span style="background:${o[2]}">${icon(o[0])}</span>${o[1]}</button>`).join('');
      ssheet.querySelector('.scopy').onclick = () => { copyText(url); closeSheet(); };
      ssheet.querySelectorAll('a.sopt').forEach(a => a.addEventListener('click', () => setTimeout(closeSheet, 300)));
      ssheet.hidden = false; requestAnimationFrame(() => ssheet.classList.add('open'));
    };
    const closeSheet = () => { ssheet.classList.remove('open'); setTimeout(() => ssheet.hidden = true, 220); };
    ssheet.querySelector('.sscrim').onclick = closeSheet;
    dpage.querySelector('.dshare').onclick = () => share(dpage.dataset.cid, dpage.dataset.i, dpage.dataset.name);
    modal.querySelector('.mshare').onclick = () => share(modal.dataset.cid, modal.dataset.i, modal.dataset.name);
    // Alttan açılan ürün kartı
    const openModal = (cid, i) => {
      const c = cats.find(x => x.id === cid), m = c && c.items[i]; if (!m) return;
      const [a, b] = nm(m);
      modal.querySelector('.mc').innerHTML = `<div class="mimg ${m[3] ? '' : 'noimg'}" ${m[3] ? `style="background-image:url('${timg(m[3])}'),linear-gradient(180deg,var(--accent2),#fff)"` : ''}>${thumb(m, c.glyph, true)}</div><span class="mcat">${c.name}</span><h3>${a}</h3>${b ? `<p class="m2">${b}</p>` : ''}${m[4] ? `<p class="mdesc">${tx(m[4])}</p>` : ''}${m[5] != null ? `<p class="mcal">${m[5]} ${T.cal}</p>` : ''}<span class="pr big">${price(m[1])}</span>`;
      modal.dataset.cid = cid; modal.dataset.i = i; modal.dataset.name = a;
      modal.hidden = false; requestAnimationFrame(() => modal.classList.add('open')); document.body.style.overflow = 'hidden';
    };
    { const h = location.hash.match(/item=(c\d+)-(\d+)/); if (h) (Q.detail === 'page' ? openPage(h[1], +h[2], false) : openModal(h[1], +h[2])); }
    document.querySelectorAll('.item').forEach(el => el.onclick = () => {
      if (Q.detail === 'page') return openPage(el.dataset.c, +el.dataset.i, true);
      openModal(el.dataset.c, +el.dataset.i);
    });
    // Parmak ürüne değer değmez büyük görseli önceden çek
    const pre = new Set();
    document.querySelectorAll('.item').forEach(el => el.addEventListener('pointerdown', () => {
      const m = cats.find(x => x.id === el.dataset.c).items[+el.dataset.i];
      if (m[3] && !pre.has(m[3])) { pre.add(m[3]); new Image().src = pimg(m[3]); }
    }, { passive: true }));
    modal.querySelector('.scrim').onclick = close; modal.querySelector('.x').onclick = close;
    document.onkeydown = e => { if (e.key === 'Escape' && !modal.hidden) close(); };

    // Değerlendirme sayfası. Gönderim hedefi sonra: qr.feedback.whatsapp (wa.me) veya qr.feedback.email (mailto). Hedef yoksa sadece teşekkür ekranı.
    const fbp = document.querySelector('.fbp');
    if (fbp) {
      let rating = 0;
      const stars = fbp.querySelectorAll('.fbstars button');
      const paint = () => stars.forEach(b => { const on = +b.dataset.n <= rating; b.classList.toggle('on', on); b.setAttribute('aria-checked', on && +b.dataset.n === rating); b.innerHTML = icon(on ? 'star' : 'starO'); });
      stars.forEach(b => b.onclick = () => { rating = +b.dataset.n; paint(); });
      const openFb = () => { rating = 0; paint(); fbp.querySelector('textarea').value = ''; fbp.querySelector('.fbform').hidden = false; fbp.querySelector('.fbdone').hidden = true; fbp.hidden = false; document.body.classList.add('dopen'); fbp.scrollTop = 0; };
      const closeFb = () => { fbp.hidden = true; document.body.classList.remove('dopen'); };
      document.querySelector('.fbopen').onclick = openFb;
      fbp.querySelector('.fbback').onclick = closeFb; fbp.querySelector('.fbmenu').onclick = closeFb;
      fbp.querySelector('.fbsend').onclick = () => {
        if (!rating) { toast(T.pickStar); return; }
        const tel = fbp.querySelector('input').value.trim(), note = fbp.querySelector('textarea').value.trim();
        const msg = `${B.name} · ${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)\n${T.mobile}: ${tel}\n${note}`;
        const F = Q.feedback;
        if (F.whatsapp) window.open('https://wa.me/' + String(F.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(msg), '_blank');
        else if (F.email) location.href = 'mailto:' + F.email + '?subject=' + encodeURIComponent(B.name + ' – ' + T.rate) + '&body=' + encodeURIComponent(msg);
        fbp.querySelector('.fbform').hidden = true; fbp.querySelector('.fbdone').hidden = false; fbp.scrollTop = 0;
      };
    }

    // Kategoriye kaydır (yapışkan çubuğun altında kalsın)
    document.querySelectorAll('.cat, .chip').forEach(a => a.onclick = e => {
      e.preventDefault();
      const t = document.getElementById(a.dataset.id);
      scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' });
    });
    // Aktif kategori + yapışkan çip çubuğu
    const chips = document.querySelector('.chips'), catsEl = document.querySelector('.cats');
    const setActive = id => {
      document.querySelectorAll('.cat, .chip').forEach(x => x.classList.toggle('on', x.dataset.id === id));
      const ch = chips.querySelector(`.chip[data-id="${id}"]`);
      if (ch) ch.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    };
    const onScroll = () => {
      chips.classList.toggle('show', catsEl.getBoundingClientRect().bottom < 0);
      let cur = cats[0]?.id;
      for (const c of cats) if (document.getElementById(c.id).getBoundingClientRect().top < 120) cur = c.id;
      if (cur !== onScroll.cur) { onScroll.cur = cur; if (chips.classList.contains('show')) setActive(cur); else document.querySelectorAll('.cat, .chip').forEach(x => x.classList.toggle('on', x.dataset.id === cur)); }
    };
    onScroll.cur = null;
    window.onscroll = onScroll; onScroll();
  }
})();
