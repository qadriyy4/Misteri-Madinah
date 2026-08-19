/* =====================================================
   MISTERI KEPIMPINAN RASULULLAH SAW
   ===================================================== */

let clueIndex = 0;
let questionIndex = 0;
let score = 0;
let answered = false;
let flowers = 0;


/* ================= CLUES ================= */

const clues = [

    {
        icon: "🕌",
        category: "IBADAH",
        title: "BUKTI 1: IBADAH",

        description:
            "Asas dakwah Rasulullah SAW ialah menyeru manusia supaya menyembah Allah SWT Yang Esa. Baginda menjadi imam pada setiap solat fardu kecuali ketika baginda sakit.",

        learning:
            "Rasulullah SAW menjadikan masjid sebagai syiar Islam, tempat masyarakat beribadah, menuntut ilmu dan menyelesaikan masalah."
    },

    {
        icon: "🤝",
        category: "KEMASYARAKATAN",
        title: "BUKTI 2: UKHWAH TERAS KESATUAN UMAT",

        description:
            "Rasulullah SAW mempersaudarakan kaum Muhajirin dan Ansar dalam ikatan Islam. Setiap orang Ansar mengambil seorang Muhajirin sebagai saudaranya serta berjanji untuk membantunya.",

        learning:
            "Orang Ansar memberikan bantuan seperti tempat tinggal dan harta. Rasulullah SAW juga mengadakan perjanjian untuk menjaga keselamatan dan keamanan Madinah."
    },

    {
        icon: "📜",
        category: "POLITIK",
        title: "BUKTI 3: MEMACU KESTABILAN NEGARA",

        description:
            "Rasulullah SAW menggubal Piagam Madinah sebagai perlembagaan negara Madinah secara bertulis. Piagam ini dibina atas dasar tanggungjawab dan keadilan.",

        learning:
            "Rasulullah SAW mengamalkan konsep syura dengan berbincang bersama para sahabat serta mengadakan perundingan dengan kabilah Arab di sekitar Madinah."
    },

    {
        icon: "🛡️",
        category: "KETENTERAAN",
        title: "BUKTI 4: MEMPERTAHANKAN NYAWA",

        description:
            "Rasulullah SAW mengutamakan pendamaian berbanding peperangan. Baginda memperkuat umat Islam dengan ilmu serta kemahiran ketenteraan.",

        learning:
            "Rasulullah SAW mengamalkan peperangan yang beretika seperti tidak membunuh orang awam dan tidak merosakkan tanaman."
    }

];


/* ================= QUESTIONS ================= */

const questions = [

    {
        question:
            "Apakah empat aspek utama kehebatan kepimpinan Rasulullah SAW di Madinah?",

        answers: [
            "Ibadah, Kemasyarakatan, Politik dan Ketenteraan",
            "Ekonomi, Sukan, Kesihatan dan Teknologi",
            "Pendidikan, Pertanian, Perdagangan dan Kesihatan",
            "Politik, Ekonomi, Sains dan Sukan"
        ],

        correct: 0
    },

    {
        question:
            "Siapakah yang dipersaudarakan oleh Rasulullah SAW?",

        answers: [
            "Quraish dan Rom",
            "Muhajirin dan Ansar",
            "Yahudi dan Rom",
            "Ansar dan Quraish"
        ],

        correct: 1
    },

    {
        question:
            "Apakah nama perlembagaan bertulis negara Madinah?",

        answers: [
            "Piagam Mekah",
            "Piagam Arab",
            "Piagam Madinah",
            "Piagam Uhud"
        ],

        correct: 2
    },

    {
        question:
            "Apakah konsep pemerintahan yang diamalkan Rasulullah SAW dengan berbincang bersama para sahabat?",

        answers: [
            "Syura",
            "Hijrah",
            "Jihad",
            "Ijtihad"
        ],

        correct: 0
    },

    {
        question:
            "Antara berikut, yang manakah merupakan etika peperangan Rasulullah SAW?",

        answers: [
            "Merosakkan tanaman musuh",
            "Membunuh orang awam",
            "Mengutamakan peperangan",
            "Tidak membunuh orang awam dan tidak merosakkan tanaman"
        ],

        correct: 3
    }

];


/* =====================================================
   START GAME
   ===================================================== */

