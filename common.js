/* =========================================================
   とうじょうRMO 共通スクリプト common.js
   ・ヘッダー（メニューバー）とフッターをここで一括生成
     → 各ページには <div id="site-header"></div> と
        <div id="site-footer"></div> を置くだけでOK。
        メニュー・フッターの修正は、このファイル1か所だけで済みます。
     → 修正後は「python tools/sync_chrome.py」を実行してください。
        検索エンジン向けに、同じ中身を各HTMLにも静的に書き込みます（SEO対策）。
   ・ファビコン（サイトのアイコン）もここで全ページに設定
   ・Microsoft Clarity のプロジェクトID（CLARITY_ID）もここで管理
   ・ヘッダーのスクロール制御 / ハンバーガーメニュー / reveal も担当
   ========================================================= */

/* ---------- Microsoft Clarity（アクセス解析：ヒートマップ・操作の録画） ----------
   ・ここにプロジェクトIDを書いて「python tools/sync_chrome.py」を実行すると、
     全ページの <head> に Clarity の計測タグが書き込まれます。
   ・計測を止めたいときは '' （空）にして、同じく再実行してください。
   ・この値は tools/sync_chrome.py が読むためのものです（ブラウザ側では使いません）。 */
const CLARITY_ID = 'zjlnmoalsy';

/* ---------- 共通ファビコン（タブ・ブックマーク・ホーム画面のアイコン） ----------
   ・アイコンの追加・差し替えは FAVICONS を直すだけで全ページに反映されます。
   ・画像は images/ フォルダに置いてください。
   ・画像を差し替えたときは FAVICON_VER の数字を上げると、ブラウザの古い記憶を無視して再読込されます。 */
const FAVICON_VER = '2';

/* サイトのルートURL（common.js の場所を基準に算出）
   → article/ など下の階層のページからでも、メニュー・フッター・アイコンのリンクが正しく効きます */
const SITE_BASE = (function(){
  try { return new URL('.', document.currentScript.src).href; } catch(e){ return '/'; }
})();
const FAVICONS = [
  { rel:'icon',             href:'images/favicon.ico', sizes:'any' },
  { rel:'icon',             href:'images/favicon.png', type:'image/png', sizes:'192x192' },
  { rel:'apple-touch-icon', href:'images/apple-touch-icon.png', sizes:'180x180' }
];
(function injectFavicons(){
  const head = document.head || document.getElementsByTagName('head')[0];
  if(!head) return;
  /* 既存のアイコン指定を取り除いてから入れ直す（重複・古い指定の防止） */
  head.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]').forEach(l=>l.remove());
  FAVICONS.forEach(f=>{
    const link = document.createElement('link');
    Object.entries(f).forEach(([k,v])=>link.setAttribute(k, k==='href' ? `${SITE_BASE}${v}?v=${FAVICON_VER}` : v));
    head.appendChild(link);
  });
})();

/* ---------- 共通メニューバー（ヘッダー） ---------- */
const HEADER_HTML = `
<header id="hdr">
  <div class="wrap nav">
    <a href="${SITE_BASE}" class="logo has-mark"><img src="${SITE_BASE}images/rmo-logo.webp" alt="" class="logo-mark" width="44" height="44" decoding="async"><span class="logo-text">とうじょうRMO<small>兵庫県加東市 東条地域</small></span></a>
    <nav class="nav-links" id="navlinks">
      <a href="${SITE_BASE}" data-nav="index.html">HOME</a>
      <a href="${SITE_BASE}about.html" data-nav="about.html">RMOとは</a>
      <a href="${SITE_BASE}solutions.html" data-nav="solutions.html">3つの目的</a>
      <a href="${SITE_BASE}challenges.html" data-nav="challenges.html">地域の課題</a>
      <a href="${SITE_BASE}article/" data-nav="article">コラム</a>
      <a href="${SITE_BASE}#news">お知らせ</a>
      <a href="${SITE_BASE}contact.html">お問合せ</a>
      <a href="https://lin.ee/p6sXYif" class="btn-nav btn-line" target="_blank" rel="noopener"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 3.95 3.55 7.24 8.35 7.89.33.07.77.22.88.5.1.25.07.65.03.9l-.14.85c-.04.25-.2.98.86.53 1.06-.45 5.73-3.38 7.82-5.78C21.24 14.3 22 12.74 22 11c0-4.42-4.48-8-10-8z"/></svg>公式LINEで最新情報</a>
    </nav>
    <button class="burger" id="burger" aria-label="menu"><span></span><span></span><span></span></button>
  </div>
</header>`;

