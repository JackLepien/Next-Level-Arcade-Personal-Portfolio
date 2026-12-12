const menu=document.querySelector('#menu'), nav=document.querySelector('nav');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
 menu.textContent=open?'Close ×':'Menu ☰';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const modal=document.querySelector('dialog'), photo=modal.querySelector('img');
document.querySelectorAll('.zoom').forEach(link=>link.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();
 photo.src=link.href;
 photo.alt=link.querySelector('img').alt;
 document.querySelector('#caption').textContent=photo.alt;
 document.querySelector('#full').href=link.href;
 modal.showModal();
});
modal.onclick=e=>{if(!e.target.closest('a'))modal.close()};
const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('reveal');reveal.unobserve(target)}
}));
document.querySelectorAll('.pair,.grid').forEach(el=>reveal.observe(el));
const sections=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));
}),{rootMargin:'-15% 0px -80% 0px'});
document.querySelectorAll('section').forEach(el=>sections.observe(el));
