document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const { menus, category, priceScope, menuDescription } = window.MENU_CATALOG;
  const perTable = category.unit === 'bàn';
  const select = document.getElementById('estimateMenu');
  const tables = document.getElementById('estimateTables');
  const summary = document.getElementById('estimateSummary');
  const comparison = document.getElementById('menuComparison');
  const selected = new Set();
  const compareLink = document.createElement('a');
  compareLink.href = '#menuComparison';
  compareLink.className = 'compare-shortcut btn btn--primary';
  compareLink.hidden = true;
  document.body.appendChild(compareLink);
  const money = value => `${value.toLocaleString('vi-VN')}đ`;
  menus.forEach(menu => select.add(new Option(`${menu.name} · ${money(menu.totalPriceNumeric)}/${category.unit}`, menu.number)));
  const updateEstimate = () => {
    const menu = menus.find(item => item.number === Number(select.value));
    const count = Number(tables.value);
    if (!Number.isInteger(count) || count < 1 || count > 1000) {
      summary.textContent = `Nhập số ${category.unit} nguyên từ 1 đến 1.000 để xem dự toán.`;
      return;
    }
    summary.textContent = `${count} ${category.unit} × ${money(menu.totalPriceNumeric)} = ${money(count * menu.totalPriceNumeric)} tiền món${perTable ? ` cho ${count * 10} khách` : ''}.`;
  };
  select.addEventListener('change', updateEstimate);
  tables.addEventListener('input', updateEstimate);
  document.getElementById('estimateSelect').addEventListener('click', event => {
    if (!tables.checkValidity()) { event.preventDefault(); tables.reportValidity(); return; }
    const menu = menus.find(item => item.number === Number(select.value));
    document.getElementById('mfMenu').value = menuDescription(menu);
    document.getElementById('mfTables').value = `${tables.value} ${category.unit}`;
  });
  document.addEventListener('menu-selected', event => { select.value = String(event.detail); updateEstimate(); });
  const renderComparison = () => {
    const list = menus.filter(menu => selected.has(menu.number));
    comparison.hidden = list.length === 0;
    compareLink.hidden = list.length === 0;
    compareLink.textContent = `Xem so sánh (${list.length}/3)`;
    document.querySelectorAll('[data-compare]').forEach(button => {
      const checked = selected.has(Number(button.dataset.compare));
      button.setAttribute('aria-pressed', String(checked));
      button.textContent = checked ? 'Bỏ so sánh' : 'So sánh';
    });
    document.getElementById('compareStatus').textContent = `Đã chọn ${list.length}/3 thực đơn. Bấm tên thực đơn để xem chi tiết.`;
    document.getElementById('comparisonTable').innerHTML = `<table><caption>${priceScope}</caption><thead><tr><th scope="col">Thông tin</th>${list.map(menu => `<th scope="col"><button type="button" data-detail="${menu.number}">${menu.name}</button></th>`).join('')}</tr></thead><tbody><tr><th scope="row">Giá / ${category.unit}</th>${list.map(menu => `<td>${money(menu.totalPriceNumeric)}</td>`).join('')}</tr><tr><th scope="row">Số món</th>${list.map(menu => `<td>${menu.dishes.length}</td>`).join('')}</tr><tr><th scope="row">Món ăn</th>${list.map(menu => `<td><ul>${menu.dishes.map(dish => `<li>${dish.dishName}</li>`).join('')}</ul></td>`).join('')}</tr><tr><th scope="row">Hạng mục phục vụ</th>${list.map(() => '<td>Bàn ghế, nhân sự, vận chuyển và phụ phí: chờ xác nhận</td>').join('')}</tr><tr><th scope="row">Lựa chọn</th>${list.map(menu => `<td><button type="button" class="btn btn--primary" data-select="${menu.number}">Chọn thực đơn</button></td>`).join('')}</tr></tbody></table>`;
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-compare]');
    if (!button) return;
    const number = Number(button.dataset.compare);
    if (selected.has(number)) selected.delete(number);
    else if (selected.size < 3) selected.add(number);
    else {
      document.getElementById('compareStatus').textContent = 'Đã đủ 3 thực đơn. Hãy bỏ một thực đơn trước khi thêm lựa chọn mới.';
      comparison.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    renderComparison();
  });
  document.getElementById('clearComparison').addEventListener('click', () => {
    selected.clear(); renderComparison();
    document.querySelector('[data-compare]')?.focus();
  });
  updateEstimate();
});
