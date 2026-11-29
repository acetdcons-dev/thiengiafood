const REQUIRED_FIELDS = ['name', 'phone', 'eventDate', 'area', 'eventType', 'guestCount'];

function clean(value, maxLength = 300) {
  return String(value || '').trim().slice(0, maxLength);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed', message: 'Phương thức không được hỗ trợ.' });
    return;
  }

  const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const webhookSecret = process.env.LEAD_WEBHOOK_SECRET;
  const supabaseUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  const supabaseKey = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const hasSheet = Boolean(webhookUrl && webhookSecret);
  const hasSupabase = Boolean(supabaseUrl && supabaseKey);
  if (!hasSheet && !hasSupabase) {
    res.status(501).json({ error: 'not_configured', message: 'Hệ thống tiếp nhận đang được cấu hình. Vui lòng liên hệ qua hotline hoặc Zalo.' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (error) { body = {}; }
  }
  body = body || {};

  if (clean(body.website)) {
    res.status(400).json({ error: 'spam_detected', message: 'Yêu cầu không hợp lệ.' });
    return;
  }

  const startedAt = Number(body.formStartedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2500) {
    res.status(400).json({ error: 'submitted_too_fast', message: 'Vui lòng kiểm tra lại thông tin trước khi gửi.' });
    return;
  }

  const lead = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 30),
    eventDate: clean(body.eventDate, 20),
    area: clean(body.area, 150),
    eventType: clean(body.eventType, 100),
    guestCount: clean(body.guestCount || body.tableCount, 100),
    budget: clean(body.budget, 100),
    selectedMenu: clean(body.selectedMenu, 150),
    dishChanges: clean(body.dishChanges, 1000),
    note: clean(body.note, 1000),
    pageUrl: clean(body.pageUrl, 500),
    submittedAt: new Date().toISOString()
  };

  if (REQUIRED_FIELDS.some(field => !lead[field])) {
    res.status(400).json({ error: 'missing_fields', message: 'Vui lòng điền đầy đủ các trường bắt buộc.' });
    return;
  }
  if (!/^(0|\+84)[0-9\s.-]{8,13}$/.test(lead.phone)) {
    res.status(400).json({ error: 'invalid_phone', message: 'Số điện thoại chưa đúng định dạng.' });
    return;
  }

  const deliveries = [];
  if (hasSupabase) deliveries.push(saveToSupabase(supabaseUrl, supabaseKey, lead));
  if (hasSheet) deliveries.push(sendToSheet(webhookUrl, webhookSecret, lead));
  const results = await Promise.allSettled(deliveries);
  results.filter(r => r.status === 'rejected').forEach(r => console.error('lead delivery failed:', r.reason && r.reason.message));
  if (results.some(r => r.status === 'fulfilled')) {
    res.status(200).json({ ok: true });
    return;
  }
  // Chỉ trả mã lỗi ngắn (không lộ key) để chẩn đoán nhanh khi cấu hình sai.
  const reasons = results.filter(r => r.status === 'rejected').map(r => (r.reason && (r.reason.code || (r.reason.cause && r.reason.cause.code) || r.reason.name)) || 'unknown');
  res.status(502).json({ error: 'delivery_failed', reasons, message: 'Chưa thể gửi yêu cầu. Vui lòng liên hệ qua hotline hoặc Zalo.' });
};

async function saveToSupabase(baseUrl, key, lead) {
  const headers = { 'Content-Type': 'application/json', apikey: key, Prefer: 'return=minimal' };
  // Khoá cũ (JWT service_role) cần thêm Authorization; khoá mới sb_secret_ chỉ cần apikey.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  const response = await fetch(`${baseUrl}/rest/v1/leads`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: lead.name,
      phone: lead.phone,
      event_date: lead.eventDate,
      area: lead.area,
      event_type: lead.eventType,
      guest_count: lead.guestCount,
      budget: lead.budget || null,
      selected_menu: lead.selectedMenu || null,
      dish_changes: lead.dishChanges || null,
      note: lead.note || null,
      page_url: lead.pageUrl || null
    })
  });
  if (!response.ok) {
    const text = (await response.text()).slice(0, 200);
    let pg = '';
    try { pg = JSON.parse(text).code || ''; } catch (e) {}
    const err = new Error(`Supabase ${response.status}: ${text}`);
    err.code = `supabase_${response.status}${pg ? '_' + pg : ''}`;
    throw err;
  }
}

async function sendToSheet(webhookUrl, webhookSecret, lead) {
  const upstream = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...lead, secret: webhookSecret })
  });
  const result = await upstream.json().catch(() => ({}));
  if (!upstream.ok || result.ok !== true) throw new Error('Lead webhook rejected request');
}
