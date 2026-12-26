const posts=[1,2,3,4,5,7,8,9];
const images={1:'images/post1/1.png',2:'images/post2/2.png',3:'images/post3.png',4:'images/post4.png',5:'images/post5.jpeg',6:'images/post1/2.png',7:'images/post7.png',8:'images/post8.png',9:'images/post9.jpg'};
const grid=document.querySelector('#grid');
posts.forEach((n)=>{if(n===7){const empty=document.createElement('div');empty.className='empty-slot';grid.appendChild(empty)}const el=document.createElement('div');el.className=`post p${n}`;el.draggable=true;el.dataset.post=n;el.style.backgroundImage=`url("${images[n]}")`;el.innerHTML=`<span>Post ${n}</span>`;el.onclick=()=>openPost(n);el.addEventListener('dragstart',()=>el.classList.add('dragging'));el.addEventListener('dragend',()=>el.classList.remove('dragging'));grid.appendChild(el)});
grid.addEventListener('dragover',(e)=>{e.preventDefault();const dragging=grid.querySelector('.dragging');const target=[...grid.querySelectorAll('.post:not(.dragging)')].find(post=>{const box=post.getBoundingClientRect();return e.clientY<box.top+box.height/2});if(target)grid.insertBefore(dragging,target);else grid.appendChild(dragging)});
const modal=document.querySelector('#modal');
function openPost(n){const image=document.querySelector('#modal-image');image.className=`modal-image p${n}`;image.style.backgroundImage=`url("${images[n]}")`;modal.classList.add('show');modal.setAttribute('aria-hidden','false')}
document.querySelector('#close').onclick=()=>modal.classList.remove('show');
modal.onclick=(e)=>{if(e.target===modal)modal.classList.remove('show')};
document.querySelector('#theme-toggle').onclick=()=>{document.body.classList.toggle('dark');document.querySelector('#theme-toggle').textContent=document.body.classList.contains('dark')?'☀ Light':'☾ Dark'};