function startGame() {

    clueIndex = 0;
    questionIndex = 0;
    score = 0;
    flowers = 0;

    updateScore();

    showScreen("investigationScreen");

    showClue();
}


/* =====================================================
   SHOW CLUE
   ===================================================== */

function showClue() {

    const clue = clues[clueIndex];

    document.getElementById("clueIcon").textContent =
        clue.icon;

    document.getElementById("categoryLabel").textContent =
        clue.category;

    document.getElementById("clueTitle").textContent =
        clue.title;

    document.getElementById("clueDescription").textContent =
        clue.description;

    document.getElementById("learningText").textContent =
        clue.learning;

    document.getElementById("progressText").textContent =
        `Bukti ${clueIndex + 1} daripada ${clues.length}`;

    document.getElementById("progressBar").style.width =
        `${((clueIndex + 1) / clues.length) * 100}%`;

    if (clueIndex === clues.length - 1) {

        document.getElementById("nextClueButton").textContent =
            "PERGI KE SITUASI UHUD →";

    } else {

        document.getElementById("nextClueButton").textContent =
            "BUKTI SETERUSNYA →";

    }
}


/* =====================================================
   NEXT CLUE
   ===================================================== */

function nextClue() {

    clueIndex++;

    if (clueIndex >= clues.length) {

        showScreen("uhudScreen");

    } else {

        showClue();

    }
}


/* =====================================================
   UHUD
   ===================================================== */

function answerUhud(correct) {

    const feedback =
        document.getElementById("uhudFeedback");

    const buttons =
        document.querySelectorAll(".answer-list button");


    buttons.forEach(button => {
        button.disabled = true;
    });


    if (correct) {

        feedback.textContent =
            "✅ Betul! Rasulullah SAW menyusun strategi dan menghadapi situasi genting dengan tenang.";

        feedback.style.color =
            "#8bc486";

    } else {

        feedback.textContent =
            "❌ Kurang tepat. Rasulullah SAW tidak panik ketika menghadapi situasi genting.";

        feedback.style.color =
            "#d47a7a";
    }


    document.getElementById("uhudNext")
        .classList.remove("hidden");
}


/* =====================================================
   START QUIZ
   ===================================================== */

function startQuiz() {

    questionIndex = 0;
    score = 0;

    updateScore();

    showScreen("quizScreen");

    showQuestion();
}


/* =====================================================
   SHOW QUESTION
   ===================================================== */

function showQuestion() {

    answered = false;

    const question =
        questions[questionIndex];


    document.getElementById("questionNumber")
        .textContent =
        questionIndex + 1;


    document.getElementById("questionText")
        .textContent =
        question.question;


    document.getElementById("quizFeedback")
        .textContent = "";


    document.getElementById("nextQuestion")
        .classList.add("hidden");


    const container =
        document.getElementById("quizAnswers");


    container.innerHTML = "";


    question.answers.forEach(
        (answer, index) => {

            const button =
                document.createElement("button");

            button.className =
                "quiz-answer";

            button.textContent =
                `${String.fromCharCode(65 + index)}. ${answer}`;


            button.onclick = function() {

                checkAnswer(
                    index,
                    button
                );

            };


            container.appendChild(button);

        }
    );
}


/* =====================================================
   CHECK ANSWER
   ===================================================== */

function checkAnswer(
    selected,
    button
) {

    if (answered) {
        return;
    }

    answered = true;


    const question =
        questions[questionIndex];


    const buttons =
        document.querySelectorAll(
            ".quiz-answer"
        );


    buttons.forEach(
        btn => btn.disabled = true
    );


    if (selected === question.correct) {

        score += 2;

        button.classList.add("correct");

        document.getElementById(
            "quizFeedback"
        ).textContent =
            "✅ Jawapan betul! +2 markah";

        document.getElementById(
            "quizFeedback"
        ).style.color =
            "#8bc486";

    } else {

        button.classList.add("wrong");

        buttons[
            question.correct
        ].classList.add("correct");

        document.getElementById(
            "quizFeedback"
        ).textContent =
            "❌ Kurang tepat. Jawapan yang betul telah ditunjukkan.";

        document.getElementById(
            "quizFeedback"
        ).style.color =
            "#d47a7a";
    }


    updateScore();


    document.getElementById(
        "nextQuestion"
    ).classList.remove(
        "hidden"
    );
}


