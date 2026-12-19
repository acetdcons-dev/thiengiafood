/* Thiên Gia Food - invite.js (Thiệp Mời Online) */

const EVENT_TYPES = {
  totnghiep: { palette: 'royal', label: 'Tốt nghiệp', eyebrow: 'LỄ TỐT NGHIỆP', name1Label: 'Họ tên người tốt nghiệp', defaultMsg: 'Thân mời bạn đến chung vui trong ngày tốt nghiệp.', defaultHost: '' },
  kyniem: { palette: 'sage', label: 'Kỷ niệm', eyebrow: 'TIỆC KỶ NIỆM', name1Label: 'Tên buổi tiệc hoặc người tổ chức', defaultMsg: 'Thân mời bạn đến chung vui và cùng ôn lại những kỷ niệm đẹp.', defaultHost: '' },
  tatnien: { palette: 'noir', label: 'Tất niên', eyebrow: 'TIỆC TẤT NIÊN', name1Label: 'Tên công ty hoặc đơn vị', defaultMsg: 'Trân trọng kính mời quý anh chị đến dự buổi tiệc cuối năm.', defaultHost: 'Ban tổ chức' },
  tannien: { palette: 'ruby', label: 'Tân niên', eyebrow: 'TIỆC TÂN NIÊN', name1Label: 'Tên công ty hoặc đơn vị', defaultMsg: 'Trân trọng kính mời quý anh chị dự tiệc và cùng chúc một năm mới thuận lợi.', defaultHost: 'Ban tổ chức' },
  sukien: { palette: 'royal', label: 'Sự kiện', eyebrow: 'THƯ MỜI THAM DỰ', name1Label: 'Tên sự kiện', defaultMsg: 'Trân trọng kính mời quý khách đến tham dự chương trình.', defaultHost: 'Ban tổ chức' },
  tang: { palette: 'solemn', label: 'Ma chay', eyebrow: 'CÁO PHÓ', name1Label: 'Họ tên người đã khuất', defaultMsg: 'Gia đình kính báo và kính mời thân bằng quyến thuộc đến viếng.', defaultHost: 'Tang gia' },
  cuoi: {
    palette: 'ruby', label: 'Đám Cưới', eyebrow: 'THIỆP MỜI',
    name1Label: 'Tên Chú Rể', name2Label: 'Tên Cô Dâu', showName2: true,
    defaultMsg: 'Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày lễ thành hôn',
    defaultHost: 'Gia đình hai họ'
  },
  hoi: {
    palette: 'terracotta', label: 'Lễ Ăn Hỏi', eyebrow: 'THIỆP MỜI',
    name1Label: 'Tên Chú Rể', name2Label: 'Tên Cô Dâu', showName2: true,
    defaultMsg: 'Trân trọng kính mời quý khách đến dự lễ ăn hỏi của chúng tôi',
    defaultHost: 'Gia đình hai họ'
  },
  thoinoi: {
    palette: 'pastel', label: 'Thôi Nôi', eyebrow: 'THIỆP MỜI THÔI NÔI',
    name1Label: 'Tên Bé', name2Label: '', showName2: false,
    defaultMsg: 'Kính mời đến chung vui cùng gia đình trong ngày thôi nôi của bé',
    defaultHost: 'Gia đình bé'
  },
  sinhnhat: {
    palette: 'gold', label: 'Sinh Nhật', eyebrow: 'THIỆP MỜI SINH NHẬT',
    name1Label: 'Tên Nhân Vật Chính', name2Label: '', showName2: false,
    defaultMsg: 'Kính mời đến chung vui cùng gia đình trong ngày sinh nhật',
    defaultHost: ''
  },
  tangia: {
    palette: 'jade', label: 'Tân Gia', eyebrow: 'THIỆP MỜI TÂN GIA',
    name1Label: 'Tên Gia Chủ', name2Label: '', showName2: false,
    defaultMsg: 'Kính mời đến chung vui cùng gia đình trong ngày tân gia, chúc nhà mới an khang thịnh vượng',
    defaultHost: 'Gia đình'
  },
  khaitruong: {
    palette: 'royal', label: 'Khai Trương', eyebrow: 'THIỆP MỜI KHAI TRƯƠNG',
    name1Label: 'Tên Cửa Hàng / Công Ty', name2Label: '', showName2: false,
    defaultMsg: 'Trân trọng kính mời đến dự lễ khai trương, chúc buôn may bán đắt',
    defaultHost: ''
  },
  congty: {
    palette: 'noir', label: 'Tiệc Công Ty', eyebrow: 'THƯ MỜI',
    name1Label: 'Tên Sự Kiện / Công Ty', name2Label: '', showName2: false,
    defaultMsg: 'Trân trọng kính mời quý anh/chị tham dự chương trình cùng công ty',
    defaultHost: 'Ban Tổ Chức'
  },
  damgio: {
    palette: 'solemn', label: 'Đám Giỗ', eyebrow: 'KÍNH MỜI',
    name1Label: 'Họ Tên Người Được Giỗ', name2Label: '', showName2: false,
    defaultMsg: 'Nhân ngày giỗ, kính mời đến thắp nén hương tưởng nhớ và dùng bữa cơm thân mật cùng gia đình',
    defaultHost: 'Gia đình'
  }
};

