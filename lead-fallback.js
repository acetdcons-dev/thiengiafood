/* Thiên Gia Food - dự phòng khi form không gửi được: chép nội dung và mở Zalo để khách gửi tay. */
(function () {
  const LABELS = {
    name: 'Họ tên', phone: 'SĐT', eventDate: 'Ngày tổ chức', area: 'Khu vực', eventType: 'Loại tiệc',
    guestCount: 'Số bàn/khách', tableCount: 'Số bàn', budget: 'Ngân sách', selectedMenu: 'Thực đơn',
    dishChanges: 'Đổi món', note: 'Ghi chú'
  };

  function summary(data) {
    const lines = ['Chào Thiên Gia Food, tôi muốn nhận menu và báo giá:'];
    Object.keys(LABELS).forEach(key => {
      const value = String((data && data[key]) || '').trim();
      if (value) lines.push(`- ${LABELS[key]}: ${value}`);
    });
    return lines.join('\n');
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (error) {
      const area = document.createElement('textarea');
      area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      return ok;
    }
  }

  window.showLeadFallback = function (statusElement, data) {
    const config = window.THIEN_GIA_CONFIG || { contact: {} };
    const text = summary(data);
    statusElement.innerHTML = '';
    const message = document.createElement('span');
    message.textContent = 'Form đang bảo trì. Bấm nút dưới đây: thông tin bạn vừa điền sẽ được chép sẵn, chỉ cần dán vào Zalo và gửi. Hoặc gọi ' + (config.contact.phoneDisplay || '') + '.';
    const actions = document.createElement('span');
    actions.className = 'lead-fallback__actions';
    const zalo = document.createElement('a');
    zalo.className = 'btn btn--primary';
    zalo.href = config.contact.zaloUrl || '#';
    zalo.target = '_blank';
    zalo.rel = 'noopener';
    zalo.textContent = 'Chép thông tin & mở Zalo';
    zalo.addEventListener('click', () => { copy(text); });
    const call = document.createElement('a');
    call.className = 'btn btn--outline';
    call.href = 'tel:' + (config.contact.phone || '');
    call.textContent = 'Gọi ngay';
    actions.append(zalo, call);
    statusElement.append(message, actions);
  };
})();
