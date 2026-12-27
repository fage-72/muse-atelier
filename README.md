# MUSE ATELIER — 뮤즈 아틀리에

여성 의류 셀렉트샵 개인 쇼핑몰 사이트입니다.
순수 정적 사이트(HTML/CSS/JS)라 **GitHub Pages**에서 바로 동작하며, 상품과 상점 정보는 JSON 파일로 분리되어 있어 코드를 몰라도 직접 수정할 수 있습니다.

- 배포 주소: https://fage-72.github.io/muse-atelier/
- 저장소: https://github.com/fage-72/muse-atelier
- 로컬 미리보기: 저장소 폴더에서 `python3 -m http.server 8000` 후 `http://localhost:8000` 접속
  (JSON을 불러오는 방식이라 `file://`로 열면 상품이 보이지 않습니다.)

---

## 1. 폴더 구조

```
.
├─ index.html              메인 (히어로 + 카테고리 탭 + 상품 목록)
├─ product.html            상품 상세 (?id=상품ID)
├─ checkout.html           주문서 작성 + 무통장 입금 안내
├─ admin.html              관리자 도구 (판매가·원가·마진 편집 → JSON 내려받기)
├─ data/
│  ├─ products.json        ★ 상품 데이터 (이름, 가격, 옵션, 이미지, 후기 등)
│  └─ site-config.json     ★ 상점 설정 (브랜드, 계좌, 배송비, 사업자 정보, 문의 채널)
└─ assets/
   ├─ css/style.css        공용 스타일
   ├─ js/                  app.js(공용), home.js, product.js, checkout.js, admin.js
   └─ products/<폴더>/      상품 이미지
```

---

## 2. 자주 하는 수정

### ① 입금 계좌 · 사업자 정보 · 문의 채널 바꾸기 — `data/site-config.json`

| 항목 | 설명 |
|---|---|
| `bankAccount.bank` / `number` / `holder` | 주문서와 푸터에 표시되는 입금 계좌 |
| `shipping.fee` / `freeThreshold` | 기본 배송비 / 무료배송 기준 금액(원) |
| `contact.kakaoUrl` | 카카오톡 채널 주소 (예: `https://pf.kakao.com/_xxxx`) |
| `contact.phone` / `email` / `hours` | 고객센터 안내 |
| `order.smsNumber` | 주문 완료 화면의 "문자로 보내기"에 연결되는 번호 |
| `business.*` | 푸터에 표시되는 상호 · 대표 · 사업자등록번호 · 통신판매업신고 · 주소 · 전화 · 이메일 |
| `brand.*` | 상호/브랜드명, 문구, 히어로 이미지·제목 |
| `brand.announcement` | 상단 검은 띠 공지 문구 |

> 현재 입금 계좌(신한은행 110-178-611782 · 예금주 이장희)와 사업자 정보(돈 프리미어 · 756-40-01016)는 실제 정보로 반영되어 있습니다. 정보가 바뀌면 위 항목을 수정하세요.

### ② 상품·가격 바꾸기 — `data/products.json`

`products` 배열에서 상품 하나를 통째로 추가/복제/삭제하면 됩니다. 주요 필드:

| 필드 | 의미 |
|---|---|
| `id` | 상품 주소에 쓰는 영문 ID (예: `cloud-raglan-knit`) — 겹치지 않게 |
| `category` | `knit` · `outer` · `pants` · `acc` · `home` 중 하나 |
| `name` / `subtitle` | 상품명 / 한 줄 소개 |
| `price` / `originalPrice` | 판매가 / 정가(취소선 표시용, 없으면 지워도 됨) |
| `costPrice` | 매입 원가 — **사이트에는 표시되지 않고 `admin.html` 마진 계산에만 사용** |
| `rating` / `reviewCount` / `soldCount` | 평점 / 리뷰 수 / 판매량 문구 |
| `summary` / `highlights[]` | 상세 요약 / 핵심 포인트 목록 |
| `info` | 소재·두께감·핏·계절감·디테일 |
| `colors[]` / `sizes[]` | 색상·사이즈 옵션 (한글) |
| `colorImages{}` | 색상 선택 시 갤러리에 보여줄 대표 이미지 (선택) |
| `images[]` | 갤러리 이미지 (첫 번째가 대표 이미지) |
| `detailImages[]` | 상세 페이지 하단 스타일링·디테일 이미지 |
| `reviews[]` | 구매자 후기 요약 (`author`, `rating`, `text`) |

### ③ 판매가·마진 한 번에 조정 — `admin.html`

사이트의 `/admin.html`을 열면 상품별 **원가 · 정가 · 판매가 · 할인율 · 마진(원/%)** 표가 나옵니다.
판매가 칸을 고치면 마진이 즉시 다시 계산되고, **`products.json 내려받기`** 버튼으로 수정본을 받아 저장소의 `data/products.json`에 덮어쓰면 반영됩니다.
(계좌·사업자 정보도 같은 화면의 `site-config.json 내려받기`로 받아 편집할 수 있습니다.)

