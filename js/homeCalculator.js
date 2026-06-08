const HOME_PRICE_PER_M2 = 600;
let homeMeasurements = [];
let editingMeasureId = null;

function getHomeInput(id) {
  return document.getElementById(id);
}

function readHomeForm() {
  const name = (getHomeInput('homeName')?.value || 'Вікно').trim() || 'Вікно';
  const width = parseFloat(getHomeInput('homeWidth')?.value) || 0;
  const height = parseFloat(getHomeInput('homeHeight')?.value) || 0;
  const qty = Math.max(1, parseInt(getHomeInput('homeQty')?.value, 10) || 1);
  const area = width * height * qty;
  const price = Math.round(area * HOME_PRICE_PER_M2);
  return { name, width, height, qty, area, price };
}

function formatMoney(value) {
  return Math.round(value).toLocaleString('uk-UA') + ' грн';
}

function updateCurrentHomeCalc() {
  const item = readHomeForm();
  const areaEl = getHomeInput('homeCurrentArea');
  const priceEl = getHomeInput('homeCurrentPrice');

  if (areaEl) areaEl.textContent = item.area.toFixed(2) + ' м²';
  if (priceEl) priceEl.textContent = 'Орієнтовно за цей замір: ' + formatMoney(item.price);
}

function renderHomeMeasurements() {
  const list = getHomeInput('homeMeasurementsList');
  const totalAreaEl = getHomeInput('homeArea');
  const totalPriceEl = getHomeInput('homePrice');

  const totalArea = homeMeasurements.reduce((sum, item) => sum + item.area, 0);
  const totalPrice = Math.round(totalArea * HOME_PRICE_PER_M2);

  if (totalAreaEl) totalAreaEl.textContent = totalArea.toFixed(2) + ' м²';
  if (totalPriceEl) totalPriceEl.textContent = 'Орієнтовна вартість: ' + formatMoney(totalPrice);

  if (!list) return;

  if (!homeMeasurements.length) {
    list.innerHTML = '<p class="empty-measures">Поки що замірів немає. Додайте перший розмір скла.</p>';
    return;
  }

  list.innerHTML = homeMeasurements.map((item, index) => `
    <article class="measure-card">
      <div>
        <strong>${index + 1}. ${item.name}</strong>
        <span>${item.width} м × ${item.height} м × ${item.qty} шт</span>
      </div>
      <div class="measure-numbers">
        <b>${item.area.toFixed(2)} м²</b>
        <small>${formatMoney(item.price)}</small>
      </div>
      <div class="measure-actions">
        <button type="button" data-action="edit" data-id="${item.id}">Редагувати</button>
        <button type="button" data-action="delete" data-id="${item.id}">Видалити</button>
      </div>
    </article>
  `).join('');
}

function resetHomeForm() {
  if (getHomeInput('homeName')) getHomeInput('homeName').value = 'Вікно';
  if (getHomeInput('homeWidth')) getHomeInput('homeWidth').value = '1.2';
  if (getHomeInput('homeHeight')) getHomeInput('homeHeight').value = '1.4';
  if (getHomeInput('homeQty')) getHomeInput('homeQty').value = '1';
  editingMeasureId = null;

  const saveBtn = getHomeInput('saveMeasureBtn');
  const cancelBtn = getHomeInput('cancelEditMeasureBtn');
  if (saveBtn) saveBtn.textContent = 'Додати замір';
  if (cancelBtn) cancelBtn.hidden = true;

  updateCurrentHomeCalc();
}

function saveHomeMeasure() {
  const item = readHomeForm();

  if (item.width <= 0 || item.height <= 0 || item.qty <= 0) {
    alert('Вкажіть ширину, висоту та кількість вікон.');
    return;
  }

  if (editingMeasureId) {
    homeMeasurements = homeMeasurements.map((measure) => (
      measure.id === editingMeasureId ? { ...item, id: editingMeasureId } : measure
    ));
  } else {
    homeMeasurements.push({ ...item, id: Date.now().toString() });
  }

  renderHomeMeasurements();
  resetHomeForm();
}

function editHomeMeasure(id) {
  const item = homeMeasurements.find((measure) => measure.id === id);
  if (!item) return;

  editingMeasureId = id;
  if (getHomeInput('homeName')) getHomeInput('homeName').value = item.name;
  if (getHomeInput('homeWidth')) getHomeInput('homeWidth').value = item.width;
  if (getHomeInput('homeHeight')) getHomeInput('homeHeight').value = item.height;
  if (getHomeInput('homeQty')) getHomeInput('homeQty').value = item.qty;

  const saveBtn = getHomeInput('saveMeasureBtn');
  const cancelBtn = getHomeInput('cancelEditMeasureBtn');
  if (saveBtn) saveBtn.textContent = 'Зберегти зміни';
  if (cancelBtn) cancelBtn.hidden = false;

  updateCurrentHomeCalc();
  document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function deleteHomeMeasure(id) {
  homeMeasurements = homeMeasurements.filter((measure) => measure.id !== id);
  if (editingMeasureId === id) resetHomeForm();
  renderHomeMeasurements();
}

function clearHomeMeasurements() {
  homeMeasurements = [];
  resetHomeForm();
  renderHomeMeasurements();
}

document.addEventListener('DOMContentLoaded', () => {
  ['homeName', 'homeWidth', 'homeHeight', 'homeQty'].forEach((id) => {
    getHomeInput(id)?.addEventListener('input', updateCurrentHomeCalc);
  });

  getHomeInput('saveMeasureBtn')?.addEventListener('click', saveHomeMeasure);
  getHomeInput('cancelEditMeasureBtn')?.addEventListener('click', resetHomeForm);
  getHomeInput('clearMeasuresBtn')?.addEventListener('click', clearHomeMeasurements);

  getHomeInput('homeMeasurementsList')?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const id = button.dataset.id;
    if (button.dataset.action === 'edit') editHomeMeasure(id);
    if (button.dataset.action === 'delete') deleteHomeMeasure(id);
  });

  updateCurrentHomeCalc();
  renderHomeMeasurements();
});
