import {initial,presets,inspect,edit,commit,undo,cell,lines} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied=initial,draft=initial,history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,word,clues){
 const svg=$(id);svg.replaceChildren();
 for(let i=0;i<9;i++){
  const [x,y]=cell(i),c=word?word[i]:"0";
  const tone=c==="0"?"blank":clues[i]!=="0"?"clue":"generated";
  svg.append(node("rect",{x,y,width:52,height:52,rx:2,class:tone,"data-cell":i,"data-value":c}));
  const t=node("text",{x:x+26,y:y+33,"text-anchor":"middle",class:"digit "+tone});
  t.textContent=c==="0"?"·":c;svg.append(t);
 }
}
const receipt=r=>"blanks "+r.blanks+" · completions "+r.count+" · duplicates "+
 (r.duplicates.join(",")||"none");
const labels=["Row 1","Row 2","Row 3","Column 1","Column 2","Column 3","Diagonal","Anti-diagonal"];
function table(r){
 $("rows").replaceChildren();
 r.receipts.forEach((s,i)=>{
  const tr=document.createElement("tr"),th=document.createElement("th");
  th.scope="row";th.textContent=labels[i];tr.append(th);
  const witness=r.witness?lines[i].reduce((a,k)=>a+Number(r.witness[k]),0):"—";
  for(const v of [s.sum,s.blanks,witness]){
   const td=document.createElement("td");td.textContent=v;tr.append(td);
  }
  $("rows").append(tr);
 });
}
function sync(){for(let i=0;i<9;i++)$("cell-"+i).value=draft[i];}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);
 draw("graph",applied,applied);draw("witness",a.witness,applied);draw("draft-graph",draft,draft);
 table(a);text("applied-receipt",receipt(a));text("draft-receipt",receipt(d));
 $("apply").disabled=applied===draft;$("undo").disabled=!history.length;
 text("history",history.length);text("status",message);
}
for(let i=0;i<9;i++){
 const box=document.createElement("div"),label=document.createElement("label");
 const el=document.createElement("select");el.id="cell-"+i;label.htmlFor=el.id;
 label.textContent="R"+(Math.floor(i/3)+1)+"C"+(i%3+1);
 for(const c of "0123456789"){
  const o=document.createElement("option");o.value=c;o.textContent=c==="0"?"Blank":c;el.append(o);
 }
 el.addEventListener("change",()=>{draft=edit(draft,i,el.value);refresh("Clue changed");});
 box.append(label,el);$("cells").append(box);
}
const names=["Two clues","Empty","Repeated digit","Wrong center","Completed","Nonmagic"];
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=names[i];
 b.addEventListener("click",()=>{draft=s;sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=applied;sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=initial;draft=initial;history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
