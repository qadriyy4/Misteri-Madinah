let currentClue = 0;
let score = 0;
let currentQuestion = 0;
let questionAnswered = false;

let flowerScore = 0;
let flowerTime = 20;
let flowerTimer;


/* =====================================================
   CLUES
===================================================== */

const clues = [

    {
        icon: "🕌",
        category: "IBADAH",
        title: "BUKTI 1: IBADAH",

        description:
            "Asas dakwah Rasulullah SAW ialah menyeru manusia supaya menyembah Allah SWT Yang Esa. Baginda menjadi imam pada setiap solat fardu kecuali ketika baginda sakit.",

        learning:
            "Rasulullah SAW menjadikan masjid sebagai syiar Islam, tempat tumpuan masyarakat untuk beribadah, menuntut ilmu dan menyelesaikan masalah. Baginda juga istiqamah menunaikan solat sunat dan qiamulail sebagai tanda syukur kepada Allah SWT."
    },

    {
        icon: "🤝",
        category: "KEMASYARAKATAN",
        title: "BUKTI 2: UKHWAH TERAS KESATUAN UMAT",

        description:
            "Rasulullah SAW mempersaudarakan kaum Muhajirin dan Ansar dalam ikatan Islam. Setiap orang Ansar mengambil seorang Muhajirin sebagai saudaranya serta berjanji untuk membantunya.",

        learning:
            "Orang Ansar memberikan bantuan seperti tempat tinggal dan harta. Rasulullah SAW juga mengadakan perjanjian dengan kaum Yahudi dan musyrikin Madinah untuk menjaga keselamatan dan keamanan Madinah."
    },

    {
        icon: "📜",
        category: "POLITIK",
        title: "BUKTI 3: MEMACU KESTABILAN NEGARA",

        description:
            "Rasulullah SAW menggubal Piagam Madinah sebagai perlembagaan negara Madinah secara bertulis. Piagam ini dibina atas dasar tanggungjawab dan keadilan.",

        learning:
            "Rasulullah SAW mengamalkan konsep syura dengan berbincang bersama para sahabat. Baginda juga mengadakan perundingan dan perjanjian persahabatan dengan kabilah Arab di sekitar Madinah."
    },

    {
        icon: "🛡️",
        category: "KETENTERAAN",
        title: "BUKTI 4: MEMPERTAHANKAN NYAWA",

        description:
            "Rasulullah SAW mengutamakan pendamaian berbanding peperangan. Baginda menubuhkan pasukan peronda dan memperkuat umat Islam dengan ilmu serta kemahiran ketenteraan.",

        learning:
            "Rasulullah SAW mengamalkan peperangan yang beretika seperti tidak membunuh orang awam dan tidak merosakkan tanaman. Baginda juga mempelbagaikan strategi peperangan dan tidak panik ketika menghadapi situasi genting."
    }

];


/* =====================================================
   QUESTIONS
===================================================== */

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

    currentClue = 0;

    score = 0;

    currentQuestion = 0;

    showScreen("investigationScreen");

    displayClue();

}


/* =====================================================
   DISPLAY CLUE
===================================================== */

