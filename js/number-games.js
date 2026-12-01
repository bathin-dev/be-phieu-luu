import {shuffle} from './engine.js';
const digits=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
export function readNumber(n){
 if(!Number.isInteger(n)||n<1||n>100)throw new RangeError('Số phải từ 1 đến 100');
 if(n===100)return 'một trăm';
 if(n<10)return digits[n];
 let tens=Math.floor(n/10),ones=n%10;
 let text=tens===1?'mười':`${digits[tens]} mươi`;
 if(ones===0)return text;
 return `${text} ${ones===1&&tens>1?'mốt':ones===4&&tens>1?'tư':ones===5?'lăm':digits[ones]}`;
}
export const randomNumbers=(min,max,count)=>shuffle(Array.from({length:max-min+1},(_,i)=>min+i)).slice(0,count);
export function createNumberGames({app,shell,pageHead,sound,persist,state}){
 let play=null,feedback='',pointer=null,suppress=false,dragValue=null;
 const fruit=['🍎','🍊','🍌','🐱','🐰','🦕','🍓','🌼','🧸','🤖'];
 function start(type){
  feedback='';
  if(type==='sort'){const nums=randomNumbers(1,50,5);const ascending=Math.random()<.5;play={type,nums,chosen:[],ascending}}
  if(type==='grid')play={type,hidden:randomNumbers(1,100,10),solved:[],selected:null,options:[]};
  if(type==='draw'){const n=randomNumbers(10,70,1)[0];play={type,n,options:shuffle([n,...randomNumbers(10,70,6).filter(x=>x!==n).slice(0,2)]),done:false}}
  if(type==='match'){const numbers=randomNumbers(10,99,4);play={type,numbers,words:shuffle(numbers),matched:[],selected:null}}
  render();
 }
 function result(message){feedback=message;render()}
 function finish(){if(play.done)return;play.done=true;state.stars++;state.coins+=5;state.completed++;persist();sound('win');feedback='🌟 Giỏi quá! Bé nhận được 1 sao và 5 xu.'}
 function choose(action,value){
  if(!play)return; const n=Number(value);
  if(action==='restart'){start(play.type);return}
  if(play.type==='sort'&&action==='sort'&&!play.done){
   const expected=[...play.nums].sort((a,b)=>play.ascending?a-b:b-a)[play.chosen.length];
   if(n!==expected){sound('wrong');result('💛 Bé hãy quan sát lại các số còn lại nhé!');return}
   play.chosen.push(n);sound('correct');feedback='Đúng rồi! Chọn số tiếp theo nhé.';if(play.chosen.length===play.nums.length)finish();render();return;
  }
  if(play.type==='grid'&&action==='cell'&&!play.done&&play.hidden.includes(n)&&!play.solved.includes(n)){
   play.selected=n;play.options=shuffle([n,...randomNumbers(1,100,6).filter(x=>x!==n).slice(0,2)]);feedback='Bé hãy nhìn các số xung quanh nhé!';render();return;
  }
  if(play.type==='grid'&&action==='grid-answer'&&play.selected!==null&&!play.done){
   if(n!==play.selected){sound('wrong');result('💛 Chưa đúng rồi, bé thử lại nhé!');return}
   play.solved.push(n);play.selected=null;sound('correct');feedback='🌟 Chính xác! Tìm ô tiếp theo nào.';if(play.solved.length===play.hidden.length)finish();render();return;
  }
  if(play.type==='draw'&&action==='draw-answer'&&!play.done){
   if(n!==play.n){sound('wrong');result('💛 Bé đọc lại số và thử lần nữa nhé!');return}
   sound('correct');finish();render();return;
  }
  if(play.type==='match'&&action==='animal'&&!play.done&&!play.matched.includes(n)){play.selected=n;feedback='Bây giờ chọn cách đọc của bạn ấy nhé!';render();return}
  if(play.type==='match'&&action==='word'&&!play.done&&!play.matched.includes(n)){
   if(play.selected===null){result('Bé chọn một bạn vật trước nhé!');return}
   if(play.selected!==n){sound('wrong');result('💛 Chưa khớp rồi, bé thử lại nhé!');return}
   play.matched.push(n);play.selected=null;sound('correct');feedback='🌟 Nối đúng rồi!';if(play.matched.length===play.numbers.length)finish();render();return;
  }
 }
 function render(){
  const title={sort:'Xếp số thật tài',grid:'Bảng số bí mật',draw:'Hộp số kỳ diệu',match:'Nối bạn vật với số'}[play.type];let content='';
  if(play.type==='sort')content=`<h2>Xếp các số từ ${play.ascending?'bé đến lớn':'lớn đến bé'} nhé!</h2><p>Chạm từng số theo đúng thứ tự.</p><div class="number-slots">${Array.from({length:play.nums.length},(_,i)=>`<span>${play.chosen[i]??'?'}</span>`).join('')}</div><div class="number-options">${play.nums.map(n=>`<button data-mini="sort" data-value="${n}" ${play.chosen.includes(n)||play.done?'disabled':''}>${n}</button>`).join('')}</div>`;
  if(play.type==='grid')content=`<h2>Tìm số còn thiếu</h2><p>Chạm một hình rồi chọn số còn thiếu. Đã tìm ${play.solved.length}/10 số.</p><div class="number-grid-scroll"><div class="number-grid">${Array.from({length:100},(_,i)=>{let n=i+1,missing=play.hidden.includes(n)&&!play.solved.includes(n);return missing?`<button data-mini="cell" data-value="${n}" class="${play.selected===n?'selected':''}" aria-label="Ô số còn thiếu ở hàng ${Math.ceil(n/10)}, cột ${(n-1)%10+1}">${fruit[play.hidden.indexOf(n)%fruit.length]}</button>`:`<span>${n}</span>`}).join('')}</div></div><div class="number-options">${play.selected===null?'':play.options.map(n=>`<button data-mini="grid-answer" data-value="${n}">${n}</button>`).join('')}</div>`;
  if(play.type==='draw')content=`<h2>Hộp rút được số nào nhỉ?</h2><div class="number-draw">🎁 <strong>${play.n}</strong></div><p>Kéo cách đọc đúng vào ô, hoặc chạm đáp án nhé!</p><div id="number-drop" class="number-drop">${play.done?readNumber(play.n):'Thả cách đọc vào đây 🎯'}</div><div class="number-options">${play.options.map(n=>`<button draggable="true" class="number-drag" data-mini="draw-answer" data-value="${n}" ${play.done?'disabled':''}>${readNumber(n)}</button>`).join('')}</div>`;
  if(play.type==='match')content=`<h2>Chọn bạn vật rồi chọn cách đọc</h2><p>Bé hãy nối đủ bốn cặp nhé!</p><div class="matching-columns"><div>${play.numbers.map((n,i)=>`<button data-mini="animal" data-value="${n}" class="${play.selected===n?'selected':''}" ${play.matched.includes(n)?'disabled':''}><span class="animal-icon" aria-hidden="true">${['🐱','🐰','🧸','🦕'][i]}</span> ${n} ${play.matched.includes(n)?'✓':''}</button>`).join('')}</div><div>${play.words.map(n=>`<button data-mini="word" data-value="${n}" ${play.matched.includes(n)?'disabled':''}>${readNumber(n)} ${play.matched.includes(n)?'✓':''}</button>`).join('')}</div></div>`;
  shell(`<div class="page number-page">${pageHead(title,'Cùng chơi và khám phá những con số!')}<button class="back" data-action="games">‹ Trò chơi</button><section class="number-game">${content}<div class="number-feedback" aria-live="polite">${feedback}</div>${play.done?'<button class="primary" data-mini="restart">Chơi tiếp</button>':''}</section></div>`);
 }
 app.addEventListener('click',e=>{const b=e.target.closest('[data-mini]');if(!b||b.disabled)return;if(suppress){suppress=false;return}choose(b.dataset.mini,b.dataset.value)});
 app.addEventListener('dragstart',e=>{const b=e.target.closest('.number-drag');if(!b)return;dragValue=b.dataset.value;e.dataTransfer.setData('text/plain',dragValue);e.dataTransfer.effectAllowed='move'});
 app.addEventListener('dragover',e=>{if(e.target.closest('#number-drop'))e.preventDefault()});
 app.addEventListener('drop',e=>{if(!e.target.closest('#number-drop')||dragValue===null)return;e.preventDefault();const v=dragValue;dragValue=null;choose('draw-answer',v)});
 app.addEventListener('dragend',()=>{dragValue=null});
 app.addEventListener('pointerdown',e=>{const b=e.target.closest('.number-drag');if(e.pointerType==='touch'&&b&&!b.disabled)pointer={value:b.dataset.value,x:e.clientX,y:e.clientY,moved:false}});
 app.addEventListener('pointermove',e=>{if(pointer&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>12)pointer.moved=true});
 app.addEventListener('pointerup',e=>{if(!pointer)return;const p=pointer;pointer=null;if(!p.moved)return;suppress=true;setTimeout(()=>suppress=false,500);if(document.elementFromPoint(e.clientX,e.clientY)?.closest('#number-drop'))choose('draw-answer',p.value)});
 app.addEventListener('pointercancel',()=>{pointer=null});
 return {start};
}
