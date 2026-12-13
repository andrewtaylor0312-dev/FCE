// data/books-data.js

const BOOKS_DATA = [
  {
    id: "open-world-b2",
    title: "Open World B2",
    level: "B2",
    units: [
      {
        id: "u-starter",
        code: "S",
        number: 0,
        title: "Starter",
        overview: "Khởi động và ôn tập nền tảng trước khi vào các chủ đề chính.",
        vocabulary: [
          {
            term: "",
            ipa: "",
            pos: "",
            meaningVi: "",
            exampleEn: "",
            exampleVi: "",
            wubnNote: "" // Ghi chú cách dùng tự nhiên, linh hoạt theo ngữ cảnh
          }
        ],
        grammar: [
          {
            topic: "",
            summary: "",
            structure: "",
            examples: [
              { en: "", vi: "", note: "" }
            ],
            commonMistakes: []
          }
        ],
        skills: {
          reading: "",
          listening: "",
          writing: "",
          speaking: ""
        },
        practice: [
          {
            type: "fill-in-blank", // hoặc "multiple-choice"
            question: "",
            options: [],
            answer: "",
            explanation: ""
          }
        ]
      },
      {
        id: "u-01",
        code: "1",
        number: 1,
        title: "First impressions",
        overview: "",
        vocabulary: [],
        grammar: [],
        skills: {
          reading: "",
          listening: "",
          writing: "",
          speaking: ""
        },
        practice: []
      }
      // Tiếp tục Unit 2 -> Unit 14 theo đúng cấu trúc này
    ]
  }
];

window.BOOKS_DATA = BOOKS_DATA;
