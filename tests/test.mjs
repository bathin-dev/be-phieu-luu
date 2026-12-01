import assert from 'node:assert/strict';import {generate,adjustDifficulty,defaultState,save,load} from '../js/engine.js';import {worlds,letters,rhymes,vocabulary,initials,gaps} from '../js/data.js';
for(const cat of ['add','sub','compare','sequence','shape','logic','alphabet','rhyme','tone','word','vocab','sentence','reading','initial','gap','mixed'])for(let i=0;i<300;i++){let q=generate(cat,1+i%5,[5,10,20][i%3]);assert(q.question&&q.explanation&&q.hint);assert.equal(new Set(q.options).size,q.options.length);assert(q.options.includes(q.answer));if(['add','sub','sequence'].includes(q.category)){assert(q.answer>=0);assert(q.answer<=[5,10,20][i%3])}}
let positions=new Set(Array.from({length:100},()=>{let q=generate('add');return q.options.indexOf(q.answer)}));assert.equal(positions.size,3);assert.equal(adjustDifficulty(1,3,0),2);assert.equal(adjustDifficulty(2,0,2),1);assert.equal(adjustDifficulty(5,3,0),5);assert.equal(worlds.length,10);assert.equal(letters.length,29);assert(rhymes.length>=20);assert(vocabulary.length>=30);
globalThis.localStorage={data:{},setItem(k,v){this.data[k]=v},getItem(k){return this.data[k]}};let s=defaultState();s.stars=7;save(s);assert.equal(load().stars,7);console.log('Đã kiểm tra bộ sinh câu hỏi, phạm vi, đáp án, độ khó, dữ liệu và lưu tiến trình.');

for (const category of ['add','sub']) {
 let seenAbove20=false;
 for(let i=0;i<2000;i++){
  const q=generate(category,5,50); const match=q.question.match(/^(\d+) [ +−] (\d+)/);
  assert(match); const a=Number(match[1]), b=Number(match[2]);
  assert(a<=50 && b<=50 && q.answer<=50 && q.answer>=0);
  assert.equal(q.answer,category==='add'?a+b:a-b);
  if(a>20 || q.answer>20)seenAbove20=true;
 }
 assert(seenAbove20);
}
for(const [tail,prefix,,word] of initials){assert.equal(prefix+tail,word);assert.equal(prefix, /^[eêi]/.test(tail.normalize('NFD').replace(/[\u0300-\u036f]/g,'')) ? 'ngh' : 'ng');}
for(const [sentence,answer,alternatives] of gaps){assert(sentence.includes('___'));assert(!alternatives.includes(answer));assert.equal(new Set(alternatives).size,alternatives.length);}
for(const category of ['initial','gap']) for(let i=0;i<100;i++){const q=generate(category);assert(q.options.includes(q.answer));assert(q.explanation.includes(q.answer));}
console.log('Đã kiểm tra phép tính trong phạm vi 50 và dữ liệu ng/ngh, điền từ.');

const {mazeQuestion,mazeMove,START,DOORS,FINISH,MAZE_ROWS}=await import('../js/maze.js');
let operations=new Set();
for(let i=0;i<3000;i++){
 const q=mazeQuestion();operations.add(q.operator);
 assert(q.a>=10&&q.a<=50&&q.b>=1&&q.b<=9&&q.answer>=10&&q.answer<=50);
 assert.equal(q.answer,q.operator==='+'?q.a+q.b:q.a-q.b);
 assert.equal(new Set(q.options).size,3);assert(q.options.includes(q.answer));
}
assert.equal(operations.size,2);
assert(MAZE_ROWS.every(row=>row.length===11));
let position=[...START],opened=0;
const directions=[[1,0],[1,0],[0,1],[0,1],[-1,0],[-1,0],[0,1],[0,1],[1,0],[1,0],[1,0],[1,0],[1,0],[1,0],[1,0],[1,0],[0,-1],[0,-1],[0,-1],[0,-1]];
for(const [dx,dy] of directions){
 let step=mazeMove(position,dx,dy,opened);
 if(step.type==='door'){assert.equal(step.door,opened);opened++;position=step.position}
 else {assert(['move','finish'].includes(step.type),JSON.stringify({position,step}));position=step.position}
}
assert.equal(opened,DOORS.length);assert.deepEqual(position,FINISH);
assert.equal(mazeMove(START,0,-1,0).type,'blocked');
console.log('Đã kiểm tra đường mê cung, thứ tự cửa và phạm vi phép tính.');

