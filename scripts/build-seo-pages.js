#!/usr/bin/env node
/*
 * Sinh trang tĩnh cho SEO: trang dịch vụ (/dich-vu/*.html), trang bài viết
 * (/tin-tuc/*.html), trang danh sách tin-tuc.html và sitemap.xml.
 * Nội dung bài viết nằm ở data/articles.json, nội dung dịch vụ ở mảng SERVICES dưới đây.
 * Chạy lại sau khi sửa nội dung: node scripts/build-seo-pages.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.thiengiafood.com';
const TODAY = new Date().toISOString().slice(0, 10);
const PHONE = '0907881898';
const PHONE_DISPLAY = '0907 881 898';
const EMAIL = 'tiecthiengiafood@gmail.com';
const ADDRESS = '21 Hà Huy Giáp, Phường An Phú Đông, TP. Hồ Chí Minh';
const AREAS = 'Bình Phước, Bình Dương, TP. Hồ Chí Minh, Đồng Nai và Tây Ninh';
const OG = `${SITE}/assets/images/og-thien-gia-food-logo.jpg`;
const NEWS_TOPICS = [
  { id: 'tiec-cong-ty-tat-nien', title: 'Tiệc công ty & tất niên', categories: ['Tiệc tất niên', 'Tiệc công ty'] },
  { id: 'chuan-bi-tiec-tai-nha', title: 'Chuẩn bị tiệc tại nhà', categories: ['Kinh nghiệm đặt tiệc', 'Chuẩn bị không gian', 'Dịch vụ bàn ghế'] },
  { id: 'cuoi-hoi', title: 'Cưới hỏi', categories: ['Cưới hỏi'] },
  { id: 'thuc-don-mon-an', title: 'Thực đơn & món ăn', categories: ['Chọn thực đơn'] },
];

const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

const BUSINESS = {
  '@type': 'FoodEstablishment',
  '@id': `${SITE}/#business`,
  name: 'Thiên Gia Food',
  url: `${SITE}/`,
  telephone: '+84907881898',
  image: OG,
  priceRange: '1.500.000đ - 11.450.000đ / bàn',
  address: { '@type': 'PostalAddress', streetAddress: '21 Hà Huy Giáp', addressLocality: 'Phường An Phú Đông', addressRegion: 'TP. Hồ Chí Minh', addressCountry: 'VN' }
};

function head({ title, description, url, image = OG, type = 'website', extra = '' }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${type}">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="Thiên Gia Food">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/refinement.css?v=20261129">
  <link rel="stylesheet" href="/news.css">
  ${extra}
  <link rel="stylesheet" href="/mobile-drawer.css?v=2">
</head>`;
}

function header(current) {
  const cur = (k) => (k === current ? ' aria-current="page"' : '');
  return `<body class="news-page">
  <a class="skip-link" href="#main-content">Bỏ qua menu, đến nội dung chính</a>
  <header class="header is-scrolled" id="header"><div class="container header__inner">
    <a href="/" class="logo" aria-label="Thiên Gia Food - Trang chủ"><span class="logo__mark" aria-hidden="true"><img src="/assets/logo/thiengiafood-icon.svg" alt="" width="44" height="44"></span><span class="logo__text">Thiên Gia <em>Food</em></span></a>
    <nav class="nav" id="nav" aria-label="Điều hướng chính"><a href="/index.html#loai-tiec">Dịch vụ</a><details class="nav__dropdown nav__dropdown--menus"><summary class="nav__dropdown-toggle">Thực đơn <span class="nav__caret" aria-hidden="true">▾</span></summary><div class="nav__dropdown-menu"><a href="/thuc-don-dai-tiec.html">Thực đơn mặn</a><a href="/thuc-don-dai-tiec.html?loai=chay">Thực đơn chay</a><a href="/thuc-don-dai-tiec.html?loai=cuoi">Thực đơn đám cưới</a><a href="/thuc-don-dai-tiec.html?loai=buffet">Thực đơn buffet</a><a href="/thuc-don-dai-tiec.html?loai=bbq">Thực đơn BBQ</a><a href="/thuc-don-dai-tiec.html?loai=cao-cap">Thực đơn tiệc cao cấp</a><a href="/thuc-don-dai-tiec.html?loai=dam-tang">Thực đơn đám tang</a></div></details><a href="/index.html#tiec-thuc-te">Phong cách tiệc</a><details class="nav__dropdown"><summary class="nav__dropdown-toggle">Tin tức <span class="nav__caret" aria-hidden="true">▾</span></summary><div class="nav__dropdown-menu"><a href="/tin-tuc.html"${cur('tin-tuc')}>Tất cả bài viết</a>${NEWS_TOPICS.map(topic => `<a href="/tin-tuc.html#${topic.id}">${esc(topic.title)}</a>`).join('')}</div></details><a href="/index.html#uy-tin">Về chúng tôi</a><a href="/index.html#dat-tiec">Liên hệ</a><a href="/index.html#dat-tiec" class="nav__cta btn btn--primary">Nhận tư vấn</a></nav>
    <button class="burger" id="burger" aria-label="Mở menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div></header>`;
}

function breadcrumb(items) {
  const html = items.map((it, i) => (i < items.length - 1 ? `<a href="${it.href}">${it.name}</a>` : `<span aria-current="page">${it.name}</span>`)).join(' <span aria-hidden="true">›</span> ');
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: strip(it.name), item: SITE + it.href })) };
  return { html: `<nav class="breadcrumb" aria-label="Đường dẫn">${html}</nav>`, ld };
}

function footer() {
  return `  <footer class="footer footer--compact">
    <div class="container footer__inner">
      <div class="footer__brand">
        <a href="/" class="logo logo--footer"><span class="logo__mark" aria-hidden="true"><img src="/assets/logo/thiengiafood-icon.svg" alt="" width="44" height="44"></span><span class="logo__text">Thiên Gia <em>Food</em></span></a>
        <address class="footer__contact">
          <p><strong>Địa chỉ </strong><span id="footerAddress">${ADDRESS}</span></p>
          <p><strong>Khu vực phục vụ </strong>${AREAS}</p>
          <p><strong>Điện thoại </strong><a id="footerPhone" href="tel:${PHONE}">${PHONE_DISPLAY}</a></p>
          <p><strong>Email </strong><a id="footerEmail" href="mailto:${EMAIL}">${EMAIL}</a></p>
        </address>
      </div>
      <nav class="footer__col" aria-labelledby="footer-about">
        <h2 id="footer-about">Giới thiệu chung</h2>
        <ul class="footer__links">
          <li><a href="/#uy-tin">Về Thiên Gia Food</a></li>
          <li><a href="/#loai-tiec">Các loại tiệc</a></li>
          <li><a href="/thuc-don-dai-tiec.html">Thực đơn đãi tiệc</a></li>
          <li><a href="/#quy-trinh">Quy trình phục vụ</a></li>
          <li><a href="/tin-tuc.html">Tin tức &amp; cẩm nang</a></li>
        </ul>
      </nav>
      <nav class="footer__col" aria-labelledby="footer-policies">
        <h2 id="footer-policies">Chính sách</h2>
        <ul class="footer__links">
          <li><a href="/chinh-sach.html">Chính sách đặt tiệc</a></li>
          <li><a href="/chinh-sach.html#thanh-toan">Giá và thanh toán</a></li>
          <li><a href="/chinh-sach.html#dat-truoc">Thời gian đặt trước</a></li>
          <li><a href="/chinh-sach.html#huy-doi">Hủy và thay đổi</a></li>
          <li><a href="/chinh-sach.html#hoan-tien">Hoàn tiền</a></li>
        </ul>
      </nav>
      <nav class="footer__col" aria-labelledby="footer-booking">
        <h2 id="footer-booking">Đặt tiệc &amp; theo dõi</h2>
        <ul class="footer__links">
          <li><a href="/#dat-tiec">Nhận tư vấn đặt tiệc</a></li>
          <li><a href="/thiep-moi.html">Tạo thiệp mời online</a></li>
        </ul>
        <div class="footer__social">
          <a id="footerFacebook" href="https://www.facebook.com/thiengiafood" target="_blank" rel="noopener">Facebook</a>
          <a href="https://zalo.me/${PHONE}" target="_blank" rel="noopener">Zalo</a>
        </div>
      </nav>
    </div>
    <div class="footer__bottom"><div class="container">© <span id="year">${new Date().getFullYear()}</span> Thiên Gia Food</div></div>
  </footer>
  <script src="/page-nav.js" defer></script>
<nav class="mobile-contact" aria-label="Liên hệ nhanh"><a href="tel:0907881898">Gọi tư vấn</a><a href="https://zalo.me/0907881898" target="_blank" rel="noopener">Nhắn Zalo</a><a class="mobile-contact__primary" href="/thuc-don-dai-tiec.html">Xem thực đơn</a></nav>
  <script src="/mobile-drawer.js?v=2" defer></script>
</body>
</html>
`;
}

const cta = (title, text) => `<section class="final-cta"><div class="container"><h2>${title}</h2><p>${text}</p><div class="post-cta__actions"><a href="/#dat-tiec" class="btn btn--primary btn--lg">Nhận Menu &amp; Báo Giá</a><a href="tel:${PHONE}" class="btn btn--outline btn--lg">Gọi ${PHONE_DISPLAY}</a></div></div></section>`;

/* ---------------- Trang dịch vụ ---------------- */
const SERVICES = [
  {
    slug: 'tiec-tat-nien',
    short: 'Tiệc tất niên cuối năm',
    title: 'Đặt Tiệc Tất Niên Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Đặt tiệc tất niên tại công ty và tại nhà cuối năm 2026',
    description: 'Đặt tiệc tất niên công ty, year end party, tất niên gia đình tận nơi tại Bình Phước, Bình Dương, TP.HCM và Đồng Nai. Tiệc bàn, buffet, BBQ từ 1.500.000đ/bàn, có bàn ghế, phục vụ, thu dọn.',
    img: '/assets/images/ai/services/service-corporate-buffet-ai-v1.webp',
    alt: 'Nhân viên công ty dùng tiệc tất niên dạng buffet',
    lead: 'Cuối năm là mùa tiệc tất niên: công ty tổng kết, tri ân nhân viên, gia đình quây quần tiễn năm cũ. Thiên Gia Food mang tiệc đến tận văn phòng, nhà xưởng, sân vườn hay phòng khách nhà bạn, lo trọn món ăn, bàn ghế, phục vụ và thu dọn. Lịch cuối năm kín nhanh, nên giữ ngày sớm.',
    sections: [
      ['Tiệc tân niên tại công ty', '<p>Thiên Gia Food nhận chuẩn bị tiệc bàn, buffet hoặc BBQ cho buổi khai xuân và gặp mặt đầu năm tại văn phòng hoặc nhà xưởng. Khi hỏi thực đơn, bạn có thể gửi số khách, giờ khai tiệc và không gian dự kiến để được tư vấn cách phục vụ.</p>'],
      ['Tiệc tất niên tại công ty, văn phòng', '<p>Tổ chức ngay tại công ty giúp tiết kiệm thời gian di chuyển, nhân viên dễ tham gia và ban tổ chức chủ động chương trình. Thiên Gia Food phù hợp với:</p><ul><li><strong>Tất niên văn phòng:</strong> tiệc bàn hoặc buffet đặt tại sảnh, phòng họp, sân thượng.</li><li><strong>Tất niên nhà xưởng:</strong> tiệc bàn số đông, ra món đồng loạt theo giờ nghỉ ca.</li><li><strong>Year end party có sân khấu:</strong> tiệc bàn ra món theo lượt, xen giữa phần phát biểu, trao thưởng, văn nghệ.</li><li><strong>BBQ tất niên ngoài trời:</strong> cho nhóm nhỏ, team building cuối năm.</li></ul>'],
      ['Tiệc tất niên tại nhà cho gia đình', '<p>Tất niên tại nhà là dịp con cháu về sum họp trước Tết. Thay vì cả nhà vào bếp từ sáng, Thiên Gia Food nấu và phục vụ ngay tại nhà, kể cả tiệc chỉ 1 bàn. Có thể kết hợp mâm cúng tất niên theo nếp nhà nếu báo trước món bắt buộc. Đọc thêm: <a href="/tin-tuc/tiec-tat-nien-tai-nha.html">tiệc tất niên tại nhà chuẩn bị gì</a>.</p>'],
      ['Chọn tiệc bàn hay buffet cho tất niên?', '<p>Tiệc bàn trang trọng, dễ điều phối chương trình có phát biểu và bốc thăm. Buffet hợp khi khách đến nhiều khung giờ và cần giao lưu. Đọc so sánh chi tiết: <a href="/tin-tuc/tiec-cong-ty.html">Tiệc công ty nên chọn buffet hay tiệc bàn?</a></p>'],
      ['Thực đơn và chi phí tiệc tất niên', '<p>Thiên Gia Food có <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc</a> giá từ <strong>1.500.000đ đến 11.450.000đ một bàn</strong>; hơn một nửa dưới 3.000.000đ/bàn, phù hợp ngân sách tất niên của nhiều công ty. Có thể điều chỉnh món cho nhân sự ăn chay, dị ứng hoặc khẩu vị nhiều vùng miền.</p>'],
      ['Lịch chuẩn bị tiệc tất niên', '<ol><li><strong>Trước 3 đến 4 tuần:</strong> chốt ngày, địa điểm, số người dự kiến, ngân sách; gửi yêu cầu báo giá.</li><li><strong>Trước 2 tuần:</strong> chốt thực đơn, hình thức tiệc, mặt bằng và đặt cọc.</li><li><strong>Trước 3 đến 5 ngày:</strong> xác nhận số người cuối cùng, giờ setup, giờ khai tiệc.</li><li><strong>Ngày tiệc:</strong> đội ngũ đến setup sớm, nấu, phục vụ và thu dọn sau tiệc.</li></ol><p>Chi tiết từng bước trong bài <a href="/tin-tuc/to-chuc-tiec-tat-nien-cong-ty.html">kinh nghiệm tổ chức tiệc tất niên công ty</a>.</p>'],
      ['Thông tin cần gửi để nhận báo giá tất niên', '<p>Ngày tổ chức, địa chỉ, số người, hình thức (tiệc bàn, buffet hay BBQ), ngân sách dự kiến và yêu cầu riêng. Chưa chốt hình thức thì có thể xin hai phương án để so sánh.</p>']
    ],
    faq: [
      ['Tiệc tất niên nên đặt trước bao lâu?', 'Thời gian đặt tối thiểu là 24 giờ tại TP. Hồ Chí Minh và 48 giờ ở tỉnh lân cận, nhưng mùa tất niên lịch kín nhanh nên đặt trước vài tuần để giữ ngày.'],
      ['Có phục vụ tiệc tất niên tại văn phòng, nhà xưởng không?', 'Có, tại Bình Phước, Bình Dương, TP. Hồ Chí Minh, Đồng Nai và Tây Ninh. Gửi địa chỉ và số người để được tư vấn bố trí mặt bằng.'],
      ['Tiệc tất niên gia đình chỉ 1 bàn có nhận không?', 'Có. Thiên Gia Food nhận tiệc từ 1 bàn.'],
      ['Giá tiệc tất niên bao nhiêu một bàn?', 'Các thực đơn có giá từ 1.500.000đ đến 11.450.000đ một bàn tuỳ số món. Báo giá liệt kê rõ món, bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn.']
    ]
  },
  {
    slug: 'nau-tiec-tai-nha-tphcm',
    short: 'Nấu tiệc tại nhà',
    title: 'Nấu Tiệc Tại Nhà Trọn Gói Ở Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Nấu tiệc tại nhà trọn gói ở Bình Phước và Bình Dương',
    description: 'Nấu tiệc tại nhà trọn gói ở Bình Phước, Bình Dương từ 1 bàn. Có bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn. Gọi 0907 881 898.',
    img: '/assets/images/tiec-thuc-te/len-mon-ngoai-troi.webp',
    alt: 'Nhân viên bày các đĩa món trên bàn phục vụ tại buổi tiệc ngoài trời',
    lead: 'Thiên Gia Food nhận nấu tiệc tại nhà trọn gói chủ yếu ở Bình Phước và Bình Dương, đồng thời nhận tiệc tại TP.HCM, Đồng Nai và Tây Ninh: lên thực đơn, nấu món, mang bàn ghế, chén đĩa, cử nhân viên phục vụ và thu dọn sau tiệc. Chủ nhà chỉ cần chốt ngày, số khách và ngân sách.',
    sections: [
      ['Trọn gói gồm những gì?', '<ul><li><strong>Thực đơn:</strong> chọn trong 38 thực đơn có sẵn hoặc điều chỉnh món theo khẩu vị gia đình.</li><li><strong>Bàn ghế, chén đĩa:</strong> mang đến tận nơi, bày theo mặt bằng thực tế.</li><li><strong>Nhân viên phục vụ:</strong> ra món theo lượt, hỗ trợ khách trong suốt buổi tiệc.</li><li><strong>Thu dọn sau tiệc:</strong> dọn bàn, thu dụng cụ để gia đình nghỉ ngơi.</li></ul><p>Mọi hạng mục đều được liệt kê rõ trong báo giá trước khi chốt tiệc.</p>'],
      ['Giá nấu tiệc tại nhà bao nhiêu một bàn?', '<p>Các thực đơn đãi tiệc của Thiên Gia Food có giá từ <strong>1.500.000đ đến 11.450.000đ một bàn</strong>, tuỳ số món và nguyên liệu. Hơn một nửa số thực đơn nằm trong khoảng dưới 3.000.000đ/bàn, phù hợp tiệc gia đình. Xem chi tiết từng món và giá tại trang <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc tại nhà</a>.</p>'],
      ['Khu vực phục vụ', `<p>Thiên Gia Food phục vụ tại ${AREAS}. Tiệc ở TP. Hồ Chí Minh nên đặt trước ít nhất 24 giờ, tiệc ở tỉnh lân cận ít nhất 48 giờ. Tiệc cưới và tiệc đông khách nên đặt sớm hơn để giữ lịch.</p>`],
      ['Quy trình đặt tiệc 4 bước', '<ol><li>Gửi ngày tổ chức, khu vực, loại tiệc và số khách.</li><li>Nhận thực đơn gợi ý cùng báo giá chi tiết từng hạng mục.</li><li>Chốt món, số bàn, giờ setup và đặt cọc theo <a href="/chinh-sach.html">chính sách đặt tiệc</a>.</li><li>Đội ngũ đến setup, nấu, phục vụ và thu dọn đúng hẹn.</li></ol>'],
      ['Loại tiệc nhận nấu tại nhà', '<p>Tiệc tất niên, tiệc gia đình, cưới hỏi, tân gia, khai trương, đám giỗ, ma chay, thôi nôi, sinh nhật, BBQ và tiệc công ty. Mỗi loại tiệc có cách chọn món và phục vụ riêng, xem các trang dịch vụ bên dưới.</p>']
    ],
    faq: [
      ['Có nhận nấu tiệc tại nhà chỉ 1 bàn không?', 'Có. Thiên Gia Food nhận tiệc từ 1 bàn.'],
      ['Giá đã gồm bàn ghế và nhân viên phục vụ chưa?', 'Thiên Gia Food có đầy đủ bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn sau tiệc. Báo giá liệt kê rõ từng hạng mục theo nhu cầu cụ thể.'],
      ['Cần đặt tiệc trước bao lâu?', 'Tiệc tại TP. Hồ Chí Minh nên đặt trước ít nhất 24 giờ, tiệc ở tỉnh lân cận ít nhất 48 giờ.']
    ]
  },
  {
    slug: 'tiec-cuoi-tai-nha',
    short: 'Tiệc cưới hỏi tại nhà',
    title: 'Nấu Tiệc Cưới Tại Nhà Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Nấu tiệc cưới hỏi tại nhà trọn gói',
    description: 'Nấu tiệc cưới, ăn hỏi tại nhà ở Bình Phước, Bình Dương, TP.HCM và Đồng Nai: thực đơn theo ngân sách, bàn ghế, chén đĩa, nhân viên phục vụ, thu dọn. Nhận báo giá theo số khách.',
    img: '/assets/images/ai/services/service-wedding-ai-v1.webp',
    alt: 'Cô dâu mặc áo dài đỏ, chú rể mặc vest chào khách dưới rạp cưới tại nhà',
    lead: 'Tiệc cưới, ăn hỏi tại nhà giữ được không khí ấm cúng của hai gia đình mà không phải thuê nhà hàng. Thiên Gia Food lo phần món ăn, bàn ghế, phục vụ và thu dọn để gia đình tập trung vào nghi lễ và đón khách.',
    sections: [
      ['Ba thông tin cần chốt sớm nhất', '<p>Ngày tổ chức, số khách dự kiến và diện tích không gian. Từ đó mới chọn được thực đơn, số bàn và kế hoạch phục vụ phù hợp. Mỗi gia đình nên có một người đại diện thống nhất thay đổi với đơn vị tiệc.</p>'],
      ['Chọn thực đơn cho hai gia đình', '<p>Nếu khách đến từ nhiều vùng miền, nên chọn vị trung hoà và có món quen thuộc. Yêu cầu ăn chay, dị ứng hoặc kiêng nguyên liệu cần báo sớm. Tham khảo <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc</a> theo nhiều mức ngân sách, có thể điều chỉnh món.</p>'],
      ['Hạng mục Thiên Gia Food lo trọn', '<ul><li>Nấu và ra món theo giờ làm lễ.</li><li>Bàn ghế, chén đĩa đồng bộ.</li><li>Nhân viên phục vụ trong suốt buổi tiệc.</li><li>Thu dọn sau tiệc.</li></ul>'],
      ['Đặt lịch sớm để giữ ngày đẹp', '<p>Ngày cưới hỏi thường trùng mùa cưới và ngày đẹp, nên đặt sớm để giữ lịch. Đọc thêm: <a href="/tin-tuc/tiec-cuoi-tai-nha.html">Lên kế hoạch tiệc cưới tại nhà bắt đầu từ đâu?</a></p>'],
      ['Tiện ích miễn phí cho cô dâu chú rể', '<p>Tạo <a href="/thiep-moi.html">thiệp mời online miễn phí</a> và gửi link qua Zalo, Messenger cho khách mời.</p>']
    ],
    faq: [
      ['Tiệc cưới tại nhà nên đặt trước bao lâu?', 'Tiệc tại TP. Hồ Chí Minh cần đặt trước ít nhất 24 giờ, tỉnh lân cận ít nhất 48 giờ, nhưng tiệc cưới đông khách nên đặt sớm hơn nhiều để giữ lịch ngày đẹp.'],
      ['Có điều chỉnh món theo yêu cầu hai gia đình được không?', 'Có thể trao đổi khẩu vị, món kiêng hoặc hình thức phục vụ. Khả năng đáp ứng được xác nhận cùng báo giá.']
    ]
  },
  {
    slug: 'tiec-tan-gia-khai-truong',
    short: 'Tiệc tân gia, khai trương',
    title: 'Đặt Tiệc Tân Gia, Khai Trương Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Đặt tiệc tân gia, khai trương tại nhà',
    description: 'Đặt tiệc tân gia, khai trương tại nhà ở Bình Phước, Bình Dương và khu vực lân cận: tiệc bàn hoặc buffet, từ 1 bàn, có bàn ghế, phục vụ và thu dọn. Thực đơn từ 1.500.000đ/bàn.',
    img: '/assets/images/ai/services/service-housewarming-ai-v1.webp',
    alt: 'Bàn tiệc tân gia tại sân nhà phố',
    lead: 'Ngày về nhà mới hay mở cửa hàng là dịp mời người thân, bạn bè và đối tác. Thiên Gia Food chuẩn bị tiệc bàn hoặc buffet ngay tại nhà, tại cửa hàng, để chủ nhà rảnh tay tiếp khách.',
    sections: [
      ['Tiệc bàn hay buffet?', '<p>Tiệc bàn hợp với khách là gia đình, họ hàng và cần sự trang trọng. Buffet hợp khi khách đến nhiều khung giờ, cần đi lại giao lưu. Mặt bằng hẹp nên đo trước để chọn hình thức và số bàn.</p>'],
      ['5 việc cần kiểm tra trước ngày tiệc', '<p>Lối giao nhận, diện tích đặt bàn, khu vực sơ chế, nguồn điện nước và phương án che mưa. Chi tiết trong bài <a href="/tin-tuc/kiem-tra-truoc-tiec.html">5 việc cần kiểm tra trước ngày tổ chức tiệc</a>.</p>'],
      ['Chọn món hợp dịp mừng', '<p>Xem <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc</a> từ 1.500.000đ/bàn. Với tiệc khai trương có khách đối tác, nên chọn món dễ dùng, ít thao tác chia phần.</p>'],
      ['Đã gồm gì trong báo giá', '<p>Bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn sau tiệc, liệt kê rõ từng hạng mục.</p>']
    ],
    faq: [
      ['Tiệc tân gia ít khách có nhận không?', 'Có. Thiên Gia Food nhận tiệc từ 1 bàn.'],
      ['Có phục vụ tiệc khai trương tại cửa hàng không?', `Có, trong khu vực ${AREAS}. Gửi địa chỉ và số khách để được tư vấn mặt bằng.`]
    ]
  },
  {
    slug: 'nau-dam-gio-tai-nha',
    short: 'Nấu đám giỗ, ma chay',
    title: 'Nấu Cỗ Giỗ Tại Nhà Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Nấu đám giỗ, cỗ giỗ tại nhà',
    description: 'Nấu đám giỗ, cỗ giỗ, ma chay tại nhà ở Bình Phước, Bình Dương, TP.HCM và Đồng Nai: món theo nếp nhà, có bàn ghế, chén đĩa, phục vụ và thu dọn. Nhận từ 1 bàn.',
    img: '/assets/images/ai/services/service-memorial-ai-v1.webp',
    alt: 'Gia đình dùng bữa giỗ truyền thống tại nhà',
    lead: 'Đám giỗ là dịp con cháu sum họp, nhưng việc đi chợ, nấu nướng và dọn dẹp thường dồn lên vài người trong nhà. Thiên Gia Food nhận nấu cỗ giỗ, tiệc ma chay tại nhà, trao đổi kỹ món và cách phục vụ phù hợp nếp nhà.',
    sections: [
      ['Trao đổi món theo nếp nhà', '<p>Mỗi gia đình có món cúng và món đãi riêng. Hãy báo trước món bắt buộc trên mâm cúng, món kiêng và số mâm cần dọn cúng để Thiên Gia Food chuẩn bị đúng.</p>'],
      ['Chọn thực đơn cho khách nhiều thế hệ', '<p>Khách đám giỗ thường có người lớn tuổi và trẻ nhỏ, nên ưu tiên món mềm, vị vừa. Tham khảo <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc</a> và cách <a href="/tin-tuc/menu-6-mon.html">phối một bàn tiệc 6 món</a>.</p>'],
      ['Tính số bàn vừa đủ', '<p>Chia khách thành nhóm chắc chắn đến và đang chờ xác nhận, rồi chốt lại vài ngày trước giỗ. Xem <a href="/tin-tuc/tinh-so-ban.html">cách tính số bàn tiệc hạn chế lãng phí</a>.</p>'],
      ['Gồm những gì', '<p>Nấu món, bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn sau tiệc.</p>']
    ],
    faq: [
      ['Có nấu theo món cúng riêng của gia đình không?', 'Có thể trao đổi yêu cầu món ăn và cách phục vụ phù hợp nếp nhà. Khả năng đáp ứng được xác nhận cùng báo giá.'],
      ['Đám giỗ cần đặt trước bao lâu?', 'Tại TP. Hồ Chí Minh ít nhất 24 giờ, tỉnh lân cận ít nhất 48 giờ. Ngày giỗ đã biết trước nên đặt sớm để giữ lịch.']
    ]
  },
  {
    slug: 'tiec-cong-ty-buffet-bbq',
    short: 'Tiệc công ty, buffet, BBQ',
    title: 'Tiệc Công Ty, Buffet, BBQ Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Tiệc công ty, buffet và BBQ tận nơi',
    description: 'Đặt tiệc công ty, tiệc tất niên, buffet, BBQ tận nơi tại Bình Phước, Bình Dương, TP.HCM và Đồng Nai. Tiệc bàn hoặc buffet, có nhân viên phục vụ, bàn ghế và thu dọn.',
    img: '/assets/images/tiec-thuc-te/tiec-trong-sanh.webp',
    alt: 'Khách dùng tiệc tại các bàn tròn trong sảnh có sân khấu',
    lead: 'Tiệc tổng kết, tất niên, sinh nhật công ty hay BBQ cuối tuần đều có thể tổ chức ngay tại văn phòng, nhà xưởng hoặc sân vườn. Thiên Gia Food chuẩn bị theo hình thức buffet hoặc tiệc bàn tuỳ chương trình.',
    sections: [
      ['Buffet hay tiệc bàn?', '<p>Đang lên kế hoạch cuối năm? Xem trang riêng <a href="/dich-vu/tiec-tat-nien.html">đặt tiệc tất niên tại công ty</a>.</p><ul><li><strong>Buffet:</strong> hợp chương trình giao lưu, khách đến nhiều khung giờ, cần chỗ cho quầy món.</li><li><strong>Tiệc bàn:</strong> hợp lễ tổng kết, tri ân, có sân khấu và lịch trình rõ.</li></ul><p>So sánh chi tiết trong bài <a href="/tin-tuc/tiec-cong-ty.html">Tiệc công ty nên chọn buffet hay tiệc bàn?</a></p>'],
      ['BBQ ngoài trời', '<p>Tiệc BBQ cần mặt bằng thoáng, nguồn điện và phương án che mưa. Gửi ảnh hoặc kích thước mặt bằng để được tư vấn cách bố trí.</p>'],
      ['Thông tin cần gửi khi xin báo giá', '<p>Ngày, địa điểm, số khách, thời lượng chương trình, hình thức mong muốn và ngân sách dự kiến. Chưa quyết buffet hay tiệc bàn thì có thể yêu cầu hai phương án để so sánh.</p>'],
      ['Thực đơn', '<p>Xem <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc</a> từ 1.500.000đ/bàn, có thể điều chỉnh cho số đông và nhân sự ăn chay.</p>']
    ],
    faq: [
      ['Chưa biết chọn buffet hay tiệc bàn thì sao?', 'Có thể yêu cầu hai phương án báo giá trên cùng phạm vi dịch vụ để so sánh.'],
      ['Phục vụ tiệc công ty ở khu vực nào?', `${AREAS}.`]
    ]
  },
  {
    slug: 'tiec-sinh-nhat-thoi-noi',
    short: 'Tiệc sinh nhật, thôi nôi',
    title: 'Tiệc Sinh Nhật, Thôi Nôi Bình Phước, Bình Dương | Thiên Gia Food',
    h1: 'Tổ chức tiệc sinh nhật, thôi nôi tại nhà',
    description: 'Tổ chức tiệc sinh nhật, thôi nôi, đầy tháng, kỷ niệm tại nhà ở Bình Phước, Bình Dương và khu vực lân cận. Từ 1 bàn, có bàn ghế, phục vụ, thu dọn. Tạo thiệp mời online miễn phí.',
    img: '/assets/images/ai/services/service-birthday-ai-v1.webp',
    alt: 'Gia đình tổ chức sinh nhật tại nhà',
    lead: 'Sinh nhật, thôi nôi, đầy tháng hay kỷ niệm ngày cưới là những buổi tiệc nhỏ nhưng nhiều việc. Thiên Gia Food lo món ăn, bàn ghế, phục vụ và thu dọn ngay tại nhà, kể cả tiệc chỉ 1 bàn.',
    sections: [
      ['Chọn món theo độ tuổi khách', '<p>Tiệc có nhiều trẻ nhỏ nên có món mềm, ít cay, dễ ăn; tiệc người lớn có thể chọn lẩu hoặc món nướng. Xem <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc</a> và cách <a href="/tin-tuc/menu-6-mon.html">phối một bàn 6 món cân bằng</a>.</p>'],
      ['Không gian và bàn ghế', '<p>Bàn tròn dễ trò chuyện, bàn dài tận dụng không gian hẹp. Đọc thêm <a href="/tin-tuc/chon-ban-ghe.html">chọn bàn ghế tiệc theo không gian và số khách</a>.</p>'],
      ['Thiệp mời online miễn phí', '<p>Tạo <a href="/thiep-moi.html">thiệp mời sinh nhật, thôi nôi online</a> và gửi link qua Zalo, Messenger.</p>'],
      ['Gồm những gì', '<p>Nấu món, bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn sau tiệc.</p>']
    ],
    faq: [
      ['Tiệc thôi nôi 1 bàn có nhận không?', 'Có. Thiên Gia Food nhận tiệc từ 1 bàn.'],
      ['Menu có điều chỉnh cho trẻ nhỏ được không?', 'Có thể trao đổi khẩu vị và món kiêng; khả năng đáp ứng được xác nhận cùng báo giá.']
    ]
  }
];

