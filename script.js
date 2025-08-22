// make left menu, bell, and logout clickable (simple placeholders)
document.querySelectorAll('.menu .item').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.menu .item').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const route = btn.dataset.route;
    alert((route[0].toUpperCase()+route.slice(1)) + ' clicked');
  });
});

document.getElementById('bell').addEventListener('click', ()=>{
  alert('No new notifications');
});

document.querySelector('.logout').addEventListener('click', ()=>{
  alert('Logging out…');
});