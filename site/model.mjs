export const initial="800050000";
export const presets=[initial,"000000000","850050000","000040000","816357492","123456789"];
export const valid=s=>typeof s==="string"&&/^[0-9]{9}$/.test(s);
export const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const digits="123456789";
const sum=s=>[...s].reduce((a,x)=>a+Number(x),0);
const triples=[];
for(const a of digits)for(const b of digits)for(const c of digits){
 const t=a+b+c;if(new Set(t).size===3&&sum(t)===15)triples.push(t);
}
const catalog=[];
for(const a of triples)for(const b of triples)for(const c of triples){
 const s=a+b+c;
 if(new Set(s).size===9&&lines.every(l=>l.reduce((n,i)=>n+Number(s[i]),0)===15))catalog.push(s);
}
catalog.sort();
export function inspect(s){
 if(!valid(s))return null;
 const completions=catalog.filter(w=>[...s].every((c,i)=>c==="0"||c===w[i]));
 const receipts=lines.map(l=>{
  const v=l.map(i=>Number(s[i]));return {sum:v.reduce((a,b)=>a+b,0),blanks:v.filter(x=>!x).length};
 });
 const duplicates=[...digits].filter(c=>s.indexOf(c)!==s.lastIndexOf(c));
 return {completions,count:completions.length,witness:completions[0]??null,
  receipts,duplicates,blanks:[...s].filter(c=>c==="0").length};
}
export function edit(s,i,c){
 if(!valid(s)||!Number.isInteger(i)||i<0||i>8||typeof c!=="string"||!/^[0-9]$/.test(c))return null;
 return s.slice(0,i)+c+s.slice(i+1);
}
export function commit(applied,draft,history){
 if(!valid(draft)||applied===draft)return {applied,history};
 return {applied:draft,history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:history.at(-1),history:history.slice(0,-1)};
}
export const cell=i=>[18+56*(i%3),18+56*Math.floor(i/3)];