const {readNumber,randomNumbers,createNumberGames}=await import('../js/number-games.js');
for(const [n,word] of [[10,'mười'],[14,'mười bốn'],[15,'mười lăm'],[20,'hai mươi'],[21,'hai mươi mốt'],[24,'hai mươi tư'],[25,'hai mươi lăm'],[30,'ba mươi'],[34,'ba mươi tư'],[70,'bảy mươi'],[99,'chín mươi chín'],[100,'một trăm']])assert.equal(readNumber(n),word);
for(let i=0;i<100;i++){const nums=randomNumbers(1,50,5);assert.equal(nums.length,5);assert.equal(new Set(nums).size,5);assert(nums.every(n=>n>=1&&n<=50))}
const handlers={};let html='',saves=0;const testState={stars:0,coins:0,completed:0};
const fakeApp={addEventListener(type,fn){(handlers[type]??=[]).push(fn)}};
const controller=createNumberGames({app:fakeApp,shell(value){html=value},pageHead(){return ''},sound(){},persist(){saves++},state:testState});
function clickMini(action,value){const b={dataset:{mini:action,value:String(value)},disabled:false};handlers.click[0]({target:{closest:()=>b}})}
function values(action){return [...html.matchAll(new RegExp(`data-mini="${action}" data-value="(\\d+)"`,'g'))].map(m=>+m[1])}
controller.start('sort');let sequence=values('sort').sort((a,b)=>html.includes('bé đến lớn')?a-b:b-a);for(const n of sequence)clickMini('sort',n);assert.equal(testState.stars,1);assert(html.includes('Chơi tiếp'));
controller.start('grid');assert.equal(values('cell').length,10);while(values('cell').length){let n=values('cell')[0];clickMini('cell',n);clickMini('grid-answer',n)}assert.equal(testState.stars,2);
controller.start('draw');let drawn=+html.match(/<strong>(\d+)<\/strong>/)[1];assert(drawn>=10&&drawn<=70);clickMini('draw-answer',drawn);assert.equal(testState.stars,3);
controller.start('match');for(const n of values('animal')){clickMini('animal',n);clickMini('word',n)}assert.equal(testState.stars,4);assert.equal(testState.coins,20);assert.equal(saves,4);
console.log('Đã kiểm tra cách đọc số và hoàn thành bốn trò chơi.');

for(const category of ['add','sub'])for(const [min,max,limit] of [[0,5,1],[10,50,5],[19,20,1],[49,50,5],[3,10,2]])for(let i=0;i<500;i++){
 const q=generate(category,1+i%5,max,min,limit),m=q.question.match(/^(\d+) ([+−]) (\d+)/);
 assert(m);const a=+m[1],b=+m[3];assert(a>=min&&a<=max);assert(b>=1&&b<=limit);assert(q.answer>=min&&q.answer<=max);assert.equal(q.answer,category==='add'?a+b:a-b);assert(q.options.includes(q.answer));assert(q.options.every(n=>n>=min&&n<=max));
}
const oldSettings=defaultState();delete oldSettings.settings.min;delete oldSettings.settings.maxOperand;save(oldSettings);assert.equal(load().settings.min,0);assert.equal(load().settings.maxOperand,50);
let config=defaultState();config.settings.min=10;config.settings.maxOperand=5;save(config);assert.equal(load().settings.min,10);assert.equal(load().settings.maxOperand,5);
console.log('Đã kiểm tra số bé nhất, giới hạn số cộng/trừ và lưu cài đặt.');
const {categories}=await import('../js/data.js');
assert(!categories.some(c=>c[0]==='count'));assert(worlds.every(w=>w[2]!=='count'));
for(let i=0;i<1000;i++)assert.notEqual(generate('mixed').category,'count');
console.log('Đã kiểm tra mục đếm không còn trong luyện tập, bản đồ và thử thách tổng hợp.');
