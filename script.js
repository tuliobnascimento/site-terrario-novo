// --- 1. DASHBOARD HÍDRICO (Renderização Dinâmica) ---
const biomasHidricos = [
    { nome: "Amazônia", img: "💧", importancia: "Maior bacia hidrográfica do mundo.", curiosidade: "Rios voadores regulam o clima do continente." },
    { nome: "Mata Atlântica", img: "🌧️", importancia: "Abastece 70% da população brasileira.", curiosidade: "Altamente ameaçada, restam apenas 12% originais." },
    { nome: "Pampas", img: "🌾", importancia: "Aquífero Guarani subterrâneo.", curiosidade: "Gramíneas agem como esponjas de retenção." },
    { nome: "Cerrado", img: "☀️", importancia: "Berço das águas do Brasil.", curiosidade: "Raízes profundas alimentam bacias importantes." },
    { nome: "Pantanal", img: "🐊", importancia: "Maior planície alagável.", curiosidade: "Ciclo de cheias e secas dita o ritmo da vida." }
];

const dashboardContainer = document.getElementById('dashboard-hidrico');
biomasHidricos.forEach(bioma => {
    dashboardContainer.innerHTML += `
        <div class="card" style="border-left-color: var(--secondary-color);">
            <div style="font-size: 2rem;">${bioma.img}</div>
            <h4 style="color: var(--secondary-color);">${bioma.nome}</h4>
            <p><strong>Papel:</strong> ${bioma.importancia}</p>
            <p><small><em>Curiosidade: ${bioma.curiosidade}</em></small></p>
        </div>
    `;
});


// --- 2. PERFIL DE VEGETAÇÃO INTERATIVO ---
const layerData = {
    herbaceo: "<strong>Estrato Herbáceo:</strong> Composto por capins, gramíneas e pequenas flores. Crescem junto ao solo e absorvem pouca luz solar em florestas densas.",
    arbustivo: "<strong>Estrato Arbustivo:</strong> Formado por arbustos nativos, samambaias de grande porte e bromélias terrestres. Altura intermediária.",
    arboreo: "<strong>Estrato Arbóreo:</strong> Árvores de médio e grande porte, como Ipês e Embaúbas. Formam a estrutura principal e troncos robustos.",
    dossel: "<strong>Dossel:</strong> O teto da floresta. Grandes árvores emergentes como os Jequitibás. Recebem a maior parte da luz solar e abrigam inúmeras epífitas e fauna."
};

function showLayerInfo(layerCode) {
    document.getElementById('layer-info').innerHTML = layerData[layerCode];
}


// --- 3. FILTRO POR ESTADO (MUITO IMPORTANTE) ---
const statesData = {
    BA: {
        nome: "Bahia",
        biomas: "Mata Atlântica, Cerrado, Caatinga, Ecossistemas Costeiros",
        vegetacao: "Mangues, Restingas, Árvores de raízes profundas (Caatinga), Floresta Densa.",
        fauna: "Tartarugas marinhas, Onça-pintada, Arara-azul-de-lear.",
        problemas: "Desmatamento do Cerrado (agronegócio) e especulação imobiliária no litoral."
    },
    PE: {
        nome: "Pernambuco",
        biomas: "Mata Atlântica, Caatinga, Manguezais, Ecossistemas Costeiros",
        vegetacao: "Xerófitas na Caatinga, ricos Manguezais no litoral.",
        fauna: "Caranguejo-uçá, Sagui-do-nordeste, Tatu-bola.",
        problemas: "Desertificação no sertão e poluição urbana nos estuários."
    },
    MG: {
        nome: "Minas Gerais",
        biomas: "Cerrado, Mata Atlântica, Campos Rupestres",
        vegetacao: "Árvores tortuosas, gramíneas endêmicas de altitude.",
        fauna: "Lobo-guará, Tamanduá-bandeira, Sapo-cururu.",
        problemas: "Rompimento de barragens e mineração extensiva."
    },
    PA: {
        nome: "Pará",
        biomas: "Amazônia, Manguezais, Florestas de Várzea",
        vegetacao: "Árvores gigantes como a Castanheira, Vitória-régia.",
        fauna: "Boto-cor-de-rosa, Peixe-boi, Harpia.",
        problemas: "Garimpo ilegal (contaminação por mercúrio) e avanço madeireiro."
    },
    MT: {
        nome: "Mato Grosso",
        biomas: "Amazônia, Cerrado, Pantanal",
        vegetacao: "Transição entre savana seca, planície alagada e floresta úmida.",
        fauna: "Tuiuiú, Jacaré-do-pantanal, Sucuri.",
        problemas: "Queimadas severas e expansão da fronteira agrícola."
    },
    RS: {
        nome: "Rio Grande do Sul",
        biomas: "Pampas, Mata Atlântica",
        vegetacao: "Campos limpos (gramíneas) e Matas de Araucária.",
        fauna: "Gato-dos-pampas, João-de-barro, Quero-quero.",
        problemas: "Arenização dos solos e monoculturas."
    }
};