/* =====================================================
   NEXT QUESTION

   IMPORTANT:
   After question 5, go to MINI GAME.
   ===================================================== */

function nextQuestion() {

    questionIndex++;


    if (questionIndex >= questions.length) {

        startMiniGame();

        return;
    }


    showQuestion();
}


/* =====================================================
   MINI GAME
   ===================================================== */

function startMiniGame() {

    flowers = 0;

    document.getElementById(
        "flowerScore"
    ).textContent = "0";


    document.getElementById(
        "flowerMessage"
    ).textContent =
        "Cari bunga dan klik! 🌷";


    document.getElementById(
        "resultsButton"
    ).classList.add(
        "hidden"
    );


    document.getElementById(
        "flowerButton"
    ).style.display =
        "block";


    showScreen("miniGameScreen");


    moveFlower();
}


/* =====================================================
   COLLECT FLOWER
   ===================================================== */

function collectFlower() {

    flowers++;


    document.getElementById(
        "flowerScore"
    ).textContent =
        flowers;


    if (flowers >= 5) {

        document.getElementById(
            "flowerMessage"
        ).textContent =
            "🌸 Semua bunga berjaya dikumpulkan! Tahniah!";


        document.getElementById(
            "flowerButton"
        ).style.display =
            "none";


        document.getElementById(
            "resultsButton"
        ).classList.remove(
            "hidden"
        );


        return;
    }


    moveFlower();
}


/* =====================================================
   MOVE FLOWER
   ===================================================== */

function moveFlower() {

    const area =
        document.getElementById(
            "flowerArea"
        );


    const flower =
        document.getElementById(
            "flowerButton"
        );


    const maxX =
        area.clientWidth - 65;


    const maxY =
        area.clientHeight - 65;


    const x =
        Math.random() *
        Math.max(maxX, 0);


    const y =
        Math.random() *
        Math.max(maxY, 0);


    flower.style.left =
        `${x}px`;


    flower.style.top =
        `${y}px`;
}


/* =====================================================
   RESULTS
   ===================================================== */

function showResults() {

    document.getElementById(
        "finalScore"
    ).textContent =
        score;


    const title =
        document.getElementById(
            "resultTitle"
        );


    const message =
        document.getElementById(
            "resultMessage"
        );


    if (score >= 8) {

        title.textContent =
            "SIASATAN CEMERLANG! 🏆";

        message.textContent =
            "Tahniah! Anda berjaya memahami kehebatan kepimpinan Rasulullah SAW di Madinah.";

    } else if (score >= 6) {

        title.textContent =
            "SIASATAN BERJAYA! 🔎";

        message.textContent =
            "Bagus! Anda telah memahami kebanyakan isi penting.";

    } else {

        title.textContent =
            "TERUSKAN USAHA! 📚";

        message.textContent =
            "Cuba lagi dan ulang kaji bukti-bukti yang diberikan.";

    }


    showScreen("resultScreen");
}


/* =====================================================
   RESTART
   ===================================================== */

function restartGame() {

    clueIndex = 0;
    questionIndex = 0;
    score = 0;
    flowers = 0;


    document.getElementById(
        "uhudFeedback"
    ).textContent = "";


    document.getElementById(
        "uhudNext"
    ).classList.add(
        "hidden"
    );


    document.getElementById(
        "flowerButton"
    ).style.display =
        "block";


    document.getElementById(
        "resultsButton"
    ).classList.add(
        "hidden"
    );


    updateScore();


    showScreen(
        "startScreen"
    );
}


/* =====================================================
   SCORE
   ===================================================== */

function updateScore() {

    document.getElementById(
        "score"
    ).textContent =
        score;
}


/* =====================================================
   SCREEN SWITCHER
   ===================================================== */

function showScreen(id) {

    document.querySelectorAll(
        ".screen"
    ).forEach(
        screen => {

            screen.classList.remove(
                "active"
            );

        }
    );


    const screen =
        document.getElementById(id);


    if (screen) {

        screen.classList.add(
            "active"
        );

    } else {

        console.error(
            "Screen does not exist:",
            id
        );

    }
}