function displayClue() {

    const clue = clues[currentClue];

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
        `Bukti ${currentClue + 1} daripada ${clues.length}`;


    const progress =
        ((currentClue + 1) / clues.length) * 100;


    document.getElementById("progressBar").style.width =
        progress + "%";


    document.getElementById("score").textContent =
        score;


    if (currentClue === clues.length - 1) {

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

    currentClue++;

    if (currentClue >= clues.length) {

        showScreen("uhudScreen");

    } else {

        displayClue();

    }

}


/* =====================================================
   UHUD
===================================================== */

function uhudAnswer(answer) {

    const feedback =
        document.getElementById("uhudFeedback");

    const buttons =
        document.querySelectorAll(".answers button");


    if (answer === "correct") {

        feedback.textContent =
            "✅ Betul! Rasulullah SAW menyusun strategi baharu dan membuat pertahanan di kawasan tinggi di Bukit Uhud.";

        feedback.style.color =
            "#6d9b6d";

    } else {

        feedback.textContent =
            "❌ Kurang tepat. Rasulullah SAW tidak panik ketika berada dalam situasi genting.";

        feedback.style.color =
            "#b66d6d";

    }


    buttons.forEach(button => {

        button.disabled = true;

        button.style.opacity = "0.6";

    });


    document.getElementById("uhudContinue")
        .classList.remove("hidden");

}


/* =====================================================
   QUIZ
===================================================== */

function startQuiz() {

    currentQuestion = 0;

    showScreen("quizScreen");

    displayQuestion();

}


function displayQuestion() {

    const question =
        questions[currentQuestion];


    questionAnswered = false;


    document.getElementById("questionNumber")
        .textContent =
        currentQuestion + 1;


    document.getElementById("questionText")
        .textContent =
        question.question;


    document.getElementById("quizFeedback")
        .textContent = "";


    document.getElementById("nextQuestion")
        .classList.add("hidden");


    const answerContainer =
        document.getElementById("quizAnswers");


    answerContainer.innerHTML = "";


    question.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");


        button.className =
            "quiz-answer";


        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;


        button.onclick = () =>
            checkAnswer(index, button);


        answerContainer.appendChild(button);

    });

}


function checkAnswer(selected, selectedButton) {

    if (questionAnswered) {
        return;
    }


    questionAnswered = true;


    const question =
        questions[currentQuestion];


    const allButtons =
        document.querySelectorAll(".quiz-answer");


    allButtons.forEach(button => {
        button.disabled = true;
    });


    if (selected === question.correct) {

        score += 2;


        selectedButton.classList.add(
            "correct"
        );


        document.getElementById("quizFeedback")
            .textContent =
            "✅ Jawapan betul! +2 markah";


        document.getElementById("quizFeedback")
            .style.color =
            "#6d9b6d";

    } else {

        selectedButton.classList.add(
            "wrong"
        );


        allButtons[question.correct]
            .classList.add("correct");


        document.getElementById("quizFeedback")
            .textContent =
            "❌ Jawapan kurang tepat. Jawapan yang betul telah ditunjukkan.";


        document.getElementById("quizFeedback")
            .style.color =
            "#b66d6d";

    }


    document.getElementById("score")
        .textContent =
        score;


    document.getElementById("nextQuestion")
        .classList.remove("hidden");

}


function nextQuestion() {

    currentQuestion++;


    if (currentQuestion >= questions.length) {

        startMiniGame();

    } else {

        displayQuestion();

    }

}


/* =====================================================
   FLOWER MINI GAME
===================================================== */

function startMiniGame() {

    flowerScore = 0;

    flowerTime = 20;


    clearInterval(flowerTimer);


    document.getElementById("flowerScore")
        .textContent =
        flowerScore;


    document.getElementById("flowerTimer")
        .textContent =
        flowerTime;


    document.getElementById("miniGameFeedback")
        .textContent =
        "";


    document.getElementById("gameMessage")
        .textContent =
        "🌸 KUTIP BUNGA! 🌸";


    document.getElementById("startMiniGame")
        .textContent =
        "🌷 MINI-GAME BERJALAN...";


    document.getElementById("startMiniGame")
        .disabled = true;


    showScreen("miniGameScreen");


    flowerTimer =
        setInterval(() => {

            flowerTime--;


            document.getElementById("flowerTimer")
                .textContent =
                flowerTime;


            if (flowerTime <= 0) {

                endMiniGame();

            }

        }, 1000);


    spawnFlower();

}


/* =====================================================
   SPAWN FLOWER
===================================================== */

function spawnFlower() {

    if (flowerScore >= 10 ||
        flowerTime <= 0) {

        return;

    }


    const area =
        document.getElementById("flowerGameArea");


    const oldFlower =
        document.querySelector(".flower-target");


    if (oldFlower) {
        oldFlower.remove();
    }


    const flower =
        document.createElement("div");


    flower.className =
        "flower-target";


    const flowers = [
        "🌸",
        "🌷",
        "🌼",
        "🌺",
        "🌻"
    ];


    flower.textContent =
        flowers[
            Math.floor(
                Math.random() *
                flowers.length
            )
        ];


    const maxX =
        area.clientWidth - 60;


    const maxY =
        area.clientHeight - 60;


    flower.style.left =
        Math.random() * maxX + "px";


    flower.style.top =
        Math.random() * maxY + "px";


    flower.onclick =
        collectFlower;


    area.appendChild(flower);

}