document.getElementById('state-select').addEventListener('change', function() {
    const code = this.value;
    const resultDiv = document.getElementById('state-result');
    
    if(!code) {
        resultDiv.classList.add('hidden');
        return;
    }

    const data = statesData[code];
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
        <h3 style="color: var(--secondary-color); margin-bottom: 15px;">Ecossistema: ${data.nome}</h3>
        <p><strong>Biomas Presentes:</strong> ${data.biomas}</p>
        <p><strong>Vegetação Predominante:</strong> ${data.vegetacao}</p>
        <p><strong>Fauna Típica:</strong> ${data.fauna}</p>
        <hr style="margin: 15px 0; border: 0; border-top: 1px solid #eee;">
        <p><strong style="color: var(--danger);">Desafios Ambientais:</strong> ${data.problemas}</p>
    `;
});


// --- 4. LÓGICA DO QUIZ AMBIENTAL ---
const questions = [
    { q: "Qual grupo botânico inaugurou as sementes na evolução das plantas?", options: ["Briófitas", "Gimnospermas", "Pteridófitas", "Angiospermas"], answer: 1 },
    { q: "Qual bioma é conhecido como o 'Berço das Águas' no Brasil?", options: ["Amazônia", "Mata Atlântica", "Cerrado", "Caatinga"], answer: 2 },
    { q: "O processo onde toxinas se acumulam ao longo da cadeia alimentar é:", options: ["Biomagnificação", "Eutrofização", "Fotossíntese", "Assoreamento"], answer: 0 },
    { q: "Charles Darwin é reconhecido por:", options: ["Leis da Genética", "Descoberta da Célula", "Teoria da Evolução por Seleção Natural", "Classificação das Espécies"], answer: 2 },
    { q: "A Mata Atlântica e o Pantanal estão presentes, simultaneamente, em qual dos estados abaixo?", options: ["Bahia", "Mato Grosso", "Nenhum estado abriga ambos", "Minas Gerais"], answer: 2 },
    { q: "Qual o principal impacto ambiental do garimpo em rios amazônicos?", options: ["Aumento da oxigenação", "Contaminação por mercúrio", "Redução da temperatura da água", "Proliferação de algas"], answer: 1 },
    { q: "Musgos e hepáticas pertencem a qual grupo?", options: ["Briófitas", "Angiospermas", "Gimnospermas", "Algas"], answer: 0 },
    { q: "A reprodução independente da água para fecundação ocorreu primeiro em:", options: ["Briófitas", "Pteridófitas", "Gimnospermas", "Líquens"], answer: 2 },
    { q: "O estrato da floresta formado pelas copas das árvores mais altas é chamado de:", options: ["Herbáceo", "Sub-bosque", "Dossel", "Arbustivo"], answer: 2 },
    { q: "O Pau-brasil e o Ipê-amarelo são espécies típicas do bioma:", options: ["Caatinga", "Mata Atlântica", "Pampas", "Pantanal"], answer: 1 }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("quiz-question");
const optionsEl = document.getElementById("quiz-options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("quiz-result");

function loadQuestion() {
    nextBtn.classList.add("hidden");
    const q = questions[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${q.q}`;
    optionsEl.innerHTML = "";
    
    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.classList.add("option-btn");
        btn.onclick = () => selectOption(index, btn);
        optionsEl.appendChild(btn);
    });
}

function selectOption(selectedIndex, btn) {
    // Desabilitar todas as opções após clique
    const allBtns = optionsEl.querySelectorAll(".option-btn");
    allBtns.forEach(b => b.style.pointerEvents = "none");

    const correctIndex = questions[currentQuestion].answer;
    
    if(selectedIndex === correctIndex) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
        allBtns[correctIndex].classList.add("correct");
    }
    
    nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if(currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    questionEl.classList.add("hidden");
    optionsEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    resultEl.classList.remove("hidden");
    
    let msg = score >= 7 ? "Excelente! Você tem uma ótima base científica." : "Continue estudando! A conscientização começa pelo aprendizado.";
    
    resultEl.innerHTML = `
        <h3 style="color: var(--primary-color);">Você acertou ${score} de ${questions.length} questões!</h3>
        <p style="margin-top: 10px;">${msg}</p>
        <button class="btn" style="margin-top:20px" onclick="location.reload()">Refazer Quiz</button>
    `;
}

// Iniciar o quiz
loadQuestion();