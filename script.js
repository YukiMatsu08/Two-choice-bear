/**
 * クイズの問題データ（全5問・丁寧な文章と可愛いイラスト想定版）
 * 正解の配置をランダムに入れ替えました
 */
const quizData = [
  {
    question: "【第1問：事前の情報収集】\n明日から山林地帯での屋外作業が始まります。出発前に現地の安全確認として行うべき正しい行動はどちらでしょうか？",
    options: [
      { text: "自治体等の「熊出没マップ」を確認し、直近の目撃情報を把握する", image: "assets/q1_choice_a.jpg", isCorrect: true },
      { text: "日中の作業なので大丈夫だと考え、特に出没情報は調べずに現場へ向かう", image: "assets/q1_choice_b.jpg", isCorrect: false }
    ],
    explanation: "正解は「出没マップを確認し、直近の目撃情報を把握する」です。\n近年は作業現場の近くでの目撃例も増えています。「日中だから大丈夫」と油断せず、事前に危険エリアを把握して、必要であれば複数人で行動するなどの対策を立てることが大切です。"
  },
  {
    question: "【第2問：作業中の騒音】\n現場で草刈り機やチェーンソーなど、大きな音が出る機械を使って作業をしています。この時の心構えとして正しいものはどちらでしょうか？",
    options: [
      { text: "大きな音が鳴っていれば熊は怖がって絶対に近づいてこないため、周囲の警戒を緩めて作業に集中する", image: "assets/q2_choice_b.jpg", isCorrect: false },
      { text: "機械の音でこちらの気配が消えるため、お互いに気づかず至近距離で鉢合わせるリスクがあると警戒する", image: "assets/q2_choice_a.jpg", isCorrect: true }
    ],
    explanation: "正解は「至近距離で鉢合わせるリスクがあると警戒する」です。\n現場で特に多いトラブルが、この「騒音によるお互いの不意打ち」です。重機の音は熊にとっても人間の足音や鈴の音を消してしまうため、すぐ近くまでお互いに気づかないことがあります。定期的に手を止めて周囲を見渡す習慣をつけましょう。"
  },
  {
    question: "【第3問：現場でのゴミ処理】\n屋外の作業現場でお弁当を食べ終えました。残ったゴミや食べ残しはどのように処理するのが適切でしょうか？",
    options: [
      { text: "生ゴミは自然に還るため、現場の土を少し掘ってそこに埋めておく", image: "assets/q3_choice_b.jpg", isCorrect: false },
      { text: "臭いが漏れないようにしっかり密封し、その日のうちに必ず持ち帰る", image: "assets/q3_choice_a.jpg", isCorrect: true }
    ],
    explanation: "正解は「しっかり密封し、その日のうちに必ず持ち帰る」です。\n熊の嗅覚は非常に優れており、土に埋めた程度では簡単に見つけ出して掘り返してしまいます。一度「ここに行けば食べ物がある」と学習した熊は、その場所に強く執着するようになり、翌日以降の作業メンバー全員を危険に晒すことになります。ゴミの持ち帰りは現場の鉄則です。"
  },
  {
    question: "【第4問：形跡（サイン）の発見】\n作業現場のぬかるみで、新しく大きな「熊の足跡」を発見しました。当日の作業予定がまだ残っていますが、どう行動すべきでしょうか？",
    options: [
      { text: "ただちに作業を一時中断し、安全な車両内などに退避して事業所に報告する", image: "assets/q4_choice_a.jpg", isCorrect: true },
      { text: "納期の遅れを防ぐため、周囲に注意を払いながらそのままハイスピードで作業を強行する", image: "assets/q4_choice_b.jpg", isCorrect: false }
    ],
    explanation: "正解は「ただちに作業を一時中断し、安全な車両内などに退避して事業所に報告する」です。\n新鮮な足跡や爪痕があるということは、すぐ近くに熊が潜んでいるサインです。業務の進捗よりも、作業者の生命安全が何よりも優先されます。独断で作業を続けず、マニュアルに従って速やかに退避と報告を行いましょう。"
  },
  {
    question: "【第5問：最悪の事態、突進】\n至近距離で熊と遭遇してしまい、こちらに向かって突進してきました。所持している「熊よけスプレー」をどのように使用するのが正しいでしょうか？",
    options: [
      { text: "怖いため、はるか遠くにいる段階から叫びながらスプレーをすべて噴射し切る", image: "assets/q5_choice_b.jpg", isCorrect: false },
      { text: "風向きを意識し、3〜5メートルの至近距離まで引き付けてから目や鼻を狙って全量を噴射する", image: "assets/q5_choice_a.jpg", isCorrect: true }
    ],
    explanation: "正解は「3〜5メートルの至近距離まで引き付けてから噴射する」です。\n会社から支給されるような強力な熊よけスプレー（唐辛子成分）は、有効射程が3〜5メートルと非常に短いです。焦って遠距離で放射すると風に流され、最悪の場合は自分が吸い込んで自爆してしまいます。引き付ける恐怖はありますが、落ち着いて本番に備えるイメージトレーニングが重要です。"
  }
];