function faqBlock(faq) {
  return `<h2>Câu hỏi thường gặp</h2><div class="post-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
}
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });

function buildService(s) {
  const url = `${SITE}/dich-vu/${s.slug}.html`;
  const bc = breadcrumb([{ name: 'Trang chủ', href: '/' }, { name: 'Dịch vụ', href: '/dich-vu/nau-tiec-tai-nha-tphcm.html' }, { name: s.short, href: `/dich-vu/${s.slug}.html` }]);
  const serviceLd = { '@context': 'https://schema.org', '@type': 'Service', name: s.h1, serviceType: s.short, description: s.description, url, image: SITE + s.img, provider: BUSINESS, areaServed: ['Bình Phước', 'Bình Dương', 'TP. Hồ Chí Minh', 'Đồng Nai', 'Tây Ninh'].map((n) => ({ '@type': 'AdministrativeArea', name: n })), offers: { '@type': 'AggregateOffer', priceCurrency: 'VND', lowPrice: 1500000, highPrice: 11450000, unitText: 'bàn' } };
  const others = SERVICES.filter((o) => o.slug !== s.slug).map((o) => `<li><a href="/dich-vu/${o.slug}.html">${o.short}</a></li>`).join('');
  const html = head({ title: s.title, description: s.description, url, image: SITE + s.img, extra: [jsonld(serviceLd), jsonld(faqLd(s.faq)), jsonld(bc.ld)].join('\n  ') }) + '\n' + header('dich-vu') + `
  <main id="main-content" tabindex="-1">
    <section class="news-hero"><div class="container">${bc.html}<span class="section-label">Dịch vụ Thiên Gia Food</span><h1>${s.h1}</h1><p>${s.lead}</p><div class="post-cta__actions"><a href="/#dat-tiec" class="btn btn--primary btn--lg">Nhận Menu &amp; Báo Giá</a><a href="tel:${PHONE}" class="btn btn--outline btn--lg">Gọi ${PHONE_DISPLAY}</a></div></div></section>
    <section class="articles"><div class="container"><article class="post">
      <img class="post__cover" src="${s.img}" alt="${esc(s.alt)}" width="1200" height="900" decoding="async">
      <div class="article__content">
        ${s.sections.map(([h, b]) => `<h2>${h}</h2>${b}`).join('\n        ')}
        ${faqBlock(s.faq)}
        <h2>Dịch vụ khác</h2><ul>${others}</ul>
      </div>
    </article></div></section>
    ${cta('Nhận thực đơn và báo giá trong ngày', 'Gửi ngày tổ chức, khu vực và số khách để Thiên Gia Food tư vấn.')}
  </main>
` + footer();
  write(`dich-vu/${s.slug}.html`, html);
  return { loc: `/dich-vu/${s.slug}.html`, priority: ['nau-tiec-tai-nha-tphcm', 'tiec-tat-nien'].includes(s.slug) ? '0.9' : '0.8' };
}

/* ---------------- Bài viết ---------------- */
const ARTICLES = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/articles.json'), 'utf8'));
const RELATED_SERVICE = { 'tiec-cuoi-tai-nha': 'tiec-cuoi-tai-nha', 'tiec-cong-ty': 'tiec-tat-nien', 'to-chuc-tiec-tat-nien-cong-ty': 'tiec-tat-nien', 'tiec-tat-nien-tai-nha': 'tiec-tat-nien', 'kiem-tra-truoc-tiec': 'tiec-tan-gia-khai-truong', 'menu-6-mon': 'nau-tiec-tai-nha-tphcm', 'tinh-so-ban': 'nau-tiec-tai-nha-tphcm', 'chon-ban-ghe': 'tiec-sinh-nhat-thoi-noi' };

function fixLinks(html) {
  return html.replace(/href="index\.html#/g, 'href="/#').replace(/href="([a-z-]+\.html)/g, 'href="/$1');
}

function buildArticle(a) {
  const url = `${SITE}/tin-tuc/${a.id}.html`;
  const desc = strip(a.intro).slice(0, 155).replace(/\s\S*$/, '') + '...';
  const title = `${a.title} | Thiên Gia Food`;
  const bc = breadcrumb([{ name: 'Trang chủ', href: '/' }, { name: 'Tin tức', href: '/tin-tuc.html' }, { name: a.title, href: `/tin-tuc/${a.id}.html` }]);
  const svc = SERVICES.find((s) => s.slug === (a.service || RELATED_SERVICE[a.id])) || SERVICES[0];
  const articleLd = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: desc, image: SITE + '/' + a.img, datePublished: a.date || '2026-11-29', dateModified: TODAY, inLanguage: 'vi', mainEntityOfPage: url, author: { '@type': 'Organization', name: 'Thiên Gia Food', url: `${SITE}/` }, publisher: { '@type': 'Organization', name: 'Thiên Gia Food', logo: { '@type': 'ImageObject', url: `${SITE}/assets/logo/thiengiafood-icon-512.png` } } };
  const more = ARTICLES.filter((o) => o.id !== a.id).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat)).slice(0, 3).map((o) => `<li><a href="/tin-tuc/${o.id}.html">${o.title}</a></li>`).join('');
  const html = head({ title, description: desc, url, image: SITE + '/' + a.img, type: 'article', extra: [jsonld(articleLd), jsonld(bc.ld)].join('\n  ') }) + '\n' + header('article') + `
  <main id="main-content" tabindex="-1">
    <section class="news-hero"><div class="container">${bc.html}<span class="section-label">${a.cat}</span><h1>${a.title}</h1></div></section>
    <section class="articles"><div class="container"><article class="post">
      <img class="post__cover" src="/${a.img}" alt="${esc(a.alt)}" width="1200" height="900" decoding="async">
      <div class="article__content">
        ${fixLinks(a.intro)}
        ${fixLinks(a.more)}
        <p>Xem dịch vụ liên quan: <a href="/dich-vu/${svc.slug}.html">${svc.short}</a> và <a href="/thuc-don-dai-tiec.html">38 thực đơn đãi tiệc tại nhà</a>.</p>
        <h2>Bài viết khác</h2><ul>${more}</ul>
      </div>
    </article></div></section>
    ${cta('Cần gợi ý riêng cho buổi tiệc?', 'Gửi ngày tổ chức, khu vực và số khách để Thiên Gia Food tư vấn.')}
  </main>
` + footer();
  write(`tin-tuc/${a.id}.html`, html);
  return { loc: `/tin-tuc/${a.id}.html`, priority: '0.6', lastmod: a.date };
}

function buildNewsIndex() {
  const url = `${SITE}/tin-tuc.html`;
  const topics = NEWS_TOPICS.map(topic => ({
    ...topic,
    articles: ARTICLES.filter(article => topic.categories.includes(article.cat)),
  }));
  const ordered = topics.flatMap(topic => topic.articles);
  if (ordered.length !== ARTICLES.length || new Set(ordered).size !== ARTICLES.length) {
    throw new Error('Mỗi bài viết cần thuộc đúng một chủ đề tin tức.');
  }
  const listLd = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: ordered.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/tin-tuc/${a.id}.html`, name: a.title })) };
  const topicLinks = topics.map(topic => `<a href="#${topic.id}">${esc(topic.title)}</a>`).join('');
  const groups = topics.map(topic => {
    const cards = topic.articles.map(a => `<a class="article article--link" href="/tin-tuc/${a.id}.html"><span class="article__summary"><img src="/${a.img}" alt="${esc(a.alt)}" width="1200" height="900" loading="lazy" decoding="async"><span><small>${esc(a.cat)}</small><strong>${esc(a.title)}</strong><span class="article__excerpt">${esc(strip(a.intro).slice(0, 140).replace(/\s\S*$/, ''))}...</span><em>Đọc bài viết</em></span></span></a>`).join('\n          ');
    return `<section class="news-topic" id="${topic.id}" aria-labelledby="${topic.id}-title">
        <h2 id="${topic.id}-title">${esc(topic.title)}</h2>
        <div class="articles__list">
          ${cards}
        </div>
      </section>`;
  }).join('\n      ');
  const html = head({ title: 'Tin tức & Cẩm nang tổ chức tiệc | Thiên Gia Food', description: 'Cẩm nang tổ chức tiệc tại nhà: cách tính số bàn, phối thực đơn 6 món, chọn bàn ghế, chuẩn bị tiệc cưới và tiệc công ty từ Thiên Gia Food.', url, extra: jsonld(listLd) }) + '\n' + header('tin-tuc') + `
  <main id="main-content" tabindex="-1">
    <section class="news-hero"><div class="container"><h1>Tin tức &amp; cẩm nang đặt tiệc</h1><p>Kinh nghiệm chuẩn bị tiệc gia đình và công ty, từ tính số bàn đến chọn món và bố trí không gian.</p></div></section>
    <section class="articles"><div class="container news-topics">
      <nav class="news-topics__nav" aria-label="Chủ đề tin tức">${topicLinks}</nav>
      ${groups}
    </div></section>
    ${cta('Cần gợi ý riêng cho buổi tiệc?', 'Gửi ngày tổ chức, khu vực và số khách để Thiên Gia Food tư vấn.')}
  </main>
` + footer();
  write('tin-tuc.html', html);
}

