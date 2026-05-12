/* =========================================================
   Chinese Vocabulary Practice
   - Không dùng framework
   - Chỉ cần thêm lesson mới vào mảng lessons bên dưới
   ========================================================= */

/* =======================
   1. Dữ liệu lesson
   ======================= */
const lessons = [
  {
    id: 1,
    name: "Lesson 1",
    words: [
      {
        stt: 1,
        chinese: "你",
        type: "代",
        pinyin: "nǐ",
        hanviet: "nhĩ",
        english: "you (singular)",
        vietnamese: "anh, chị, bạn, ông, bà"
      },
      {
        stt: 2,
        chinese: "好",
        type: "形",
        pinyin: "hǎo",
        hanviet: "hảo",
        english: "good; fine",
        vietnamese: "tốt, đẹp, hay, ngon"
      },
      {
        stt: 2,
        chinese: "你好",
        type: "",
        pinyin: "nǐ hǎo",
        hanviet: "nhĩ hảo",
        english: "Hello! How are you?",
        vietnamese: "xin chào"
      },
      {
        stt: 3,
        chinese: "一",
        type: "数",
        pinyin: "yī",
        hanviet: "nhất",
        english: "one",
        vietnamese: "một"
      },
      {
        stt: 4,
        chinese: "五",
        type: "数",
        pinyin: "wǔ",
        hanviet: "ngũ",
        english: "five",
        vietnamese: "năm"
      },
      {
        stt: 5,
        chinese: "八",
        type: "数",
        pinyin: "bā",
        hanviet: "bát",
        english: "eight",
        vietnamese: "tám"
      },
      {
        stt: 6,
        chinese: "大",
        type: "形",
        pinyin: "dà",
        hanviet: "đại",
        english: "big",
        vietnamese: "to, lớn"
      },
      {
        stt: 7,
        chinese: "不",
        type: "副",
        pinyin: "bù",
        hanviet: "bất",
        english: "not",
        vietnamese: "không, chẳng"
      },
      {
        stt: 8,
        chinese: "口",
        type: "名, 量",
        pinyin: "kǒu",
        hanviet: "khẩu",
        english: "mouth; a classifier for family members",
        vietnamese: "miệng, nhân khẩu"
      },
      {
        stt: 9,
        chinese: "白",
        type: "形",
        pinyin: "bái",
        hanviet: "bạch",
        english: "white",
        vietnamese: "trắng"
      },
      {
        stt: 10,
        chinese: "女",
        type: "形",
        pinyin: "nǚ",
        hanviet: "nữ",
        english: "female; woman",
        vietnamese: "nữ, phụ nữ"
      },
      {
        stt: 11,
        chinese: "马",
        type: "名",
        pinyin: "mǎ",
        hanviet: "mã",
        english: "horse",
        vietnamese: "con ngựa"
      }
    ]
  },
  {
    id: 2,
    name: "Lesson 2",
    words: [
      {
        stt: 1,
        chinese: "忙",
        type: "形",
        pinyin: "máng",
        hanviet: "mang",
        english: "busy",
        vietnamese: "bận"
      },
      {
        stt: 2,
        chinese: "吗",
        type: "助",
        pinyin: "ma",
        hanviet: "ma",
        english: "a particle used at the end of a question",
        vietnamese: "trợ từ nghi vấn"
      },
      {
        stt: 3,
        chinese: "很",
        type: "副",
        pinyin: "hěn",
        hanviet: "ngận, hãn",
        english: "very",
        vietnamese: "rất"
      },
      {
        stt: 4,
        chinese: "汉语",
        type: "名",
        pinyin: "Hànyǔ",
        hanviet: "Hán ngữ",
        english: "Chinese; Chinese language",
        vietnamese: "tiếng Hán, tiếng Hoa"
      },
      {
        stt: 5,
        chinese: "难",
        type: "形",
        pinyin: "nán",
        hanviet: "nan",
        english: "hard; difficult",
        vietnamese: "khó"
      },
      {
        stt: 6,
        chinese: "太",
        type: "副",
        pinyin: "tài",
        hanviet: "thái",
        english: "excessively; too; over",
        vietnamese: "hơi, quá, lắm"
      },
      {
        stt: 7,
        chinese: "爸爸",
        type: "名",
        pinyin: "bàba",
        hanviet: "ba ba",
        english: "dad",
        vietnamese: "bố, ba"
      },
      {
        stt: 8,
        chinese: "妈妈",
        type: "名",
        pinyin: "māma",
        hanviet: "ma ma",
        english: "mum",
        vietnamese: "mẹ, má"
      },
      {
        stt: 9,
        chinese: "他",
        type: "代",
        pinyin: "tā",
        hanviet: "tha",
        english: "he; him",
        vietnamese: "anh ta, ông ấy"
      },
      {
        stt: 10,
        chinese: "她",
        type: "代",
        pinyin: "tā",
        hanviet: "tha",
        english: "she; her",
        vietnamese: "cô ta, bà ấy"
      },
      {
        stt: 11,
        chinese: "男",
        type: "形",
        pinyin: "nán",
        hanviet: "nam",
        english: "male",
        vietnamese: "nam giới, con trai"
      },
      {
        stt: 12,
        chinese: "哥哥",
        type: "名",
        pinyin: "gēge",
        hanviet: "ca ca",
        english: "elder brother",
        vietnamese: "anh trai"
      },
      {
        stt: 13,
        chinese: "弟弟",
        type: "名",
        pinyin: "dìdi",
        hanviet: "đệ đệ",
        english: "younger brother",
        vietnamese: "em trai"
      },
      {
        stt: 14,
        chinese: "妹妹",
        type: "名",
        pinyin: "mèimei",
        hanviet: "muội muội",
        english: "younger sister",
        vietnamese: "em gái"
      }
    ]
  },
  {
    id: 3,
    name: "Lesson 3",
    words: [
      {
        stt: 1,
        chinese: "学",
        type: "动",
        pinyin: "xué",
        hanviet: "học",
        english: "to learn; to study",
        vietnamese: "học"
      },
      {
        stt: 2,
        chinese: "英语",
        type: "名",
        pinyin: "Yīngyǔ",
        hanviet: "Anh ngữ",
        english: "English language",
        vietnamese: "tiếng Anh"
      },
      {
        stt: 3,
        chinese: "阿拉伯语",
        type: "名",
        pinyin: "Ālābóyǔ",
        hanviet: "A lạp bá ngữ",
        english: "Arabic language",
        vietnamese: "tiếng Ả Rập"
      },
      {
        stt: 4,
        chinese: "德语",
        type: "名",
        pinyin: "Déyǔ",
        hanviet: "Đức ngữ",
        english: "German language",
        vietnamese: "tiếng Đức"
      },
      {
        stt: 5,
        chinese: "俄语",
        type: "名",
        pinyin: "Éyǔ",
        hanviet: "Nga ngữ",
        english: "Russian language",
        vietnamese: "tiếng Nga"
      },
      {
        stt: 6,
        chinese: "法语",
        type: "名",
        pinyin: "Fǎyǔ",
        hanviet: "Pháp ngữ",
        english: "French language",
        vietnamese: "tiếng Pháp"
      },
      {
        stt: 7,
        chinese: "韩国语",
        type: "名",
        pinyin: "Hánguóyǔ",
        hanviet: "Hàn quốc ngữ",
        english: "Korean language",
        vietnamese: "tiếng Hàn quốc"
      },
      {
        stt: 8,
        chinese: "日语",
        type: "名",
        pinyin: "Rìyǔ",
        hanviet: "Nhật ngữ",
        english: "Japanese language",
        vietnamese: "tiếng Nhật"
      },
      {
        stt: 9,
        chinese: "西班牙语",
        type: "名",
        pinyin: "Xībānyáyǔ",
        hanviet: "Tây Ban Nha ngữ",
        english: "Spanish language",
        vietnamese: "tiếng Tây Ban Nha"
      },
      {
        stt: 10,
        chinese: "对",
        type: "形",
        pinyin: "duì",
        hanviet: "đối",
        english: "right; OK; correct; true",
        vietnamese: "đúng, được, chắc rồi"
      },
      {
        stt: 11,
        chinese: "明天",
        type: "名",
        pinyin: "míngtiān",
        hanviet: "minh thiên",
        english: "tomorrow",
        vietnamese: "ngày mai"
      },
      {
        stt: 12,
        chinese: "见",
        type: "动",
        pinyin: "jiàn",
        hanviet: "kiến",
        english: "to see",
        vietnamese: "gặp, thấy"
      },
      {
        stt: 13,
        chinese: "去",
        type: "动",
        pinyin: "qù",
        hanviet: "khứ",
        english: "to go",
        vietnamese: "đi, đến"
      },
      {
        stt: 14,
        chinese: "邮局",
        type: "名",
        pinyin: "yóujú",
        hanviet: "bưu cục",
        english: "post office",
        vietnamese: "bưu điện"
      },
      {
        stt: 15,
        chinese: "寄",
        type: "动",
        pinyin: "jì",
        hanviet: "ký",
        english: "to post; to mail; to send by mail",
        vietnamese: "gửi"
      },
      {
        stt: 16,
        chinese: "信",
        type: "名",
        pinyin: "xìn",
        hanviet: "tín",
        english: "letter; mail",
        vietnamese: "thư"
      },
      {
        stt: 17,
        chinese: "银行",
        type: "名",
        pinyin: "yínháng",
        hanviet: "ngân hàng",
        english: "bank",
        vietnamese: "ngân hàng"
      },
      {
        stt: 18,
        chinese: "取",
        type: "动",
        pinyin: "qǔ",
        hanviet: "thủ",
        english: "to draw",
        vietnamese: "rút, cử, nhắc"
      },
      {
        stt: 19,
        chinese: "钱",
        type: "名",
        pinyin: "qián",
        hanviet: "tiền",
        english: "money",
        vietnamese: "tiền"
      },
      {
        stt: 20,
        chinese: "六",
        type: "数",
        pinyin: "liù",
        hanviet: "lục",
        english: "six",
        vietnamese: "sáu"
      },
      {
        stt: 21,
        chinese: "七",
        type: "数",
        pinyin: "qī",
        hanviet: "thất",
        english: "seven",
        vietnamese: "bảy"
      },
      {
        stt: 22,
        chinese: "九",
        type: "数",
        pinyin: "jiǔ",
        hanviet: "cửu",
        english: "nine",
        vietnamese: "chín"
      },
      {
        stt: 23,
        chinese: "北京",
        type: "数",
        pinyin: "Běijīng",
        hanviet: "Bắc Kinh",
        english: "Beijing, capital of China",
        vietnamese: "Bắc Kinh, thủ đô của Trung Quốc"
      }
    ]
  },
  {
    id: 4,
    name: "Lesson 4",
    words: [
      {
        stt: 1,
        chinese: "今天",
        type: "名",
        pinyin: "jīntiān",
        hanviet: "kim thiên",
        english: "today",
        vietnamese: "hôm nay"
      },
      {
        stt: 2,
        chinese: "天",
        type: "名",
        pinyin: "tiān",
        hanviet: "thiên",
        english: "day",
        vietnamese: "ngày"
      },
      {
        stt: 3,
        chinese: "昨天",
        type: "名",
        pinyin: "zuótiān",
        hanviet: "tạc thiên",
        english: "yesterday",
        vietnamese: "hôm qua"
      },
      {
        stt: 4,
        chinese: "星期",
        type: "名",
        pinyin: "xīngqī",
        hanviet: "tinh kỳ",
        english: "week",
        vietnamese: "tuần"
      },
      {
        stt: 5,
        chinese: "星期一",
        type: "名",
        pinyin: "xīngqīyī",
        hanviet: "tinh kỳ nhất",
        english: "Monday",
        vietnamese: "thứ hai"
      },
      {
        stt: 6,
        chinese: "星期二",
        type: "名",
        pinyin: "xīngqī'èr",
        hanviet: "tinh kỳ nhị",
        english: "Tuesday",
        vietnamese: "thứ ba"
      },
      {
        stt: 7,
        chinese: "星期三",
        type: "名",
        pinyin: "xīngqīsān",
        hanviet: "tinh kỳ tam",
        english: "Wednesday",
        vietnamese: "thứ tư"
      },
      {
        stt: 8,
        chinese: "星期四",
        type: "名",
        pinyin: "xīngqīsì",
        hanviet: "tinh kỳ tứ",
        english: "Thursday",
        vietnamese: "thứ năm"
      },
      {
        stt: 9,
        chinese: "星期五",
        type: "名",
        pinyin: "xīngqīwǔ",
        hanviet: "tinh kỳ ngũ",
        english: "Friday",
        vietnamese: "thứ sáu"
      },
      {
        stt: 10,
        chinese: "星期六",
        type: "名",
        pinyin: "xīngqīliù",
        hanviet: "tinh kỳ lục",
        english: "Saturday",
        vietnamese: "thứ bảy"
      },
      {
        stt: 11,
        chinese: "星期天",
        type: "名",
        pinyin: "xīngqītiān",
        hanviet: "tinh kỳ thiên",
        english: "Sunday",
        vietnamese: "chủ nhật"
      },
      {
        stt: 12,
        chinese: "几",
        type: "代",
        pinyin: "jǐ",
        hanviet: "kỷ",
        english: "how many; what; several",
        vietnamese: "mấy, vài"
      },
      {
        stt: 13,
        chinese: "二",
        type: "数",
        pinyin: "èr",
        hanviet: "nhị",
        english: "two",
        vietnamese: "hai"
      },
      {
        stt: 14,
        chinese: "三",
        type: "数",
        pinyin: "sān",
        hanviet: "tam",
        english: "three",
        vietnamese: "ba"
      },
      {
        stt: 15,
        chinese: "四",
        type: "数",
        pinyin: "sì",
        hanviet: "tứ",
        english: "four",
        vietnamese: "bốn"
      },
      {
        stt: 16,
        chinese: "哪儿",
        type: "代",
        pinyin: "nǎr",
        hanviet: "ná nhi",
        english: "where",
        vietnamese: "ở đâu"
      },
      {
        stt: 17,
        chinese: "那儿",
        type: "代",
        pinyin: "nàr",
        hanviet: "na nhi",
        english: "there",
        vietnamese: "ở đó, nơi đó, chỗ kia"
      },
      {
        stt: 18,
        chinese: "我",
        type: "代",
        pinyin: "wǒ",
        hanviet: "ngã",
        english: "I; me",
        vietnamese: "tôi, tao, ta..."
      },
      {
        stt: 19,
        chinese: "回",
        type: "动",
        pinyin: "huí",
        hanviet: "hồi",
        english: "to go back to",
        vietnamese: "về, trở về, quay về"
      },
      {
        stt: 20,
        chinese: "学校",
        type: "名",
        pinyin: "xuéxiào",
        hanviet: "học hiệu",
        english: "school",
        vietnamese: "trường học"
      },
      {
        stt: 21,
        chinese: "再见",
        type: "动",
        pinyin: "zàijiàn",
        hanviet: "tái kiến",
        english: "goodbye",
        vietnamese: "tạm biệt"
      },
      {
        stt: 22,
        chinese: "对不起",
        type: "",
        pinyin: "duì bu qǐ",
        hanviet: "đối bất khởi",
        english: "I'm sorry; sorry; excuse me",
        vietnamese: "xin lỗi"
      },
      {
        stt: 23,
        chinese: "没关系",
        type: "",
        pinyin: "méi guānxi",
        hanviet: "một quan hệ",
        english: "doesn't matter; don't mind; that's all right",
        vietnamese: "không có gì"
      },
      {
        stt: 24,
        chinese: "天安门",
        type: "",
        pinyin: "Tiān'ānmén",
        hanviet: "Thiên An Môn",
        english: "Tian'anmen; name of a square",
        vietnamese: "Thiên An Môn"
      }
    ]
  }
  // Thêm lesson mới theo mẫu:
  // {
  //   id: 2,
  //   name: "Lesson 2",
  //   words: [
  //     { stt: 1, chinese: "...", type: "...", pinyin: "...", hanviet: "...", english: "...", vietnamese: "..." }
  //   ]
  // }
];

