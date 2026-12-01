const lessons = {
  math: {
    title: "Математика",
    body: `<p><strong>Умножение</strong> — это короткая запись сложения одинаковых слагаемых.</p><ul><li>7 × 3 означает 7 + 7 + 7.</li><li>От перестановки множителей произведение не меняется: 4 × 6 = 6 × 4.</li></ul>`,
    example: "Сколько будет 6 × 4?",
    solution: "6 × 4 = 6 + 6 + 6 + 6 = 24.",
    practice: "Сколько будет 7 × 8?", answer: "56",
    quiz: [
      {q:"Чему равно 5 × 6?",o:["11","30","56"],a:1,why:"5 × 6 = 30."},
      {q:"Какое число делится на 3 без остатка?",o:["14","18","20"],a:1,why:"18 делится на 3: 18 ÷ 3 = 6."},
      {q:"Чему равна половина от 48?",o:["12","24","36"],a:1,why:"48 ÷ 2 = 24."}
    ]
  },
  history: {
    title: "История",
    body: `<p><strong>История</strong> изучает прошлое людей и обществ. Историки используют документы, предметы, изображения и другие источники.</p><ul><li>События располагают в хронологическом порядке.</li><li>Дата помогает понять, когда произошло событие.</li></ul>`,
    example: "В каком году родился Наполеон Бонапарт?",
    solution: "Наполеон Бонапарт родился в 1769 году на острове Корсика.",
    practice: "В каком году родился Наполеон?", answer: "1769",
    quiz: [
      {q:"В каком году родился Наполеон Бонапарт?",o:["1769","1812","1789"],a:0,why:"Наполеон родился в 1769 году."},
      {q:"Что помогает расположить события по порядку?",o:["Алфавит","Хронология","Цветовая шкала"],a:1,why:"Хронология — порядок событий во времени."},
      {q:"Как называют предметы и документы, по которым изучают прошлое?",o:["Исторические источники","Формулы","Гипотезы"],a:0,why:"Документы и предметы могут быть историческими источниками."}
    ]
  },
  russian: {
    title: "Русский язык",
    body: `<p><strong>Имя существительное</strong> — часть речи, которая обозначает предмет и отвечает на вопросы «кто?» или «что?».</p><ul><li>Кто? — ученик, кошка, врач.</li><li>Что? — книга, город, солнце.</li></ul>`,
    example: "Какое слово является именем существительным: «быстро», «книга» или «синий»?",
    solution: "«Книга» — имя существительное: это слово называет предмет и отвечает на вопрос «что?»",
    practice: "Сколько букв в слове «школа»?", answer: "5",
    quiz: [
      {q:"На какой вопрос отвечает имя существительное?",o:["Какой?","Что делать?","Кто? Что?"],a:2,why:"Существительные отвечают на вопросы «кто?» или «что?»."},
      {q:"Найди имя существительное.",o:["Весёлый","Прыгать","Тетрадь"],a:2,why:"«Тетрадь» называет предмет."},
      {q:"Сколько букв в слове «мир»?",o:["2","3","4"],a:1,why:"В слове «мир» три буквы."}
    ]
  },
  science: {
    title: "Естествознание",
    body: `<p><strong>Наблюдение</strong> — способ изучать природу, внимательно рассматривая явления и записывая результаты.</p><ul><li>Сначала сформулируй, что хочешь узнать.</li><li>Наблюдай внимательно.</li><li>Запиши, что заметил, и сделай вывод.</li></ul>`,
    example: "Как называется процесс, при котором вода превращается в водяной пар?",
    solution: "Это испарение: вода переходит из жидкого состояния в газообразное.",
    practice: "Сколько основных состояний вещества обычно изучают в школе?", answer: "3",
    quiz: [
      {q:"Как называется переход воды в водяной пар?",o:["Замерзание","Испарение","Плавление"],a:1,why:"При испарении жидкая вода превращается в пар."},
      {q:"Какое из этих состояний вещества — газ?",o:["Лёд","Вода","Водяной пар"],a:2,why:"Водяной пар — газообразное состояние воды."},
      {q:"Что помогает изучать природу?",o:["Наблюдение","Угадывание","Случайный выбор"],a:0,why:"Наблюдение помогает собирать сведения о природе."}
    ]
  }
};

const $ = id => document.getElementById(id);
let questionIndex = 0;
let score = 0;
let answered = false;

function renderLesson() {
  const data = lessons[$("subject").value];
  $("lesson-title").textContent = data.title;
  $("lesson-content").innerHTML = data.body;
  $("example-question").textContent = data.example;
  $("example-solution").textContent = data.solution;
  $("example-solution").classList.add("hidden");
  $("show-solution").textContent = "Показать объяснение";
  $("practice-label").textContent = data.practice;
  $("answer").value = "";
  $("practice-feedback").textContent = "";
  questionIndex = 0;
  renderQuiz();
}
function renderQuiz() {
  const data = lessons[$("subject").value].quiz[questionIndex];
  $("quiz-question").textContent = data.q;
  $("quiz-options").innerHTML = "";
  $("quiz-feedback").textContent = "";
  answered = false;
  data.o.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(index));
    $("quiz-options").appendChild(button);
  });
  $("score").textContent = score;
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const data = lessons[$("subject").value].quiz[questionIndex];
  const buttons = [...$("quiz-options").children];
  buttons.forEach(button => button.disabled = true);
  if (index === data.a) {
    score++;
    $("quiz-feedback").textContent = "Верно! " + data.why;
  } else {
    $("quiz-feedback").textContent = "Пока не совсем. " + data.why;
  }
  $("score").textContent = score;
}
$("subject").addEventListener("change", renderLesson);
$("grade").addEventListener("change", () => {
  const grade = Number($("grade").value);
  $("practice-feedback").textContent = grade <= 4
    ? "Подсказка: начни с простого примера и решай по одному шагу."
    : "Подсказка: запиши условие и проверь решение по шагам.";
});
$("show-solution").addEventListener("click", () => {
  $("example-solution").classList.toggle("hidden");
  $("show-solution").textContent = $("example-solution").classList.contains("hidden") ? "Показать объяснение" : "Скрыть объяснение";
});
$("next-question").addEventListener("click", () => {
  const quiz = lessons[$("subject").value].quiz;
  questionIndex = (questionIndex + 1) % quiz.length;
  renderQuiz();
});
$("check-answer").addEventListener("click", () => {
  const expected = lessons[$("subject").value].answer;
  const entered = $("answer").value.trim().replace(/\s/g, "");
  if (!entered) {
    $("practice-feedback").textContent = "Введи ответ в поле выше.";
  } else if (entered === expected) {
    $("practice-feedback").textContent = "Правильно! Отличная работа.";
  } else {
    $("practice-feedback").textContent = "Пока неверно. Попробуй ещё раз и проверь вычисления.";
  }
});
renderLesson();
