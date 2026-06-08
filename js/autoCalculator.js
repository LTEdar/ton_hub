const autoData = {
  frontTint: { title: 'Передні 2 скла', price: 1500 },
  rearTint: { title: 'Задні 2 скла', price: 1500 },
  backTint: { title: 'Скло багажника', price: 1000 },
  semiTint: { title: 'Півсфера', price: 2500 },
  windshieldTint: { title: 'Лобове скло', price: 1300 },
  removeFront: { title: 'Розтонування передніх 2 скла', price: 300 },
  removeRear: { title: 'Розтонування задніх 2 скла', price: 300 },
  removeWindshield: { title: 'Розтонування лобового скла', price: 200 },
  removeBack: { title: 'Розтонування скла багажника', price: 200 },
  rain: { title: 'Антидощ', price: 500 },
  waterStone: { title: 'Видалення водного каменю', price: 500 },
  plaque: { title: 'Видалення нальоту', price: 800 }
};

function updateAutoCalc() {
  const checked = [...document.querySelectorAll('.auto-option:checked')];
  const price = document.getElementById('autoPrice');
  const selected = document.getElementById('autoSelected');

  if (!price || !selected) return;

  const total = checked.reduce((sum, item) => {
    const data = autoData[item.value];
    return sum + (data ? data.price : 0);
  }, 0);

  price.textContent = total.toLocaleString('uk-UA') + ' грн';

  if (!checked.length) {
    selected.textContent = 'Оберіть потрібні послуги галочками';
    return;
  }

  selected.textContent = checked
    .map(item => autoData[item.value]?.title)
    .filter(Boolean)
    .join(' + ');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.auto-option').forEach(item => {
    item.addEventListener('change', updateAutoCalc);
  });
  updateAutoCalc();
});
