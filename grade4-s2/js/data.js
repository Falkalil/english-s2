// بيانات الكتاب التفاعلي — Top Goal 1 – الإنجليزي – الفصل الدراسي الثاني (مولَّد بـ tools/build.py)
export const BOOK = {"title": "Top Goal 1 – الإنجليزي – الفصل الدراسي الثاني", "pages": 107, "w": 1101, "h": 1395, "ltr": true, "creditTop": 43.5, "creditColor": "#1d7f6e"};
export const ORIG = [1, 3, 6, 7, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224];
export const toPdf = p => { const q = p + 4, i = ORIG.indexOf(q); if (i >= 0) return i + 1; const k = ORIG.findIndex(o => o > q); return k < 0 ? ORIG.length : k + 1; };
export const toPrinted = n => (ORIG[n - 1] || n) - 4;
export const TRACKS = {};
export const MODELS = [];
export const TOC = [
{
"t": "المقدّمة",
"items": [
[
"الغلاف",
-3
],
[
"الفهرس (Contents)",
-1
],
[
"Scope and Sequence (الجزء الثاني)",
2
]
]
},
{
"t": "Unit 5: Outdoor Fun — متعةُ الطبيعة",
"items": [
[
"Vocabulary and Grammar 1 · المفردات والقواعد (١)",
58,
"ch"
],
[
"Story · القصة",
62,
"ch"
],
[
"Listening and Speaking · الاستماع والتحدّث",
63,
"ch"
],
[
"Vocabulary and Grammar 2 · المفردات والقواعد (٢)",
64,
"ch"
],
[
"Reading · Word Work and Writing · القراءة والكتابة",
66,
"ch"
],
[
"Integrated Learning · Unit Review · التعلّم المتكامل ومراجعة الوحدة",
68,
"ch"
]
]
},
{
"t": "Unit 6: House Accidents — حوادثُ المنزل",
"items": [
[
"Vocabulary and Grammar 1 · المفردات والقواعد (١)",
70,
"ch"
],
[
"Story · القصة",
74,
"ch"
],
[
"Listening and Speaking · الاستماع والتحدّث",
75,
"ch"
],
[
"Vocabulary and Grammar 2 · المفردات والقواعد (٢)",
76,
"ch"
],
[
"Reading · Word Work and Writing · القراءة والكتابة",
78,
"ch"
],
[
"Integrated Learning · Unit Review · التعلّم المتكامل ومراجعة الوحدة",
80,
"ch"
]
]
},
{
"t": "Unit 7: Wildlife — الحياةُ البرّيّة",
"items": [
[
"Vocabulary and Grammar 1 · المفردات والقواعد (١)",
82,
"ch"
],
[
"Story · القصة",
86,
"ch"
],
[
"Listening and Speaking · الاستماع والتحدّث",
87,
"ch"
],
[
"Vocabulary and Grammar 2 · المفردات والقواعد (٢)",
88,
"ch"
],
[
"Reading · Word Work and Writing · القراءة والكتابة",
90,
"ch"
],
[
"Integrated Learning · Unit Review · التعلّم المتكامل ومراجعة الوحدة",
92,
"ch"
]
]
},
{
"t": "Unit 8: Weather — الطقس",
"items": [
[
"Vocabulary and Grammar 1 · المفردات والقواعد (١)",
94,
"ch"
],
[
"Story · القصة",
98,
"ch"
],
[
"Listening and Speaking · الاستماع والتحدّث",
99,
"ch"
],
[
"Vocabulary and Grammar 2 · المفردات والقواعد (٢)",
100,
"ch"
],
[
"Reading · Word Work and Writing · القراءة والكتابة",
102,
"ch"
],
[
"Integrated Learning · Unit Review · التعلّم المتكامل ومراجعة الوحدة",
104,
"ch"
]
]
},
{
"t": "Goodbye! — وداعًا",
"items": [
[
"Goodbye! The Red Helicopter · وداعًا: المروحيّةُ الحمراء",
106,
"ch"
]
]
},
{
"t": "Vocabulary — المفردات",
"items": [
[
"Vocabulary — Part 2 · مفرداتُ الفصلِ الثاني",
58,
"ch"
]
]
},
{
"t": "Workbook — كتاب التمارين (الجزء الثاني)",
"items": [
[
"Unit 5: Outdoor Fun",
172
],
[
"Unit 6: House Accidents",
184
],
[
"Unit 7: Wildlife",
196
],
[
"Unit 8: Weather",
208
],
[
"Goodbye!",
220
]
]
}
];
export const LESSONS = [
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (Outdoor Fun)",
"from": 5,
"to": 8,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 59,
"to": 59,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 60,
"to": 60,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 61,
"to": 61,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 62,
"to": 62,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5b",
"title": "Story",
"short": "Story (Outdoor Fun)",
"from": 9,
"to": 9,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5b",
"title": "Story",
"short": "Story — Workbook",
"from": 63,
"to": 63,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (Outdoor Fun)",
"from": 10,
"to": 10,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 64,
"to": 64,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (Outdoor Fun)",
"from": 11,
"to": 12,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 65,
"to": 65,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 66,
"to": 66,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (Outdoor Fun)",
"from": 13,
"to": 14,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 67,
"to": 67,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 68,
"to": 68,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (Outdoor Fun)",
"from": 15,
"to": 16,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 69,
"to": 69,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u5f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 70,
"to": 70,
"kind": "lesson",
"ch": 5,
"color": "#2f8f4a"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (House Accidents)",
"from": 17,
"to": 20,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 71,
"to": 71,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 72,
"to": 72,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 73,
"to": 73,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 74,
"to": 74,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6b",
"title": "Story",
"short": "Story (House Accidents)",
"from": 21,
"to": 21,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6b",
"title": "Story",
"short": "Story — Workbook",
"from": 75,
"to": 75,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (House Accidents)",
"from": 22,
"to": 22,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 76,
"to": 76,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (House Accidents)",
"from": 23,
"to": 24,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 77,
"to": 77,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 78,
"to": 78,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (House Accidents)",
"from": 25,
"to": 26,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 79,
"to": 79,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 80,
"to": 80,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (House Accidents)",
"from": 27,
"to": 28,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 81,
"to": 81,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u6f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 82,
"to": 82,
"kind": "lesson",
"ch": 6,
"color": "#c8102e"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (Wildlife)",
"from": 29,
"to": 32,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 83,
"to": 83,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 84,
"to": 84,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 85,
"to": 85,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 86,
"to": 86,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7b",
"title": "Story",
"short": "Story (Wildlife)",
"from": 33,
"to": 33,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7b",
"title": "Story",
"short": "Story — Workbook",
"from": 87,
"to": 87,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (Wildlife)",
"from": 34,
"to": 34,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 88,
"to": 88,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (Wildlife)",
"from": 35,
"to": 36,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 89,
"to": 89,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 90,
"to": 90,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (Wildlife)",
"from": 37,
"to": 38,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 91,
"to": 91,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 92,
"to": 92,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (Wildlife)",
"from": 39,
"to": 40,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 93,
"to": 93,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u7f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 94,
"to": 94,
"kind": "lesson",
"ch": 7,
"color": "#e0592a"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (Weather)",
"from": 41,
"to": 44,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 95,
"to": 95,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 96,
"to": 96,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 97,
"to": 97,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 98,
"to": 98,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8b",
"title": "Story",
"short": "Story (Weather)",
"from": 45,
"to": 45,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8b",
"title": "Story",
"short": "Story — Workbook",
"from": 99,
"to": 99,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (Weather)",
"from": 46,
"to": 46,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 100,
"to": 100,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (Weather)",
"from": 47,
"to": 48,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 101,
"to": 101,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 102,
"to": 102,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (Weather)",
"from": 49,
"to": 50,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 103,
"to": 103,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 104,
"to": 104,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (Weather)",
"from": 51,
"to": 52,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 105,
"to": 105,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "u8f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 106,
"to": 106,
"kind": "lesson",
"ch": 8,
"color": "#1f7ae0"
},
{
"id": "g1",
"title": "Goodbye! The Red Helicopter",
"short": "Goodbye! The Red Helicopter",
"from": 53,
"to": 58,
"kind": "lesson",
"ch": 0,
"color": "#8a3ab8"
},
{
"id": "g1",
"title": "Goodbye! The Red Helicopter",
"short": "Goodbye! The Red Helicopter — Workbook",
"from": 107,
"to": 107,
"kind": "lesson",
"ch": 0,
"color": "#8a3ab8"
},
{
"id": "vocab",
"title": "Vocabulary — Part 2",
"short": "Vocabulary — Part 2",
"from": 5,
"to": 5,
"kind": "lesson",
"ch": 0,
"color": "#0f8b8d"
}
];