/* =======================
   2. Trạng thái chương trình
   ======================= */
let selectedLessonIds = [];
let selectedWords = [];
let part1Questions = [];
let part2Questions = [];
let allQuestions = [];
let currentIndex = 0;
let score = {
  answered: 0,
  correct: 0,
  wrong: 0,
  wrongItems: []
};

let selectedLeftId = null;
let selectedRightId = null;
let matchingPairs = [];

/* =======================
   3. DOM helpers
   ======================= */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const setupScreen = $("#setupScreen");
const practiceScreen = $("#practiceScreen");
const resultScreen = $("#resultScreen");
const lessonList = $("#lessonList");
const setupMessage = $("#setupMessage");
const startBtn = $("#startBtn");
const checkBtn = $("#checkBtn");
const nextBtn = $("#nextBtn");

/* =======================
   4. Hàm tiện ích
   ======================= */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showMessage(message) {
  setupMessage.textContent = message;
  setupMessage.classList.remove("hidden");
}

function hideMessage() {
  setupMessage.classList.add("hidden");
  setupMessage.textContent = "";
}

/* =======================
   5. Render chọn lesson
   ======================= */
function renderLessonList() {
  const mode = getPracticeMode();
  lessonList.innerHTML = lessons
    .map((lesson, index) => {
      const inputType = mode === "single" ? "radio" : "checkbox";
      const inputName = mode === "single" ? "lessonChoice" : "lessonChoiceMultiple";
      const checked = index === 0 ? "checked" : "";

      return `
        <label class="lesson-item">
          <input type="${inputType}" name="${inputName}" value="${lesson.id}" ${checked} />
          <span class="lesson-meta">
            <strong>${escapeHtml(lesson.name)}</strong>
            <small>${lesson.words.length} từ vựng</small>
          </span>
        </label>
      `;
    })
    .join("");
}

