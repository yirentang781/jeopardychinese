const gameData = [
  {
    category: "纽约与美国地理",
    clues: [
      {
        value: 100,
        question: "纽约市由五个 borough 组成。请说出其中任意一个。",
        answer: "曼哈顿、布鲁克林、皇后区、布朗克斯、斯塔滕岛都可以。",
        explanation: "很多新移民学生最熟悉的是布鲁克林和皇后区。"
      },
      {
        value: 200,
        question: "美国首都不是纽约市。它是哪座城市？",
        answer: "Washington, D.C.（华盛顿哥伦比亚特区）",
        explanation: "很多人容易把纽约当首都，因为纽约更有名、更大。"
      },
      {
        value: 300,
        question: "哪一条河把曼哈顿和新泽西州大致分开？",
        answer: "Hudson River（哈德逊河）",
        explanation: "它也是纽约州历史与贸易发展中的重要水道。"
      },
      {
        value: 400,
        question: "美国共有 50 个州。纽约州位于美国的哪一大区域：东北部、中西部、还是西南部？",
        answer: "东北部（Northeast）",
        explanation: "纽约州是美国东北部的重要州份。"
      },
      {
        value: 500,
        question: "从纽约市往南常见的邻州之一是新泽西州。它的英文名是什么？",
        answer: "New Jersey",
        explanation: "跨州通勤在纽约地区非常常见。"
      }
    ]
  },
  {
    category: "历史与公民",
    clues: [
      {
        value: 100,
        question: "1776 年，美国通过了哪一份著名文件，宣布脱离英国统治？",
        answer: "《独立宣言》（Declaration of Independence）",
        explanation: "这是美国历史课中的核心文件。"
      },
      {
        value: 200,
        question: "美国总统选举中，公民投票通常在星期几举行？",
        answer: "星期二（Tuesday）",
        explanation: "更准确地说，是 11 月第一个星期一之后的星期二。"
      },
      {
        value: 300,
        question: "美国宪法第一修正案保护的一项重要自由是言论自由。请再说出一种它保护的自由。",
        answer: "宗教自由、新闻自由、集会自由、请愿自由都可以。",
        explanation: "这类题适合课堂讨论，不一定只有一个唯一答案。"
      },
      {
        value: 400,
        question: "在美国政府结构中，制定联邦法律的机构叫 Congress。它由哪两个部分组成？",
        answer: "Senate（参议院）和 House of Representatives（众议院）",
        explanation: "这在公民课和 US History 中都很常见。"
      },
      {
        value: 500,
        question: "如果有人想成为美国公民，通常需要先通过哪一类测试，内容包括美国历史与政府基础知识？",
        answer: "公民入籍考试（civics test）",
        explanation: "很多移民家庭会对这类内容有实际兴趣。"
      }
    ]
  },
  {
    category: "英语与语言",
    clues: [
      {
        value: 100,
        question: "英语句子 'She goes to school every day.' 用的是哪一种基础时态？",
        answer: "一般现在时（simple present）",
        explanation: "表示习惯、规律、事实。"
      },
      {
        value: 200,
        question: "在学术写作里，thesis statement 通常指什么？",
        answer: "文章的中心论点或主张。",
        explanation: "它通常出现在引言段中。"
      },
      {
        value: 300,
        question: "请判断：'Their going to the museum was unexpected.' 这里的 their 和 there 哪个才是正确拼写？",
        answer: "their",
        explanation: "their 表示“他们的”，there 表示“那里”或用于存在句。"
      },
      {
        value: 400,
        question: "如果老师说“Use evidence from the text”，这里的 evidence 最接近中文的哪个意思？",
        answer: "证据 / 依据",
        explanation: "阅读和写作考试中非常常见。"
      },
      {
        value: 500,
        question: "在演讲中，如果你先承认对方可能的观点，再说明为什么你的论点更强，这种技巧常叫回应什么？",
        answer: "counterargument（反方观点 / 反驳段）",
        explanation: "高中英语写作和辩论常见。"
      }
    ]
  },
  {
    category: "数学与科学",
    clues: [
      {
        value: 100,
        question: "一次函数 y = 2x + 3 的斜率是多少？",
        answer: "2",
        explanation: "在 y = mx + b 中，m 就是斜率。"
      },
      {
        value: 200,
        question: "水的化学式是什么？",
        answer: "H₂O",
        explanation: "两个氢原子加一个氧原子。"
      },
      {
        value: 300,
        question: "在生物学里，进行光合作用最主要的细胞结构是什么？",
        answer: "叶绿体（chloroplast）",
        explanation: "植物利用光能制造葡萄糖。"
      },
      {
        value: 400,
        question: "一个直角三角形两条直角边分别是 3 和 4，斜边是多少？",
        answer: "5",
        explanation: "由勾股定理 3² + 4² = 5²。"
      },
      {
        value: 500,
        question: "地球大气层中占比最高的气体是什么？",
        answer: "氮气（nitrogen）",
        explanation: "大约占 78%。"
      }
    ]
  },
  {
    category: "校园生活与常识",
    clues: [
      {
        value: 100,
        question: "如果你需要申请大学，老师常说的 GPA 主要指什么？",
        answer: "平均成绩点数（Grade Point Average）",
        explanation: "这是美国高中和大学申请里很关键的指标。"
      },
      {
        value: 200,
        question: "如果你上课迟到，需要向办公室解释原因，这通常是在处理哪一类记录：attendance 还是 cafeteria menu？",
        answer: "attendance",
        explanation: "attendance 指出勤记录。"
      },
      {
        value: 300,
        question: "在美国学校里，guidance counselor 或 school counselor 通常是帮助学生做什么的人？",
        answer: "帮助选课、升学、情绪支持或学校规划的人。",
        explanation: "新移民学生尤其常需要和 counselor 沟通课程与毕业要求。"
      },
      {
        value: 400,
        question: "如果老师怀疑一篇作文直接从网络复制，最可能涉及哪一项学术问题？",
        answer: "plagiarism（抄袭）",
        explanation: "这是美国学校非常重视的学术诚信问题。"
      },
      {
        value: 500,
        question: "在美国高中里，extracurricular activities 指的是哪一类活动？",
        answer: "课外活动，比如社团、运动队、志愿服务等。",
        explanation: "大学申请时，这些经历常常也很重要。"
      }
    ]
  }
];

