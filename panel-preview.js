document.querySelectorAll('.encoder input').forEach(input => {
  input.addEventListener('input', () => {
    const encoder = input.closest('.encoder');
    encoder.querySelector('output').value = input.value + '%';
    encoder.style.setProperty('--angle', (input.valueAsNumber * 2.7 - 135) + 'deg');
  });
});