function getPracticeMode() {
  return $("input[name='practiceMode']:checked").value;
}

function getSelectedLessonIds() {
  return $$("#lessonList input:checked").map((input) => Number(input.value));
}

function getWordsFromLessons(ids) {
  return lessons
    .filter((lesson) => ids.includes(lesson.id))
    .flatMap((lesson) => lesson.words.map((word) => ({ ...word, lessonName: lesson.name })));
}

function updateModeCards() {
  const mode = getPracticeMode();
  $$(".mode-card").forEach((card) => card.classList.remove("active"));
  $(`#mode${mode === "single" ? "Single" : "Multiple"}`).closest(".mode-card").classList.add("active");
}

/* =======================
   6. Tạo câu hỏi Phần 1
   ======================= */
function createPart1Questions(words) {
  const questions = [];

  // Mỗi từ chắc chắn xuất hiện ít nhất 2 lần bằng hai dạng khác nhau nếu có thể.
  words.forEach((word) => {
    const availableBuilders = shuffleArray([
      buildChineseToVietnamese,
      buildChineseToPinyin,
      buildChineseToHanviet,
      buildVietnameseToChinese,
      buildPinyinToChinese,
      buildHanvietToChinese,
      buildTrueFalse,
      buildMultipleChoice
    ]);

    questions.push(availableBuilders[0](word, words));
    questions.push(availableBuilders[1](word, words));
  });

  // Thêm dạng nối cột theo nhóm 5 từ để bài tập đa dạng hơn.
  const shuffledWords = shuffleArray(words);
  for (let i = 0; i < shuffledWords.length; i += 5) {
    const group = shuffledWords.slice(i, i + 5);
    if (group.length >= 2) {
      questions.push(buildMatching(group));
    }
  }

  return shuffleArray(questions);
}

