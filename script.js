document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.view-all');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const section = button.closest('.card')?.querySelector('h2')?.textContent;
      if (section) {
        alert(`عرض ${section}`);
      }
    });
  });
});