> ⚠️ `data/*.json`은 GitHub Pages에서 공개 파일입니다. `costPrice`(매입가)는 화면에 표시되지 않지만, 파일을 직접 열면 보입니다. 원가를 완전히 숨기고 싶다면 `costPrice`를 빼고 별도 관리표(비공개)로 관리하세요.

### ④ 이미지 추가

`assets/products/<폴더>/`에 이미지를 넣고 `products.json`의 `images`·`detailImages`·`colorImages`에 경로를 적으면 됩니다.
권장 규격: 4:5 비율(세로), 가로 900px 내외, JPG.

### ⑤ 상품 추가 후 순서 바꾸기

메인 목록은 `products.json`에 적힌 순서대로 보입니다. 앞에 두고 싶은 상품을 배열 앞쪽에 두면 됩니다.

---

## 3. 배포 · 수정 반영

GitHub 웹에서 직접: 저장소 → `data/products.json` (또는 `site-config.json`) 열기 → 연필 아이콘 → 수정 → **Commit changes**.
1~2분 뒤 https://fage-72.github.io/muse-atelier/ 에 반영됩니다.

명령행에서:
```bash
git add .
git commit -m "가격/상품 수정"
git push
```

---

## 4. 개인 도메인 연결 (선택)

예: `museatelier.kr` 을 구입한 경우

1. 저장소 루트에 `CNAME` 파일을 만들고 도메인만 적습니다: `www.museatelier.kr`
2. 도메인 구입처(가비아·카페24 등) DNS 관리에서
   - `CNAME` 레코드: `www` → `fage-72.github.io`
   - `A` 레코드(루트도 쓰는 경우): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. GitHub 저장소 → Settings → Pages → Custom domain 에서 도메인 입력 후 **Enforce HTTPS** 체크

---

## 5. 참고

- 장바구니 · 주문서는 서버 없이 브라우저(localStorage)에만 저장됩니다. 주문은 "주문서 복사 → 카카오톡/문자 전달" 방식의 반자동 흐름입니다.
- 결제·자동 주문 접수를 붙이려면 카페24·아임웹·스마트스토어 등 별도 플랫폼 연동 또는 결제 API(PortOne, 토스페이먼츠 등)가 추가로 필요합니다.
- 모든 이미지는 로컬 파일로 저장되어 있어 외부 이미지 링크에 의존하지 않습니다.

---

## 6. 주문·발주·송장 자동 관리 시스템 (2026-12-24 추가)

무통장 입금 주문이 **자동으로 DB에 저장**되고, 사장님이 관리자 화면에서 입금확인 → 테무 발주 → 송장 입력까지 처리하면 고객이 주문 조회 화면에서 진행 상태와 송장번호를 직접 확인할 수 있습니다. **추가 비용 0원**(Cloudflare Worker + D1 무료 플랜)입니다.

| 화면 | 주소 | 설명 |
|---|---|---|
| 주문서 | `checkout.html` | 개인통관고유부호(P+12자리) 필수 입력 → 주문 DB 저장 → 주문번호·입금 계좌 안내 |
| 주문 조회 | `orders.html` | 주문번호 + 연락처로 진행 상태(입금대기→입금확인→발주완료→배송중→완료)와 송장번호 확인 |
| 관리자 | `admin.html` | **[실시간 주문·발주 관리]** 탭 — 주문 목록·상태 변경·[테무 발주 열기]·[배송지·통관부호 복사]·테무 주문번호/택배사/송장번호/메모 저장·세무·정산 CSV 다운로드 |

- **API**: `https://orders-api.shootjh.workers.dev` (Cloudflare Worker `orders-api` + D1 `orders-api`, 두 사이트가 `site` 값으로 구분되어 한 DB에 저장됩니다)
- **API 키/비밀번호**: 관리자 비밀번호는 Worker 시크릿 `ADMIN_KEY`에 저장되어 있습니다(보고서 참고). 변경은 Worker 시크릿에서.
- **프론트 설정**: `assets/js/orders-api.js`의 `SITE`(사이트 구분)만 사이트별로 다릅니다.
- **주문번호**: `{사이트코드}-YYMMDD-XXXX` (예: 의류 `MA-…`, 공구 `TC-…`)
- **CSV 구성**: 주문번호, 사이트, 주문일시, 고객명, 연락처, 상품, 판매가(상품금액), 배송비, 총결제금액, 테무매입원가, 대행수수료(부가세과세표준), 상태, 테무주문번호, 택배사, 송장번호, 관리자메모
- **대행수수료(마진)** = 상품 판매금액 − 테무 매입원가 (배송비 제외)