function createOptions(correctAnswer, words, field) {
  const wrongAnswers = shuffleArray(
    words
      .map((word) => word[field])
      .filter((value) => value && value !== correctAnswer)
  ).slice(0, 3);

  return shuffleArray([correctAnswer, ...wrongAnswers]);
}

function buildBasicQuestion({ type, label, prompt, answer, options, word }) {
  return {
    part: 1,
    type,
    label,
    prompt,
    answer,
    options,
    word
  };
}

function buildChineseToVietnamese(word, words) {
  return buildBasicQuestion({
    type: "multiple_choice",
    label: "Tiếng Trung → Nghĩa tiếng Việt",
    prompt: `"${word.chinese}" nghĩa tiếng Việt là gì?`,
    answer: word.vietnamese,
    options: createOptions(word.vietnamese, words, "vietnamese"),
    word
  });
}

function buildChineseToPinyin(word, words) {
  return buildBasicQuestion({
    type: "multiple_choice",
    label: "Tiếng Trung → Pinyin",
    prompt: `Pinyin của "${word.chinese}" là gì?`,
    answer: word.pinyin,
    options: createOptions(word.pinyin, words, "pinyin"),
    word
  });
}

function buildChineseToHanviet(word, words) {
  return buildBasicQuestion({
    type: "multiple_choice",
    label: "Tiếng Trung → Hán Việt",
    prompt: `Hán Việt của "${word.chinese}" là gì?`,
    answer: word.hanviet,
    options: createOptions(word.hanviet, words, "hanviet"),
    word
  });
}