/* =====================================================
   COLLECT FLOWER
===================================================== */

function collectFlower() {

    flowerScore++;


    document.getElementById("flowerScore")
        .textContent =
        flowerScore;


    this.remove();


    if (flowerScore >= 10) {

        endMiniGame();

    } else {

        spawnFlower();

    }

}


/* =====================================================
   END MINI GAME
===================================================== */

function endMiniGame() {

    clearInterval(flowerTimer);


    const flower =
        document.querySelector(".flower-target");


    if (flower) {
        flower.remove();
    }


    document.getElementById("startMiniGame")
        .disabled = false;


    document.getElementById("startMiniGame")
        .textContent =
        "🌷 MAIN LAGI";


    if (flowerScore >= 10) {

        document.getElementById("gameMessage")
            .textContent =
            "🎉 SEMUA BUNGA BERJAYA DIKUTIP! 🎉";


        document.getElementById("miniGameFeedback")
            .textContent =
            "🌸 Hebat! Anda berjaya mengutip 10 bunga!";


    } else {

        document.getElementById("gameMessage")
            .textContent =
            "⏰ MASA TAMAT!";


        document.getElementById("miniGameFeedback")
            .textContent =
            `Anda berjaya mengutip ${flowerScore} bunga.`;

    }


    setTimeout(() => {

        showResults();

    }, 1800);

}


/* =====================================================
   RESULTS
===================================================== */

function showResults() {

    showScreen("resultScreen");


    document.getElementById("finalScore")
        .textContent =
        score;


    const resultTitle =
        document.getElementById("resultTitle");


    const resultMessage =
        document.getElementById("resultMessage");


    if (score >= 8) {

        resultTitle.textContent =
            "SIASATAN CEMERLANG! 🏆";


        resultMessage.textContent =
            "Tahniah! Anda berjaya memahami kehebatan kepimpinan Rasulullah SAW di Madinah.";

    } else if (score >= 6) {

        resultTitle.textContent =
            "SIASATAN BERJAYA! 🔎";


        resultMessage.textContent =
            "Bagus! Anda telah memahami kebanyakan isi penting. Ulang kaji beberapa bahagian untuk mendapatkan markah yang lebih tinggi.";

    } else {

        resultTitle.textContent =
            "TERUSKAN USAHA! 📚";


        resultMessage.textContent =
            "Cuba lagi! Baca semula bukti-bukti yang diberikan dan selesaikan kes sekali lagi.";

    }

}


/* =====================================================
   DANCING CAT
===================================================== */

function showCat() {

    showScreen("catScreen");

}


/* =====================================================
   MUSIC
===================================================== */

function toggleMusic() {

    const music =
        document.getElementById(
            "cheerfulMusic"
        );


    const button =
        document.getElementById(
            "musicButton"
        );


    if (music.paused) {

        music.play();


        button.textContent =
            "🔊 MUSIC ON — MEOW!";

    } else {

        music.pause();


        button.textContent =
            "🎵 PLAY CHEERFUL MUSIC";

    }

}


/* =====================================================
   RESTART
===================================================== */

function restartGame() {

    clearInterval(flowerTimer);


    const music =
        document.getElementById(
            "cheerfulMusic"
        );


    music.pause();

    music.currentTime = 0;


    flowerScore = 0;

    flowerTime = 20;


    document.getElementById("musicButton")
        .textContent =
        "🎵 PLAY CHEERFUL MUSIC";


    document.getElementById("uhudFeedback")
        .textContent = "";


    document.getElementById("uhudContinue")
        .classList.add("hidden");


    document.querySelectorAll(
        ".answers button"
    ).forEach(button => {

        button.disabled = false;

        button.style.opacity = "1";

    });


    showScreen("startScreen");

}


/* =====================================================
   SCREEN CHANGER
===================================================== */

function showScreen(screenId) {

    document.querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove(
                "active"
            );

        });


    document.getElementById(screenId)
        .classList.add("active");

}