const COLOR_PALETTES = {
  sage: { name: 'Xanh lá nhạt', bgFrom: '#f3f4e7', bgTo: '#d9e3ce', accent: '#4a684d', text: '#234637', sub: '#405548' },
  cloud: { name: 'Xanh mây', bgFrom: '#eff7fd', bgTo: '#dae9f6', accent: '#245370', text: '#173e58', sub: '#315975' },
  paper: { name: 'Trắng ngà', bgFrom: '#f8f5ee', bgTo: '#ebe6db', accent: '#494640', text: '#252520', sub: '#494640' },
  ruby:       { name: 'Đỏ Ruby',        bgFrom: '#3f0f15', bgTo: '#2b0a0e', accent: '#e9c26e', text: '#fdf6ea', sub: 'rgba(253,246,234,0.85)' },
  gold:       { name: 'Vàng Gold',      bgFrom: '#6b4a12', bgTo: '#3d2a08', accent: '#fdf6ea', text: '#fdf6ea', sub: 'rgba(253,246,234,0.85)' },
  pastel:     { name: 'Hồng Pastel',    bgFrom: '#fdf1f4', bgTo: '#f5d8e0', accent: '#c77b96', text: '#7a2f45', sub: 'rgba(122,47,69,0.75)' },
  jade:       { name: 'Xanh Ngọc',      bgFrom: '#0d3b34', bgTo: '#082720', accent: '#c9e8b8', text: '#eefaf1', sub: 'rgba(238,250,241,0.85)' },
  lavender:   { name: 'Tím Lavender',   bgFrom: '#3a2352', bgTo: '#211230', accent: '#e3c9f5', text: '#f5eeff', sub: 'rgba(245,238,255,0.85)' },
  royal:      { name: 'Xanh Hoàng Gia', bgFrom: '#0d2a4a', bgTo: '#081a30', accent: '#d9b968', text: '#f0f5fb', sub: 'rgba(240,245,251,0.85)' },
  terracotta: { name: 'Cam Đất',        bgFrom: '#7a3418', bgTo: '#4a1f0d', accent: '#f2c879', text: '#fdf1e4', sub: 'rgba(253,241,228,0.85)' },
  noir:       { name: 'Đen Sang Trọng', bgFrom: '#242220', bgTo: '#0a0908', accent: '#d4af37', text: '#fdf6ea', sub: 'rgba(253,246,234,0.8)' },
  ivory:      { name: 'Kem Thanh Lịch', bgFrom: '#fdf6ea', bgTo: '#f0e4c8', accent: '#a8791f', text: '#4a1a1a', sub: 'rgba(74,26,26,0.75)' },
  solemn:     { name: 'Xám Trang Nghiêm', bgFrom: '#3d4148', bgTo: '#1b1d21', accent: '#c9cdd3', text: '#f1f2f4', sub: 'rgba(241,242,244,0.8)' }
};

const LAYOUT_STYLES = {
  classic: { name: 'Cổ Điển' },
  floral:  { name: 'Hoa Văn' },
  minimal: { name: 'Tối giản' },
  arch: { name: 'Khung vòm' },
  confetti: { name: 'Hoa giấy' },
  ticket: { name: 'Thư mời sự kiện' },
  cinema: { name: 'Ảnh bìa toàn khung', frame: [1000, 660, 0] },
  portrait: { name: 'Ảnh vòm', frame: [520, 540, [260, 260, 20, 20]] },
  print: { name: 'Khung ảnh giấy', frame: [590, 500, 8] }
};

const CATEGORIES = [
  ['all', 'Tất cả'], ['photo', 'Có khung ảnh'], ['cuoihoi', 'Cưới hỏi'], ['treem', 'Sinh nhật & thôi nôi'],
  ['congty', 'Tất niên & tân niên'], ['sukien', 'Sự kiện & khai trương'],
  ['giadinh', 'Tân gia & kỷ niệm'], ['totnghiep', 'Tốt nghiệp'], ['tuongniem', 'Đám giỗ & ma chay']
].map(([key, label]) => ({ key, label }));

const TEMPLATES = [
  ['vuon-le', 'cuoi', 'sage', 'portrait', 'cuoihoi', 'Vườn lễ', 'Minh Khang', 'Ngọc Anh', 'wedding'],
  ['sinh-nhat-anh-phim', 'sinhnhat', 'pastel', 'print', 'treem', 'Sinh nhật ảnh phim', 'Bé Minh An', '', 'birthday'],
  ['mot-chang-duong', 'totnghiep', 'royal', 'print', 'totnghiep', 'Một chặng đường', 'Hoàng Gia Hân', '', 'grad'],
  ['anh-den-tiec-toi', 'tatnien', 'noir', 'cinema', 'congty', 'Ánh đèn tiệc tối', 'Công ty An Phúc', '', 'event'],
  ['dau-son', 'cuoi', 'ruby', 'cinema', 'cuoihoi', 'Dấu son', 'Gia Huy', 'Minh Thư', 'wedding'],
  ['nang-dau-doi', 'thoinoi', 'cloud', 'portrait', 'treem', 'Nắng đầu đời', 'Bé Khánh Linh', '', 'birthday'],
  ['tan-nien-khai-loc', 'tannien', 'ruby', 'ticket', 'congty', 'Tân niên khai lộc', 'Công ty Minh An'],
  ['dem-khai-man', 'khaitruong', 'royal', 'cinema', 'sukien', 'Đêm khai màn', 'Lễ khai trương', '', 'event'],
  ['ngay-minh-nho', 'kyniem', 'ivory', 'print', 'giadinh', 'Ngày mình nhớ', 'Kỷ niệm ngày cưới', '', 'wedding'],
  ['ngay-tuong-nho', 'damgio', 'paper', 'minimal', 'tuongniem', 'Ngày tưởng nhớ', 'Nguyễn Văn Minh'],
  ['trang-nghiem', 'tang', 'solemn', 'classic', 'tuongniem', 'Trang nghiêm', 'Nguyễn Văn Minh'],
  ['hien-hoa', 'cuoi', 'ivory', 'arch', 'cuoihoi', 'Hiên hoa', 'Minh Khang', 'Ngọc Anh'],
  ['may-xanh', 'thoinoi', 'cloud', 'confetti', 'treem', 'Mây xanh', 'Bé Tiểu Vy'],
  ['dem-vang', 'tatnien', 'noir', 'ticket', 'congty', 'Đêm vàng', 'Công ty An Phúc'],
  ['giay-nga', 'tang', 'paper', 'minimal', 'tuongniem', 'Giấy ngà', 'Nguyễn Văn Minh'],
  ['song-hy', 'cuoi', 'ruby', 'classic', 'cuoihoi', 'Song hỷ', 'Quốc Anh', 'Thảo Nguyên'],
  ['nang-dat', 'hoi', 'terracotta', 'floral', 'cuoihoi', 'Nắng đất', 'Gia Huy', 'Minh Thư'],
  ['vuon-keo', 'sinhnhat', 'pastel', 'confetti', 'treem', 'Vườn kẹo', 'Bé Khánh Linh'],
  ['tiec-sao', 'sinhnhat', 'lavender', 'confetti', 'treem', 'Tiệc sao', 'Minh Khuê'],
  ['xuan-sang', 'tannien', 'ruby', 'floral', 'congty', 'Xuân sang', 'Công ty Bình An'],
  ['xanh-dem', 'congty', 'royal', 'ticket', 'congty', 'Xanh đêm', 'Họp mặt công ty'],
  ['anh-den', 'sukien', 'royal', 'ticket', 'sukien', 'Ánh đèn', 'Lễ ra mắt sản phẩm'],
  ['ngay-moi', 'khaitruong', 'terracotta', 'minimal', 'sukien', 'Ngày mới', 'Lễ khai trương'],
  ['hien-nha', 'tangia', 'jade', 'classic', 'giadinh', 'Hiên nhà', 'Gia đình anh Khoa'],
  ['nha-moi', 'tangia', 'ivory', 'minimal', 'giadinh', 'Nhà mới', 'Gia đình chị Hạnh'],
  ['nho-ve', 'damgio', 'paper', 'classic', 'tuongniem', 'Nhớ về', 'Nguyễn Văn Minh'],
  ['lang', 'damgio', 'solemn', 'minimal', 'tuongniem', 'Lặng', 'Trần Thị Hòa'],
  ['vuon-xanh', 'cuoi', 'sage', 'arch', 'cuoihoi', 'Vườn xanh', 'Quang Duy', 'Mai Chi'],
  ['nang-hong', 'thoinoi', 'pastel', 'arch', 'treem', 'Nắng hồng', 'Bé An Nhiên'],
  ['da-tiec', 'sukien', 'ivory', 'ticket', 'sukien', 'Dạ tiệc', 'Đêm tri ân'],
  ['mai-hien', 'tangia', 'sage', 'floral', 'giadinh', 'Mái hiên', 'Gia đình anh Quân']
].map(([id, type, palette, layout, category, name, sample1, sample2, demoPhoto]) =>
  ({ id, type, palette, layout, category, name, sample1, sample2, demoPhoto })
);

