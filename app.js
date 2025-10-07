// --- helpers ---------------------------------------------------
const $ = (sel) => document.querySelector(sel);
const toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

const fmtCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
  minimumFractionDigits: 2
});

function fmtPercent(num) {
  return `${num.toFixed(2)}%`;
}

function safeDiv(numerator, denominator) {
  if (denominator === 0) return { value: 0, na: true };
  return { value: numerator / denominator, na: false };
}

// --- dom refs --------------------------------------------------
const totalRoomsEl  = $('#totalRooms');
const roomsSoldEl   = $('#roomsSold');
const revenueEl     = $('#totalRevenue');

const occEl   = $('#kpi-occupancy');
const adrEl   = $('#kpi-adr');
const revEl   = $('#kpi-revpar');
const warnEl  = $('#warn');

// --- core calc -------------------------------------------------
function recalc() {
  const totalRooms = toNum(totalRoomsEl.value);
  const roomsSold  = toNum(roomsSoldEl.value);
  const revenue    = toNum(revenueEl.value);

  // warning: rooms sold > total rooms
  if (roomsSold > totalRooms && totalRooms > 0) {
    warnEl.textContent = 'Rooms Sold exceeds Total Rooms Available. Please double-check.';
  } else {
    warnEl.textContent = '';
  }

  // Occupancy (%)
  const occ = safeDiv(roomsSold, totalRooms);
  occEl.textContent = occ.na ? 'N/A' : fmtPercent(occ.value * 100);

  // ADR ($) – when roomsSold = 0, show $0.00
  const adr = safeDiv(revenue, roomsSold);
  adrEl.textContent = fmtCurrency.format(adr.na ? 0 : adr.value);

  // RevPAR ($) – when totalRooms = 0, show N/A
  const revpar = safeDiv(revenue, totalRooms);
  revEl.textContent = revpar.na ? 'N/A' : fmtCurrency.format(revpar.value);
}

// --- events (real-time) ---------------------------------------
[totalRoomsEl, roomsSoldEl, revenueEl].forEach((el) => {
  el.addEventListener('input', recalc);
});

// initial render
recalc();
