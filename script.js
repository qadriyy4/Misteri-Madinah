let currentClue = 0;
let score = 0;
let currentQuestion = 0;
let questionAnswered = false;


/* ================= CLUES ================= */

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


/* ================= START GAME ================= */

function startGame() {

    currentClue = 0;
    score = 0;
    currentQuestion = 0;
    questionAnswered = false;

    showScreen("investigationScreen");

    displayClue();
}


/* ================= DISPLAY CLUE ================= */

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


/* ================= NEXT CLUE ================= */

function nextClue() {

    currentClue++;

    if (currentClue >= clues.length) {

        showScreen("uhudScreen");

    } else {

        displayClue();
    }
}


/* ================= UHUD ================= */

function uhudAnswer(answer) {

    const feedback =
        document.getElementById("uhudFeedback");

    const buttons =
        document.querySelectorAll(".answers button");


    if (answer === "correct") {

        feedback.textContent =
            "✅ Betul! Rasulullah SAW menyusun strategi baharu dan membuat pertahanan di kawasan tinggi di Bukit Uhud.";

        feedback.style.color =
            "#7eb77a";

    } else {

        feedback.textContent =
            "❌ Kurang tepat. Rasulullah SAW tidak panik ketika berada dalam situasi genting.";

        feedback.style.color =
            "#d47a7a";
    }


    buttons.forEach(button => {

        button.disabled = true;
        button.style.opacity = "0.6";

    });


    document.getElementById("uhudContinue")
        .classList.remove("hidden");
}


/* ================= START QUIZ ================= */

function startQuiz() {

    currentQuestion = 0;
    questionAnswered = false;

    showScreen("quizScreen");

    displayQuestion();
}


/* ================= DISPLAY QUESTION ================= */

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

        button.onclick = function () {

            checkAnswer(index, button);

        };

        answerContainer.appendChild(button);

    });
}


/* ================= CHECK ANSWER ================= */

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

        selectedButton.classList.add("correct");


        document.getElementById("quizFeedback")
            .textContent =
            "✅ Jawapan betul! +2 markah";


        document.getElementById("quizFeedback")
            .style.color =
            "#7eb77a";

    } else {

        selectedButton.classList.add("wrong");


        allButtons[question.correct]
            .classList.add("correct");


        document.getElementById("quizFeedback")
            .textContent =
            "❌ Jawapan kurang tepat. Jawapan yang betul telah ditunjukkan.";


        document.getElementById("quizFeedback")
            .style.color =
            "#d47a7a";
    }


    document.getElementById("score")
        .textContent =
        score;


    document.getElementById("nextQuestion")
        .classList.remove("hidden");
}


/* ================= NEXT QUESTION ================= */

function nextQuestion() {

    currentQuestion++;


    /*
       IMPORTANT:
       After question 5, DON'T go directly
       to the results.

       Go to the mini-game first.
    */

    if (currentQuestion >= questions.length) {

        startMiniGame();

    } else {

        displayQuestion();

    }
}


/* ================= MINI GAME ================= */

function startMiniGame() {

    showScreen("miniGameScreen");

    setupFlowerGame();
}


/* ================= FLOWER MINI GAME ================= */

let flowersCollected = 0;
const totalFlowers = 5;


function setupFlowerGame() {

    flowersCollected = 0;


    const flowerArea =
        document.getElementById("flowerGame");


    const flowerCount =
        document.getElementById("flowerCount");


    if (!flowerArea) {

        /*
           If the mini-game HTML hasn't been added yet,
           skip safely to results instead of stopping.
        */

        showResults();

        return;
    }


    flowerArea.innerHTML = "";


    flowerCount.textContent =
        `0 / ${totalFlowers} bunga`;


    for (
        let i = 0;
        i < totalFlowers;
        i++
    ) {

        const flower =
            document.createElement("button");


        flower.className =
            "game-flower";


        flower.textContent =
            ["🌸", "🌷", "🌼", "🌺", "🌻"][i];


        flower.style.left =
            Math.random() * 80 + 10 + "%";


        flower.style.top =
            Math.random() * 70 + 10 + "%";


        flower.onclick = function () {

            collectFlower(flower);

        };


        flowerArea.appendChild(flower);

    }
}


/* ================= COLLECT FLOWER ================= */

function collectFlower(flower) {

    if (
        flower.classList.contains("collected")
    ) {
        return;
    }


    flower.classList.add("collected");

    flowersCollected++;


    document.getElementById("flowerCount")
        .textContent =
        `${flowersCollected} / ${totalFlowers} bunga`;


    if (
        flowersCollected >= totalFlowers
    ) {

        document.getElementById("flowerMessage")
            .textContent =
            "🌸 Semua bunga telah dikumpulkan! Hebat!";


        document.getElementById("finishMiniGame")
            .classList.remove("hidden");

    }
}


/* ================= FINISH MINI GAME ================= */

function finishMiniGame() {

    showResults();

}


/* ================= CELEBRATION SOUND ================= */

function playCelebrationSound() {

    const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;


    if (!AudioContext) {
        return;
    }


    const audio =
        new AudioContext();


    const notes = [

        523.25,
        659.25,
        783.99,
        1046.50,
        1318.51

    ];


    notes.forEach(
        (frequency, index) => {

            const oscillator =
                audio.createOscillator();


            const gain =
                audio.createGain();


            oscillator.type =
                "sine";


            oscillator.frequency.value =
                frequency;


            const start =
                audio.currentTime +
                index * 0.16;


            gain.gain.setValueAtTime(
                0.001,
                start
            );


            gain.gain.exponentialRampToValueAtTime(
                0.25,
                start + 0.03
            );


            gain.gain.exponentialRampToValueAtTime(
                0.001,
                start + 0.35
            );


            oscillator.connect(gain);

            gain.connect(
                audio.destination
            );


            oscillator.start(start);


            oscillator.stop(
                start + 0.4
            );

        }
    );


    setTimeout(() => {

        audio.close();

    }, 1800);
}


/* ================= RESULTS ================= */

function showResults() {

    /*
       🎉 Celebration sound happens ONLY here.
    */

    playCelebrationSound();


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


/* ================= RESTART ================= */

function restartGame() {

    currentClue = 0;
    score = 0;
    currentQuestion = 0;
    questionAnswered = false;
    flowersCollected = 0;


    const uhudFeedback =
        document.getElementById(
            "uhudFeedback"
        );


    if (uhudFeedback) {

        uhudFeedback.textContent = "";

    }


    const uhudContinue =
        document.getElementById(
            "uhudContinue"
        );


    if (uhudContinue) {

        uhudContinue.classList.add(
            "hidden"
        );

    }


    const finishMiniGame =
        document.getElementById(
            "finishMiniGame"
        );


    if (finishMiniGame) {

        finishMiniGame.classList.add(
            "hidden"
        );

    }


    showScreen("startScreen");
}


/* ================= SCREEN CHANGER ================= */

function showScreen(screenId) {

    document.querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove(
                "active"
            );

        });


    const screen =
        document.getElementById(screenId);


    if (screen) {

        screen.classList.add(
            "active"
        );

    }
}
