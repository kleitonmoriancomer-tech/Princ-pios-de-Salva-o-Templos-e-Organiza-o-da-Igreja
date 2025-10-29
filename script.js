// ====================================================================
// O array 'questions' COMPLETO com 15 perguntas sobre Salvação e Organização da Igreja.
// ====================================================================

const questions = [
    {
    question: "1. Qual é a doutrina central do Plano de Salvação de A Igreja de Jesus Cristo dos Santos dos Últimos Dias que explica a jornada da humanidade?",
    answers: [
        { text: "Apenas a Queda de Adão.", correct: false },
        { text: "A Expiação de Jesus Cristo, que torna possível a vida eterna e o progresso da humanidade.", correct: true },
        { text: "A vida pré-mortal, a vida mortal (teste), e a vida pós-mortal (reinos de glória).", correct: false },
        { text: "Apenas a justificação pela fé.", correct: false }
    ]
    },
    {
        question: "2. Qual é a principal função dos Templos na Igreja de Jesus Cristo dos Santos dos Últimos Dias?",
        answers: [
            { text: "Serem locais de reunião dominical.", correct: false },
            { text: "Serem locais onde as ordenanças de salvação são realizadas para vivos e os que deixaram a vida mortal.", correct: true },
            { text: "Servir como centro de distribuição de livros sagrados.", correct: false },
            { text: "Serem escritórios da sede da Igreja.", correct: false }
        ]
    },
    {
        question: "3. Por que o trabalho de Salvação pelos Mortos (batismo pelos mortos) é considerado uma doutrina de justiça e misericórdia?",
        answers: [
            { text: "Porque permite que o batismo seja repetido.", correct: false },
            { text: "Porque oferece a oportunidade de aceitar o evangelho e o batismo a todos que morreram sem conhecê-los.", correct: true },
            { text: "Porque só os dignos podem fazer a obra.", correct: false },
            { text: "Porque substitui o batismo em vida.", correct: false }
        ]
    },
    {
        question: "4. Qual apóstolo do Novo Testamento menciona o batismo pelos mortos (1 Coríntios 15:29)?",
        answers: [
            { text: "João.", correct: false },
            { text: "Tiago.", correct: false },
            { text: "Paulo.", correct: true },
            { text: "Pedro.", correct: false }
        ]
    },
    {
        question: "5. O que a Igreja de Jesus Cristo dos Santos dos Últimos Dias ensina sobre a necessidade de um Profeta vivo?",
        answers: [
            { text: "Que a Bíblia é suficiente, não necessitando de profetas.", correct: false },
            { text: "Que a revelação de Deus ao Seu Profeta é necessária para guiar e manter a Igreja no caminho do Senhor.", correct: true },
            { text: "Que o Profeta deve ser apenas um historiador.", correct: false },
            { text: "Que o Profeta só fala sobre assuntos seculares.", correct: false }
        ]
    },
    {
        question: "6. Como é organizada a liderança máxima da Igreja hoje, refletindo o padrão do Novo Testamento?",
        answers: [
            { text: "Por um concílio de bispos.", correct: false },
            { text: "Por um conselho de élderes.", correct: false },
            { text: "Pela Primeira Presidência (Profeta e dois Conselheiros) e pelo Quórum dos Doze Apóstolos.", correct: true },
            { text: "Por um único líder, o Presidente.", correct: false }
        ]
    },
    {
        question: "7. Qual é o propósito do Quórum dos Doze Apóstolos na organização restaurada?",
        answers: [
            { text: "Administrar as finanças da Igreja.", correct: false },
            { text: "Serem 'testemunhas especiais do nome de Cristo em todo o mundo'.", correct: true },
            { text: "Gerenciar os templos locais.", correct: false },
            { text: "Decidir sobre os nomes das capelas.", correct: false }
        ]
    },
    {
        question: "8. O que a doutrina dos Santos dos Últimos Dias ensina sobre o 'lar eterno' da alma, em contraste com o conceito de 'céu' e 'inferno' unificados?",
        answers: [
            { text: "Existe apenas um lugar para todos.", correct: false },
            { text: "Existem três 'Reinos de Glória' (Celestial, Terrestre e Telestial).", correct: true },
            { text: "Existe apenas o Céu e o Inferno de fogo.", correct: false },
            { text: "A vida eterna só é para os líderes da Igreja.", correct: false }
        ]
    },
    {
        question: "9. Qual é a principal diferença entre os que herdam o Reino Celestial e os que herdam os reinos inferiores?",
        answers: [
            { text: "A riqueza que possuíam na Terra.", correct: false },
            { text: "A prontidão para receber a plenitude do Evangelho e guardar os convênios.", correct: true },
            { text: "A força física que tinham.", correct: false },
            { text: "A quantidade de anos que viveram.", correct: false }
        ]
    },
    {
        question: "10. Qual é a importância da 'Lei do Dízimo' (o pagamento de um décimo de suas rendas) na Igreja?",
        answers: [
            { text: "Apenas para que o membro se sinta caridoso.", correct: false },
            { text: "É uma lei de Deus para provar a fé e prover os meios para a expansão global da Igreja.", correct: true },
            { text: "É um imposto do governo da Igreja.", correct: false },
            { text: "É um requisito para entrar no Reino Telestial.", correct: false }
        ]
    },
    {
        question: "11. De acordo com o evangelho restaurado, qual é o papel da 'justificação' e da 'santificação'?",
        answers: [
            { text: "A santificação é o perdão; a justificação é a perfeição.", correct: false },
            { text: "A justificação é o perdão do pecado pela Expiação; a santificação é o processo de se tornar santo e semelhante a Deus.", correct: true },
            { text: "Ambos são sinônimos de batismo.", correct: false },
            { text: "Ambos só ocorrem após a morte.", correct: false }
        ]
    },
    {
        question: "12. O que o Livro de Mórmon ensina sobre o batismo de crianças pequenas (Morôni 8)?",
        answers: [
            { text: "É necessário para a salvação.", correct: false },
            { text: "É uma abominação, pois as crianças não têm necessidade de arrependimento.", correct: true },
            { text: "É um ato opcional.", correct: false },
            { text: "É um ato necessário para a entrada na Igreja.", correct: false }
        ]
    },
    {
        question: "13. O que são as 'chaves do Sacerdócio'?",
        answers: [
            { text: "As palavras-chave usadas nas orações.", correct: false },
            { text: "A autoridade para dirigir, controlar e governar o uso do Sacerdócio de Deus em uma jurisdição específica.", correct: true },
            { text: "Os códigos de acesso dos templos.", correct: false },
            { text: "A única maneira de ser perdoado dos pecados.", correct: false }
        ]
    },
    {
        question: "14. De acordo com a doutrina, por que a família é central para o Plano de Salvação?",
        answers: [
            { text: "Porque é onde se aprende a obedecer.", correct: false },
            { text: "Porque a família é a unidade central da sociedade e pode ser eterna (selamento do templo).", correct: true },
            { text: "Porque as crianças precisam ser ensinadas.", correct: false },
            { text: "Porque Deus é Pai e Mãe.", correct: false }
        ]
    },
    {
        question: "15. Qual é o princípio sobre a 'Lei de Saúde' (Palavra de Sabedoria) ensinado aos Santos dos Últimos Dias?",
        answers: [
            { text: "É uma lei da dieta do Velho Testamento.", correct: false },
            { text: "É um princípio de revelação para o bem-estar físico e espiritual, com promessas de bênçãos.", correct: true },
            { text: "É uma lei obrigatória para todos, sem exceção.", correct: false },
            { text: "É apenas uma recomendação social.", correct: false }
        ]
    }
];
// ====================================================================
// 2. REFERÊNCIAS HTML E VARIÁVEIS DE ESTADO
// ====================================================================

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz");
const resultScreen = document.getElementById("result-screen");
const scoreDisplay = document.getElementById("score-display");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

