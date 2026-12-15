const questions = [

      {
        question: "1. Какой продукт богат витамином C?",
        answers: [
          "Белый хлеб",
          "Апельсин",
          "Сливочное масло",
          "Рис"
        ],
        correct: 1
      },

      {
        question: "2. Какая группа продуктов является источником белка?",
        answers: [
          "Мясо, яйца и бобовые",
          "Сахар и конфеты",
          "Газированные напитки",
          "Соль"
        ],
        correct: 0
      },

      {
        question: "3. Почему важно пить воду?",
        answers: [
          "Она заменяет всю еду",
          "Она помогает организму нормально функционировать",
          "Она содержит все витамины",
          "Она не нужна организму"
        ],
        correct: 1
      },

      {
        question: "4. Какие продукты содержат пищевые волокна?",
        answers: [
          "Овощи, фрукты и цельнозерновые продукты",
          "Конфеты",
          "Сладкие напитки",
          "Сливочное масло"
        ],
        correct: 0
      },

      {
        question: "5. Что является основой сбалансированного питания?",
        answers: [
          "Есть только овощи",
          "Полностью отказаться от углеводов",
          "Разнообразное питание и регулярные приёмы пищи",
          "Пропускать завтрак"
        ],
        correct: 2
      }

    ];

    let currentQuestion = 0;
    let scoreCount = 0;
    let selectedAnswer = null;

    function showQuestion() {

      const q = questions[currentQuestion];

      document.getElementById("questionNumber").textContent =
        `Вопрос ${currentQuestion + 1} из ${questions.length}`;

      document.getElementById("question").textContent =
        q.question;

      const answersDiv = document.getElementById("answers");

      answersDiv.innerHTML = "";

      selectedAnswer = null;

      q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent = answer;

        button.onclick = function() {

          document.querySelectorAll(".answer-btn").forEach(btn => {
            btn.classList.remove("selected");
          });

          button.classList.add("selected");

          selectedAnswer = index;

        };

        answersDiv.appendChild(button);

      });

      document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1
          ? "Завершить тест ✓"
          : "Следующий вопрос →";

    }


    function nextQuestion() {

      if (selectedAnswer === null) {

        alert("Пожалуйста, выбери ответ!");

        return;

      }

      if (selectedAnswer === questions[currentQuestion].correct) {

        scoreCount++;

      }

      currentQuestion++;

      if (currentQuestion < questions.length) {

        showQuestion();

      } else {

        showResult();

      }

    }


    function showResult() {

      document.getElementById("questionNumber").style.display = "none";

      document.getElementById("question").style.display = "none";

      document.getElementById("answers").style.display = "none";

      document.getElementById("nextBtn").style.display = "none";

      document.getElementById("result").style.display = "block";

      document.getElementById("score").textContent =
        `Твой результат: ${scoreCount} / 5`;

      let message = "";

      if (scoreCount === 5) {

        message = "🏆 Отлично! Ты прекрасно разбираешься в питании!";

      } else if (scoreCount >= 3) {

        message = "👏 Хорошая работа! Ты знаешь основы здорового питания!";

      } else {

        message = "🌱 Продолжай узнавать новое о здоровье и питании!";

      }

      document.getElementById("message").textContent = message;

    }


    function restartQuiz() {

      currentQuestion = 0;

      scoreCount = 0;

      document.getElementById("questionNumber").style.display = "block";

      document.getElementById("question").style.display = "block";

      document.getElementById("answers").style.display = "grid";

      document.getElementById("nextBtn").style.display = "inline-block";

      document.getElementById("result").style.display = "none";

      showQuestion();

    }

    showQuestion();

alert("Be happy, stay healthy!");
