(() => {
  "use strict";

  const API_URL = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";
  const QUESTION_LIMIT = 10;
  const CAPITAL_NAMES_JA = new Map([
    ["tokyo", "トウキョウ"],
    ["beijing", "ペキン"],
    ["seoul", "ソウル"],
    ["pyongyang", "ピョンヤン"],
    ["ulaanbaatar", "ウランバートル"],
    ["bangkok", "バンコク"],
    ["hanoi", "ハノイ"],
    ["vientiane", "ビエンチャン"],
    ["phnom penh", "プノンペン"],
    ["naypyidaw", "ネーピードー"],
    ["kuala lumpur", "クアラルンプール"],
    ["singapore", "シンガポール"],
    ["jakarta", "ジャカルタ"],
    ["manila", "マニラ"],
    ["bandar seri begawan", "バンダルスリブガワン"],
    ["dili", "ディリ"],
    ["dhaka", "ダッカ"],
    ["kathmandu", "カトマンズ"],
    ["thimphu", "ティンプー"],
    ["new delhi", "ニューデリー"],
    ["islamabad", "イスラマバード"],
    ["kabul", "カブール"],
    ["tashkent", "タシケント"],
    ["ashgabat", "アシガバート"],
    ["dushanbe", "ドゥシャンベ"],
    ["bishkek", "ビシュケク"],
    ["astana", "アスタナ"],
    ["baku", "バクー"],
    ["yerevan", "エレバン"],
    ["tbilisi", "トビリシ"],
    ["ankara", "アンカラ"],
    ["nicosia", "ニコシア"],
    ["london", "ロンドン"],
    ["paris", "パリ"],
    ["berlin", "ベルリン"],
    ["rome", "ローマ"],
    ["madrid", "マドリード"],
    ["lisbon", "リスボン"],
    ["amsterdam", "アムステルダム"],
    ["brussels", "ブリュッセル"],
    ["luxembourg", "ルクセンブルク"],
    ["bern", "ベルン"],
    ["vienna", "ウィーン"],
    ["prague", "プラハ"],
    ["warsaw", "ワルシャワ"],
    ["budapest", "ブダペスト"],
    ["bratislava", "ブラチスラバ"],
    ["ljubljana", "リュブリャナ"],
    ["zagreb", "ザグレブ"],
    ["belgrade", "ベオグラード"],
    ["sarajevo", "サラエボ"],
    ["podgorica", "ポドゴリツァ"],
    ["skopje", "スコピエ"],
    ["tirana", "ティラナ"],
    ["athens", "アテネ"],
    ["bucharest", "ブカレスト"],
    ["sofia", "ソフィア"],
    ["chisinau", "キシナウ"],
    ["kyiv", "キーウ"],
    ["minsk", "ミンスク"],
    ["moscow", "モスクワ"],
    ["stockholm", "ストックホルム"],
    ["oslo", "オスロ"],
    ["copenhagen", "コペンハーゲン"],
    ["helsinki", "ヘルシンキ"],
    ["reykjavik", "レイキャビク"],
    ["tallinn", "タリン"],
    ["riga", "リガ"],
    ["vilnius", "ビリニュス"],
    ["dublin", "ダブリン"],
    ["vaduz", "ファドゥーツ"],
    ["monaco", "モナコ"],
    ["andorra la vella", "アンドララベリャ"],
    ["san marino", "サンマリノ"],
    ["vatican city", "バチカン"],
    ["valletta", "バレッタ"],
    ["pristina", "プリシュティナ"],
    ["cairo", "カイロ"],
    ["addis ababa", "アディスアベバ"],
    ["nairobi", "ナイロビ"],
    ["kampala", "カンパラ"],
    ["kigali", "キガリ"],
    ["dodoma", "ドドマ"],
    ["dar es salaam", "ダルエスサラーム"],
    ["kinshasa", "キンシャサ"],
    ["brazzaville", "ブラザビル"],
    ["luanda", "ルアンダ"],
    ["lusaka", "ルサカ"],
    ["harare", "ハラレ"],
    ["maputo", "マプト"],
    ["gaborone", "ハボローネ"],
    ["windhoek", "ウィントフック"],
    ["pretoria", "プレトリア"],
    ["accra", "アクラ"],
    ["lome", "ロメ"],
    ["porto novo", "ポルトノボ"],
    ["ouagadougou", "ワガドゥグー"],
    ["bamako", "バマコ"],
    ["niamey", "ニアメ"],
    ["dakar", "ダカール"],
    ["banjul", "バンジュール"],
    ["conakry", "コナクリ"],
    ["freetown", "フリータウン"],
    ["monrovia", "モンロビア"],
    ["yamoussoukro", "ヤムスクロ"],
    ["abuja", "アブジャ"],
    ["yaounde", "ヤウンデ"],
    ["bangui", "バンギ"],
    ["n djamena", "ンジャメナ"],
    ["malabo", "マラボ"],
    ["libreville", "リーブルビル"],
    ["tripoli", "トリポリ"],
    ["tunis", "チュニス"],
    ["algiers", "アルジェ"],
    ["rabat", "ラバト"],
    ["nouakchott", "ヌアクショット"],
    ["khartoum", "ハルツーム"],
    ["juba", "ジュバ"],
    ["mogadishu", "モガディシュ"],
    ["asmara", "アスマラ"],
    ["djibouti", "ジブチ"],
    ["antananarivo", "アンタナナリボ"],
    ["port louis", "ポートルイス"],
    ["moroni", "モロニ"],
    ["victoria", "ビクトリア"],
    ["maseru", "マセル"],
    ["mbabane", "ムババーネ"],
    ["washington d c", "ワシントンD.C."],
    ["ottawa", "オタワ"],
    ["mexico city", "メキシコシティ"],
    ["guatemala city", "グアテマラシティ"],
    ["belmopan", "ベルモパン"],
    ["san salvador", "サンサルバドル"],
    ["tegucigalpa", "テグシガルパ"],
    ["managua", "マナグア"],
    ["san jose", "サンホセ"],
    ["panama city", "パナマシティ"],
    ["havana", "ハバナ"],
    ["kingston", "キングストン"],
    ["port au prince", "ポルトープランス"],
    ["santo domingo", "サントドミンゴ"],
    ["nassau", "ナッソー"],
    ["bridgetown", "ブリッジタウン"],
    ["castries", "カストリーズ"],
    ["kingstown", "キングスタウン"],
    ["st john s", "セントジョンズ"],
    ["roseau", "ロゾー"],
    ["port of spain", "ポートオブスペイン"],
    ["georgetown", "ジョージタウン"],
    ["paramaribo", "パラマリボ"],
    ["bogota", "ボゴタ"],
    ["caracas", "カラカス"],
    ["quito", "キト"],
    ["lima", "リマ"],
    ["la paz", "ラパス"],
    ["sucre", "スクレ"],
    ["brasilia", "ブラジリア"],
    ["asuncion", "アスンシオン"],
    ["montevideo", "モンテビデオ"],
    ["buenos aires", "ブエノスアイレス"],
    ["santiago", "サンティアゴ"],
    ["canberra", "キャンベラ"],
    ["wellington", "ウェリントン"],
    ["suva", "スバ"],
    ["port moresby", "ポートモレスビー"],
    ["honiara", "ホニアラ"],
    ["port vila", "ポートビラ"],
    ["apia", "アピア"],
    ["nuku alofa", "ヌクアロファ"],
    ["funafuti", "フナフティ"],
    ["majuro", "マジュロ"],
    ["palikir", "パリキール"],
    ["yaren", "ヤレン"],
    ["south tarawa", "サウス・タラワ"],
    ["melekeok", "メレケオク"],
    ["ngerulmud", "ンゲルルムド"],
  ]);
  const BASE_ANSWER_CLASSES =
    "min-h-14 rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:cursor-default disabled:hover:border-slate-200 disabled:hover:bg-white sm:text-base";
  const CORRECT_ANSWER_CLASSES = "border-emerald-600 bg-emerald-500 text-white hover:border-emerald-600 hover:bg-emerald-500";
  const WRONG_ANSWER_CLASSES = "border-rose-600 bg-rose-500 text-white hover:border-rose-600 hover:bg-rose-500";

  const screens = {
    loading: document.querySelector("#loading-screen"),
    error: document.querySelector("#error-screen"),
    start: document.querySelector("#start-screen"),
    quiz: document.querySelector("#quiz-screen"),
    result: document.querySelector("#result-screen"),
  };
  const elements = {
    answerFeedback: document.querySelector("#answer-feedback"),
    answerList: document.querySelector("#answer-list"),
    combo: document.querySelector("#combo"),
    errorMessage: document.querySelector("#error-message"),
    finalScore: document.querySelector("#final-score"),
    flagFallback: document.querySelector("#flag-fallback"),
    flagImage: document.querySelector("#flag-image"),
    nextButton: document.querySelector("#next-button"),
    perfectMessage: document.querySelector("#perfect-message"),
    questionCount: document.querySelector("#question-count"),
    questionPrompt: document.querySelector("#question-prompt"),
    rankMessage: document.querySelector("#rank-message"),
    reviewList: document.querySelector("#review-list"),
    reviewSection: document.querySelector("#review-section"),
    score: document.querySelector("#score"),
    startError: document.querySelector("#start-error"),
    settingsForm: document.querySelector("#settings-form"),
    retryButton: document.querySelector("#retry-button"),
  };

  let countries = [];
  let questions = [];
  let currentQuestionIndex = 0;
  let score = 0;
  let combo = 0;
  let hasAnswered = false;
  let lastSettings = { mode: "country", region: "all" };

  // 画面を切り替えて、表示中の領域だけを操作可能にする。
  function showScreen(name) {
    Object.entries(screens).forEach(([screenName, screen]) => {
      screen.classList.toggle("hidden", screenName !== name);
    });
  }

  // 一度取得したデータはメモリに保持し、再試行時のみ通信する。
  async function fetchCountries() {
    showScreen("loading");
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`国データの取得に失敗しました（HTTP ${response.status}）。`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("国データの形式が正しくありません。");
      }

      const availableCountries = data
        .filter((country) => country.independent === true && Array.isArray(country.capital) && country.capital.length > 0)
        .map((country) => ({
          name: country.translations?.jpn?.common || country.name?.common,
          capital: country.capital[0],
          region: country.region,
          flag: /^[a-z]{2}$/i.test(country.cca2 || "")
            ? `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`
            : "",
        }))
        .filter((country) => country.name && country.capital);

      if (availableCountries.length < 4) {
        throw new Error("クイズに必要な国データが十分にありません。");
      }

      countries = availableCountries;
      showScreen("start");
    } catch (error) {
      elements.errorMessage.textContent =
        error instanceof Error ? error.message : "予期しないエラーが発生しました。";
      showScreen("error");
    }
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
  }

  function getAnswer(country, mode) {
    return mode === "capital" ? country.capital : country.name;
  }

  function formatAnswer(answer, mode) {
    if (mode !== "capital") return answer;
    const key = answer
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
    const japaneseReading = CAPITAL_NAMES_JA.get(key);
    return japaneseReading ? `${answer}（${japaneseReading}）` : answer;
  }

  // 各問題に重複しない4択を用意し、出題順もランダムにする。
  function generateQuestion(country, pool, mode) {
    const answer = getAnswer(country, mode);
    const sameRegion = pool.filter((candidate) => candidate !== country);
    const otherCountries = countries.filter((candidate) => candidate !== country);
    const distractors = [];
    const seenAnswers = new Set([answer]);

    for (const candidate of [...shuffle(sameRegion), ...shuffle(otherCountries)]) {
      const candidateAnswer = getAnswer(candidate, mode);
      if (candidateAnswer && !seenAnswers.has(candidateAnswer)) {
        distractors.push({ country: candidate, answer: candidateAnswer });
        seenAnswers.add(candidateAnswer);
      }
      if (distractors.length === 3) break;
    }

    if (distractors.length < 3) {
      throw new Error("この地域では4つの異なる選択肢を用意できません。地域を変更してください。");
    }

    return {
      country,
      answer,
      choices: shuffle([
        { country, answer, isCorrect: true },
        ...distractors.map((choice) => ({ ...choice, isCorrect: false })),
      ]),
    };
  }

  function getSelectedCountries(region) {
    return region === "all" ? countries : countries.filter((country) => country.region === region);
  }

  function startGame(settings = lastSettings) {
    const pool = getSelectedCountries(settings.region);
    if (pool.length === 0) {
      elements.startError.textContent = "この地域には出題できる国がありません。別の地域を選んでください。";
      elements.startError.classList.remove("hidden");
      return;
    }

    lastSettings = { ...settings };
    try {
      questions = shuffle(pool)
        .slice(0, QUESTION_LIMIT)
        .map((country) => generateQuestion(country, pool, settings.mode));
    } catch (error) {
      elements.startError.textContent =
        error instanceof Error ? error.message : "問題を作成できませんでした。";
      elements.startError.classList.remove("hidden");
      return;
    }

    elements.startError.classList.add("hidden");
    currentQuestionIndex = 0;
    score = 0;
    combo = 0;
    elements.score.textContent = "0";
    elements.combo.textContent = "0";
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const question = questions[currentQuestionIndex];
    hasAnswered = false;
    elements.questionCount.textContent = `${currentQuestionIndex + 1} / ${questions.length} 問目`;
    elements.questionPrompt.textContent =
      lastSettings.mode === "capital"
        ? "この国旗の国の首都はどこ？"
        : "この国旗の国名はどれ？";
    elements.answerFeedback.textContent = "";
    elements.answerFeedback.className = "mt-4 min-h-6 text-center text-sm font-semibold";
    elements.nextButton.classList.add("hidden");

    elements.flagFallback.classList.add("hidden");
    elements.flagImage.classList.remove("hidden");
    elements.flagImage.alt = `${question.country.name}の国旗`;
    elements.flagImage.onerror = () => {
      elements.flagImage.classList.add("hidden");
      elements.flagFallback.classList.remove("hidden");
    };
    if (question.country.flag) {
      elements.flagImage.src = question.country.flag;
    } else {
      elements.flagImage.removeAttribute("src");
      elements.flagImage.classList.add("hidden");
      elements.flagFallback.classList.remove("hidden");
    }

    elements.answerList.replaceChildren();
    question.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = BASE_ANSWER_CLASSES;
      button.dataset.choiceIndex = String(index);
      const displayedAnswer = formatAnswer(choice.answer, lastSettings.mode);
      button.setAttribute("aria-label", `${index + 1}番、${displayedAnswer}`);
      button.textContent = `${index + 1}. ${displayedAnswer}`;
      button.addEventListener("click", () => checkAnswer(index));
      elements.answerList.append(button);
    });
  }

  // 回答後は全選択肢を無効化し、正解と補足情報を表示する。
  function checkAnswer(choiceIndex) {
    if (hasAnswered) return;
    hasAnswered = true;

    const question = questions[currentQuestionIndex];
    const buttons = [...elements.answerList.querySelectorAll("button")];
    const selectedChoice = question.choices[choiceIndex];
    question.wasCorrect = selectedChoice?.isCorrect === true;

    buttons.forEach((button, index) => {
      button.disabled = true;
      const choice = question.choices[index];
      if (choice.isCorrect) {
        button.classList.add(...CORRECT_ANSWER_CLASSES.split(" "));
      } else if (index === choiceIndex) {
        button.classList.add(...WRONG_ANSWER_CLASSES.split(" "));
      }
    });

    if (selectedChoice?.isCorrect) {
      score += 1;
      combo += 1;
      elements.answerFeedback.textContent = "正解！";
      elements.answerFeedback.classList.add("text-emerald-600");
    } else {
      combo = 0;
      elements.answerFeedback.textContent = "不正解。";
      elements.answerFeedback.classList.add("text-rose-600");
    }

    elements.score.textContent = String(score);
    elements.combo.textContent = String(combo);
    const region = question.country.region || "地域不明";
    const detail = document.createElement("span");
    detail.className = "mt-1 block font-normal text-slate-600";
    detail.textContent = `${question.country.name} — 首都：${formatAnswer(question.country.capital, "capital")} ／ ${region}`;
    elements.answerFeedback.append(detail);
    elements.nextButton.textContent =
      currentQuestionIndex === questions.length - 1 ? "結果を見る" : "次の問題へ";
    elements.nextButton.classList.remove("hidden");
    elements.nextButton.focus();
  }

  function finishGame() {
    const incorrectQuestions = questions.filter((question) => !question.wasCorrect);
    const percentage = Math.round((score / questions.length) * 100);

    elements.finalScore.textContent = `${questions.length}問中 ${score}問正解！`;
    elements.rankMessage.textContent =
      percentage === 100
        ? "世界マスター！"
        : percentage >= 80
          ? "素晴らしい！"
          : percentage >= 60
            ? "よくできました！"
            : "次はもっといけるはず！";
    elements.reviewList.replaceChildren();
    elements.reviewSection.classList.toggle("hidden", incorrectQuestions.length === 0);
    elements.perfectMessage.classList.toggle("hidden", incorrectQuestions.length !== 0);

    incorrectQuestions.forEach((question) => {
      const item = document.createElement("li");
      item.className = "flex items-center gap-3 rounded-xl border border-slate-200 p-3";
      if (question.country.flag) {
        const image = document.createElement("img");
        image.src = question.country.flag;
        image.alt = `${question.country.name}の国旗`;
        image.className = "h-12 w-16 shrink-0 rounded border border-slate-200 bg-slate-100 object-contain p-1";
        image.onerror = () => image.classList.add("hidden");
        item.append(image);
      }
      const details = document.createElement("div");
      details.className = "min-w-0";
      const name = document.createElement("p");
      name.className = "truncate text-sm font-bold text-slate-800";
      name.textContent = question.country.name;
      const capital = document.createElement("p");
      capital.className = "mt-0.5 text-xs text-slate-500";
      capital.textContent = `首都：${formatAnswer(question.country.capital, "capital")}`;
      details.append(name, capital);
      item.append(details);
      elements.reviewList.append(item);
    });
    showScreen("result");
  }

  elements.settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(elements.settingsForm);
    startGame({
      mode: String(formData.get("mode")),
      region: String(formData.get("region")),
    });
  });

  elements.retryButton.addEventListener("click", fetchCountries);
  elements.nextButton.addEventListener("click", () => {
    if (!hasAnswered) return;
    if (currentQuestionIndex === questions.length - 1) {
      finishGame();
      return;
    }
    currentQuestionIndex += 1;
    renderQuestion();
  });
  document.querySelector("#replay-button").addEventListener("click", () => startGame(lastSettings));
  document.querySelector("#title-button").addEventListener("click", () => showScreen("start"));

  // 回答受付中だけ、1〜4キーで選択肢を選べるようにする。
  document.addEventListener("keydown", (event) => {
    if (screens.quiz.classList.contains("hidden")) return;
    if (event.key >= "1" && event.key <= "4" && !hasAnswered) {
      checkAnswer(Number(event.key) - 1);
    }
  });

  fetchCountries();
})();
