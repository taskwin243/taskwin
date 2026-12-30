const tasks = [
  {id:"lecture",icon:"📚",name:"Lire 10 minutes",description:"Lis un livre ou un article éducatif pendant dix minutes.",points:20},
  {id:"proprete",icon:"🧹",name:"Ranger son espace",description:"Range ton bureau ou ton espace de travail.",points:15},
  {id:"apprendre",icon:"🧠",name:"Apprendre quelque chose",description:"Découvre un nouveau fait et écris-le dans tes notes.",points:25},
  {id:"entraide",icon:"🤝",name:"Aider quelqu'un",description:"Rends un service utile à une personne de ton entourage.",points:20},
  {id:"creatif",icon:"🎨",name:"Défi créatif",description:"Dessine, écris ou crée quelque chose de nouveau.",points:30},
  {id:"eau",icon:"🌱",name:"Geste positif",description:"Fais un petit geste pour prendre soin de ton environnement.",points:15}
];
const rewards = [
  {id:"badge",name:"Badge Explorateur",detail:"Récompense symbolique",cost:50},
  {id:"etoile",name:"Badge Super Défi",detail:"Récompense symbolique",cost:100},
  {id:"bonus",name:"Bonus surprise",detail:"À définir par l'organisateur",cost:150}
];
const KEY="taskwin-demo-v1";
let state=JSON.parse(localStorage.getItem(KEY)||'{"points":0,"done":[],"claimed":[]}');
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
function render(){
  document.querySelector("#points").textContent=state.points;
  document.querySelector("#progressText").textContent=`${state.done.length} mission${state.done.length>1?"s":""} terminée${state.done.length>1?"s":""}`;
  document.querySelector("#taskList").innerHTML=tasks.map(t=>`
    <article class="task"><span class="icon">${t.icon}</span><h3>${t.name}</h3>
    <p>${t.description}</p><div class="task-bottom"><span class="points">+${t.points} points</span>
    <button data-task="${t.id}" ${state.done.includes(t.id)?"disabled":""}>${state.done.includes(t.id)?"Terminée":"Valider"}</button></div></article>`).join("");
  document.querySelector("#rewardList").innerHTML=rewards.map(r=>`
    <div class="reward"><div><strong>${r.name}</strong><small>${r.detail} · ${r.cost} points</small></div>
    <button data-reward="${r.id}" ${state.points<r.cost||state.claimed.includes(r.id)?"disabled":""}>${state.claimed.includes(r.id)?"Obtenu":"Échanger"}</button></div>`).join("");
}
document.addEventListener("click",e=>{
  const taskId=e.target.dataset.task;
  const rewardId=e.target.dataset.reward;
  if(taskId){
    const task=tasks.find(t=>t.id===taskId);
    if(task&&!state.done.includes(taskId)){state.done.push(taskId);state.points+=task.points;save();render();}
  }
  if(rewardId){
    const reward=rewards.find(r=>r.id===rewardId);
    if(reward&&state.points>=reward.cost&&!state.claimed.includes(rewardId)){
      state.points-=reward.cost;state.claimed.push(rewardId);save();render();
      alert("Échange enregistré dans cette démonstration !");
    }
  }
});
document.querySelector("#reset").addEventListener("click",()=>{
  if(confirm("Effacer les points et recommencer ?")){
    state={points:0,done:[],claimed:[]};save();render();
  }
});
render();