const ABOUT_PAGES = [
  {
    slug: 'nhung-ly-do-nen-dat-tiec-tai-nha',
    h1: 'Những lý do nên đặt tiệc tại nhà',
    description: 'So sánh đặt tiệc tại nhà và tại nhà hàng về chi phí, không gian, thực đơn và cách phục vụ để chọn phương án phù hợp.',
    image: '/assets/images/tiec-thuc-te/len-mon-ngoai-troi.webp',
    alt: 'Nhân viên bày các đĩa món trên bàn phục vụ tại buổi tiệc ngoài trời',
    sections: [
      ['Dành thời gian tiếp khách', '<p>Khi đội nấu tiệc phụ trách chuẩn bị món, lên món và thu dọn theo thỏa thuận, gia chủ có thêm thời gian đón khách. Khách cũng có thể dùng tiệc ngay tại nhà, văn phòng hoặc địa điểm đã hẹn.</p>'],
      ['Không gian quen thuộc, dễ sắp xếp', '<p>Tiệc sân nhà, dưới rạp hoặc tại văn phòng giúp chủ tiệc chủ động giờ đón khách và cách bố trí bàn. Không gian riêng phù hợp để người thân trò chuyện, trẻ nhỏ có chỗ ngồi cùng gia đình hoặc đồng nghiệp giao lưu theo chương trình của công ty.</p>'],
      ['Chọn thực đơn và hạng mục theo ngân sách', '<p>Bạn có thể bắt đầu từ số khách, ngân sách mỗi bàn và khẩu vị. Hãy hỏi rõ món nào có thể đổi, số bàn tối thiểu và giá đã gồm bàn ghế, phục vụ, vận chuyển hay chưa. Nếu cần rạp che, trang trí hoặc thiết bị sự kiện, hãy đưa vào yêu cầu báo giá để bên tổ chức xác nhận.</p>'],
      ['Đặt tiệc tại nhà hay tại nhà hàng?', `<table class="about-comparison">
        <thead><tr><th scope="col">Tiêu chí</th><th scope="col">Tiệc tại nhà</th><th scope="col">Tiệc tại nhà hàng</th></tr></thead>
        <tbody>
          <tr><th scope="row">Chi phí</th><td>Chọn món và hạng mục theo ngân sách. Tính thêm vận chuyển, bàn ghế hoặc che mưa nếu cần.</td><td>Hỏi giá gói, phí phòng riêng, đồ uống và giờ sử dụng sảnh.</td></tr>
          <tr><th scope="row">Không gian</th><td>Riêng tư và quen thuộc. Số bàn phụ thuộc diện tích và lối phục vụ.</td><td>Có sảnh, chỗ ngồi và cơ sở vật chất phù hợp với nhiều quy mô.</td></tr>
          <tr><th scope="row">Chuẩn bị</th><td>Thống nhất chỗ nấu, lối giao nhận, điện nước và phương án che mưa từ trước.</td><td>Bếp, khu phục vụ và thiết bị thường có sẵn. Khách di chuyển đến địa điểm đã đặt.</td></tr>
          <tr><th scope="row">Thực đơn</th><td>Có thể trao đổi cách phối món và khẩu vị theo từng bàn.</td><td>Thường chọn theo gói. Hỏi trước nếu muốn đổi món hoặc có khách ăn kiêng.</td></tr>
          <tr><th scope="row">Không khí</th><td>Dễ tạo sự gần gũi cho tiệc gia đình, sinh nhật hoặc đám giỗ.</td><td>Phù hợp khi cần sảnh trang trọng, sân khấu lớn hoặc đón đông khách.</td></tr>
        </tbody>
      </table>`],
      ['Nên chốt gì trước khi đặt?', '<p>Ước lượng số khách, kiểm tra khoảng trống để kê bàn và gửi địa chỉ cùng ngân sách dự kiến. Nếu chưa biết cần bao nhiêu bàn, xem <a href="/tin-tuc/tinh-so-ban.html">cách tính số bàn tiệc</a> hoặc tham khảo <a href="/thuc-don-dai-tiec.html">thực đơn và giá theo bàn</a>.</p>'],
    ],
  },
  {
    slug: 'ly-do-chon-thien-gia-food',
    h1: 'Lý do chọn Thiên Gia Food',
    description: 'Tìm hiểu cách Thiên Gia Food tư vấn thực đơn, chuẩn bị bàn ghế, phục vụ và thu dọn cho tiệc tại nhà từ một bàn.',
    image: '/assets/images/tiec-thuc-te/mon-chuan-bi-len-ban.webp',
    alt: 'Các đĩa món được bày sẵn trước khi mang ra bàn tiệc',
    size: [1200, 900],
    sections: [
      ['Kinh nghiệm nấu tiệc tại nhà từ năm 2023', '<p>Thiên Gia Food nhận tiệc từ một bàn và phục vụ tại Bình Phước, Bình Dương, TP.HCM, Đồng Nai và Tây Ninh. Bạn có thể trao đổi kế hoạch cho tiệc gia đình, cưới hỏi, thôi nôi, tân gia, đám giỗ và các dịp gặp gỡ tại công ty.</p>'],
      ['Có sẵn thực đơn và giá để tham khảo', '<p>Danh mục có 38 thực đơn bàn 10 khách. Bạn có thể xem thành phần từng bộ, so sánh và hỏi về món cần đổi theo khẩu vị, món kiêng hoặc ngân sách. Giá đã công bố là giá tham khảo và chưa gồm VAT.</p>'],
      ['Một đầu mối cho món ăn, bàn ghế và phục vụ', '<p>Thiên Gia Food có thể chuẩn bị món ăn, bàn ghế, chén đĩa, nhân viên phục vụ và thu dọn tại địa điểm tổ chức. Đội ngũ sẽ trao đổi cách kê bàn, giờ có mặt và lối giao nhận, sau đó ghi các hạng mục đã thống nhất vào báo giá.</p>'],
      ['Biết trước những khoản cần dự trù', '<p>Thiên Gia Food xác nhận tiền món, phí vận chuyển, phụ phí tiệc ít bàn và các yêu cầu riêng theo địa điểm và quy mô. Nếu bạn cần thêm rạp che, trang trí, MC hoặc âm thanh, hãy báo từ đầu để kiểm tra khả năng đáp ứng và chi phí.</p>'],
      ['Theo sát từ lúc tư vấn đến khi thu dọn', '<p>Quy trình gồm nhận nhu cầu, gợi ý thực đơn, xác nhận phương án, chuẩn bị và phục vụ, rồi thu dọn phần việc đã thỏa thuận. Bạn có thể xem <a href="/#quy-trinh">quy trình phục vụ</a> hoặc <a href="/thuc-don-dai-tiec.html">chọn một thực đơn để bắt đầu</a>.</p>'],
    ],
  },
  {
    slug: 'cam-ket-dat-tiec-tai-nha',
    h1: 'Những cam kết khi sử dụng dịch vụ đặt tiệc tại nhà Thiên Gia Food',
    description: 'Các cam kết của Thiên Gia Food về thực đơn, khẩu phần, thời gian phục vụ, báo giá và cách tiếp nhận phản hồi trong buổi tiệc.',
    image: '/assets/images/tiec-thuc-te/bay-khau-phan-truoc-gio-tiec.webp',
    alt: 'Các món được chia và bày sẵn theo từng phần trước giờ phục vụ',
    size: [1200, 900],
    sections: [
      ['Đúng món và đúng số lượng đã thống nhất', '<p>Đội bếp chuẩn bị món và khẩu phần theo số bàn, số khách đã xác nhận. Món cần đổi sẽ được trao đổi trước. Nhân viên bày món và lên món theo hình thức phục vụ đã thống nhất cho buổi tiệc.</p>'],
      ['Chú trọng nguyên liệu và vệ sinh khi chế biến', '<p>Đội bếp chú trọng lựa chọn nguyên liệu, vệ sinh dụng cụ và khu vực sơ chế. Nếu khách có món kiêng hoặc dị ứng, hãy báo khi chốt thực đơn để đội bếp kiểm tra nguyên liệu, cách chế biến và khả năng đáp ứng.</p>'],
      ['Chuẩn bị và phục vụ theo giờ đã hẹn', '<p>Thiên Gia Food xác nhận giờ đến, giờ khai tiệc và các đầu việc tại địa điểm. Nhân viên có mặt theo lịch đã chốt, hỗ trợ khách trong phạm vi phục vụ và thu dọn các hạng mục thuộc gói sau buổi tiệc.</p>'],
      ['Báo giá rõ trước khi đặt cọc', '<p>Báo giá ghi thực đơn, số bàn, hạng mục phục vụ và các khoản phí áp dụng. Nếu yêu cầu hoặc điều kiện tại địa điểm thay đổi, phần điều chỉnh và chi phí liên quan sẽ được trao đổi để khách xác nhận.</p>'],
      ['Tiếp nhận và xử lý phản hồi trong buổi tiệc', '<p>Nếu món ăn hoặc hạng mục phục vụ khác nội dung đã thống nhất, bạn có thể báo ngay cho đầu mối phụ trách để kiểm tra và xử lý. Việc đổi, điều chỉnh hoặc hoàn phần tương ứng căn cứ vào thỏa thuận và <a href="/chinh-sach.html#hoan-tien">chính sách đặt tiệc</a>.</p>'],
    ],
  },
];