function buildVietnameseToChinese(word, words) {
  return buildBasicQuestion({
    type: "multiple_choice",
    label: "Nghĩa tiếng Việt → Tiếng Trung",
    prompt: `Từ tiếng Trung tương ứng với "${word.vietnamese}" là gì?`,
    answer: word.chinese,
    options: createOptions(word.chinese, words, "chinese"),
    word
  });
}

function buildPinyinToChinese(word, words) {
  return buildBasicQuestion({
    type: "multiple_choice",
    label: "Pinyin → Tiếng Trung",
    prompt: `Từ tiếng Trung có pinyin "${word.pinyin}" là gì?`,
    answer: word.chinese,
    options: createOptions(word.chinese, words, "chinese"),
    word
  });
}

function buildHanvietToChinese(word, words) {
  return buildBasicQuestion({
    type: "multiple_choice",
    label: "Hán Việt → Tiếng Trung",
    prompt: `Từ tiếng Trung có Hán Việt "${word.hanviet}" là gì?`,
    answer: word.chinese,
    options: createOptions(word.chinese, words, "chinese"),
    word
  });
}

function buildMultipleChoice(word, words) {
  const fields = ["vietnamese", "pinyin", "hanviet", "chinese"];
  const field = getRandomItem(fields);

  if (field === "chinese") {
    return buildVietnameseToChinese(word, words);
  }

  const labelMap = {
    vietnamese: "ABCD: Nghĩa tiếng Việt",
    pinyin: "ABCD: Pinyin",
    hanviet: "ABCD: Hán Việt"
  };

  const promptMap = {
    vietnamese: `"${word.chinese}" nghĩa tiếng Việt là gì?`,
    pinyin: `Pinyin của "${word.chinese}" là gì?`,
    hanviet: `Hán Việt của "${word.chinese}" là gì?`
  };

  return buildBasicQuestion({
    type: "multiple_choice",
    label: labelMap[field],
    prompt: promptMap[field],
    answer: word[field],
    options: createOptions(word[field], words, field),
    word
  });
}

function buildTrueFalse(word, words) {
  const shouldBeTrue = Math.random() > 0.5;
  const wrongWord = getRandomItem(words.filter((item) => item.chinese !== word.chinese)) || word;
  const shownMeaning = shouldBeTrue ? word.vietnamese : wrongWord.vietnamese;

  return {
    part: 1,
    type: "true_false",
    label: "Đúng / Sai",
    prompt: `"${word.chinese}" có nghĩa là "${shownMeaning}".`,
    answer: shouldBeTrue ? "true" : "false",
    shownMeaning,
    word
  };
}