// Variáveis de Áudio (removidas por padrao, mas podem ser adicionadas depois)
const bgMusic = document.getElementById("background-music");
const soundCorrect = document.getElementById("sound-correct");
const soundWrong = document.getElementById("sound-wrong");


// ====================================================================
// 3. FUNÇÕES DE ÁUDIO (Mantidas para referência futura)
// ====================================================================

function playBackgroundMusic() {
    if (bgMusic) {
        bgMusic.volume = 0.3; 
        bgMusic.play().catch(error => {
            console.log("Música de fundo não pôde iniciar automaticamente:", error);
        });
    }
}

function playSoundEffect(audioElement) {
    if (audioElement) {
        audioElement.currentTime = 0; 
        audioElement.volume = 1.0;
        audioElement.play();
    }
}


// ====================================================================
// 4. FUNÇÕES PRINCIPAIS DO QUIZ
// ====================================================================

function startQuiz() {
    // IMPORTANTE: Ajuste o total de perguntas aqui se for diferente de 20
    const totalQuestions = questions.length; 
    
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.classList.remove("hide");
    resultScreen.classList.add("hide");
    nextButton.classList.add("hide");
    
    showQuestion();
    // playBackgroundMusic(); // Descomente para ativar a música
}

function showQuestion() {
    // 1. Limpa o estado anterior
    resetState(); 

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    const totalQuestions = questions.length;
    
    // 2. Exibe a pergunta (e a contagem correta)
    // NOTE a correção na exibição da pergunta e contagem!
    questionElement.innerHTML = `Pergunta ${questionNo}/${totalQuestions}: ${currentQuestion.question}`;

    // 3. Cria os botões de resposta
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        
        // Armazena se a resposta é correta no dataset
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    // Esconde o botão "Próxima Pergunta"
    nextButton.classList.add("hide");
    
    // Remove todos os botões de resposta anteriores
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    // 1. Aplica o estilo (Acerto/Erro) e toca o som
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
        // playSoundEffect(soundCorrect); // Descomente para ativar o som
    } else {
        selectedBtn.classList.add("wrong");
        // playSoundEffect(soundWrong); // Descomente para ativar o som
    }
    
    // 2. Desabilita todos os botões após a escolha
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct"); // Mostra qual era a resposta correta
        }
        button.disabled = true;
    });

    // 3. Mostra o botão "Próxima Pergunta"
    nextButton.classList.remove("hide");
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    // Esconde a tela do quiz e mostra a tela de resultado
    quizContainer.classList.add("hide");
    resultScreen.classList.remove("hide");
    
    // Exibe a pontuação final
    scoreDisplay.innerHTML = `${score} de ${questions.length}`;
}


// ====================================================================
// 5. EVENT LISTENERS (LIGANDO OS BOTÕES)
// ====================================================================

nextButton.addEventListener("click", () => {
    handleNextButton();
});

restartButton.addEventListener("click", () => {
    startQuiz(); // Chama a função para reiniciar o quiz
});


// ====================================================================
// 6. INICIA O QUIZ
// ====================================================================

startQuiz();