function buildAboutPage(page) {
  const loc = `/gioi-thieu/${page.slug}.html`;
  const [width, height] = page.size || [1200, 900];
  const bc = breadcrumb([{ name: 'Trang chủ', href: '/' }, { name: 'Về Thiên Gia Food', href: '/#uy-tin' }, { name: page.h1, href: loc }]);
  const links = ABOUT_PAGES.filter(other => other !== page)
    .map(other => `<li><a href="/gioi-thieu/${other.slug}.html">${esc(other.h1)}</a></li>`).join('');
  const html = head({ title: `${page.h1} | Thiên Gia Food`, description: page.description, url: SITE + loc, image: SITE + page.image, extra: jsonld(bc.ld) }) + '\n' + header('gioi-thieu') + `
  <main id="main-content" tabindex="-1">
    <section class="news-hero"><div class="container">${bc.html}<h1>${esc(page.h1)}</h1><p>${esc(page.description)}</p></div></section>
    <section class="articles"><div class="container"><article class="post">
      <img class="post__cover" src="${page.image}" alt="${esc(page.alt)}" width="${width}" height="${height}" decoding="async">
      <div class="article__content">
        ${page.sections.map(([heading, body]) => `<h2>${esc(heading)}</h2>${body}`).join('\n        ')}
        <nav aria-labelledby="about-related"><h2 id="about-related">Tìm hiểu thêm</h2><ul>${links}</ul></nav>
      </div>
    </article></div></section>
    ${cta('Trao đổi kế hoạch buổi tiệc', 'Gửi địa điểm, ngày tổ chức và số khách dự kiến để Thiên Gia Food tư vấn.')}
  </main>
` + footer();
  write(loc.slice(1), html);
  return { loc, priority: '0.7' };
}