const DEMO_PHOTOS = {
  wedding: '/assets/images/invitations/wedding-demo.webp',
  birthday: '/assets/images/invitations/birthday-demo.webp',
  grad: '/assets/images/invitations/graduation-demo.webp',
  event: '/assets/images/invitations/gala-demo.webp'
};
const PHOTO_POSITIONS = { top: 0.22, center: 0.5, bottom: 0.78 };

const EVENT_MOTIFS = {
  totnghiep: '✦', kyniem: '✧',
  cuoi: '囍', hoi: '囍', thoinoi: '☁', sinhnhat: '✦', tangia: '◇', khaitruong: '✧',
  congty: '✦', tatnien: '✦', tannien: '❋', sukien: '◇', tang: '◇', damgio: '◇'
};
const DRAFT_KEY = 'tgf-invitation-draft';
const FIELDS = ['name1', 'name2', 'eventDate', 'eventTime', 'venue', 'address', 'message', 'hostName', 'guestName', 'contact', 'eventNotes'];
const el = id => document.getElementById(id);
const own = (record, key, fallback) => Object.hasOwn(record, key) ? key : fallback;

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

const CORNER_FLOURISH = '<svg viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M2 2 V20 M2 2 H20"/><path d="M2 2 C 14 4, 20 10, 22 22" stroke-width="0.8" opacity="0.7"/><circle cx="9" cy="9" r="1.6" fill="currentColor" stroke="none"/></svg>';

const MAX_PHOTO_DIM = 1200;
const PHOTO_QUALITY = 0.82;
const PHOTO_DATA_RE = /^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/;

let currentType = 'cuoi';
let currentPalette = 'ruby';
let currentLayout = 'classic';
let currentPhotoData = null;
let photoRequest = 0;
let currentCategory = 'all';
let demoTplId = null;

/* ===== HELPERS ===== */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : str;
  return div.innerHTML;
}

function isValidPhotoData(str) {
  return typeof str === 'string' && str.length < 850000 && PHOTO_DATA_RE.test(str);
}

function formatDateVN(dateStr, timeStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return '';
  if (timeStr && !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeStr)) return '';
  const d = new Date(dateStr + 'T' + (timeStr || '00:00'));
  if (isNaN(d) || new Intl.DateTimeFormat('sv-SE').format(d) !== dateStr) return '';
  const wd = WEEKDAYS[d.getDay()];
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  let out = `${wd}, ngày ${dd}/${mm}/${yyyy}`;
  if (timeStr) out += ` lúc ${timeStr}`;
  return out;
}

