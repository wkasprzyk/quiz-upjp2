const questions = [
    { q: "Co oznacza skrót FDM?", a: ["Fused Deposition Modeling", "Fast Design Method", "Filament Density Mode", "Fusion Digital Manufacturing"], correct: 0 },
    { q: "Jaki materiał jest najczęściej używany w druku 3D?", a: ["PLA", "PVC", "Aluminium", "Szkło"], correct: 0 },
    { q: "Do czego służy stół grzewczy?", a: ["Zwiększa przyczepność wydruku", "Chłodzi model", "Zmienia kolor filamentu", "Steruje silnikami"], correct: 0 },
    { q: "Jak nazywa się plik przygotowany do druku?", a: ["G-code", "PNG", "PDF", "EXE"], correct: 0 },
    { q: "Co to jest slicer?", a: ["Program do przygotowania druku", "Część drukarki", "Rodzaj filamentu", "Silnik osi Z"], correct: 0 },
    { q: "Jaką oś odpowiada za wysokość?", a: ["Z", "X", "Y", "E"], correct: 0 },
    { q: "Co to jest warstwa?", a: ["Pojedynczy poziom wydruku", "Typ filamentu", "Błąd druku", "Element elektroniki"], correct: 0 },
    { q: "Czym jest retrakcja?", a: ["Cofanie filamentu", "Podgrzewanie stołu", "Zmiana koloru", "Kalibracja osi"], correct: 0 },
    { q: "Jaką temperaturę ma zwykle PLA?", a: ["190–220°C", "100°C", "300°C", "50°C"], correct: 0 },
    { q: "Co to jest nozzle?", a: ["Dysza", "Silnik", "Czujnik", "Pasek"], correct: 0 },
    { q: "Jakie są popularne średnice filamentu?", a: ["1.75 mm i 2.85 mm", "5 mm", "0.5 mm", "10 mm"], correct: 0 },
    { q: "Co oznacza layer height?", a: ["Wysokość warstwy", "Szerokość stołu", "Prędkość druku", "Temperaturę"], correct: 0 },
    { q: "Do czego służą podpory?", a: ["Podpierają nawisy", "Chłodzą wydruk", "Wzmacniają filament", "Zmieniają kolor"], correct: 0 },
    { q: "Jakie tworzywo jest odporne na temperaturę?", a: ["ABS", "PLA", "PVA", "TPU"], correct: 0 },
    { q: "Co to jest brim?", a: ["Obramowanie wydruku", "Rodzaj filamentu", "Błąd osi", "Tryb druku"], correct: 0 },
    { q: "Jak nazywa się proces poziomowania stołu?", a: ["Leveling", "Slicing", "Homing", "Extruding"], correct: 0 },
    { q: "Co to jest infill?", a: ["Wypełnienie modelu", "Typ dyszy", "Rodzaj podpory", "Błąd druku"], correct: 0 },
    { q: "Jak nazywa się druk z żywicy?", a: ["SLA", "FDM", "CNC", "SLS"], correct: 0 },
    { q: "Czym jest hotend?", a: ["Głowica grzewcza", "Stół roboczy", "Sterownik", "Silnik"], correct: 0 },
    { q: "Co powoduje stringing?", a: ["Zbyt wysoka temperatura lub zła retrakcja", "Zimny stół", "Zła oś Z", "Brak podpór"], correct: 0 }
];

let current = 0;
let answers = Array(questions.length).fill(null);
let shuffledAnswers = [];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const progressEl = document.getElementById("progress");
const quizEl = document.getElementById("quiz");
const controlsEl = document.querySelector(".controls");
const resultEl = document.getElementById("result");
const summaryEl = document.getElementById("summary");
const scoreEl = document.getElementById("score");
const commentEl = document.getElementById("comment");

function shuffleOnce() {
    shuffledAnswers = questions.map(q =>
        q.a.map((text, i) => ({ text, i })).sort(() => Math.random() - 0.5)
    );
}

function renderQuestion() {
    progressEl.textContent = `Pytanie ${current + 1} z ${questions.length}`;
    questionEl.textContent = questions[current].q;
    answersEl.innerHTML = "";

    shuffledAnswers[current].forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt.text;
        if (answers[current] === opt.i) btn.classList.add("selected");
        btn.onclick = () => {
            answers[current] = opt.i;
            renderQuestion();
        };
        answersEl.appendChild(btn);
    });
}

function showResults() {
    quizEl.classList.add("hidden");
    controlsEl.classList.add("hidden");
    progressEl.classList.add("hidden");
    resultEl.classList.remove("hidden");

    const correctCount = answers.filter((a, i) => a === questions[i].correct).length;
    scoreEl.textContent = `Twój wynik: ${correctCount} / ${questions.length}`;

    const ratio = correctCount / questions.length;
    if (ratio < 0.4) commentEl.textContent = "Wynik słaby. Warto jeszcze poćwiczyć.";
    else if (ratio < 0.75) commentEl.textContent = "Dobry wynik, ale można jeszcze poprawić.";
    else commentEl.textContent = "Świetny wynik. Bardzo dobra znajomość tematu.";

    let html = "";
    questions.forEach((q, i) => {
        html += `<p><strong>${i + 1}. ${q.q}</strong><br>`;
        if (answers[i] === q.correct) {
            html += `<span class="correct">Twoja odpowiedź: ${q.a[q.correct]}</span>`;
        } else {
            html += `<span class="wrong">Twoja odpowiedź: ${q.a[answers[i]]}</span><br>`;
            html += `<span class="correct">Dobra odpowiedź: ${q.a[q.correct]}</span>`;
        }
        html += "</p>";
    });
    summaryEl.innerHTML = html;
}

document.getElementById("nextBtn").onclick = () => {
    if (current < questions.length - 1) current++, renderQuestion();
    else showResults();
};

document.getElementById("prevBtn").onclick = () => {
    if (current > 0) current--, renderQuestion();
};

document.getElementById("restartBtn").onclick = () => {
    current = 0;
    answers.fill(null);
    shuffleOnce();

    resultEl.classList.add("hidden");
    summaryEl.innerHTML = "";
    quizEl.classList.remove("hidden");
    controlsEl.classList.remove("hidden");
    progressEl.classList.remove("hidden");

    renderQuestion();
};

shuffleOnce();
renderQuestion();
