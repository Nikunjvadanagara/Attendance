const scriptURL = 'https://script.google.com/macros/s/AKfycbwVP5W7XFQESLl1fR0wgUmsDKToyzXOgSVCUZzAtPAJ669CHcwajoun4tcXXtVThqgL0Q/exec';
  const form = document.getElementById('submit-to-google-sheet');

  form.addEventListener('submit', e => {
    e.preventDefault();
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(response => {
        alert('✅ Thank you! Your attendance has been submitted.');
        form.reset();
      })
      .catch(error => {
        console.error('❌ Error!', error.message);
        alert('Something went wrong. Please try again.');
      });
  });