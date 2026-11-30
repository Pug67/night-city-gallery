const cards=[...document.querySelectorAll('.shot')];
const filters=[...document.querySelectorAll('.filter')];
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.toggle('active',item===button));
  const value=button.dataset.filter;
  cards.forEach(card=>card.hidden=value!=='all'&&card.dataset.category!==value);
}));
const box=document.querySelector('#lightbox');
const boxImage=box.querySelector('img');
const boxLabel=box.querySelector('.lightbox-label');
let visibleCards=cards,index=0;
function openCard(card){visibleCards=cards.filter(item=>!item.hidden);index=visibleCards.indexOf(card);showCard();box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll')}
function showCard(){const card=visibleCards[index];boxImage.src=card.dataset.full;boxImage.alt=card.querySelector('img').alt;boxLabel.textContent=card.querySelector('strong').textContent+' — '+card.querySelector('.shot-index').textContent}
function closeBox(){box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll');boxImage.src=''}
cards.forEach(card=>card.addEventListener('click',()=>openCard(card)));
box.querySelector('.lightbox-close').addEventListener('click',closeBox);
box.querySelector('.lightbox-prev').addEventListener('click',()=>{index=(index-1+visibleCards.length)%visibleCards.length;showCard()});
box.querySelector('.lightbox-next').addEventListener('click',()=>{index=(index+1)%visibleCards.length;showCard()});
box.addEventListener('click',event=>{if(event.target===box)closeBox()});
document.addEventListener('keydown',event=>{if(!box.classList.contains('open'))return;if(event.key==='Escape')closeBox();if(event.key==='ArrowLeft'){index=(index-1+visibleCards.length)%visibleCards.length;showCard()}if(event.key==='ArrowRight'){index=(index+1)%visibleCards.length;showCard()}});
