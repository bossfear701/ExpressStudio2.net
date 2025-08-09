// Minimal JS: smooth scroll and a fake contact submit handler
document.querySelectorAll('.nav a, .btn').forEach(el => {
  el.addEventListener('click', e => {
    const href = el.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth'});
    }
  });
});

function submitForm(e){
  e.preventDefault();
  const f = e.target;
  const name = f.name.value;
  const email = f.email.value;
  // Basic fake submit behavior
  alert('Thanks ' + name + '! Message sent. We will reply to ' + email + ' (this demo uses mailto/send in production).');
  f.reset();
}