function buildMatching(group) {
  const rightField = getRandomItem(["vietnamese", "pinyin", "hanviet"]);
  const rightLabelMap = {
    vietnamese: "Nghĩa tiếng Việt",
    pinyin: "Pinyin",
    hanviet: "Hán Việt"
  };

  return {
    part: 1,
    type: "matching",
    label: `Nối cột: Tiếng Trung → ${rightLabelMap[rightField]}`,
    prompt: "Chọn một mục bên trái rồi chọn nghĩa tương ứng bên phải.",
    rightField,
    leftItems: group.map((word, index) => ({ id: `L${index}`, text: word.chinese, word })),
    rightItems: shuffleArray(group.map((word, index) => ({ id: `R${index}`, text: word[rightField], word })))
  };
}

/* =======================
   7. Tạo câu hỏi Phần 2
   ======================= */
function createPart2Questions(words) {
  return shuffleArray(
    words.map((word) => ({
      part: 2,
      type: "typing",
      label: "Gõ từ tiếng Trung",
      prompt: `Gõ từ tiếng Trung có nghĩa là: "${word.vietnamese}"`,
      answer: word.chinese,
      word
    }))
  );
}

/* =======================
   8. Bắt đầu, reset, cập nhật UI
   ======================= */
function startPractice() {
  hideMessage();
  selectedLessonIds = getSelectedLessonIds();

  if (selectedLessonIds.length === 0) {
    showMessage("Vui lòng chọn ít nhất một lesson trước khi bắt đầu.");
    return;
  }

  selectedWords = getWordsFromLessons(selectedLessonIds);

  if (selectedWords.length < 2) {
    showMessage("Cần ít nhất 2 từ vựng để tạo đáp án nhiễu cho bài tập.");
    return;
  }

  part1Questions = createPart1Questions(selectedWords);
  part2Questions = createPart2Questions(selectedWords);
  allQuestions = [...part1Questions, ...part2Questions];
  currentIndex = 0;
  score = { answered: 0, correct: 0, wrong: 0, wrongItems: [] };

  setupScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  practiceScreen.classList.remove("hidden");

  const selectedLessonNames = lessons
    .filter((lesson) => selectedLessonIds.includes(lesson.id))
    .map((lesson) => lesson.name)
    .join(" + ");

  $("#practiceTitle").textContent = selectedLessonNames;
  renderCurrentQuestion();
  updateStats();
}

function updateStats() {
  $("#totalQuestions").textContent = allQuestions.length;
  $("#answeredQuestions").textContent = score.answered;
  $("#correctCount").textContent = score.correct;
  $("#wrongCount").textContent = score.wrong;

  const percent = allQuestions.length ? (score.answered / allQuestions.length) * 100 : 0;
  $("#progressBar").style.width = `${percent}%`;

  const question = allQuestions[currentIndex];
  $("#currentPartLabel").textContent = question?.part === 1 ? "Phần 1: Nhận diện từ vựng" : "Phần 2: Gõ từ tiếng Trung";
}

function renderCurrentQuestion() {
  const question = allQuestions[currentIndex];

  if (!question) {
    showResult();
    return;
  }

  selectedLeftId = null;
  selectedRightId = null;
  matchingPairs = [];

  $("#questionType").textContent = question.label;
  $("#questionText").textContent = question.prompt;
  $("#questionIndex").textContent = `${currentIndex + 1}/${allQuestions.length}`;
  $("#feedback").className = "feedback hidden";
  $("#feedback").innerHTML = "";
  checkBtn.disabled = false;
  nextBtn.disabled = true;

  if (question.type === "multiple_choice") renderMultipleChoice(question);
  if (question.type === "true_false") renderTrueFalse(question);
  if (question.type === "matching") renderMatching(question);
  if (question.type === "typing") renderTyping(question);

  updateStats();
}

/* =======================
   9. Render từng dạng câu hỏi
   ======================= */
function renderMultipleChoice(question) {
  const letters = ["A", "B", "C", "D"];
  $("#answerArea").innerHTML = `
    <div class="option-grid">
      ${question.options
        .map(
          (option, index) => `
            <label class="option">
              <input type="radio" name="answer" value="${escapeHtml(option)}" />
              <strong>${letters[index]}.</strong>
              <span>${escapeHtml(option)}</span>
            </label>
          `
        )
        .join("")}
    </div>
  `;
}

function renderTrueFalse(question) {
  $("#answerArea").innerHTML = `
    <div class="option-grid">
      <label class="option">
        <input type="radio" name="answer" value="true" />
        <strong>Đúng</strong>
      </label>
      <label class="option">
        <input type="radio" name="answer" value="false" />
        <strong>Sai</strong>
      </label>
    </div>
  `;
}

function renderTyping(question) {
  $("#answerArea").innerHTML = `
    <input id="typingAnswer" class="text-answer" type="text" placeholder="Nhập chữ Hán tại đây..." autocomplete="off" />
  `;
  setTimeout(() => $("#typingAnswer")?.focus(), 0);
}

