function showLoading() {
  const loading = document.getElementById('loading');
  loading.classList.remove('hidden');
}

function hideLoading() {
  const loading = document.getElementById('loading');
  loading.classList.add('hidden');
}

window.addEventListener('load', () => {
  setTimeout(() => {
    hideLoading();
  }, 500);
});