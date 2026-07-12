/* SAPMOK — shared marks + behaviour.
   The sprite is injected once per page so every mark is drawn from a single source.
   On Shopify this becomes snippets/sapmok-marks.liquid rendered in theme.liquid. */

(function () {
  var SPRITE = [
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>',

    /* The stint — the wader that flies the long way round (from Moodboard Vol. I) */
    '<g id="stint">',
    '<path d="M6,30 L20,24 C32,14 54,12 64,17 C67,9 76,7 81,11 L96,14 L81,16.5 C84,22 81,29 74,32 C66,42 48,46 36,44 C28,43 16,38 6,30 Z"/>',
    '<path d="M46,45 L44,60 M44,60 L40,66 M44,60 L48,66 M58,44 L60,60 M60,60 L56,66 M60,60 L64,66" fill="none" stroke-width="2.6" stroke-linecap="round"/>',
    '</g>',

    /* The spoor — a single track, three toes walking */
    '<g id="spoor" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">',
    '<path d="M7.5,16 L3.5,7 M7.5,16 L7.5,5 M7.5,16 L11.5,7"/>',
    '<ellipse cx="7.5" cy="18.4" rx="2.6" ry="1.8" fill="currentColor" stroke="none"/>',
    '</g>',

    /* The Spoor Crown — three points, each point a track. Crowned by the trail, not by birth. */
    '<g id="spoorcrown">',
    '<use href="#spoor" transform="translate(0,6) scale(0.42)"/>',
    '<use href="#spoor" transform="translate(7,0) scale(0.5)"/>',
    '<use href="#spoor" transform="translate(15,6) scale(0.42)"/>',
    '</g>',

    /* The crowned stint — primary mark */
    '<g id="crownedstint">',
    '<use href="#stint" transform="translate(0,14)"/>',
    '<use href="#spoorcrown" transform="translate(66,0)"/>',
    '</g>',

    /* Civet print — ink on stint sand */
    '<pattern id="civetSand" width="156" height="118" patternUnits="userSpaceOnUse">',
    '<rect width="156" height="118" fill="#D8C9A8"/>',
    '<path fill="#26221C" d="M22,26 C14,17 28,7 40,12 C52,7 60,20 52,29 C46,38 28,36 22,26 Z"/>',
    '<path fill="#4A3F2E" d="M88,18 C82,10 94,3 104,7 C114,4 120,15 113,22 C106,29 92,27 88,18 Z"/>',
    '<path fill="#26221C" d="M132,52 C126,44 138,36 148,41 C158,38 156,52 150,58 C143,64 135,60 132,52 Z"/>',
    '<path fill="#26221C" d="M46,74 C40,66 52,58 62,63 C72,60 76,72 69,79 C61,86 50,83 46,74 Z"/>',
    '<path fill="#4A3F2E" d="M104,86 C98,78 110,70 120,75 C130,72 134,84 127,91 C119,98 108,95 104,86 Z"/>',
    '<path fill="#26221C" d="M6,96 C2,90 10,84 18,87 C26,85 28,95 22,100 C16,105 8,103 6,96 Z"/>',
    '<circle cx="72" cy="34" r="4" fill="#26221C"/><circle cx="14" cy="58" r="3.4" fill="#4A3F2E"/>',
    '<circle cx="120" cy="34" r="3" fill="#26221C"/><circle cx="86" cy="58" r="3.6" fill="#26221C"/>',
    '<circle cx="146" cy="102" r="3.2" fill="#26221C"/><circle cx="36" cy="106" r="3" fill="#4A3F2E"/>',
    '<circle cx="98" cy="108" r="2.6" fill="#26221C"/><circle cx="140" cy="14" r="2.8" fill="#26221C"/>',
    '</pattern>',

    /* Civet print — ink on cuckoo green */
    '<pattern id="civetGreen" width="156" height="118" patternUnits="userSpaceOnUse">',
    '<rect width="156" height="118" fill="#3E4A2E"/>',
    '<path fill="#1F2617" d="M22,26 C14,17 28,7 40,12 C52,7 60,20 52,29 C46,38 28,36 22,26 Z"/>',
    '<path fill="#161b10" d="M88,18 C82,10 94,3 104,7 C114,4 120,15 113,22 C106,29 92,27 88,18 Z"/>',
    '<path fill="#1F2617" d="M132,52 C126,44 138,36 148,41 C158,38 156,52 150,58 C143,64 135,60 132,52 Z"/>',
    '<path fill="#1F2617" d="M46,74 C40,66 52,58 62,63 C72,60 76,72 69,79 C61,86 50,83 46,74 Z"/>',
    '<path fill="#161b10" d="M104,86 C98,78 110,70 120,75 C130,72 134,84 127,91 C119,98 108,95 104,86 Z"/>',
    '<path fill="#1F2617" d="M6,96 C2,90 10,84 18,87 C26,85 28,95 22,100 C16,105 8,103 6,96 Z"/>',
    '<circle cx="72" cy="34" r="4" fill="#1F2617"/><circle cx="14" cy="58" r="3.4" fill="#161b10"/>',
    '<circle cx="120" cy="34" r="3" fill="#1F2617"/><circle cx="86" cy="58" r="3.6" fill="#1F2617"/>',
    '<circle cx="146" cy="102" r="3.2" fill="#1F2617"/><circle cx="36" cy="106" r="3" fill="#161b10"/>',
    '<circle cx="98" cy="108" r="2.6" fill="#1F2617"/><circle cx="140" cy="14" r="2.8" fill="#1F2617"/>',
    '</pattern>',

    /* Scene silhouettes for photography placeholders */
    '<g id="acacia">',
    '<path d="M0,96 L200,96 L200,100 L0,100 Z"/>',
    '<path d="M96,96 C97,78 95,62 92,52 L88,54 C84,46 82,40 84,34 L96,44 L104,30 L108,42 L118,32 L116,46 C120,44 124,44 128,46 L112,54 C106,64 102,80 104,96 Z"/>',
    '<path d="M46,34 C58,22 88,14 110,16 C134,12 158,20 164,30 C170,28 176,30 178,34 C170,40 152,42 138,40 C120,46 84,46 68,40 C56,42 44,40 40,36 C41,35 43,34 46,34 Z"/>',
    '</g>',
    '<g id="ridge"><path d="M0,60 L34,34 L58,48 L92,20 L128,44 L152,32 L178,50 L200,42 L200,100 L0,100 Z"/></g>',
    '<g id="flock" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">',
    '<path d="M4,14 Q9,8 14,14 M14,14 Q19,8 24,14"/>',
    '<path d="M40,8 Q44,3 48,8 M48,8 Q52,3 56,8"/>',
    '<path d="M74,18 Q78,13 82,18 M82,18 Q86,13 90,18"/>',
    '<path d="M104,6 Q107,2 110,6 M110,6 Q113,2 116,6"/>',
    '</g>',
    '<g id="kudu">',
    '<path d="M20,96 L24,70 C20,58 24,44 34,38 C36,28 44,20 50,20 C52,12 58,6 62,8 C58,14 56,20 58,24 C64,10 74,4 78,8 C70,14 66,24 66,32 L74,40 C86,44 96,54 96,66 L92,96 L86,96 L88,68 L74,58 L60,60 L48,54 L38,62 L34,96 Z"/>',
    '</g>',
    '</defs></svg>'
  ].join('');

  function init() {
    var holder = document.createElement('div');
    holder.innerHTML = SPRITE;
    document.body.insertBefore(holder.firstChild, document.body.firstChild);

    var toggle = document.querySelector('.nav-toggle');
    var mobile = document.querySelector('.mobile-nav');
    if (toggle && mobile) {
      toggle.addEventListener('click', function () {
        mobile.classList.toggle('open');
        toggle.setAttribute('aria-expanded', mobile.classList.contains('open'));
      });
    }

    /* size / filter selection (design stub — Shopify variant picker replaces this) */
    document.querySelectorAll('.sizes').forEach(function (group) {
      group.addEventListener('click', function (e) {
        if (e.target.tagName !== 'BUTTON') return;
        group.querySelectorAll('button').forEach(function (b) { b.classList.remove('sel'); });
        e.target.classList.add('sel');
      });
    });
    document.querySelectorAll('.filters').forEach(function (group) {
      group.addEventListener('click', function (e) {
        var btn = e.target.closest('button'); if (!btn) return;
        group.querySelectorAll('button').forEach(function (b) { b.classList.remove('sel'); });
        btn.classList.add('sel');
        var cat = btn.getAttribute('data-cat');
        document.querySelectorAll('[data-category]').forEach(function (card) {
          card.style.display = (cat === 'all' || card.getAttribute('data-category') === cat) ? '' : 'none';
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