function renderMatching(question) {
  $("#answerArea").innerHTML = `
    <div class="matching-board">
      <div class="match-col">
        <h3>Cột trái</h3>
        ${question.leftItems
          .map(
            (item) => `
              <button class="match-item left" data-left-id="${item.id}">
                ${escapeHtml(item.text)}
              </button>
            `
          )
          .join("")}
      </div>
      <div class="match-col">
        <h3>Cột phải</h3>
        ${question.rightItems
          .map(
            (item) => `
              <button class="match-item right" data-right-id="${item.id}">
                ${escapeHtml(item.text)}
              </button>
            `
          )
          .join("")}
      </div>
    </div>
    <div class="pair-list" id="pairList">
      <strong>Cặp đã nối:</strong>
      <p>Chưa có cặp nào.</p>
    </div>
  `;

  $$(".match-item.left").forEach((btn) => {
    btn.addEventListener("click", () => selectMatchingLeft(btn, question));
  });

  $$(".match-item.right").forEach((btn) => {
    btn.addEventListener("click", () => selectMatchingRight(btn, question));
  });
}

function selectMatchingLeft(button, question) {
  selectedLeftId = button.dataset.leftId;
  $$(".match-item.left").forEach((btn) => btn.classList.remove("selected"));
  button.classList.add("selected");
  tryCreatePair(question);
}

function selectMatchingRight(button, question) {
  selectedRightId = button.dataset.rightId;
  $$(".match-item.right").forEach((btn) => btn.classList.remove("selected"));
  button.classList.add("selected");
  tryCreatePair(question);
}

function tryCreatePair(question) {
  if (!selectedLeftId || !selectedRightId) return;

  const existingLeft = matchingPairs.some((pair) => pair.leftId === selectedLeftId);
  const existingRight = matchingPairs.some((pair) => pair.rightId === selectedRightId);

  if (!existingLeft && !existingRight) {
    matchingPairs.push({ leftId: selectedLeftId, rightId: selectedRightId });
  }

  selectedLeftId = null;
  selectedRightId = null;
  $$(".match-item").forEach((btn) => btn.classList.remove("selected"));

  renderPairList(question);
}

function renderPairList(question) {
  const pairList = $("#pairList");

  if (matchingPairs.length === 0) {
    pairList.innerHTML = `<strong>Cặp đã nối:</strong><p>Chưa có cặp nào.</p>`;
    return;
  }

  const html = matchingPairs
    .map((pair, index) => {
      const left = question.leftItems.find((item) => item.id === pair.leftId);
      const right = question.rightItems.find((item) => item.id === pair.rightId);
      return `<p>${index + 1}. ${escapeHtml(left.text)} → ${escapeHtml(right.text)}</p>`;
    })
    .join("");

  pairList.innerHTML = `<strong>Cặp đã nối:</strong>${html}`;
}

/* =======================
   10. Kiểm tra đáp án
   ======================= */
function checkAnswer() {
  const question = allQuestions[currentIndex];
  let isCorrect = false;
  let userAnswer = "";
  let detailHtml = "";

  if (question.type === "multiple_choice" || question.type === "true_false") {
    const checked = $("input[name='answer']:checked");
    if (!checked) {
      showFeedback(false, "Bạn chưa chọn đáp án.", false);
      return;
    }
    userAnswer = checked.value;
    isCorrect = userAnswer === question.answer;
  }

  if (question.type === "typing") {
    const input = $("#typingAnswer");
    userAnswer = input.value.trim();
    if (!userAnswer) {
      showFeedback(false, "Bạn chưa nhập đáp án.", false);
      return;
    }
    isCorrect = userAnswer === question.answer;
  }

  if (question.type === "matching") {
    if (matchingPairs.length < question.leftItems.length) {
      showFeedback(false, `Bạn cần nối đủ ${question.leftItems.length} cặp trước khi kiểm tra.`, false);
      return;
    }

    const checkedPairs = matchingPairs.map((pair) => {
      const left = question.leftItems.find((item) => item.id === pair.leftId);
      const right = question.rightItems.find((item) => item.id === pair.rightId);
      return {
        left,
        right,
        correct: left.word.chinese === right.word.chinese
      };
    });

    isCorrect = checkedPairs.every((pair) => pair.correct);
    userAnswer = checkedPairs.map((pair) => `${pair.left.text} → ${pair.right.text}`).join("; ");
    detailHtml = checkedPairs
      .map((pair) => {
        const mark = pair.correct ? "✅" : "❌";
        const correctText = pair.left.word[question.rightField];
        return `<p>${mark} ${escapeHtml(pair.left.text)} → ${escapeHtml(pair.right.text)} ${pair.correct ? "" : `(đúng: ${escapeHtml(correctText)})`}</p>`;
      })
      .join("");
  }

  score.answered += 1;

  if (isCorrect) {
    score.correct += 1;
  } else {
    score.wrong += 1;
    score.wrongItems.push({ question, userAnswer });
  }

  const correctHtml = getCorrectAnswerHtml(question);
  const feedbackHtml = isCorrect
    ? `Chính xác!${detailHtml}`
    : `Chưa đúng.<br>${correctHtml}${detailHtml}`;

  showFeedback(isCorrect, feedbackHtml, true);
  checkBtn.disabled = true;
  nextBtn.disabled = false;
  updateStats();
}

