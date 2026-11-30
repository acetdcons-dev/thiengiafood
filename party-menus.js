/* Danh mục thực đơn Thiên Gia Food. */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const { menus, key, category, menuPath, priceScope, menuDescription } = window.MENU_CATALOG;
  const config = window.THIEN_GIA_CONFIG;
  const grid = document.getElementById('menuGrid');
  const filters = document.getElementById('menuFilters');
  const search = document.getElementById('menuSearch');
  const priceFilter = document.getElementById('priceFilter');
  const dishCountFilter = document.getElementById('dishCountFilter');
  const featuredFilter = document.getElementById('featuredFilter');
  const sort = document.getElementById('sortMenus');
  const resultCount = document.getElementById('resultCount');
  const emptyState = document.getElementById('emptyState');
  const modal = document.getElementById('menuModal');
  const modalDialog = modal.querySelector('.menu-modal__dialog');
  const modalContent = document.getElementById('menuModalContent');
  let lastFocused = null;

  const publicDishName = name => name.replace(/Naifood/gi, '[tên món chờ xác nhận]');
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const priceLabel = menu => `${menu.totalPrice}/${category.unit}`;
  const priceNote = key === 'man' ? 'Bàn 10 khách · Chưa gồm VAT' : category.unit === 'bàn' ? 'Bàn 10 khách · Giá tham khảo' : 'Tính theo khách · Giá tham khảo';
  const renderDishes = menu => menu.dishes.map(dish => `<li><span>${publicDishName(dish.dishName)}</span>${dish.dishPrice ? `<strong>${dish.dishPrice}</strong>` : ''}</li>`).join('');
  const money = value => `${value.toLocaleString('vi-VN')}đ`;

  [...new Set(menus.map(menu => menu.priceTier))].forEach(tier => priceFilter.add(new Option(tier, tier)));
  [...new Set(menus.map(menu => menu.dishes.length))].sort((a, b) => a - b).forEach(count => dishCountFilter.add(new Option(`${count} món`, count)));

  const cardTemplate = menu => `
    <article class="party-menu-card" id="${menu.slug}">
      ${menu.image ? `<div class="party-menu-card__media">
        <img src="${menu.image}" alt="${menu.imageAlt}" width="1200" height="${key === 'man' ? 1210 : 800}" loading="lazy" decoding="async">
      </div>` : ''}
      <div class="party-menu-card__body">
        <div class="party-menu-card__heading"><h3>${menu.name}</h3><p class="party-menu-card__price">${priceLabel(menu)}</p></div>
        <p class="party-menu-card__meta">${menu.dishes.length} món · ${priceNote}${menu.featured ? ' <span class="party-menu-card__badge">Nổi bật</span>' : ''}</p>
        <ol class="party-menu-card__dishes">${renderDishes(menu)}</ol>
        <div class="party-menu-card__actions">
          <button class="btn btn--outline" type="button" data-detail="${menu.number}">Xem Chi Tiết</button>
          <button class="btn btn--primary" type="button" data-select="${menu.number}">Chọn Thực Đơn Này</button>
          <button class="btn btn--outline" type="button" data-compare="${menu.number}" aria-pressed="false">So sánh</button><button class="btn btn--ghost" type="button" data-adjust="${menu.number}">Tư Vấn Điều Chỉnh Món</button>
        </div>
      </div>
    </article>`;

  const getFiltered = () => {
    const query = normalize(search.value.trim());
    const list = menus.filter(menu => {
      const matchesSearch = !query || menu.dishes.some(dish => normalize(publicDishName(dish.dishName)).includes(query));
      return matchesSearch && (!priceFilter.value || menu.priceTier === priceFilter.value) && (!dishCountFilter.value || menu.dishes.length === Number(dishCountFilter.value)) && (!featuredFilter.checked || menu.featured);
    });
    if (sort.value === 'price-asc') list.sort((a, b) => a.totalPriceNumeric - b.totalPriceNumeric || a.number - b.number);
    if (sort.value === 'price-desc') list.sort((a, b) => b.totalPriceNumeric - a.totalPriceNumeric || a.number - b.number);
    return list;
  };

  const render = () => {
    const list = getFiltered();
    if (!grid.children.length) grid.innerHTML = menus.map(cardTemplate).join('');
    const visibleIds = new Set(list.map(menu => menu.slug));
    [...grid.children].forEach(card => { card.hidden = !visibleIds.has(card.id); });
    list.forEach(menu => grid.appendChild(document.getElementById(menu.slug)));
    resultCount.textContent = `${list.length} thực đơn được tìm thấy`;
    emptyState.hidden = list.length !== 0;
  };

  const modalTemplate = menu => {
    const dishTotal = menu.dishes.reduce((total, dish) => total + dish.dishPriceNumeric, 0);
    const hasDishPrices = menu.dishes.every(dish => dish.dishPriceNumeric != null);
    return `${menu.image ? `<img class="menu-detail__image" src="${menu.image}" alt="${menu.imageAlt}" width="1200" height="${key === 'man' ? 1210 : 800}" decoding="async">` : ''}
      <div class="menu-detail__body"><div class="menu-detail__head"><h2 id="modalTitle">${menu.name}</h2><p class="menu-detail__price">${priceLabel(menu)}</p></div>
      <ol class="menu-detail__dishes">${renderDishes(menu)}</ol>
      ${hasDishPrices ? `<p class="menu-detail__total"><span>Tổng giá món tính lại</span><span>${money(dishTotal)}</span></p>` : ''}
      <p class="menu-detail__note">${priceScope}. Thiên Gia Food xác nhận giá và các món điều chỉnh trong báo giá.</p>
      <div class="menu-detail__actions"><button class="btn btn--primary" type="button" data-select="${menu.number}">Nhận Menu &amp; Báo Giá</button><button class="btn btn--outline" type="button" data-adjust="${menu.number}">Tư Vấn Điều Chỉnh Món</button></div></div>`;
  };

  const setUrlMenu = number => {
    const url = new URL(window.location.href);
    if (number) url.searchParams.set('menu', number); else url.searchParams.delete('menu');
    history.replaceState({}, '', url);
  };
  const openModal = (number, updateUrl = true) => {
    const menu = menus.find(item => item.number === Number(number));
    if (!menu) return;
    lastFocused = document.activeElement;
    modalContent.innerHTML = modalTemplate(menu);
    modal.hidden = false;
    document.body.classList.add('has-modal');
    if (updateUrl) setUrlMenu(menu.number);
    modal.querySelector('[data-close-modal]').focus();
  };
  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('has-modal');
    setUrlMenu(null);
    if (lastFocused) lastFocused.focus();
  };
  const selectMenu = (number, adjust = false) => {
    const menu = menus.find(item => item.number === Number(number));
    if (!menu) return;
    document.dispatchEvent(new CustomEvent('menu-selected', { detail: menu.number }));
    document.getElementById('mfMenu').value = menuDescription(menu);
    closeModal();
    document.getElementById('nhan-tu-van').scrollIntoView({ behavior: 'smooth' });
    if (adjust) {
      const changes = document.getElementById('mfChanges');
      const section = changes.closest('details');
      if (section) section.open = true;
      setTimeout(() => changes.focus({ preventScroll: true }), 450);
    }
  };

  filters.addEventListener('input', render);
  filters.addEventListener('change', render);
  filters.addEventListener('reset', () => setTimeout(render));
  document.addEventListener('click', event => {
    const detail = event.target.closest('[data-detail]');
    const select = event.target.closest('[data-select]');
    const adjust = event.target.closest('[data-adjust]');
    if (detail) openModal(detail.dataset.detail);
    if (select) selectMenu(select.dataset.select);
    if (adjust) selectMenu(adjust.dataset.adjust, true);
    if (event.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
    if (event.key === 'Tab' && !modal.hidden) {
      const focusable = [...modalDialog.querySelectorAll('button, a[href]')];
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  document.getElementById('menuServiceAreas').innerHTML = config.serviceAreas.map(area => `<option value="${area}"></option>`).join('');
  document.getElementById('mfType').insertAdjacentHTML('beforeend', config.eventTypes.map(type => `<option>${type}</option>`).join(''));
  const setLink = (id, href, label) => { const link = document.getElementById(id); link.href = href; link.textContent = label; };
  setLink('footerPhone', `tel:${config.contact.phone}`, config.contact.phoneDisplay);
  setLink('footerEmail', `mailto:${config.contact.email}`, config.contact.email);
  setLink('footerFacebook', config.contact.socialLinks[0].url, config.contact.socialLinks[0].name);
  document.getElementById('footerAddress').textContent = config.contact.address;
  document.getElementById('year').textContent = new Date().getFullYear();

  const canonical = document.getElementById('canonical');
  if (config.siteUrl) canonical.href = new URL(menuPath, config.siteUrl).href; else canonical.remove();

  const form = document.getElementById('menuBookingForm');
  const submit = document.getElementById('menuBookingSubmit');
  const status = document.getElementById('menuBookingStatus');
  const startedAt = Date.now();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.checkValidity()) { status.textContent = 'Vui lòng điền đầy đủ các trường bắt buộc.'; form.reportValidity(); return; }
    const phone = document.getElementById('mfPhone').value.trim().replace(/[\s.-]/g, '');
    if (!/^(0|\+84)[0-9]{9,10}$/.test(phone)) { status.textContent = 'Số điện thoại chưa đúng định dạng.'; document.getElementById('mfPhone').focus(); return; }
    if (!config.leadEndpoint) { window.showLeadFallback(status, Object.fromEntries(new FormData(form).entries())); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    data.pageUrl = window.location.href; data.formStartedAt = startedAt;
    submit.disabled = true; submit.textContent = 'Đang gửi...'; status.textContent = 'Đang gửi yêu cầu tư vấn.';
    try {
      const response = await fetch(config.leadEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Không thể gửi yêu cầu lúc này.');
      status.textContent = `Đã nhận yêu cầu của ${data.name}, số điện thoại ${data.phone}. Thực đơn: ${data.selectedMenu || 'cần tư vấn'}. Thiên Gia Food sẽ liên hệ xác nhận, bạn chưa cần đặt cọc ở bước này.`; form.reset();
    } catch (error) { window.showLeadFallback(status, data); }
    finally { submit.disabled = false; submit.textContent = 'Nhận Menu & Báo Giá'; }
  });

  render();
  document.dispatchEvent(new Event('menu-catalog-ready'));
  const directMenu = Number(new URLSearchParams(window.location.search).get('menu'));
  if (directMenu) openModal(directMenu, false);

  const itemList = document.createElement('script');
  itemList.type = 'application/ld+json';
  itemList.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ItemList',
    itemListElement: menus.map(menu => {
      const url = config.siteUrl && new URL(menuPath, config.siteUrl);
      if (url) url.searchParams.set('menu', menu.number);
      return { '@type': 'ListItem', position: menu.number, name: menu.name, ...(url ? { url: url.href } : {}) };
    })
  });
  document.head.appendChild(itemList);
});
