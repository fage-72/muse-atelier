/* MUSE ATELIER — product detail page */
(function () {
  'use strict';
  var M = window.Muse;

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function init() {
    M.loadData().then(function (data) {
      M.renderHeader();
      M.renderFooter();
      var cfg = data.config;
      var products = data.products.products;
      var cats = data.products.categories;
      var catMap = {};
      cats.forEach(function (c) { catMap[c.id] = c.name; });

      var id = param('id');
      var p = M.findProduct(id);
      var root = document.getElementById('pdp-root');
      if (!p) {
        root.innerHTML = '<div style="padding:120px 0;text-align:center"><p style="color:var(--muted)">상품을 찾을 수 없습니다.</p><p style="margin-top:18px"><a class="btn btn-outline" href="index.html#collection">컬렉션으로 돌아가기</a></p></div>';
        return;
      }
      document.title = p.name + ' — MUSE ATELIER';

      var state = {
        image: p.images[0],
        color: p.colors[0],
        size: p.sizes[0],
        qty: 1
      };
      if (p.colorImages && p.colorImages[state.color]) state.image = p.colorImages[state.color];

      var rate = M.discountRate(p);
      var ship = cfg.shipping || {};
      var shipNote = !Number(ship.fee || 0)
        ? (ship.note || '전 상품 무료배송')
        : ((ship.freeThreshold ? (M.won(ship.freeThreshold) + ' 이상 무료배송 · 그 아래 ' + M.won(ship.fee)) : '무료배송') + (ship.note ? ' · ' + ship.note : ''));

      root.innerHTML =
        '<nav class="crumbs"><a href="index.html">홈</a> &nbsp;/&nbsp; <a href="index.html?cat=' + encodeURIComponent(p.category) + '#collection">' + esc(catMap[p.category] || '') + '</a> &nbsp;/&nbsp; <span>' + esc(p.name) + '</span></nav>' +
        '<section class="pdp">' +
        '  <div class="gallery">' +
        '    <div class="gallery-thumbs" id="gallery-thumbs"></div>' +
        '    <div class="gallery-main"><img id="gallery-main-img" src="' + state.image + '" alt="' + esc(p.name) + '"><span class="gallery-nav" id="gallery-count"></span></div>' +
        '  </div>' +
        '  <div class="pdp-info">' +
        (p.badge ? '<span class="card-badge" style="position:static;display:inline-block;margin-bottom:12px">' + esc(p.badge) + '</span>' : '') +
        '    <p class="p-cat">' + esc(catMap[p.category] || '') + '</p>' +
        '    <h1>' + esc(p.name) + '</h1>' +
        '    <p class="pdp-sub">' + esc(p.subtitle) + '</p>' +
        '    <div class="pdp-rating"><span class="stars">' + M.stars(p.rating) + '</span><span>★ ' + p.rating.toFixed(1) + '</span><span>리뷰 ' + Number(p.reviewCount).toLocaleString('ko-KR') + '건</span><span>· ' + esc(p.soldCount) + ' 판매</span></div>' +
        '    <div class="pdp-price">' +
        (rate ? '<span class="pdp-discount">' + rate + '%</span>' : '') +
        '      <span class="price" id="pdp-price">' + M.won(p.price) + '</span>' +
        (p.originalPrice ? '<span class="pdp-orig">' + M.won(p.originalPrice) + '</span>' : '') +
        '    </div>' +
        '    <p class="pdp-summary">' + esc(p.summary) + '</p>' +
        '    <p class="pdp-notice">' + esc(shipNote) + '</p>' +
        '    <div class="opt-block">' +
        '      <div class="opt-label">색상 <span id="color-selected">' + esc(state.color) + '</span></div>' +
        '      <div class="opt-chips" id="color-chips"></div>' +
        '    </div>' +
        '    <div class="opt-block">' +
        '      <div class="opt-label">사이즈 <span id="size-selected">' + esc(state.size) + '</span></div>' +
        '      <div class="opt-chips" id="size-chips"></div>' +
        '      <p class="size-advice">' + esc(p.sizeAdvice || '') + '</p>' +
        '    </div>' +
        '    <div class="opt-block">' +
        '      <div class="opt-label">수량</div>' +
        '      <div class="qty-box" style="border-color:var(--line-strong)"><button type="button" id="qty-minus" aria-label="수량 빼기">−</button><span id="qty-val">1</span><button type="button" id="qty-plus" aria-label="수량 더하기">+</button></div>' +
        '    </div>' +
        '    <div class="pdp-total"><span>총 상품 금액 <small style="color:var(--muted)">(배송비 별도)</small></span><strong id="pdp-total">' + M.won(p.price * state.qty) + '</strong></div>' +
        '    <div class="pdp-buy-row">' +
        '      <button class="btn btn-outline" type="button" id="add-cart-btn">장바구니 담기</button>' +
        '      <button class="btn" type="button" id="buy-now-btn">바로 주문하기</button>' +
        '    </div>' +
        '    <div class="pdp-accordion">' +
        '      <details open><summary>상품 정보</summary><div class="accordion-body">' +
        '        <table class="info-table">' +
        '          <tr><th>소재</th><td>' + esc(p.info.material) + '</td></tr>' +
        '          <tr><th>두께감</th><td>' + esc(p.info.thickness) + '</td></tr>' +
        '          <tr><th>핏 / 실루엣</th><td>' + esc(p.info.fit) + '</td></tr>' +
        '          <tr><th>계절감</th><td>' + esc(p.info.season) + '</td></tr>' +
        '          <tr><th>디테일</th><td>' + esc(p.info.details) + '</td></tr>' +
        '        </table>' +
        '        <ul class="highlight-list">' + (p.highlights || []).map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' +
        '      </div></details>' +
        '      <details><summary>배송 안내</summary><div class="accordion-body">' + esc(shipNote) + '<br><b>해외 직배송(구매대행)</b> 상품입니다. 입금 확인 후 해외 현지 발주가 진행되며 평균 <b>영업일 기준 5~10일</b> 소요됩니다. (현지 물류 및 세관 통관 사정에 따라 일부 변동될 수 있습니다)<br>수령인 명의의 <b>개인통관고유부호(P + 숫자 12자리)</b> 입력이 필수이며, 1회 미화 150달러 이하 자가사용 목적은 관·부가세가 면제됩니다.<br>통관·배송 진행 상태는 <a href="orders.html">주문 조회</a>에서 확인하실 수 있습니다.</div></details>' +
        '      <details><summary>교환 · 반품 안내</summary><div class="accordion-body">해외 직배송(구매대행) 상품입니다. 통관 진행 전에는 취소가 가능하며, 통관·발송 후 단순 변심 반품은 해외 왕복 배송비 및 관부과세가 발생할 수 있습니다. 오배송·파손·불량은 사진 확인 후 무료로 교환·환불해 드립니다. 자세한 내용은 <a href="#" data-policy="refund" onclick="return false">해외직구 교환/환불 규정</a>을 확인해 주세요.</div></details>' +
        '      <details><summary>구매자 후기 안내</summary><div class="accordion-body">표시된 평점과 리뷰 수는 판매 채널의 실제 구매자 데이터를 기준으로 정리한 것이며, 후기 요약은 구매자 리뷰를 바탕으로 재구성한 내용입니다.</div></details>' +
        '    </div>' +
        '  </div>' +
        '</section>' +
        '<section class="detail-section">' +
        '  <div class="section-head"><div><p class="section-eyebrow">DETAIL</p><h2 class="section-title">스타일링 & 디테일</h2></div></div>' +
        '  <div class="detail-grid">' + (p.detailImages || []).map(function (src) { return '<img src="' + src + '" alt="' + esc(p.name) + ' 상세 이미지" loading="lazy">'; }).join('') + '</div>' +
        '</section>' +
        '<section class="detail-section" style="margin-top:70px">' +
        '  <div class="section-head"><div><p class="section-eyebrow">REVIEW</p><h2 class="section-title">구매자 후기</h2><p class="section-desc">★ ' + p.rating.toFixed(1) + ' · 리뷰 ' + Number(p.reviewCount).toLocaleString('ko-KR') + '건 · ' + esc(p.soldCount) + ' 판매</p></div></div>' +
        '  <div class="review-grid">' + (p.reviews || []).map(function (r) {
          return '<div class="review-card"><div class="review-stars">' + M.stars(r.rating) + '</div><p class="review-text">' + esc(r.text) + '</p><p class="review-author">' + esc(r.author) + ' · 실제 구매자 후기 요약</p></div>';
        }).join('') + '</div>' +
        '</section>' +
        '<section class="related">' +
        '  <div class="section-head"><div><p class="section-eyebrow">MORE</p><h2 class="section-title">함께 보면 좋은 아이템</h2></div></div>' +
        '  <div class="product-grid" id="related-grid"></div>' +
        '</section>';

      /* gallery */
      var thumbs = document.getElementById('gallery-thumbs');
      var mainImg = document.getElementById('gallery-main-img');
      var countEl = document.getElementById('gallery-count');
      function drawGallery() {
        thumbs.innerHTML = p.images.map(function (src, i) {
          return '<button type="button" data-src="' + src + '" class="' + (src === state.image ? 'active' : '') + '"><img src="' + src + '" alt="' + esc(p.name) + ' 이미지 ' + (i + 1) + '" loading="lazy"></button>';
        }).join('');
        mainImg.src = state.image;
        var idx = p.images.indexOf(state.image);
        countEl.textContent = (idx >= 0 ? (idx + 1) : 1) + ' / ' + p.images.length;
        thumbs.querySelectorAll('button').forEach(function (b) {
          b.addEventListener('click', function () { state.image = b.dataset.src; drawGallery(); });
        });
      }
      drawGallery();

      /* colors */
      var colorWrap = document.getElementById('color-chips');
      colorWrap.innerHTML = p.colors.map(function (c) {
        return '<button type="button" class="opt-chip color-chip' + (c === state.color ? ' active' : '') + '" data-color="' + esc(c) + '">' + M.colorDot(c) + '<span>' + esc(c) + '</span></button>';
      }).join('');
      colorWrap.querySelectorAll('[data-color]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.color = b.dataset.color;
          if (p.colorImages && p.colorImages[state.color]) state.image = p.colorImages[state.color];
          document.getElementById('color-selected').textContent = state.color;
          colorWrap.querySelectorAll('.opt-chip').forEach(function (x) { x.classList.toggle('active', x === b); });
          drawGallery();
        });
      });

      /* sizes */
      var sizeWrap = document.getElementById('size-chips');
      sizeWrap.innerHTML = p.sizes.map(function (s) {
        return '<button type="button" class="opt-chip' + (s === state.size ? ' active' : '') + '" data-size="' + esc(s) + '">' + esc(s) + '</button>';
      }).join('');
      sizeWrap.querySelectorAll('[data-size]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.size = b.dataset.size;
          document.getElementById('size-selected').textContent = state.size;
          sizeWrap.querySelectorAll('.opt-chip').forEach(function (x) { x.classList.toggle('active', x === b); });
        });
      });

      /* qty */
      function drawTotal() {
        document.getElementById('qty-val').textContent = state.qty;
        document.getElementById('pdp-total').textContent = M.won(p.price * state.qty);
      }
      document.getElementById('qty-minus').addEventListener('click', function () { state.qty = Math.max(1, state.qty - 1); drawTotal(); });
      document.getElementById('qty-plus').addEventListener('click', function () { state.qty = Math.min(20, state.qty + 1); drawTotal(); });

      /* cart actions */
      function addCurrent() {
        M.addToCart(p.id, state.color, state.size, state.qty);
      }
      document.getElementById('add-cart-btn').addEventListener('click', function () {
        addCurrent();
        M.openDrawer();
        M.toast('장바구니에 담았습니다.');
      });
      document.getElementById('buy-now-btn').addEventListener('click', function () {
        addCurrent();
        location.href = 'checkout.html';
      });

      /* related */
      var others = products.filter(function (x) { return x.id !== p.id; });
      var same = others.filter(function (x) { return x.category === p.category; });
      var rest = others.filter(function (x) { return x.category !== p.category; });
      var rel = same.concat(rest).slice(0, 3);
      document.getElementById('related-grid').innerHTML = rel.map(function (x) {
        var r = M.discountRate(x);
        return '<article class="product-card"><a href="product.html?id=' + encodeURIComponent(x.id) + '" class="card-media">' +
          (x.badge ? '<span class="card-badge">' + esc(x.badge) + '</span>' : '') +
          '<img src="' + x.images[0] + '" alt="' + esc(x.name) + '" loading="lazy"></a>' +
          '<div class="card-body"><span class="card-cat">' + esc(catMap[x.category] || '') + '</span>' +
          '<a class="card-name" href="product.html?id=' + encodeURIComponent(x.id) + '">' + esc(x.name) + '</a>' +
          '<div class="card-price-row">' + (r ? '<span class="card-discount">' + r + '%</span>' : '') + '<span class="card-price">' + M.won(x.price) + '</span>' +
          (x.originalPrice ? '<span class="card-orig">' + M.won(x.originalPrice) + '</span>' : '') + '</div></div></article>';
      }).join('');
    }).catch(function (e) {
      document.getElementById('pdp-root').innerHTML = '<p style="padding:80px 0;color:var(--muted)">상품 정보를 불러오지 못했습니다.</p>';
      console.error(e);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
