const copyButton = document.querySelector('#copy-line');
const copyLabel = copyButton.querySelector('.copy-button-label');
const status = document.querySelector('#copy-status');
let reset;
copyButton.addEventListener('click', async () => {
  window.clearTimeout(reset);
  const id = document.querySelector('.wang-line + p b').textContent.trim();
  try {
    await navigator.clipboard.writeText(id);
    copyLabel.textContent = '已複製';
    status.textContent = 'LINE ID 已複製';
  } catch {
    copyLabel.textContent = '請手動複製';
    status.textContent = '請選取下方顯示的 LINE ID 並手動複製';
  }
  reset = window.setTimeout(() => {
    copyLabel.textContent = '複製 ID';
    status.textContent = '';
  }, 2500);
});