function write(rel, content) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/—/g, '-'));
}

function buildSitemap(extra) {
  const base = [
    { loc: '/', priority: '1.0' },
    { loc: '/thuc-don.html', priority: '0.9' },
    { loc: '/thuc-don-dai-tiec.html', priority: '0.9' },
    { loc: '/tin-tuc.html', priority: '0.6' },
    { loc: '/gioi-thieu/khach-hang-noi-gi.html', priority: '0.6' },
    { loc: '/thiep-moi.html', priority: '0.5' },
    { loc: '/chinh-sach.html', priority: '0.3' }
  ];
  const urls = [...base.slice(0, 2), ...extra.filter((e) => e.loc.startsWith('/dich-vu')), ...extra.filter((e) => e.loc.startsWith('/gioi-thieu')), ...base.slice(2, 4), ...extra.filter((e) => e.loc.startsWith('/tin-tuc')), ...base.slice(4)];
  // Giữ lastmod cũ để Google không thấy mọi trang 'vừa sửa' mỗi lần dựng lại; bài viết dùng ngày đăng riêng.
  const prev = {};
  try { for (const m of fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) prev[m[1].replace(SITE, '')] = m[2]; } catch (e) {}
  const lastmod = (u) => u.lastmod || prev[u.loc] || TODAY;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${lastmod(u)}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}\n</urlset>\n`;
  write('sitemap.xml', xml);
}

const pages = [...SERVICES.map(buildService), ...ARTICLES.map(buildArticle), ...ABOUT_PAGES.map(buildAboutPage)];
buildNewsIndex();
buildSitemap(pages);
console.log(`Đã sinh ${pages.length} trang + tin-tuc.html + sitemap.xml`);
