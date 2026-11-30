(function () {
  'use strict';

  const path = '/thuc-don-dai-tiec.html';
  const categories = {
    man: { label: 'Thực đơn mặn', lead: '', unit: 'bàn' },
    chay: { label: 'Thực đơn chay', lead: 'Các món chay từ rau củ, nấm và đậu hũ, bày trên bàn khăn trắng. Một số tên món được ghi rõ phiên bản chay. Vui lòng trao đổi trước nếu cần ăn thuần chay hoặc kiêng nguyên liệu cụ thể.', unit: 'bàn' },
    cuoi: { label: 'Thực đơn đám cưới', lead: 'Thực đơn đãi cưới với các món khai vị, món chính và tráng miệng. Bàn tiệc gợi ý dùng khăn màu kem và điểm nhấn đỏ rượu.', unit: 'bàn' },
    buffet: { label: 'Thực đơn buffet', lead: 'Các gói buffet theo số khách, có món nguội, món nóng và tráng miệng để khách tự chọn tại quầy.', unit: 'khách' },
    bbq: { label: 'Thực đơn BBQ', lead: 'Các gói tiệc nướng theo số khách, kết hợp món nướng với salad, món ăn kèm và tráng miệng.', unit: 'khách' },
    'cao-cap': { label: 'Thực đơn tiệc cao cấp', lead: 'Các lựa chọn với hải sản và món đãi tiệc, bàn tròn phủ khăn màu champagne và dụng cụ phục vụ đồng bộ.', unit: 'bàn' },
    'dam-tang': { label: 'Thực đơn đám tang', lead: 'Các mâm cơm gia đình được bày trang nhã trên bàn khăn trắng. Món ăn và giờ phục vụ có thể điều chỉnh theo lịch của gia đình.', unit: 'bàn' }
  };

  const requested = new URLSearchParams(location.search).get('loai');
  const key = Object.hasOwn(categories, requested) ? requested : 'man';
  const category = categories[key];
  const money = value => `${value.toLocaleString('vi-VN')}đ`;
  const menuPath = key === 'man' ? path : `${path}?loai=${key}`;
  const quantityLabel = category.unit === 'bàn' ? 'Số bàn (10 khách/bàn)' : 'Số khách';
  const priceScope = category.unit === 'bàn' ? 'Giá tham khảo cho bàn 10 khách' : 'Giá tham khảo tính theo mỗi khách';
  const menuDescription = menu => `${key === 'man' ? 'Thực đơn mặn' : category.label} ${String(menu.number).padStart(2, '0')} - ${menu.totalPrice}/${category.unit}`;

  let menus = window.PARTY_MENUS;
  if (key !== 'man') {
    const tiers = category.unit === 'bàn'
      ? [[2000000, 'Dưới 2 triệu'], [4000000, 'Từ 2 đến dưới 4 triệu'], [7000000, 'Từ 4 đến dưới 7 triệu'], [Infinity, 'Từ 7 triệu']]
      : [[300000, 'Dưới 300.000đ'], [450000, 'Từ 300.000đ đến dưới 450.000đ'], [600000, 'Từ 450.000đ đến dưới 600.000đ'], [Infinity, 'Từ 600.000đ']];
    menus = window.ADDITIONAL_PARTY_MENUS[key].map(([number, price, dishes]) => {
      const pad = String(number).padStart(2, '0');
      return {
        id: `menu-${pad}`, slug: `thuc-don-${pad}`, number, name: `${category.label} ${pad}`,
        totalPrice: money(price), totalPriceNumeric: price,
        priceTier: tiers.find(([max]) => price < max)[1],
        featured: number === 1,
        dishes: dishes.map(([dishName, dishPriceNumeric]) => ({
          dishName, dishPriceNumeric, dishPrice: dishPriceNumeric ? money(dishPriceNumeric) : ''
        })),
        image: `/assets/images/menus/categories/${key}${number === 1 ? '' : `-${pad}`}.webp`,
        imageAlt: `Ảnh món tham khảo cho ${category.label.toLowerCase()} số ${pad}`
      };
    });
  }
  window.MENU_CATALOG = { key, category, menus, menuPath, quantityLabel, priceScope, menuDescription };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav__dropdown--menus a, .menu-category-links a').forEach(link => {
      if (link.getAttribute('href') === menuPath) link.setAttribute('aria-current', 'page');
    });
    if (key === 'man') return;
    document.body.classList.add('menus-page--category');
    const title = `${menus.length} ${category.label.toLowerCase()}`;
    const canonical = new URL(menuPath, window.THIEN_GIA_CONFIG.siteUrl).href;
    document.title = `${title} | Thiên Gia Food`;
    document.querySelector('.menus-hero h1').textContent = title;
    document.querySelector('.menus-hero .breadcrumb span:last-child').textContent = category.label;
    document.querySelector('.menus-hero__lead').textContent = category.lead;
    document.querySelector('.menus-disclaimer').textContent = `${priceScope}. Món, định lượng và giá cuối cùng sẽ được xác nhận khi báo giá.`;
    document.getElementById('catalogTitle').textContent = category.label;
    document.getElementById('canonical').href = canonical;
    document.querySelector('meta[name="description"]').content = category.lead;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = category.lead;
    document.querySelector('meta[property="og:url"]').content = canonical;
    document.getElementById('estimateQuantityLabel').textContent = quantityLabel;
    if (category.unit === 'khách') {
      document.getElementById('estimateTables').value = 30;
      document.querySelector('label[for="mfTables"]').textContent = 'Số khách (nếu đã có)';
      const quantity = document.getElementById('mfTables');
      quantity.name = 'guestCount';
      quantity.placeholder = 'Ví dụ: 30 khách';
      document.querySelector('.menu-consult__inner > div > p').textContent = 'Bạn có thể bổ sung ngày tổ chức, khu vực và số khách nếu đã có kế hoạch.';
    }
  });
})();
