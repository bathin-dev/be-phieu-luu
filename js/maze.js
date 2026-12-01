import {shuffle} from './engine.js';

// The side passage is a dead end; the four doors guard the route to the treasure.
export const MAZE_ROWS=['###########','#...#...#.#','###.#.###.#','#...#...#.#','#.#####.#.#','#.........#','###########'];
export const DOORS=[[3,2],[1,4],[5,5],[9,3]];
export const START=[1,1], FINISH=[9,1];
export const REWARDS=[{icon:'🏺',name:'Hũ vàng'},{icon:'🪙',name:'Đồng xu'},{icon:'🍄',name:'Cây nấm'}];
const rand=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
export function mazeQuestion(){
 const add=Math.random()<0.5, b=rand(1,9);
 // Both the starting number and the result stay in the range 10–50.
 const a=add?rand(10,50-b):rand(10+b,50);
 const answer=add?a+b:a-b;
 const distractors=shuffle(Array.from({length:41},(_,i)=>i+10).filter(n=>n!==answer)).slice(0,2);
 return {a,b,operator:add?'+':'−',answer,options:shuffle([answer,...distractors])};
}
export function mazeMove(position,dx,dy,opened){
 if(!Number.isInteger(dx)||!Number.isInteger(dy)||Math.abs(dx)+Math.abs(dy)!==1)return {type:'blocked'};
 const x=position[0]+dx,y=position[1]+dy;
 if(!MAZE_ROWS[y]||MAZE_ROWS[y][x]!=='.')return {type:'blocked'};
 const door=DOORS.findIndex(([a,b])=>a===x&&b===y);
 if(door>=opened)return {type:door===opened?'door':'locked',position:[x,y],door};
 return {type:x===FINISH[0]&&y===FINISH[1]?'finish':'move',position:[x,y]};
}
