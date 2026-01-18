var quizData = [
    { question: "Qu'est-ce que HTML ?", options: ["Un langage de programmation","Un langage de balisage pour structurer le contenu web","Un framework JavaScript","Un système de gestion de base de données"], correct: 1 },
    { question: "Quelle propriété CSS permet de changer la couleur du texte ?", options: ["text-color","font-color","color","text-style"], correct: 2 },
    { question: "Quelle méthode JavaScript permet d'ajouter un élément à la fin d'un tableau ?", options: ["push()","add()","append()","insert()"], correct: 0 },
    { question: "Qu'est-ce qu'une base de données relationnelle ?", options: ["Une base qui stocke les données dans des fichiers texte","Une base qui organise les données en tables liées entre elles","Une base qui fonctionne uniquement en ligne","Une base qui ne stocke que des images"], correct: 1 },
    { question: "Quel protocole est utilisé pour transférer des pages web ?", options: ["FTP","HTTP","SMTP","TCP"], correct: 1 },
    { question: "Que signifie SQL ?", options: ["Structured Query Language","Simple Query Language","Strong Query List","Server Query Link"], correct: 0 },
    { question: "Quel attribut HTML permet d'ajouter un lien cliquable ?", options: ["<link>","<a>","<href>","<url>"], correct: 1 },
    { question: "Quelle balise HTML est utilisée pour inclure du JavaScript ?", options: ["<script>","<js>","<code>","<source>"], correct: 0 },
    { question: "Quelle propriété CSS change l'espacement intérieur d'un élément ?", options: ["margin","padding","gap","border"], correct: 1 },
    { question: "Quelle méthode permet de récupérer un élément par son identifiant en JavaScript ?", options: ["document.querySelectorAll()","document.getElementById()","document.find()","document.getElementsByClassName()"], correct: 1 }
];

var currentQuestion = 0;
var userAnswers = [];

showQuestion();
bindButtons();

function showQuestion() {
    var q = quizData[currentQuestion];
    var qNum = document.getElementById('question-number');
    var qText = document.getElementById('question-text');
    var opts = document.getElementById('options-container');
    var currentQuestionEl = document.getElementById('current-question');
    var totalQuestionsEl = document.getElementById('total-questions');
    var feedbackMsg = document.getElementById('feedback-message');

    qNum.innerText = 'Question ' + (currentQuestion + 1) + ' sur ' + quizData.length;
    currentQuestionEl.innerText = (currentQuestion + 1);
    totalQuestionsEl.innerText = quizData.length;

    qText.innerText = q.question;

    opts.innerHTML = '';

    for (var i = 0; i < q.options.length; i++) {
        var d = document.createElement('div');
        d.className = 'option';
        d.innerText = q.options[i];
        
        if (userAnswers[currentQuestion] === i) {
            d.className += ' selected';
        }
        
        d.onclick = (function(index) {
            return function() { chooseOption(index); };
        })(i);
        opts.appendChild(d);
    }

    updateButtons();
}

function chooseOption(idx) {
    userAnswers[currentQuestion] = idx;

    var optionDivs = document.getElementsByClassName('option');
    for (var j = 0; j < optionDivs.length; j++) {
        optionDivs[j].classList.remove('selected');
    }
    optionDivs[idx].className += ' selected';

    updateButtons();
}

function bindButtons() {
    document.getElementById('next-btn').onclick = function() {
            currentQuestion = currentQuestion + 1;
            showQuestion();
    };
    document.getElementById('prev-btn').onclick = function() {
            currentQuestion = currentQuestion - 1;
            showQuestion();
    };
    document.getElementById('submit-btn').onclick = function() { submitQuiz(); };
    document.getElementById('restart-btn').onclick = function() { restartQuiz(); };
}

function updateButtons() {
    var prev = document.getElementById('prev-btn');
    var next = document.getElementById('next-btn');
    var submit = document.getElementById('submit-btn');
    var answered = (userAnswers[currentQuestion] !== undefined);

    if (currentQuestion === 0) {
        prev.style.display = 'none';
    } else {
        prev.style.display = 'inline-block';
    }

    if (currentQuestion === quizData.length - 1) {
        next.style.display = 'none';
        if (answered) {
            submit.style.display = 'inline-block';
            submit.disabled = false;
        } else {
            submit.style.display = 'none';
        }
    } else {
        next.style.display = 'inline-block';
        next.disabled = answered ? false : true;
        submit.style.display = 'none';
    }
}

function submitQuiz() {
    var score = 0;
    for (var i = 0; i < quizData.length; i++) {
        if (userAnswers[i] === quizData[i].correct) {
            score++;
        }
    }

    document.getElementById('quiz-content').className += ' hidden';
    document.getElementById('results-container').className = document.getElementById('results-container').className.replace('hidden','');
    document.getElementById('final-score').innerText = score + '/' + quizData.length;
    var percent = (score / quizData.length) * 100;
    var msg = '';
    if (percent === 100) msg = 'Excellent ! Vous avez obtenu un score parfait !';
    else if (percent >= 80) msg = 'Très bien ! Vous avez de bonnes connaissances !';
    else if (percent >= 60) msg = 'Bien ! Continuez à apprendre !';
    else msg = 'Pas mal ! N\'hésitez pas à réviser et réessayer !';
    document.getElementById('score-message').innerText = msg;

    var listContainer = document.getElementById('correct-answers-list');

    listContainer.innerHTML = '<h3>Résultats détaillés</h3>';
    var ul = document.createElement('ul');
    ul.style.listStyle = 'none';
    ul.style.padding = '0';
    ul.style.marginTop = '1rem';
    
    for (var i = 0; i < quizData.length; i++) {
        var li = document.createElement('li');
        li.style.padding = '0.75rem';
        li.style.marginBottom = '0.5rem';
        li.style.borderRadius = '5px';
        li.style.backgroundColor = '#f8f9fa';
        
        var correctIndex = quizData[i].correct;
        var userAnswer = userAnswers[i];
        var isCorrect = userAnswer === correctIndex;
        
        var questionText = '<strong>' + (i+1) + '. ' + quizData[i].question + '</strong><br>';
        var userAnswerText = 'Votre réponse: ' + (quizData[i].options[userAnswer]);
        var correctAnswerText = 'Réponse correcte: ' + quizData[i].options[correctIndex];
        
        if (isCorrect) {
            li.style.backgroundColor = '#d4edda';
            li.style.borderLeft = '4px solid #27ae60';
            li.innerHTML = questionText + '<span style="color: #27ae60;">✓ ' + userAnswerText + '</span><br>' + correctAnswerText;
        } else {
            li.style.backgroundColor = '#f8d7da';
            li.style.borderLeft = '4px solid #e74c3c';
            li.innerHTML = questionText + '<span style="color: #e74c3c;">✗ ' + userAnswerText + '</span><br><span style="color: #27ae60;">' + correctAnswerText + '</span>';
        }
        
        ul.appendChild(li);
    }
    listContainer.appendChild(ul);
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    var qc = document.getElementById('quiz-content');
    if (qc) qc.className = qc.className.replace(' hidden','');
    var rc = document.getElementById('results-container');
    if (rc) rc.className = rc.className + ' hidden';
    showQuestion();
}