let score = 0;
let answeredCount = 0;
let currentClue = null;

const board = document.getElementById("board");
const modal = document.getElementById("modal");
const scoreEl = document.getElementById("score");
const answeredCountEl = document.getElementById("answeredCount");
const questionMeta = document.getElementById("questionMeta");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const answerBox = document.getElementById("answerBox");
const answerText = document.getElementById("answerText");
const explanationText = document.getElementById("explanationText");
const showAnswerBtn = document.getElementById("showAnswerBtn");
const correctBtn = document.getElementById("correctBtn");
const wrongBtn = document.getElementById("wrongBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const resetBtn = document.getElementById("resetBtn");

function renderBoard() {
  board.innerHTML = "";

  gameData.forEach((category, categoryIndex) => {
    const column = document.createElement("div");
    column.className = "column";

    const categoryEl = document.createElement("div");
    categoryEl.className = "category";
    categoryEl.textContent = category.category;
    column.appendChild(categoryEl);

    category.clues.forEach((clue, clueIndex) => {
      const btn = document.createElement("button");
      btn.className = "clue";
      btn.textContent = `$${clue.value}`;
      btn.disabled = !!clue.answered;
      btn.addEventListener("click", () => openClue(categoryIndex, clueIndex));
      column.appendChild(btn);
    });

    board.appendChild(column);
  });
}

function openClue(categoryIndex, clueIndex) {
  currentClue = gameData[categoryIndex].clues[clueIndex];
  currentClue.category = gameData[categoryIndex].category;

  questionMeta.textContent = `${currentClue.category} · $${currentClue.value}`;
  questionTitle.textContent = "题目";
  questionText.textContent = currentClue.question;
  answerText.textContent = currentClue.answer;
  explanationText.textContent = currentClue.explanation;

  answerBox.classList.add("hidden");
  showAnswerBtn.classList.remove("hidden");
  correctBtn.classList.add("hidden");
  wrongBtn.classList.add("hidden");
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
  currentClue = null;
}

function markClue(correct) {
  if (!currentClue || currentClue.answered) return;

  currentClue.answered = true;
  answeredCount += 1;
  if (correct) score += currentClue.value;

  scoreEl.textContent = score;
  answeredCountEl.textContent = answeredCount;
  renderBoard();
  closeModal();
}

showAnswerBtn.addEventListener("click", () => {
  answerBox.classList.remove("hidden");
  showAnswerBtn.classList.add("hidden");
  correctBtn.classList.remove("hidden");
  wrongBtn.classList.remove("hidden");
});

correctBtn.addEventListener("click", () => markClue(true));
wrongBtn.addEventListener("click", () => markClue(false));
closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

resetBtn.addEventListener("click", () => {
  gameData.forEach(category => category.clues.forEach(clue => clue.answered = false));
  score = 0;
  answeredCount = 0;
  scoreEl.textContent = score;
  answeredCountEl.textContent = answeredCount;
  closeModal();
  renderBoard();
});

renderBoard();