let currentQuestionIndex = 0;
let score = 0;

/**
 * 1. オープニング画面
 */
function showOpening() {
  currentQuestionIndex = 0;
  score = 0;

  // オープニング用の可愛い熊の画像を設定
  const guideArea = document.getElementById('guide-area');
  const guideImg = document.getElementById('guide-img');
  guideImg.src = "assets/bear_opening.jpg"; 
  guideArea.style.display = 'block';

  const messageEl = document.getElementById('message');
  messageEl.innerText = "【屋外作業安全衛生教育クイズ - 熊対策編】\n\nこのクイズは、屋外や山林現場で働くみなさんが、熊との不要な遭遇を防ぐための「予防策」と、万が一出会ってしまった時の「正しい対処法」を学ぶための2択クイズです。\n\n全5問、現場での安全な判断を意識してチャレンジしてみましょう。";

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';
  
  const startBtn = document.createElement('button');
  startBtn.innerText = "クイズを開始する";
  startBtn.onclick = () => showQuestion();
  optionsContainer.appendChild(startBtn);
}

/**
 * 2. 問題画面（選択肢画像を2枚表示）
 */
function showQuestion() {
  document.getElementById('guide-area').style.display = 'none';

  const currentQuiz = quizData[currentQuestionIndex];
  const messageEl = document.getElementById('message');
  messageEl.innerText = currentQuiz.question;

  const optionsContainer = document.getElementById('options');
  optionsContainer.style.opacity = 0;

  setTimeout(() => {
    optionsContainer.innerHTML = '';

    currentQuiz.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = "image-option";
      btn.onclick = () => checkAnswer(opt.isCorrect);

      const img = document.createElement('img');
      img.src = opt.image;
      img.alt = opt.text;
      img.className = "option-thumbnail";

      const textSpan = document.createElement('span');
      textSpan.innerText = opt.text;
      textSpan.className = "option-text";

      btn.appendChild(img);
      btn.appendChild(textSpan);
      optionsContainer.appendChild(btn);
    });
    optionsContainer.style.opacity = 1;
  }, 150);
}

/**
 * 3. 正誤発表・解説画面
 */
function checkAnswer(isCorrect) {
  const currentQuiz = quizData[currentQuestionIndex];
  
  let resultHeader = "";
  if (isCorrect) {
    score++;
    resultHeader = "【⭕️ 正解】\n\n";
  } else {
    resultHeader = "【❌ 不正解】\n\n";
  }

  const messageEl = document.getElementById('message');
  messageEl.innerText = resultHeader + currentQuiz.explanation;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';
  
  const nextBtn = document.createElement('button');
  if (currentQuestionIndex < quizData.length - 1) {
    nextBtn.innerText = "次の問題へ";
    nextBtn.onclick = () => {
      currentQuestionIndex++;
      showQuestion();
    };
  } else {
    nextBtn.innerText = "結果発表を見る";
    nextBtn.onclick = () => showResult();
  }
  optionsContainer.appendChild(nextBtn);
}

/**
 * 4. 結果発表画面
 */
function showResult() {
  const guideArea = document.getElementById('guide-area');
  const guideImg = document.getElementById('guide-img');
  
  // スコアによってイラストを切り替える
  if (score === 5) {
    guideImg.src = "assets/bear_result_safe.jpg"; // 安全・合格の可愛いイラスト
  } else {
    guideImg.src = "assets/bear_result_danger.jpg"; // ちょっと注意を促すイラスト
  }
  guideArea.style.display = 'block';

  const messageEl = document.getElementById('message');
  let comment = "";
  
  if (score === 5) {
    comment = "【安全就業基準：合格】\n素晴らしい知識量です。事前の予防から現場での適切な退避判断まで、熊対策を完全に理解しています。これからも安全第一で作業を行ってください。";
  } else if (score >= 3) {
    comment = "【安全就業基準：もう一歩】\n基本的な知識は備わっていますが、いくつかの判断で命に関わる油断や誤解が見られました。間違えたポイントをしっかり復習し、実際の現場作業に役立ててください。";
  } else {
    comment = "【安全就業基準：再受講を推奨】\n現場での重大なリスクに繋がる選択肢を選んでしまいました。実際の作業現場では非常に危険な状態に陥る可能性があるため、安全マニュアルをもう一度読み直してみましょう。";
  }

  messageEl.innerText = `【結果発表】\nあなたの正解数は 5問中 ${score}問 でした。\n\n${comment}`;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';

  const retryBtn = document.createElement('button');
  retryBtn.innerText = "もう一度挑戦する";
  retryBtn.onclick = () => showOpening();
  optionsContainer.appendChild(retryBtn);
}

window.onload = () => {
  showOpening();
};