function encodeData(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach(b => { binary += String.fromCharCode(b); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeData(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  const binary = atob(str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawImageCover(ctx, img, x, y, w, h, position = 0.5) {
  const ir = img.width / img.height;
  const r = w / h;
  let sx, sy, sw, sh;
  if (ir > r) {
    sh = img.height; sw = sh * r; sx = (img.width - sw) / 2; sy = 0;
  } else {
    sw = img.width; sh = sw / r; sx = 0; sy = (img.height - sh) * position;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

/* ===== CARD RENDER (HTML preview) ===== */
function renderCardHTML(data) {
  const cfg = EVENT_TYPES[data.type] || EVENT_TYPES.cuoi;
  const layout = data.layout || 'classic';
  const title = (cfg.showName2 && data.name2)
    ? `${escapeHtml(data.name1 || '...')} <span class="invite-amp">&amp;</span> ${escapeHtml(data.name2)}`
    : escapeHtml(data.name1 || cfg.label);
  const dateStr = formatDateVN(data.eventDate, data.eventTime);
  const msg = data.message || cfg.defaultMsg;
  const host = data.hostName || cfg.defaultHost;
  const photoSrc = isValidPhotoData(data.photo) ? data.photo : DEMO_PHOTOS[own(DEMO_PHOTOS, data.demoPhoto, '')];
  const largeFrame = Boolean(LAYOUT_STYLES[layout].frame);
  const crop = PHOTO_POSITIONS[own(PHOTO_POSITIONS, data.photoCrop, 'center')] * 100;
  const photoHTML = photoSrc ? `<img class="invite-card__photo" src="${photoSrc}" alt="" style="object-position:50% ${crop}%">` : '';
  const cornersHTML = layout === 'floral'
    ? `<span class="invite-card__corner invite-card__corner--tl">${CORNER_FLOURISH}</span><span class="invite-card__corner invite-card__corner--br">${CORNER_FLOURISH}</span>`
    : '';

  return `
    ${cornersHTML}
    ${largeFrame && photoHTML ? `<div class="invite-photo-frame">${photoHTML}</div>` : ''}
    <span class="invite-card__motif" aria-hidden="true">${EVENT_MOTIFS[data.type]}</span>
    ${largeFrame ? '' : photoHTML}
    <span class="invite-card__eyebrow">${escapeHtml(cfg.eyebrow)}</span>
    <h2 class="invite-card__title">${title}</h2>
    ${data.guestName ? `<p class="invite-card__guest">Kính mời ${escapeHtml(data.guestName)}</p>` : ''}
    <p class="invite-card__message">${escapeHtml(msg)}</p>
    <div class="invite-card__divider" aria-hidden="true"></div>
    ${dateStr ? `<div class="invite-card__datetime">${escapeHtml(dateStr)}</div>` : ''}
    ${data.venue ? `<div class="invite-card__venue">${escapeHtml(data.venue)}</div>` : ''}
    ${data.address ? `<div class="invite-card__address">${escapeHtml(data.address)}</div>` : ''}
    ${data.eventNotes ? `<p class="invite-card__notes">${escapeHtml(data.eventNotes)}</p>` : ''}
    ${host ? `<div class="invite-card__host">${escapeHtml(host)}</div>` : ''}
  `;
}

function applyPaletteAndLayout(card, paletteKey, layoutKey) {
  const pal = COLOR_PALETTES[paletteKey || currentPalette] || COLOR_PALETTES.ruby;
  const layout = layoutKey || currentLayout;
  card.style.setProperty('--card-bg-from', pal.bgFrom);
  card.style.setProperty('--card-bg-to', pal.bgTo);
  card.style.setProperty('--card-accent', pal.accent);
  card.style.setProperty('--card-text', pal.text);
  card.style.setProperty('--card-sub', pal.sub);
  card.classList.remove(...Object.keys(LAYOUT_STYLES).map(key => 'layout-' + key));
  card.classList.add(`layout-${layout}`);
}

function drawGradientBg(ctx, th, W, H) {
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, th.bgFrom);
  grad.addColorStop(1, th.bgTo);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

async function drawCardToCanvas(canvas, data) {
  await document.fonts.ready;
  const cfg = EVENT_TYPES[data.type];
  const palette = COLOR_PALETTES[data.palette];
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const rows = [];
  const addText = (text, font, color, lineHeight, gap) => {
    if (!text) return;
    ctx.font = font;
    const lines = String(text).split(/\r?\n/).flatMap(part => wrapText(ctx, part, width - 176));
    if (lines.length) rows.push({ lines, font, color, lineHeight, gap });
  };
  const photo = isValidPhotoData(data.photo) ? await loadImage(data.photo).catch(() => null) : null;
  const largeFrame = LAYOUT_STYLES[data.layout].frame;
  const [frameWidth, frameHeight, frameRadius] = largeFrame || [216, 216, [108, 108, 12, 12]];
  if (photo && largeFrame) rows.push({ photo, lineHeight: frameHeight, gap: 40 });
  addText(EVENT_MOTIFS[data.type], '60px Georgia, serif', palette.accent, 76, 25);
  if (photo && !largeFrame) rows.push({ photo, lineHeight: frameHeight, gap: 36 });
  addText(cfg.eyebrow, '700 24px "Be Vietnam Pro", sans-serif', palette.accent, 34, 22);
  addText([data.name1, cfg.showName2 ? data.name2 : ''].filter(Boolean).join(' & '),
    '700 70px "Playfair Display", serif', palette.text, 96, 26);
  addText(data.guestName && `Kính mời ${data.guestName}`,
    '600 30px "Be Vietnam Pro", sans-serif', palette.text, 44, 18);
  addText(data.message || cfg.defaultMsg, '36px "Playfair Display", serif', palette.sub, 54, 32);
  rows.push({ divider: true, lineHeight: 1, gap: 34 });
  addText(formatDateVN(data.eventDate, data.eventTime), '700 32px "Be Vietnam Pro", sans-serif', palette.text, 48, 10);
  addText(data.venue, '600 28px "Be Vietnam Pro", sans-serif', palette.text, 40, 6);
  addText(data.address, '27px "Be Vietnam Pro", sans-serif', palette.sub, 41, 20);
  addText(data.eventNotes, '25px "Be Vietnam Pro", sans-serif', palette.sub, 39, 18);
  addText(data.hostName || cfg.defaultHost, '35px "Playfair Display", serif', palette.accent, 50, 0);

  const rowHeight = row => (row.lines?.length || 1) * row.lineHeight + row.gap;
  const contentHeight = rows.reduce((sum, row) => sum + rowHeight(row), 0);
  const edgePhoto = photo && data.layout === 'cinema';
  canvas.height = Math.max(1400, contentHeight + (edgePhoto ? 95 : 190));
  drawGradientBg(ctx, palette, width, canvas.height);
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = data.layout === 'classic' ? 3 : 1;
  if (data.layout === 'arch') {
    ctx.beginPath();
    ctx.roundRect(30, 30, width - 60, canvas.height - 60, [410, 410, 24, 24]);
    ctx.stroke();
  } else if (data.layout === 'confetti') {
    ctx.fillStyle = palette.accent;
    ctx.globalAlpha = 0.36;
    for (const [x, offset, size] of [[56, 68, 9], [92, 132, 5], [135, 54, 7], [846, 69, 7], [900, 126, 5], [942, 52, 9]]) {
      for (const y of [offset, canvas.height - offset]) {
        ctx.beginPath();
        ctx.arc(x, y, size, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else {
    ctx.setLineDash(data.layout === 'ticket' ? [12, 8] : []);
    ctx.strokeRect(30, 30, width - 60, canvas.height - 60);
    ctx.setLineDash([]);
  }
  if (data.layout === 'floral') {
    ctx.lineWidth = 2;
    for (const [x, cornerY, direction] of [[48, 48, 1], [width - 48, canvas.height - 48, -1]]) {
      ctx.save();
      ctx.translate(x, cornerY);
      ctx.scale(direction, direction);
      ctx.beginPath();
      ctx.moveTo(0, 110);
      ctx.quadraticCurveTo(9, 35, 110, 0);
      ctx.moveTo(19, 57);
      ctx.quadraticCurveTo(45, 52, 58, 19);
      ctx.stroke();
      ctx.restore();
    }
  }
  if (['classic', 'floral'].includes(data.layout)) ctx.strokeRect(48, 48, width - 96, canvas.height - 96);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let y = edgePhoto ? 0 : (canvas.height - contentHeight) / 2;
  for (const row of rows) {
    if (row.photo) {
      const left = (width - frameWidth) / 2;
      if (data.layout === 'print') {
        ctx.fillStyle = '#fffdf5';
        ctx.fillRect(left - 18, y - 18, frameWidth + 36, frameHeight + 48);
      }
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left, y, frameWidth, frameHeight, frameRadius);
      ctx.clip();
      drawImageCover(ctx, row.photo, left, y, frameWidth, frameHeight, PHOTO_POSITIONS[own(PHOTO_POSITIONS, data.photoCrop, 'center')]);
      ctx.restore();
    } else if (row.divider) {
      ctx.fillStyle = palette.accent;
      const dividerWidth = data.layout === 'ticket' ? width * 0.62 : 98;
      ctx.fillRect((width - dividerWidth) / 2, y, dividerWidth, 2);
    } else {
      ctx.font = row.font;
      ctx.fillStyle = row.color;
      row.lines.forEach((line, index) => ctx.fillText(line, width / 2, y + (index + 0.5) * row.lineHeight, width - 176));
    }
    y += rowHeight(row);
  }
}

function collectFormData() {
  const data = { type: currentType, palette: currentPalette, layout: currentLayout };
  for (const field of FIELDS) data[field] = el(field).value.trim();
  if (currentPhotoData) {
    data.photo = currentPhotoData;
    data.photoCrop = el('photoCrop').value;
  }
  return data;
}

function updatePreview() {
  const card = el('inviteCard');
  card.innerHTML = renderCardHTML(collectFormData());
  applyPaletteAndLayout(card);
}

function saveDraft() {
  updatePreview();
  el('shareResult').hidden = true;
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(collectFormData()));
    el('draftStatus').textContent = 'Bản nháp được lưu trên thiết bị này.';
  } catch {
    el('draftStatus').textContent = 'Trình duyệt không lưu được bản nháp.';
  }
}

function buildPaletteGrid() {
  const grid = document.getElementById('paletteGrid');
  grid.innerHTML = Object.entries(COLOR_PALETTES).map(([key, pal]) =>
    `<button type="button" class="invite-palette-btn" data-palette="${key}" title="${pal.name}" aria-label="${pal.name}" style="background:linear-gradient(135deg, ${pal.bgFrom}, ${pal.bgTo})"></button>`
  ).join('');
  grid.querySelectorAll('.invite-palette-btn').forEach(btn => {
    btn.addEventListener('click', () => selectPalette(btn.dataset.palette));
  });
}

function buildLayoutGrid() {
  const grid = document.getElementById('layoutGrid');
  grid.innerHTML = Object.entries(LAYOUT_STYLES).map(([key, st]) =>
    `<button type="button" class="invite-layout-btn" data-layout="${key}">${st.name}</button>`
  ).join('');
  grid.querySelectorAll('.invite-layout-btn').forEach(btn => {
    btn.addEventListener('click', () => selectLayout(btn.dataset.layout));
  });
}

function markSelected(selector, key, value) {
  document.querySelectorAll(selector).forEach(button => {
    const active = button.dataset[key] === value;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function selectPalette(key) {
  currentPalette = key;
  markSelected('.invite-palette-btn', 'palette', key);
  saveDraft();
}

function selectLayout(key) {
  currentLayout = key;
  markSelected('.invite-layout-btn', 'layout', key);
  saveDraft();
}

function applySelections() {
  const cfg = EVENT_TYPES[currentType];
  el('eventType').value = currentType;
  el('name1Label').textContent = cfg.name1Label;
  el('name1').placeholder = cfg.name1Label;
  el('name2Group').hidden = !cfg.showName2;
  el('name2').required = Boolean(cfg.showName2);
  el('name2').disabled = !cfg.showName2;
  el('message').placeholder = cfg.defaultMsg;
  el('hostName').placeholder = cfg.defaultHost || 'VD: Gia đình';
  const noteLabels = {
    tang: 'Thông tin lễ viếng hoặc lễ tiễn đưa',
    damgio: 'Ngày âm lịch hoặc lưu ý',
    cuoi: 'Lịch lễ cưới hoặc lưu ý',
    hoi: 'Lịch lễ ăn hỏi hoặc lưu ý',
    tatnien: 'Lịch chương trình hoặc lưu ý',
    tannien: 'Lịch chương trình hoặc lưu ý',
    congty: 'Lịch chương trình hoặc lưu ý',
    sukien: 'Lịch chương trình hoặc lưu ý'
  };
  el('eventNotesLabel').textContent = `${noteLabels[currentType] || 'Ghi chú cho khách'} (tùy chọn)`;
  markSelected('.invite-palette-btn', 'palette', currentPalette);
  markSelected('.invite-layout-btn', 'layout', currentLayout);
}

function selectType(key) {
  currentType = key;
  currentPalette = EVENT_TYPES[key].palette;
  currentLayout = TEMPLATES.find(template => template.type === key)?.layout || 'classic';
  applySelections();
}

function buildCategoryPills() {
  const wrap = el('categoryPills');
  wrap.innerHTML = CATEGORIES.map(c =>
    `<button type="button" class="invite-pill" data-cat="${c.key}">${c.label}</button>`
  ).join('');
  wrap.addEventListener('click', event => {
    const button = event.target.closest('[data-cat]');
    if (!button) return;
    currentCategory = button.dataset.cat;
    markSelected('.invite-pill', 'cat', currentCategory);
    renderGallery();
  });
  markSelected('.invite-pill', 'cat', currentCategory);
}

function sampleDataFor(tpl, thumbnail = false) {
  return {
    type: tpl.type, palette: tpl.palette, layout: tpl.layout,
    name1: tpl.sample1, name2: tpl.sample2, eventDate: '2027-01-16',
    eventTime: thumbnail ? '' : '18:00', venue: thumbnail ? '' : 'Địa điểm tổ chức', message: thumbnail ? ' ' : '',
    hostName: thumbnail ? ' ' : '', demoPhoto: tpl.demoPhoto
  };
}

function templateCardHTML(tpl) {
  return `
    <article class="template-card">
      <div class="template-card__thumb-wrap">
        <div class="invite-card invite-card--thumb" data-thumb="${tpl.id}" inert aria-hidden="true"></div>
        <button type="button" class="template-card__cover" data-demo="${tpl.id}" tabindex="-1" aria-label="Xem mẫu ${tpl.name}"></button>
      </div>
      <div class="template-card__caption">
        <h3 class="template-card__name">${tpl.name}</h3>
        <p>${EVENT_TYPES[tpl.type].label}${tpl.demoPhoto ? ' · Thay ảnh' : ''}</p>
      </div>
      <div class="template-card__actions">
        <button type="button" class="btn btn--outline" data-demo="${tpl.id}" aria-label="Xem mẫu ${tpl.name}">Xem mẫu</button>
        <button type="button" class="btn btn--primary" data-use="${tpl.id}" aria-label="Dùng mẫu ${tpl.name}">Dùng mẫu</button>
      </div>
    </article>
  `;
}

const INTERACTIVE_CARDS = [["ngay-chung-doi", "cuoihoi", "Ngày chung đôi", "cuoi-di-dao"], ["an-hoi", "cuoihoi", "Lời hẹn hai nhà", "phong-bi"], ["tron-mot-tuoi", "treem", "Tròn một tuổi", "thoi-noi-vuon-v2"], ["sinh-nhat", "treem", "Sinh nhật", "sinh-nhat-v2"], ["tan-gia", "giadinh", "Tân gia", "nha-moi-v2"], ["khai-truong", "sukien", "Khai trương", "khai-truong-v2"], ["tat-nien", "congty", "Tất niên", "gala-anh-kim-v2"], ["tan-nien", "congty", "Tân niên", "tan-nien-v2"], ["su-kien", "sukien", "Sự kiện", "su-kien"], ["tot-nghiep", "totnghiep", "Tốt nghiệp", "tot-nghiep"], ["ky-niem", "giadinh", "Kỷ niệm cưới", "cuoi-do-v2"], ["dam-gio", "tuongniem", "Lễ giỗ", "dam-gio-v2"], ["cao-pho", "tuongniem", "Cáo phó", "tinh-lang-v2"]];
function renderGallery() {
  const grid = document.getElementById('templateGrid');
  const list = TEMPLATES.filter(t => currentCategory === 'all' || t.category === currentCategory || (currentCategory === 'photo' && t.demoPhoto));
  const interactive = INTERACTIVE_CARDS.filter(t => currentCategory === 'all' || currentCategory === 'photo' || t[1] === currentCategory);
  el('templateCount').textContent = (list.length + interactive.length) + ' mẫu miễn phí';
  grid.innerHTML = interactive.map(([id, category, name, photo]) => { const view = id === 'an-hoi' ? '/mau-thiep/#an-hoi' : `/mau-thiep/${id}.html`; const use = id === 'an-hoi' ? '/mau-thiep/?edit=1#an-hoi' : `/mau-thiep/${id}.html?edit=1`; return `<article class="template-card"><a class="interactive-thumb" href="${view}" aria-label="Xem mẫu ${name}"><img src="/mau-thiep/anh/${photo}.webp" alt="${name}" loading="lazy"><span>${name}</span></a><div class="template-card__caption"><h3 class="template-card__name">${name}</h3><p>Thiệp online · Album & nhạc theo dịp</p></div><div class="template-card__actions"><a class="btn btn--outline" href="${view}">Xem mẫu</a><a class="btn btn--primary" href="${use}">Dùng mẫu</a></div></article>`; }).join('') + list.map(templateCardHTML).join('');

  list.forEach(tpl => {
    const holder = grid.querySelector(`[data-thumb="${tpl.id}"]`);
    if (!holder) return;
    holder.innerHTML = renderCardHTML(sampleDataFor(tpl, true));
    applyPaletteAndLayout(holder, tpl.palette, tpl.layout);
  });

  grid.querySelectorAll('[data-use]').forEach(btn => btn.addEventListener('click', () => useTemplate(btn.dataset.use)));
  grid.querySelectorAll('[data-demo]').forEach(btn => btn.addEventListener('click', () => showDemo(btn.dataset.demo)));
}

function useTemplate(id) {
  const tpl = TEMPLATES.find(t => t.id === id);
  if (!tpl) return;
  currentType = tpl.type;
  currentPalette = tpl.palette;
  currentLayout = tpl.layout;
  applySelections();
  showCreateMode();
  if (FIELDS.some(field => el(field).value) || currentPhotoData) saveDraft();
}

function showDemo(id) {
  const tpl = TEMPLATES.find(t => t.id === id);
  if (!tpl) return;
  demoTplId = id;
  const card = document.getElementById('demoCard');
  card.innerHTML = renderCardHTML(sampleDataFor(tpl));
  card.className = 'invite-card invite-card--large';
  applyPaletteAndLayout(card, tpl.palette, tpl.layout);
  el('demoModal').showModal();
}

function closeDemo() {
  el('demoModal').close();
  demoTplId = null;
}

function showEditorStep(step) {
  for (const panel of document.querySelectorAll('[data-step-panel]')) {
    panel.hidden = panel.dataset.stepPanel !== step;
  }
  for (const button of document.querySelectorAll('.invite-steps [data-invite-step]')) {
    if (button.dataset.inviteStep === step) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  }
}

function showCreateMode() {
  document.getElementById('galleryMode').hidden = true;
  document.getElementById('createMode').hidden = false;
  showEditorStep('details');
  updatePreview();
  el('shareResult').hidden = true;
  window.scrollTo(0, 0);
  el('editorTitle').focus({ preventScroll: true });
}

function showGalleryMode() {
  document.getElementById('createMode').hidden = true;
  document.getElementById('galleryMode').hidden = false;
  restoreResumeButton();
  el('mau-thiep').scrollIntoView();
}

/* ===== ẢNH CÁ NHÂN ===== */
function handlePhotoInput(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const request = ++photoRequest;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 15 * 1024 * 1024) {
    e.target.value = '';
    showToast('Vui lòng chọn ảnh JPG, PNG hoặc WebP từ 15 MB trở xuống.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      if (request !== photoRequest) return;
      const canvas = document.createElement('canvas');
      let { width, height } = img;
      const scale = Math.min(1, MAX_PHOTO_DIM / Math.max(width, height));
      width = Math.round(width * scale);
      height = Math.round(height * scale);
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      let photo = canvas.toDataURL('image/jpeg', PHOTO_QUALITY);
      if (!isValidPhotoData(photo)) photo = canvas.toDataURL('image/jpeg', 0.48);
      if (!isValidPhotoData(photo)) {
        showToast('Vui lòng chọn ảnh nhỏ hơn.');
        return;
      }
      setPhoto(photo);
      saveDraft();
    };
    img.onerror = () => showToast('Không đọc được ảnh, vui lòng thử ảnh khác.');
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function setPhoto(photo) {
  currentPhotoData = isValidPhotoData(photo) ? photo : null;
  const preview = el('photoPreview');
  preview.style.backgroundImage = currentPhotoData ? `url(${currentPhotoData})` : '';
  preview.classList.toggle('has-photo', Boolean(currentPhotoData));
  el('btnRemovePhoto').hidden = !currentPhotoData;
  el('photoCropGroup').hidden = !currentPhotoData;
}

function removePhoto() {
  photoRequest++;
  setPhoto(null);
  el('photoInput').value = '';
  saveDraft();
}

/* ===== TOAST ===== */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

/* ===== CHIA SẺ / TẢI ẢNH ===== */
function validatedData() {
  const phone = el('contact');
  const date = el('eventDate');
  date.setCustomValidity(date.value && !formatDateVN(date.value, el('eventTime').value) ? 'Nhập ngày và giờ hợp lệ.' : '');
  phone.setCustomValidity('');
  for (const field of ['name1', 'name2']) el(field).value = el(field).value.trim();
  const data = collectFormData();
  const normalizedContact = data.contact.replace(/[ .()-]/g, '').replace(/^\+84/, '0');
  if (data.contact && !/^0[35789]\d{8}$/.test(normalizedContact)) {
    phone.setCustomValidity('Nhập số Zalo Việt Nam gồm 10 chữ số.');
    phone.closest('details').open = true;
  }
  if (!el('inviteForm').checkValidity()) {
    showEditorStep('details');
    el('inviteForm').reportValidity();
    return null;
  }
  showEditorStep('share');
  data.contact = normalizedContact;
  return data;
}

function onShare() {
  const data = validatedData();
  if (!data) return;
  el('sharePhotoNote').hidden = !data.photo;
  delete data.photo;
  delete data.photoCrop;
  if (!EVENT_TYPES[data.type].showName2) delete data.name2;
  const url = new URL(location.pathname, location.origin);
  const payload = Object.fromEntries(Object.entries(data).filter(([, value]) => value));
  url.hash = `thiep=${encodeData(payload)}`;
  el('shareLink').value = url.href;
  el('openShare').href = url.href;
  el('shareResult').hidden = false;
  el('nativeShare').hidden = typeof navigator.share !== 'function';
  el('shareLink').focus();
  el('shareLink').select();
}

async function onCopy() {
  const input = el('shareLink');
  try {
    await navigator.clipboard.writeText(input.value);
    showToast('Đã sao chép link thiệp.');
  } catch {
    input.focus();
    input.select();
    showToast(document.execCommand('copy') ? 'Đã sao chép link thiệp.' : 'Bạn có thể sao chép link đã chọn.');
  }
}

async function onNativeShare() {
  try {
    await navigator.share({ title: 'Thiệp mời', url: el('shareLink').value });
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Bạn có thể sao chép link để gửi.');
  }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function onDownload() {
  const data = validatedData();
  if (!data) return;
  const button = el('btnDownload');
  button.disabled = true;
  try {
    const canvas = el('renderCanvas');
    await drawCardToCanvas(canvas, data);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('Unable to render invitation');
    downloadBlob(blob, `thiep-moi-${data.type}.png`);
  } catch {
    showToast('Chưa tạo được ảnh. Bạn thử tải lại nhé.');
  } finally {
    button.disabled = false;
  }
}

function normalizeData(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('Invalid invitation');
  const type = own(EVENT_TYPES, raw.type, 'cuoi');
  const data = {
    type,
    palette: own(COLOR_PALETTES, raw.palette, EVENT_TYPES[type].palette),
    layout: own(LAYOUT_STYLES, raw.layout, 'classic'),
    photo: isValidPhotoData(raw.photo) ? raw.photo : null,
    photoCrop: Object.hasOwn(PHOTO_POSITIONS, raw.photoCrop) ? raw.photoCrop : 'center'
  };
  for (const field of FIELDS) {
    const limit = el(field).maxLength > 0 ? el(field).maxLength : 32;
    data[field] = typeof raw[field] === 'string' ? raw[field].trim().slice(0, limit) : '';
  }
  return data;
}

function readDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
    return draft ? normalizeData(draft) : null;
  } catch {
    return null;
  }
}

function restoreResumeButton() {
  el('resumeDraft').hidden = !readDraft();
}

function openDraft() {
  const data = readDraft();
  if (!data) return;
  currentType = data.type;
  currentPalette = data.palette;
  currentLayout = data.layout;
  for (const field of FIELDS) el(field).value = data[field];
  setPhoto(data.photo);
  el('photoCrop').value = data.photoCrop;
  applySelections();
  showCreateMode();
  el('draftStatus').textContent = 'Đã mở bản nháp trên thiết bị này.';
}

function clearDraft() {
  if (!window.confirm('Xóa nội dung và ảnh đã lưu trong bản nháp trên thiết bị này?')) return;
  try { localStorage.removeItem(DRAFT_KEY); } catch {}
  photoRequest++;
  el('inviteForm').reset();
  el('contact').setCustomValidity('');
  el('eventDate').setCustomValidity('');
  setPhoto(null);
  applySelections();
  updatePreview();
  el('shareResult').hidden = true;
  el('draftStatus').textContent = 'Đã xóa bản nháp.';
}

function eventTitle(data) {
  return [data.name1, EVENT_TYPES[data.type].showName2 ? data.name2 : ''].filter(Boolean).join(' & ') ||
    EVENT_TYPES[data.type].label;
}

function downloadCalendar(data) {
  const formatStamp = date => date.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const date = data.eventDate.replace(/-/g, '');
  const stamp = formatStamp(new Date());
  const start = data.eventTime
    ? `DTSTART:${formatStamp(new Date(`${data.eventDate}T${data.eventTime}:00+07:00`))}`
    : `DTSTART;VALUE=DATE:${date}`;
  const clean = value => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[;,]/g, '\\$&');
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Thien Gia Food//Thiep moi//VI',
    'BEGIN:VEVENT', `UID:${crypto.randomUUID()}@thiengiafood.com`, `DTSTAMP:${stamp}`,
    start, `SUMMARY:${clean(eventTitle(data))}`,
    `LOCATION:${clean([data.venue, data.address].filter(Boolean).join(', '))}`,
    'END:VEVENT', 'END:VCALENDAR', ''
  ].join('\r\n');
  downloadBlob(new Blob([body], { type: 'text/calendar;charset=utf-8' }), 'lich-du-tiec.ics');
}

function showViewMode(raw) {
  const data = normalizeData(raw);
  el('galleryMode').hidden = true;
  el('viewMode').hidden = false;
  document.body.classList.add('invite-guest-page');
  const card = el('viewCard');
  card.innerHTML = renderCardHTML(data);
  applyPaletteAndLayout(card, data.palette, data.layout);
  document.title = `${eventTitle(data)} | Thiệp mời`;

  const tools = el('guestTools');
  if (!['damgio', 'tang'].includes(data.type) && data.eventTime && formatDateVN(data.eventDate, data.eventTime)) {
    const start = Date.parse(data.eventDate + 'T' + data.eventTime + ':00+07:00');
    const countdown = el('guestCountdown');
    const updateCountdown = () => {
      const minutes = Math.ceil((start - Date.now()) / 60000);
      countdown.hidden = minutes <= 0 || !Number.isFinite(minutes);
      if (countdown.hidden) return false;
      const days = Math.floor(minutes / 1440);
      const hours = Math.floor(minutes % 1440 / 60);
      const remaining = minutes % 60;
      countdown.textContent = days ? 'Còn ' + days + ' ngày ' + hours + ' giờ' :
        'Còn ' + (hours ? hours + ' giờ ' : '') + remaining + ' phút';
      return true;
    };
    if (updateCountdown()) {
      const timer = setInterval(() => { if (!updateCountdown()) clearInterval(timer); }, 60000);
    }
  }
  const addLink = (label, url) => {
    const link = document.createElement('a');
    link.className = 'btn btn--outline';
    link.textContent = label;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    tools.append(link);
  };
  const place = [data.venue, data.address].filter(Boolean).join(', ');
  if (place) addLink('Mở bản đồ', `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`);
  if (formatDateVN(data.eventDate, data.eventTime) && /^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn--outline';
    button.textContent = 'Thêm vào lịch';
    button.addEventListener('click', () => downloadCalendar(data));
    tools.append(button);
  }
  if (/^0[35789]\d{8}$/.test(data.contact)) addLink(['tang', 'damgio'].includes(data.type) ? 'Liên hệ gia đình qua Zalo' : 'Xác nhận qua Zalo', `https://zalo.me/${data.contact}`);
  el('guestDetails').hidden = !tools.childElementCount;
}

function initEditor() {
  el('inviteForm').addEventListener('click', event => {
    const button = event.target.closest('[data-invite-step]');
    if (!button) return;
    showEditorStep(button.dataset.inviteStep);
    const active = el('inviteForm').querySelector('[aria-current=step]');
    active.focus({ preventScroll: true });
    if (button.classList.contains('invite-next')) active.scrollIntoView({ block: 'nearest' });
  });
  const select = el('eventType');
  for (const type of ['cuoi', 'hoi', 'sinhnhat', 'thoinoi', 'tangia', 'khaitruong', 'tatnien', 'tannien', 'congty', 'sukien', 'totnghiep', 'kyniem', 'damgio', 'tang']) {
    select.add(new Option(EVENT_TYPES[type].label, type));
  }
  select.addEventListener('change', () => {
    selectType(select.value);
    saveDraft();
  });
  buildPaletteGrid();
  buildLayoutGrid();
  selectType('cuoi');
  el('inviteForm').addEventListener('input', event => {
    if (event.target === select || event.target.id === 'photoInput') return;
    el('contact').setCustomValidity('');
    el('eventDate').setCustomValidity('');
    saveDraft();
  });
  el('inviteForm').addEventListener('submit', event => { event.preventDefault(); onShare(); });
  el('btnShare').addEventListener('click', onShare);
  el('btnCopy').addEventListener('click', onCopy);
  el('nativeShare').addEventListener('click', onNativeShare);
  el('btnDownload').addEventListener('click', onDownload);
  el('photoInput').addEventListener('change', handlePhotoInput);
  el('btnRemovePhoto').addEventListener('click', removePhoto);
  el('btnBackGallery').addEventListener('click', showGalleryMode);
  el('clearDraft').addEventListener('click', clearDraft);
}

function initGallery() {
  buildCategoryPills();
  renderGallery();
  restoreResumeButton();
  el('resumeDraft').addEventListener('click', openDraft);
  el('btnFreeDesign').addEventListener('click', () => {
    selectType('cuoi');
    showCreateMode();
  });
  el('demoClose').addEventListener('click', closeDemo);
  el('demoModal').addEventListener('click', event => {
    if (event.target === el('demoModal')) closeDemo();
  });
  el('demoUseBtn').addEventListener('click', () => {
    const id = demoTplId;
    closeDemo();
    if (id) useTemplate(id);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const legacy = new URLSearchParams(location.search).get('d');
  const encoded = location.hash.startsWith('#thiep=') ? location.hash.slice(7) : legacy;
  if (encoded) {
    try {
      if (encoded.length > 300000) throw new Error('Invitation link is too long');
      showViewMode(decodeData(encoded));
      return;
    } catch {
      showToast('Link thiệp chưa hợp lệ. Bạn có thể chọn mẫu mới bên dưới.');
    }
  }
  initEditor();
  initGallery();
});
window.addEventListener('hashchange', event => {
  const isInvitation = url => new URL(url).hash.startsWith('#thiep=');
  if (isInvitation(event.newURL) || isInvitation(event.oldURL)) location.reload();
});
