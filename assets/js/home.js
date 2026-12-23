/* MUSE ATELIER — home page */
(function () {
  'use strict';
  var M = window.Muse;

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function renderHero(cfg) {
    var hero = (cfg.brand || {}).hero || {};
    if (hero.eyebrow) document.getElementById('hero-eyebrow').textContent = hero.eyebrow;
    if (hero.title) document.getElementById('hero-title').textContent = hero.title;
    if (hero.subtitle) document.getElementById('hero-sub').textContent = hero.subtitle;
    if (hero.image) document.getElementById('hero-image').src = hero.image;
    if (hero.buttonText) document.getElementById('hero-cta').textContent = hero.buttonText;
    if (hero.buttonLink) document.getElementById('hero-cta').setAttribute('href', hero.buttonLink);
  }

  function cardHtml(p, catName) {
    var rate = M.discountRate(p);
    var img = p.images[0];
    var swatches = p.colors.slice(0, 5).map(function (c) { return M.colorDot(c); }).join('');
    if (p.colors.length > 5) swatches += '<span class="swatch-more">+' + (p.colors.length - 5) + '</span>';
    return '<article class="product-card">' +
      '<a href="product.html?id=' + encodeURIComponent(p.id) + '" class="card-media">' +
      (p.badge ? '<span class="card-badge">' + p.badge + '</span>' : '') +
      '<img src="' + img + '" alt="' + p.name + '" loading="lazy">' +
      '<span class="card-quick"><span class="btn">자세히 보기</span></span>' +
      '</a>' +
      '<div class="card-body">' +
      '  <span class="card-cat">' + catName + '</span>' +
      '  <a class="card-name" href="product.html?id=' + encodeURIComponent(p.id) + '">' + p.name + '</a>' +
      '  <p class="card-sub">' + p.subtitle + '</p>' +
      '  <div class="card-price-row">' +
      (rate ? '<span class="card-discount">' + rate + '%</span>' : '') +
      '    <span class="card-price">' + M.won(p.price) + '</span>' +
      (p.originalPrice ? '<span class="card-orig">' + M.won(p.originalPrice) + '</span>' : '') +
      '  </div>' +
      '  <div class="card-meta"><span class="star">★ ' + p.rating.toFixed(1) + '</span><span>리뷰 ' + Number(p.reviewCount).toLocaleString('ko-KR') + '</span><span>· ' + p.soldCount + ' 판매</span></div>' +
      '  <div class="card-swatches">' + swatches + '</div>' +
      '</div>' +
      '</article>';
  }

  function init() {
    M.loadData().then(function (data) {
      var cfg = data.config;
      var products = data.products.products;
      var cats = data.products.categories;
      var catMap = {};
      cats.forEach(function (c) { catMap[c.id] = c.name; });

      M.renderHeader();
      M.renderFooter();
      renderHero(cfg);

      var active = param('cat') || 'all';
      if (!catMap[active]) active = 'all';

      var tabs = document.getElementById('category-tabs');
      var grid = document.getElementById('product-grid');

      function drawTabs() {
        tabs.innerHTML = cats.map(function (c) {
          return '<button class="category-tab' + (c.id === active ? ' active' : '') + '" type="button" data-cat="' + c.id + '">' + c.name + '</button>';
        }).join('');
        tabs.querySelectorAll('.category-tab').forEach(function (b) {
          b.addEventListener('click', function () {
            active = b.dataset.cat;
            history.replaceState(null, '', active === 'all' ? 'index.html#collection' : 'index.html?cat=' + encodeURIComponent(active) + '#collection');
            drawTabs();
            drawGrid();
          });
        });
      }

      function drawGrid() {
        var list = products.filter(function (p) { return active === 'all' || p.category === active; });
        grid.innerHTML = list.map(function (p) { return cardHtml(p, catMap[p.category] || ''); }).join('');
      }

      drawTabs();
      drawGrid();
    }).catch(function (e) {
      document.getElementById('product-grid').innerHTML = '<p style="grid-column:1/-1;color:var(--muted)">상품 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>';
      console.error(e);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
