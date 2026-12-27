const posts=[1,2,3,4,5,6,7,8,9];
const images={1:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/1.png',2:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/2.png',3:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Post%203.png',4:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Post%204.png',5:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Post%205.jpeg',6:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Binko_1-Cover.jpg',7:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Post%207.png',8:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Post%208.png',9:'https://raw.githubusercontent.com/lilimarizel/jammerstudio-profile/main/Post%209%20cover.jpg'};
const grid=document.querySelector('#grid');
posts.forEach((n)=>{const el=document.createElement('div');el.className='post p'+n;el.draggable=true;el.dataset.post=n;el.style.backgroundImage='url(\"'+images[n]+'\")';el.innerHTML='';el.onclick=()=>openPost(n);el.addEventListener('dragstart',()=>el.classList.add('dragging'));el.addEventListener('dragend',()=>el.classList.remove('dragging'));grid.appendChild(el)});
grid.addEventListener('dragover',(e)=>{e.preventDefault();const dragging=grid.querySelector('.dragging');const target=[...grid.querySelectorAll('.post:not(.dragging)')].find(post=>{const box=post.getBoundingClientRect();return e.clientY<box.top+box.height/2});if(target)grid.insertBefore(dragging,target);else grid.appendChild(dragging)});
const modal=document.querySelector('#modal');
function openPost(n){const image=document.querySelector('#modal-image');image.className='modal-image p'+n;image.style.backgroundImage='url(\"'+images[n]+'\")';modal.classList.add('show');modal.setAttribute('aria-hidden','false')}
document.querySelector('#close').onclick=()=>modal.classList.remove('show');
modal.onclick=(e)=>{if(e.target===modal)modal.classList.remove('show')};
document.querySelector('#theme-toggle').onclick=()=>{document.body.classList.toggle('dark');document.querySelector('#theme-toggle').textContent=document.body.classList.contains('dark')?'☀ Light':'☾ Dark'};



