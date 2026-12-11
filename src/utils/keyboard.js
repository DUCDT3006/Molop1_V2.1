export function bindQuizKeyboard(container, onSelectIndex, onConfirm) {
  if (typeof window === 'undefined') return () => {};

  const handler = (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (['1', '2', '3', '4'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const optBtns = container.querySelectorAll('.quiz-option');
      if (optBtns[idx] && !optBtns[idx].disabled) {
        onSelectIndex(idx, optBtns[idx]);
      }
    } else if (e.key === 'Enter') {
      const confirmBtn = container.querySelector('#confirm-btn');
      if (confirmBtn && !confirmBtn.disabled && onConfirm) {
        e.preventDefault();
        onConfirm();
      }
    }
  };

  window.addEventListener('keydown', handler);
  return () => window.removeEventListener('keydown', handler);
}

export function bindCardKeyboard(container, selector) {
  container.querySelectorAll(selector).forEach(el => {
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });
}