function showFeedback(isCorrect, html, countAsAnswer = true) {
  const feedback = $("#feedback");
  feedback.className = `feedback ${isCorrect ? "correct" : "wrong"}`;
  feedback.innerHTML = html;

  // countAsAnswer giữ lại để phân biệt lỗi chưa chọn đáp án và kết quả thật nếu cần mở rộng.
  void countAsAnswer;
}

function getCorrectAnswerHtml(question) {
  if (question.type === "true_false") {
    return `<strong>Đáp án đúng:</strong> ${question.answer === "true" ? "Đúng" : "Sai"}<br>`;
  }

  if (question.type === "typing") {
    return `
      <strong>Đáp án đúng:</strong><br>
      Tiếng Trung: ${escapeHtml(question.word.chinese)}<br>
      Pinyin: ${escapeHtml(question.word.pinyin)}<br>
      Hán Việt: ${escapeHtml(question.word.hanviet)}<br>
      Nghĩa tiếng Việt: ${escapeHtml(question.word.vietnamese)}<br>
    `;
  }

  if (question.type === "matching") {
    return `<strong>Đáp án đúng:</strong><br>`;
  }

  return `<strong>Đáp án đúng:</strong> ${escapeHtml(question.answer)}<br>`;
}

function nextQuestion() {
  currentIndex += 1;
  renderCurrentQuestion();
}

/* =======================
   11. Kết quả cuối cùng
   ======================= */
function showResult() {
  practiceScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = score.answered;
  const rate = total ? Math.round((score.correct / total) * 100) : 0;

  $("#resultTotal").textContent = total;
  $("#resultCorrect").textContent = score.correct;
  $("#resultWrong").textContent = score.wrong;
  $("#resultRate").textContent = `${rate}%`;

  renderWrongList();
}

function renderWrongList() {
  const wrongList = $("#wrongList");

  if (score.wrongItems.length === 0) {
    wrongList.innerHTML = `<div class="wrong-item">Tuyệt vời! Bạn không sai câu nào.</div>`;
    return;
  }

  wrongList.innerHTML = score.wrongItems
    .map(({ question, userAnswer }, index) => {
      const word = question.word;

      if (!word && question.type === "matching") {
        return `
          <div class="wrong-item">
            <strong>Câu ${index + 1}: ${escapeHtml(question.label)}</strong>
            <p>${escapeHtml(question.prompt)}</p>
            <p>Hãy luyện lại nhóm nối cột này.</p>
          </div>
        `;
      }

      return `
        <div class="wrong-item">
          <strong>Câu ${index + 1}: ${escapeHtml(question.label)}</strong>
          <p>${escapeHtml(question.prompt)}</p>
          <p>Bạn trả lời: ${escapeHtml(userAnswer || "Không có")}</p>
          <p>Đúng: ${escapeHtml(question.answer || word?.chinese || "Xem lại cặp nối")}</p>
          ${word ? `<p>${escapeHtml(word.chinese)} · ${escapeHtml(word.pinyin)} · ${escapeHtml(word.hanviet)} · ${escapeHtml(word.vietnamese)}</p>` : ""}
        </div>
      `;
    })
    .join("");
}

function retryCurrentLessons() {
  part1Questions = createPart1Questions(selectedWords);
  part2Questions = createPart2Questions(selectedWords);
  allQuestions = [...part1Questions, ...part2Questions];
  currentIndex = 0;
  score = { answered: 0, correct: 0, wrong: 0, wrongItems: [] };
  resultScreen.classList.add("hidden");
  practiceScreen.classList.remove("hidden");
  renderCurrentQuestion();
  updateStats();
}

function chooseAnotherLesson() {
  resultScreen.classList.add("hidden");
  practiceScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
  hideMessage();
}

/* =======================
   12. Gắn sự kiện
   ======================= */
function bindEvents() {
  $$("input[name='practiceMode']").forEach((radio) => {
    radio.addEventListener("change", () => {
      updateModeCards();
      renderLessonList();
      hideMessage();
    });
  });

  startBtn.addEventListener("click", startPractice);
  checkBtn.addEventListener("click", checkAnswer);
  nextBtn.addEventListener("click", nextQuestion);
  $("#retryBtn").addEventListener("click", retryCurrentLessons);
  $("#chooseAgainBtn").addEventListener("click", chooseAnotherLesson);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !practiceScreen.classList.contains("hidden")) {
      if (!checkBtn.disabled) checkAnswer();
      else if (!nextBtn.disabled) nextQuestion();
    }
  });
}

/* =======================
   13. Khởi tạo
   ======================= */
function init() {
  updateModeCards();
  renderLessonList();
  bindEvents();
}

init();
