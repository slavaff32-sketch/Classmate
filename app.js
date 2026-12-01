const subjects = [
  {name:"Математика",icon:"➗",color:"#edf0ff",desc:"Числа, задачи и формулы"},
  {name:"Русский язык",icon:"Аа",color:"#fff0f2",desc:"Правила и упражнения"},
  {name:"Английский",icon:"🌐",color:"#eaf7f2",desc:"Слова и грамматика"},
  {name:"История",icon:"🏛️",color:"#fff4e6",desc:"События и личности"},
  {name:"Биология",icon:"🌿",color:"#edf7eb",desc:"Живая природа"},
  {name:"География",icon:"🌍",color:"#eaf5fb",desc:"Страны и материки"},
  {name:"Физика",icon:"⚡",color:"#f1edff",desc:"Явления и законы"},
  {name:"Химия",icon:"🧪",color:"#eaf7f7",desc:"Вещества и реакции"}
];
let selectedGrade = 6;
let lastAnswer = null;
let saved = JSON.parse(localStorage.getItem("classmate-saved") || "[]");

const gradeGrid = document.getElementById("grade-grid");
for(let n=1;n<=11;n++){
  const b=document.createElement("button"); b.className="grade"+(n===6?" selected":""); b.textContent=n+" класс";
  b.addEventListener("click",()=>selectGrade(n)); gradeGrid.appendChild(b);
}
function selectGrade(n){
  selectedGrade=n;
  [...gradeGrid.children].forEach((el,i)=>el.classList.toggle("selected",i+1===n));
  document.getElementById("grade-select").value=n;
}
const subjectGrid=document.getElementById("subject-grid");
subjects.forEach(s=>{
  const b=document.createElement("button"); b.className="subject";
  b.innerHTML=`<span class="subject-icon" style="background:${s.color}">${s.icon}</span><span><strong>${s.name}</strong><small>${s.desc}</small></span>`;
  b.addEventListener("click",()=>{showView("solver");document.getElementById("subject-select").value=s.name;});
  subjectGrid.appendChild(b);
});
const gradeSelect=document.getElementById("grade-select");
for(let n=1;n<=11;n++){const o=document.createElement("option");o.value=n;o.textContent=n+" класс";if(n===6)o.selected=true;gradeSelect.appendChild(o);}
const subjectSelect=document.getElementById("subject-select");
subjects.forEach(s=>{const o=document.createElement("option");o.textContent=s.name;subjectSelect.appendChild(o);});

function showView(name){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active-page"));
  document.getElementById(name+"-view").classList.add("active-page");
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.getElementById("hero-start").onclick=()=>showView("solver");
document.getElementById("banner-start").onclick=()=>showView("solver");
document.getElementById("all-subjects").onclick=()=>showView("solver");
gradeSelect.addEventListener("change",e=>selectGrade(Number(e.target.value)));

function createDemoAnswer(subject,task,grade){
  const q=task.toLowerCase();
  if(subject==="История" && (q.includes("наполеон")||q.includes("напалеон"))){
    return `<h3>Ответ: Наполеон родился в 1769 году.</h3><p>Полное имя — Наполеон Бонапарт. Он родился 15 августа 1769 года на острове Корсика.</p><p><b>Как запомнить:</b> Наполеон стал императором Франции в 1804 году, а родился на 35 лет раньше — в 1769 году.</p><p class="answer-note">Это демонстрационный ответ ClassMate. Для других заданий подключим ИИ-сервис.</p>`;
  }
  if(subject==="Математика" && q.includes("2+2")) return `<h3>Ответ: 4</h3><p>Если к двум предметам добавить ещё два, получится четыре: 2 + 2 = 4.</p><p class="answer-note">Это демонстрационный ответ.</p>`;
  return `<h3>Задание принято!</h3><p>Выбран предмет: <b>${escapeHtml(subject)}</b>, класс: <b>${grade}</b>.</p><p>Текст задания: «${escapeHtml(task)}»</p><p>Сейчас это демонстрационный режим. Чтобы ClassMate отвечал на любые задания, следующим этапом подключим сервер и ИИ API. Тогда ответы будут формироваться индивидуально и с объяснением на уровне выбранного класса.</p>`;
}
function escapeHtml(str){return str.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("solve-btn").addEventListener("click",()=>{
  const task=document.getElementById("task-input").value.trim();
  if(!task){alert("Сначала напиши задание.");return;}
  const subject=subjectSelect.value,grade=Number(gradeSelect.value);
  lastAnswer={subject,task,grade,html:createDemoAnswer(subject,task,grade)};
  document.getElementById("answer-content").innerHTML=lastAnswer.html;
  document.getElementById("answer-card").classList.remove("hidden");
  document.getElementById("answer-card").scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("simpler-btn").onclick=()=>{if(lastAnswer)document.getElementById("answer-content").innerHTML+="<p><b>Проще:</b> попробуй разделить задание на маленькие шаги. Если пришлёшь конкретное место, которое непонятно, его можно разобрать отдельно.</p>";};
document.getElementById("example-btn").onclick=()=>{if(lastAnswer)document.getElementById("answer-content").innerHTML+="<p><b>Попробуй сам:</b> сформулируй похожий вопрос с другими числами или другой исторической датой и проверь, можешь ли применить тот же способ.</p>";};
document.getElementById("save-answer").onclick=()=>{
  if(!lastAnswer)return;
  saved.unshift({subject:lastAnswer.subject,task:lastAnswer.task,grade:lastAnswer.grade,html:lastAnswer.html});
  localStorage.setItem("classmate-saved",JSON.stringify(saved)); renderSaved();
  document.getElementById("save-answer").textContent="✓ Сохранено";
};
function renderSaved(){
  const el=document.getElementById("saved-list");
  if(!saved.length){el.innerHTML='<div class="empty-state">♡<h3>Пока здесь пусто</h3><p>Реши задание и нажми «В избранное».</p></div>';return;}
  el.innerHTML=saved.map(x=>`<div class="saved-item"><strong>${escapeHtml(x.subject)} · ${x.grade} класс</strong><p>${escapeHtml(x.task)}</p><div>${x.html}</div></div>`).join("");
}
renderSaved();

const quizData={
 "История":{q:"В каком году родился Наполеон Бонапарт?",a:["1769 год","1804 год","1812 год"],correct:0,explain:"Наполеон родился 15 августа 1769 года. В 1804 году он стал императором Франции."},
 "Математика":{q:"Сколько будет 7 × 8?",a:["54","56","64"],correct:1,explain:"7 × 8 = 56."},
 "География":{q:"Какой океан самый большой?",a:["Атлантический","Индийский","Тихий"],correct:2,explain:"Тихий океан — самый большой океан Земли."}
};
document.getElementById("quiz-start").onclick=()=>{
  const s=document.getElementById("quiz-subject").value;const d=quizData[s]||quizData["История"];
  const area=document.getElementById("quiz-area");
  area.innerHTML=`<div class="quiz-question">${d.q}</div>`+d.a.map((a,i)=>`<button class="quiz-option" data-answer="${i}">${a}</button>`).join("");
  area.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    area.querySelectorAll("button").forEach(x=>x.disabled=true);
    const ok=Number(b.dataset.answer)===d.correct;
    b.style.borderColor=ok?"#54b88a":"#e58b8b";
    area.innerHTML+=`<p>${ok?"✓ Верно!":"Пока неверно."} ${d.explain}</p><button class="outline-btn" id="again">Ещё раз</button>`;
    document.getElementById("again").onclick=()=>document.getElementById("quiz-start").click();
  });
};
