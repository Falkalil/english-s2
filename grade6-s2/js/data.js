// بيانات الكتاب التفاعلي — Top Goal 3 – الإنجليزي – الفصل الدراسي الثاني (مولَّد بـ tools/build.py)
export const BOOK = {"title": "Top Goal 3 – الإنجليزي – الفصل الدراسي الثاني", "pages": 113, "w": 1101, "h": 1395, "ltr": true, "creditTop": 43.5, "creditColor": "#6a2c91"};
export const ORIG = [1, 3, 6, 7, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 117, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229];
export const toPdf = p => { const q = p + 4, i = ORIG.indexOf(q); if (i >= 0) return i + 1; const k = ORIG.findIndex(o => o > q); return k < 0 ? ORIG.length : k + 1; };
export const toPrinted = n => (ORIG[n - 1] || n) - 4;
export const TRACKS = {"5": [[17.73, 22.39, "SB-5.1", "Student's Book \u00b7 Track 5.1"], [17.74, 24.73, "SB-5.2", "Student's Book \u00b7 Track 5.2"]], "8": [[14.03, 11.07, "SB-5.3", "Student's Book \u00b7 Track 5.3"], [14.15, 31.12, "SB-5.4", "Student's Book \u00b7 Track 5.4"]], "9": [[14.02, 23.0, "SB-5.5", "Student's Book \u00b7 Track 5.5"]], "10": [[14.03, 51.62, "SB-5.6", "Student's Book \u00b7 Track 5.6"]], "11": [[14.03, 11.05, "SB-5.7", "Student's Book \u00b7 Track 5.7"], [13.94, 55.87, "SB-5.8", "Student's Book \u00b7 Track 5.8"]], "17": [[13.97, 22.39, "SB-6.1", "Student's Book \u00b7 Track 6.1"], [14.0, 25.08, "SB-6.2", "Student's Book \u00b7 Track 6.2"]], "18": [[23.81, 53.91, "SB-6.3", "Student's Book \u00b7 Track 6.3"], [23.81, 79.32, "SB-6.4", "Student's Book \u00b7 Track 6.4"], [55.0, 79.3, "SB-6.4k", "Karaoke \u00b7 Student\u2019s Book p. 71"]], "22": [[14.02, 33.74, "SB-6.6", "Student's Book \u00b7 Track 6.6"]], "23": [[14.14, 57.64, "SB-6.8", "Student's Book \u00b7 Track 6.8"], [14.02, 11.05, "SB-6.7", "Student's Book \u00b7 Track 6.7"]], "29": [[17.72, 22.39, "SB-7.1", "Student's Book \u00b7 Track 7.1"], [17.72, 24.72, "SB-7.2", "Student's Book \u00b7 Track 7.2"]], "31": [[14.03, 64.65, "SB-7.4", "Student's Book \u00b7 Track 7.4"], [14.03, 36.1, "SB-7.3", "Student's Book \u00b7 Track 7.3"]], "33": [[14.04, 18.73, "SB-7.5", "Student's Book \u00b7 Track 7.5"]], "35": [[14.04, 11.14, "SB-7.7", "Student's Book \u00b7 Track 7.7"], [14.02, 58.24, "SB-7.8", "Student's Book \u00b7 Track 7.8"]], "41": [[17.72, 22.39, "SB-8.1", "Student's Book \u00b7 Track 8.1"], [61.38, 22.39, "SB-8.2", "Student's Book \u00b7 Track 8.2"]], "44": [[14.03, 11.33, "SB-8.3", "Student's Book \u00b7 Track 8.3"], [14.03, 32.29, "SB-8.4", "Student's Book \u00b7 Track 8.4"], [46.0, 32.3, "SB-8.4k", "Karaoke \u00b7 Student\u2019s Book p. 97"]], "46": [[14.02, 48.03, "SB-8.6", "Student's Book \u00b7 Track 8.6"]], "47": [[14.04, 11.05, "SB-8.7", "Student's Book \u00b7 Track 8.7"], [14.02, 64.4, "SB-8.8", "Student's Book \u00b7 Track 8.8"]], "53": [[14.01, 18.21, "SB-G.1", "Student's Book \u00b7 Track G.1"]], "55": [[14.44, 8.26, "SB-G.2", "Student's Book \u00b7 Track G.2"]], "61": [[14.02, 11.35, "WB-5.1", "Workbook \u00b7 Track 5.1"]], "65": [[14.13, 10.87, "WB-5.2", "Workbook \u00b7 Track 5.2"], [14.02, 75.44, "WB-5.3", "Workbook \u00b7 Track 5.3"]], "70": [[14.02, 10.5, "WB-5.4", "Workbook \u00b7 Track 5.4"]], "71": [[14.02, 11.12, "WB-5.5", "Workbook \u00b7 Track 5.5"]], "77": [[14.13, 10.87, "WB-6.1", "Workbook \u00b7 Track 6.1"], [14.02, 21.54, "WB-6.2", "Workbook \u00b7 Track 6.2"]], "82": [[14.02, 10.5, "WB-6.3", "Workbook \u00b7 Track 6.3"]], "89": [[14.13, 10.87, "WB-7.1", "Workbook \u00b7 Track 7.1"], [14.02, 58.05, "WB-7.2", "Workbook \u00b7 Track 7.2"]], "94": [[14.02, 10.5, "WB-7.3", "Workbook \u00b7 Track 7.3"]], "101": [[14.13, 10.87, "WB-8.1", "Workbook \u00b7 Track 8.1"], [14.02, 33.12, "WB-8.2", "Workbook \u00b7 Track 8.2"]], "106": [[14.02, 10.94, "WB-8.3", "Workbook \u00b7 Track 8.3"]], "58": [[38.0, 6.4, "SB-G.3", "Student\u2019s Book \u00b7 p. 111 Ex. 9 \u2014 Listen and sing"], [45.0, 6.4, "SB-G.4", "Student\u2019s Book \u00b7 p. 111 Ex. 10 \u2014 Listen again and sing"], [52.0, 6.4, "SB-G.5", "Karaoke \u00b7 Student\u2019s Book p. 111"]]};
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
"t": "Unit 5: World Sports — رياضاتُ العالم",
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
"t": "Unit 6: Environments — البيئات",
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
"t": "Unit 7: Styles — الأزياء والأنماط",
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
"t": "Unit 8: Recent Events — أحداثٌ حديثة",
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
"Goodbye! The All Sorts’ Snowy Adventure · وداعًا: مغامرةُ الـ All Sorts الثلجيّة",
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
113,
"ch"
]
]
},
{
"t": "Workbook — كتاب التمارين (الجزء الثاني)",
"items": [
[
"Unit 5: World Sports",
172
],
[
"Unit 6: Environments",
184
],
[
"Unit 7: Styles",
196
],
[
"Unit 8: Recent Events",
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
"short": "Vocabulary and Grammar 1 (World Sports)",
"from": 5,
"to": 8,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 60,
"to": 60,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 61,
"to": 61,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 62,
"to": 62,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 63,
"to": 63,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5b",
"title": "Story",
"short": "Story (World Sports)",
"from": 9,
"to": 9,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5b",
"title": "Story",
"short": "Story — Workbook",
"from": 64,
"to": 64,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (World Sports)",
"from": 10,
"to": 10,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 65,
"to": 65,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (World Sports)",
"from": 11,
"to": 12,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 66,
"to": 66,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 67,
"to": 67,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (World Sports)",
"from": 13,
"to": 14,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 68,
"to": 68,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 69,
"to": 69,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (World Sports)",
"from": 15,
"to": 16,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 70,
"to": 70,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u5f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 71,
"to": 71,
"kind": "lesson",
"ch": 5,
"color": "#8a3ab8"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (Environments)",
"from": 17,
"to": 20,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 72,
"to": 72,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 73,
"to": 73,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 74,
"to": 74,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 75,
"to": 75,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6b",
"title": "Story",
"short": "Story (Environments)",
"from": 21,
"to": 21,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6b",
"title": "Story",
"short": "Story — Workbook",
"from": 76,
"to": 76,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (Environments)",
"from": 22,
"to": 22,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 77,
"to": 77,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (Environments)",
"from": 23,
"to": 24,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 78,
"to": 78,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 79,
"to": 79,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (Environments)",
"from": 25,
"to": 26,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 80,
"to": 80,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 81,
"to": 81,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (Environments)",
"from": 27,
"to": 28,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 82,
"to": 82,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u6f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 83,
"to": 83,
"kind": "lesson",
"ch": 6,
"color": "#2f8f4a"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (Styles)",
"from": 29,
"to": 32,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 84,
"to": 84,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 85,
"to": 85,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 86,
"to": 86,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 87,
"to": 87,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7b",
"title": "Story",
"short": "Story (Styles)",
"from": 33,
"to": 33,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7b",
"title": "Story",
"short": "Story — Workbook",
"from": 88,
"to": 88,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (Styles)",
"from": 34,
"to": 34,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 89,
"to": 89,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (Styles)",
"from": 35,
"to": 36,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 90,
"to": 90,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 91,
"to": 91,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (Styles)",
"from": 37,
"to": 38,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 92,
"to": 92,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 93,
"to": 93,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (Styles)",
"from": 39,
"to": 40,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 94,
"to": 94,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u7f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 95,
"to": 95,
"kind": "lesson",
"ch": 7,
"color": "#1f7ae0"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 (Recent Events)",
"from": 41,
"to": 44,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 96,
"to": 96,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 97,
"to": 97,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 98,
"to": 98,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8a",
"title": "Vocabulary and Grammar 1",
"short": "Vocabulary and Grammar 1 — Workbook",
"from": 99,
"to": 99,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8b",
"title": "Story",
"short": "Story (Recent Events)",
"from": 45,
"to": 45,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8b",
"title": "Story",
"short": "Story — Workbook",
"from": 100,
"to": 100,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8c",
"title": "Listening and Speaking",
"short": "Listening and Speaking (Recent Events)",
"from": 46,
"to": 46,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8c",
"title": "Listening and Speaking",
"short": "Listening and Speaking — Workbook",
"from": 101,
"to": 101,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 (Recent Events)",
"from": 47,
"to": 48,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 102,
"to": 102,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8d",
"title": "Vocabulary and Grammar 2",
"short": "Vocabulary and Grammar 2 — Workbook",
"from": 103,
"to": 103,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing (Recent Events)",
"from": 49,
"to": 50,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 104,
"to": 104,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8e",
"title": "Reading · Word Work and Writing",
"short": "Reading · Word Work and Writing — Workbook",
"from": 105,
"to": 105,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review (Recent Events)",
"from": 51,
"to": 52,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 106,
"to": 106,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "u8f",
"title": "Integrated Learning · Unit Review",
"short": "Integrated Learning · Unit Review — Workbook",
"from": 107,
"to": 107,
"kind": "lesson",
"ch": 8,
"color": "#c8102e"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure",
"from": 53,
"to": 58,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure — Workbook",
"from": 108,
"to": 108,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure — Workbook",
"from": 109,
"to": 109,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure — Workbook",
"from": 110,
"to": 110,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure — Workbook",
"from": 111,
"to": 111,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure — Workbook",
"from": 112,
"to": 112,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "g1",
"title": "Goodbye! The All Sorts’ Snowy Adventure",
"short": "Goodbye! The All Sorts’ Snowy Adventure — Workbook",
"from": 113,
"to": 113,
"kind": "lesson",
"ch": 0,
"color": "#e0592a"
},
{
"id": "vocab",
"title": "Vocabulary — Part 2",
"short": "Vocabulary — Part 2",
"from": 59,
"to": 59,
"kind": "lesson",
"ch": 0,
"color": "#0f8b8d"
}
];