/* ---------- 共通フッター ---------- */
const FOOTER_HTML = `
<footer>
  <div class="wrap">
    <div class="foot-top">
      <div>
        <div class="logo">とうじょうRMO<small>兵庫県加東市 東条地域</small></div>
        <p>岡本・森・南山の3地区が協力し、農地を守り、地域資源を活かし、暮らしを支える農村型地域運営組織です。</p>
      </div>
      <div class="foot-nav">
        <div class="foot-col">
          <h5>Contents</h5>
          <a href="${SITE_BASE}about.html">RMOとは</a>
          <a href="${SITE_BASE}solutions.html">3つの目的</a>
          <a href="${SITE_BASE}challenges.html">地域の課題</a>
          <a href="${SITE_BASE}yamadanishiki.html">山田錦とは</a>
          <a href="${SITE_BASE}tojo-yamadanishiki.html">山田錦の特A地区とは</a>
          <a href="${SITE_BASE}contact.html">お問合せ</a>
        </div>
        <div class="foot-col">
          <h5>Column</h5>
          <a href="${SITE_BASE}article/">コラム一覧</a>
          <a href="${SITE_BASE}article/article_rmo.html">農村RMO採択と等身大の記録</a>
          <a href="${SITE_BASE}article/article_rtkvrs.html">RTK・VRSと自動操舵</a>
          <a href="${SITE_BASE}article/article_wataras.html">水田の水位管理の自動化</a>
          <a href="${SITE_BASE}article/article_yamadanishiki.html">山田錦の高温障害対策</a>
          <a href="${SITE_BASE}article/article_tetsu.html">遊離酸化鉄と秋落ち</a>
          <a href="${SITE_BASE}article/article_kensa.html">山田錦の等級と検査規格</a>
        </div>
        <div class="foot-col">
          <h5>Links</h5>
          <a href="https://www.city.kato.lg.jp/" target="_blank" rel="noopener">加東市役所</a>
          <a href="https://www.welovetojo.com/" target="_blank" rel="noopener">We Love シン東条</a>
          <a href="https://sites.google.com/view/okamotoeinou/" target="_blank" rel="noopener">岡本営農互助会</a>
          <a href="https://store.yamadanishiki.com/" target="_blank" rel="noopener">とうじょう米</a>
        </div>
      </div>
    </div>
    <div class="foot-bot"><p>© 2026 とうじょうRMO ｜ 兵庫県加東市東条地域</p></div>
  </div>
</footer>`;

/* ---------- ヘッダー / フッターの挿入 ---------- */
(function injectChrome(){
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  if(headerSlot) headerSlot.outerHTML = HEADER_HTML;
  if(footerSlot) footerSlot.outerHTML = FOOTER_HTML;

  /* いま開いているページのメニューを強調（任意） */
  /* article/ 配下（コラム一覧・各記事）は「コラム」を強調 */
  const page = /\/article\//.test(location.pathname) ? 'article' : (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a[data-nav]').forEach(a=>{
    if(a.getAttribute('data-nav') === page){
      a.classList.add('current');
      a.setAttribute('aria-current','page');
    }
  });
})();

/* ---------- ヘッダーのスクロール制御 ---------- */
const hdr = document.getElementById('hdr');
if(hdr){
  addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>30));
}

/* ---------- ハンバーガーメニュー ---------- */
const burger = document.getElementById('burger');
const nav = document.getElementById('navlinks');
function toggleMenu(open){
  if(!nav || !burger) return;
  const o = open!==undefined ? open : !nav.classList.contains('open');
  nav.classList.toggle('open',o);
  burger.classList.toggle('open',o);
  document.body.style.overflow = o ? 'hidden' : '';
}
if(burger && nav){
  burger.addEventListener('click',()=>toggleMenu());
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
}

/* ---------- reveal（スクロールで表示） ---------- */
const io = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ---------- コラム記事：スマホ用クイックメニュー（トップ／一覧／上へ／LINE） ----------
   少しスクロールしたら表示。ページ最下部（フッター）付近では隠して重なりを防ぐ */
const dock = document.querySelector('.column-dock');
if(dock){
  const onScroll = ()=>{
    const nearEnd = innerHeight + scrollY > document.documentElement.scrollHeight - 260;
    dock.classList.toggle('show', scrollY > 420 && !nearEnd);
  };
  addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  const top = dock.querySelector('[data-to-top]');
  if(top) top.addEventListener('click', e=>{ e.preventDefault(); scrollTo({top:0, behavior:'smooth'}); });
}
