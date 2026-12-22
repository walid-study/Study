// الأولاد والمواد وخطة كل مادة. كل درس عليه ready: true له محتوى كامل، والباقي فارغ حتى يُجهَّز.
window.KIDS = [
  { id: "faisal", name: "فيصل", grade: "الصف الثامن" },
  { id: "nahla", name: "نهلة", grade: "الصف السادس" },
  { id: "atiya", name: "عطية", grade: "الصف الرابع" }
];

window.SUBJECTS = [
  { id: "math", name: "الرياضيات" },
  { id: "sci", name: "العلوم" },
  { id: "eng", name: "اللغة الإنجليزية" },
  { id: "ar", name: "اللغة العربية" },
  { id: "isl", name: "التربية الإسلامية" },
  { id: "soc", name: "الاجتماعيات" },
  { id: "cs", name: "الحاسوب" }
];

// الخطة: المادة ← نطاق الاختبار ← الوحدات ← الدروس
// نطاق علوم فيصل مؤقت: حسب مواصفات اختبار منتصف الفصل الثاني للعام الماضي (2025-2026)، ويُستبدل بمواصفات هذا العام عند صدورها
window.PLAN = {
  faisal: {
    soc: {
      "subj": "الدراسات الاجتماعية للصف الثامن",
      "exam": "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): الوحدة 1 الأنشطة الاقتصادية (السياحة، مقومات السياحة) والوحدة 2 الوجود الأوروبي والعثماني في منطقة الخليج العربي (التنافس الأوروبي، استقلال دول الخليج). دروس الوحدة 3 (حقوق الإنسان) والوحدة 4 (نقص المياه) كانت في خطة العام الماضي قبل الاختبار لكنها ليست في المواصفات، فتنتظر الخطة الوزارية الجديدة.",
      "units": [
        {
          "id": "1",
          "name": "الوحدة 1: الأنشطة الاقتصادية",
          "lessons": [
            {
              "id": "1-1",
              "name": "السياحة",
              "ready": true,
              "groups": 2
            },
            {
              "id": "1-2",
              "name": "مقومات السياحة",
              "ready": true,
              "groups": 4
            }
          ]
        },
        {
          "id": "2",
          "name": "الوحدة 2: الوجود الأوروبي والعثماني في منطقة الخليج العربي",
          "lessons": [
            {
              "id": "2-1",
              "name": "التنافس الأوروبي في منطقة الخليج العربي",
              "ready": true,
              "groups": 4
            },
            {
              "id": "2-2",
              "name": "استقلال دول الخليج العربي ونشأة حكوماتها",
              "ready": true,
              "groups": 2
            }
          ]
        }
      ]
    },
    sci: {
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام)",
      units: [
        { id: "5", name: "الوحدة 5: الجهاز الهضمي", lessons: [
          { id: "5-1", name: "كيف تحصل الكائنات الحية على غذائها؟", ready: true, groups: 1 },
          { id: "5-2", name: "ما أنواع المواد الغذائية؟", ready: true, groups: 1 },
          { id: "5-3", name: "ما العلاقة بين الصحة والتغذية؟", ready: true, groups: 1 },
          { id: "5-4", name: "ما أهمية الألياف والماء في النظام الغذائي للإنسان؟", ready: true, groups: 1 },
          { id: "5-5", name: "ما تركيب ووظائف أجزاء الجهاز الهضمي؟", ready: true, groups: 1 },
          { id: "5-6", name: "كيف يحدث الامتصاص؟", ready: true, groups: 2 },
          { id: "5-7", name: "ما أهمية وجود الإنزيمات في الجهاز الهضمي؟", ready: true, groups: 1 } ] },
        { id: "6", name: "الوحدة 6: الجهاز التنفسي", lessons: [
          { id: "6-1", name: "ما تركيب الجهاز التنفسي ووظيفته؟", ready: true, groups: 2 },
          { id: "6-2", name: "كيف تقيس سعة الرئتين؟", ready: true, groups: 1 },
          { id: "6-3", name: "كيف تكشف عن ثاني أكسيد الكربون في هواء الزفير؟", ready: true, groups: 2 },
          { id: "6-4", name: "كيف تتم تهوية الرئتين؟", ready: true, groups: 2 },
          { id: "6-5", name: "كيف يحدث تبادل الغازات مع الدم؟", ready: true, groups: 2 },
          { id: "6-7", name: "كيف يمكن الحفاظ على صحة الرئتين؟", ready: true, groups: 2 } ] },
        { id: "7", name: "الوحدة 7: انعكاس الضوء", lessons: [
          { id: "7-1", name: "كيف ينعكس الضوء؟", ready: true, groups: 2 },
          { id: "7-2", name: "ما خصائص الصور المتكونة في المرآة المستوية؟", ready: true, groups: 2 },
          { id: "7-3", name: "كيف تحرّك ضوءًا باستخدام مرايا مستوية؟", ready: true, groups: 1 } ] },
        { id: "8", name: "الوحدة 8: انكسار الضوء", lessons: [
          { id: "8-1", name: "كيف يمكنك ملاحظة انكسار الضوء؟", ready: true, groups: 2 },
          { id: "8-2", name: "كيف تبدو الأجسام الموجودة تحت الماء؟", ready: true, groups: 2 },
          { id: "8-3", name: "كيف تستخدم الانكسار لتشاهد الأشياء؟", ready: true, groups: 1 } ] }
      ]
    },
    eng: {
      lang: "en",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): Module 5 و Module 6. الاستماع والمحادثة الشفهية خارج المنصة.",
      units: [
        { id: "5", name: "Module 5: Get the message across", lessons: [
          { id: "5a", name: "Culture matters", ready: true, groups: 7 },
          { id: "5b", name: "Messages that made history", ready: true, groups: 3 },
          { id: "5c", name: "Notices and notes", ready: true, groups: 4 },
          { id: "5d", name: "On the phone", ready: true, groups: 5 },
          { id: "5e", name: "Making suggestions (email)", ready: true, groups: 2 } ] },
        { id: "6", name: "Module 6: Making a difference", lessons: [
          { id: "6a", name: "Pay it Forward", ready: true, groups: 6 },
          { id: "6b", name: "Helping people in need", ready: true, groups: 5 },
          { id: "6c", name: "SeaHelp", ready: true, groups: 4 },
          { id: "6d", name: "Food and recipes", ready: true, groups: 2 },
          { id: "6e", name: "Helping out and events", ready: true, groups: 3 } ] },
        { id: "x", name: "تدريب للاختبار (قراءة خارجية وأسئلة عامة)", pill: "ملخص تدريب الاختبار", lessons: [
          { id: "ex", name: "Unseen reading and general questions", ready: true, groups: 1 } ] }
      ]
    },
    math: {
      subj: "رياضيات الصف الثامن",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام). دروس الوحدة 5 مبنية من الكتاب وأوراق الفرقان وأوراق عمل أخرى، وبنك أسئلتها أصغر من الوحدة 4.",
      units: [
        { id: "4", name: "الوحدة 4: تحليل أنظمة المعادلات الخطية وحلّها", lessons: [
          { id: "4-1", name: "تحديد عدد حلول أنظمة المعادلات الخطية", ready: true, groups: 3 },
          { id: "4-2", name: "حل أنظمة المعادلات بيانياً", ready: true, groups: 3 },
          { id: "4-3", name: "حل أنظمة المعادلات بالتعويض", ready: true, groups: 2 },
          { id: "4-4", name: "حل أنظمة المعادلات بالحذف", ready: true, groups: 2 } ] },
        { id: "5", name: "الوحدة 5: التطابق والتشابه", lessons: [
          { id: "5-1", name: "الإزاحة", ready: true, groups: 1 }, { id: "5-2", name: "الانعكاس", ready: true, groups: 1 }, { id: "5-3", name: "الدوران", ready: true, groups: 1 },
          { id: "5-4", name: "تركيب التحويلات الهندسية", ready: true, groups: 1 }, { id: "5-5", name: "فهم الأشكال المتطابقة", ready: true, groups: 1 }, { id: "5-6", name: "التمدد", ready: true, groups: 2 },
          { id: "5-7", name: "فهم الأشكال المتشابهة", ready: true, groups: 1 }, { id: "5-8", name: "الزوايا والمستقيمات والقواطع", ready: true, groups: 1 }, { id: "5-9", name: "الزوايا الداخلية والخارجية للمثلثات", ready: true, groups: 1 } ] }
      ]
    }
  },
  nahla: {
    soc: {
      "subj": "الدراسات الاجتماعية للصف السادس",
      "exam": "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): الوحدة 1 الموارد والأنشطة الاقتصادية (الأنشطة الاقتصادية: الزراعة والرعي وصيد الأسماك، النشاط الصناعي) والوحدة 2 الدولة الأموية في الأندلس (قيام الدولة، ضعفها وسقوطها). دروس الوحدة 3 (نظام الحكم، السلطات الدستورية) والوحدة 4 (البيئة والتنمية المستدامة) كانت في خطة العام الماضي قبل الاختبار لكنها ليست في المواصفات، فتنتظر الخطة الوزارية الجديدة.",
      "units": [
        {
          "id": "1",
          "name": "الوحدة 1: الموارد والأنشطة الاقتصادية",
          "lessons": [
            {
              "id": "1-1",
              "name": "الأنشطة الاقتصادية (الزراعة، الرعي وتربية الحيوان، صيد الأسماك)",
              "ready": true,
              "groups": 4
            },
            {
              "id": "1-2",
              "name": "النشاط الصناعي",
              "ready": true,
              "groups": 2
            }
          ]
        },
        {
          "id": "2",
          "name": "الوحدة 2: الدولة الأموية في الأندلس",
          "lessons": [
            {
              "id": "2-1",
              "name": "قيام الدولة الأموية في الأندلس",
              "ready": true,
              "groups": 3
            },
            {
              "id": "2-2",
              "name": "ضعف الدولة الأموية في الأندلس وسقوطها",
              "ready": true,
              "groups": 2
            }
          ]
        }
      ]
    },
    sci: {
      subj: "علوم الصف السادس",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام). دروس الوحدة 6 (النظام الشمسي) خارج النطاق حالياً بانتظار الخطة الجديدة. الدرس 4.4 (الجاذبية على الكواكب) إثرائي ومستبعد.",
      units: [
        { id: "4", name: "الوحدة 4: تأثيرات القوى", lessons: [
          { id: "4-1", name: "ما قوى التلامس وقوى التأثير عن بعد؟", ready: true, groups: 1 }, { id: "4-2", name: "ما تأثير قوة الجاذبية في الأجسام؟", ready: true, groups: 1 }, { id: "4-3", name: "ما الفرق بين الكتلة والوزن؟", ready: true, groups: 1 },
          { id: "4-5", name: "كيف نستطيع تمثيل القوى المؤثرة في الأجسام الساكنة والمتحركة؟", ready: true, groups: 1 }, { id: "4-6", name: "كيف يمكننا قياس السرعة والتسارع؟", ready: true, groups: 1 } ] },
        { id: "5", name: "الوحدة 5: النمو والتطور في النباتات", lessons: [
          { id: "5-1", name: "ما أجزاء الزهرة؟", ready: true, groups: 1 }, { id: "5-2", name: "ما المراحل المختلفة في دورة حياة النباتات الزهرية؟", ready: true, groups: 1 }, { id: "5-3", name: "كيف تساعد الرياح أو الحيوانات على التلقيح؟", ready: true, groups: 1 },
          { id: "5-4", name: "ما المدى الذي تصل إليه البذور بواسطة طرق الانتشار المختلفة؟", ready: true, groups: 1 }, { id: "5-5", name: "كيف يساعد تركيب البذور على انتشارها؟", ready: true, groups: 1 } ] }
      ]
    },
    eng: {
      lang: "en",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): Module 6 و Module 7. الاستماع والمحادثة الشفهية والدروس الإثرائية خارج المنصة.",
      units: [
        { id: "6", name: "Module 6: What's it like?", lessons: [
          { id: "6a", name: "Free-time activities and Top Stars", ready: true, groups: 3 },
          { id: "6b", name: "Our world: amazing records", ready: true, groups: 2 },
          { id: "6c", name: "Let's talk: comparing smartphones", ready: true, groups: 1 },
          { id: "6d", name: "Project: writing about a country", ready: true, groups: 1 },
          { id: "6e", name: "Reading Time: Safety first!", ready: true, groups: 1 } ] },
        { id: "7", name: "Module 7: Did you know?", lessons: [
          { id: "7a", name: "Quiz and Top Stars: weather, time and inventors", ready: true, groups: 3 },
          { id: "7b", name: "Our world: exploring London", ready: true, groups: 2 },
          { id: "7c", name: "Let's talk: jobs and creative people", ready: true, groups: 1 },
          { id: "7d", name: "Project: writing a film review", ready: true, groups: 1 } ] },
        { id: "x", name: "تدريب للاختبار (قراءة خارجية وأسئلة عامة)", pill: "ملخص تدريب الاختبار", lessons: [
          { id: "ex", name: "Unseen reading and general questions", ready: true, groups: 1 } ] }
      ]
    },
    math: {
      subj: "رياضيات الصف السادس",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام). الدروس 5-5 و5-10 و6-7 و6-10 خارج النطاق حالياً بانتظار الخطة الجديدة.",
      units: [
        { id: "5", name: "الوحدة 5: تمثيل وحل المعادلات والمتباينات", lessons: [
          { id: "5-1", name: "فهم المعادلات والحلول", ready: true, groups: 3 }, { id: "5-2", name: "تطبيق خواص المساواة", ready: true, groups: 3 }, { id: "5-3", name: "كتابة وحل معادلات الجمع والطرح", ready: true, groups: 4 },
          { id: "5-4", name: "كتابة وحل معادلات الضرب والقسمة", ready: true, groups: 3 }, { id: "5-6", name: "فهم وكتابة المتباينات", ready: true, groups: 3 }, { id: "5-7", name: "حل المتباينات", ready: true, groups: 3 },
          { id: "5-8", name: "فهم المتغيرات التابعة والمستقلة", ready: true, groups: 2 }, { id: "5-9", name: "استعمال الأنماط لكتابة وحل المعادلات", ready: true, groups: 3 } ] },
        { id: "6", name: "الوحدة 6: فهم واستعمال النسبة والمعدل", lessons: [
          { id: "6-1", name: "فهم النسب", ready: true, groups: 2 }, { id: "6-2", name: "تكوين نسب متكافئة", ready: true, groups: 3 }, { id: "6-3", name: "مقارنة النسب", ready: true, groups: 2 },
          { id: "6-4", name: "تمثيل النسب بيانياً", ready: true, groups: 2 }, { id: "6-5", name: "فهم المعدلات ومعدلات الوحدة", ready: true, groups: 3 }, { id: "6-6", name: "مقارنة معدلات الوحدة", ready: true, groups: 2 },
          { id: "6-8", name: "التبرير المنطقي للنسب: تحويل الوحدات الإنجليزية", ready: true, groups: 2 }, { id: "6-9", name: "التبرير المنطقي للنسب: تحويل الوحدات المترية", ready: true, groups: 2 } ] }
      ]
    }
  },
  atiya: {
    soc: {
      "subj": "الدراسات الاجتماعية للصف الرابع",
      "exam": "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): الوحدة 1 الموارد والأنشطة الاقتصادية (الموارد الطبيعية، الأنشطة الاقتصادية في دولة قطر) والوحدة 2 تاريخ قطر المعاصر (الشيخ علي بن عبد الله والشيخ أحمد بن علي، ثم الشيخ خليفة بن حمد). دروس الوحدة 3 (وطني قطر) والوحدة 4 (النظام البيئي) كانت في خطة العام الماضي قبل الاختبار لكنها ليست في المواصفات، فتنتظر الخطة الوزارية الجديدة.",
      "units": [
        {
          "id": "1",
          "name": "الوحدة 1: الموارد والأنشطة الاقتصادية",
          "lessons": [
            {
              "id": "1-1",
              "name": "الموارد الطبيعية",
              "ready": true,
              "groups": 2
            },
            {
              "id": "1-2",
              "name": "الأنشطة الاقتصادية في دولة قطر",
              "ready": true,
              "groups": 4
            }
          ]
        },
        {
          "id": "2",
          "name": "الوحدة 2: تاريخ قطر المعاصر (1949-1995م)",
          "lessons": [
            {
              "id": "2-1",
              "name": "الشيخ علي بن عبد الله آل ثاني والشيخ أحمد بن علي آل ثاني",
              "ready": true,
              "groups": 2
            },
            {
              "id": "2-2",
              "name": "الشيخ خليفة بن حمد آل ثاني",
              "ready": true,
              "groups": 1
            }
          ]
        }
      ]
    },
    sci: {
      subj: "علوم الصف الرابع",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام). في الوحدة 5 ثلاثة دروس فقط حسب المواصفات؛ باقي دروس الوحدة 5 خارج النطاق حالياً بانتظار الخطة الجديدة.",
      units: [
        { id: "4", name: "الوحدة 4: الحرارة ودرجة الحرارة", lessons: [
          { id: "4-1", name: "كيف نقيس درجة الحرارة؟", ready: true, groups: 2 }, { id: "4-2", name: "كيف يمكنني تقدير درجات الحرارة؟", ready: true, groups: 2 }, { id: "4-3", name: "كيف تتغير درجة حرارة الماء مع مرور الزمن؟", ready: true, groups: 1 }, { id: "4-4", name: "ما المواد الموصلة للحرارة وما المواد العازلة لها؟", ready: true, groups: 2 } ] },
        { id: "5", name: "الوحدة 5: الصوت والسمع", lessons: [
          { id: "5-1", name: "كيف تصدر الأصوات؟", ready: true, groups: 1 }, { id: "5-2", name: "ما درجة الصوت؟", ready: true, groups: 2 }, { id: "5-3", name: "كيف تؤثر المسافة في كيفية سماعنا للأصوات؟", ready: true, groups: 1 } ] }
      ]
    },
    eng: {
      lang: "en",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): Module 6 و Module 7. الاستماع والمحادثة الشفهية والدروس الإثرائية خارج المنصة.",
      units: [
        { id: "6", name: "Module 6: Places", lessons: [
          { id: "6a", name: "Places and was / were", ready: true, groups: 4 },
          { id: "6b", name: "Our world: timeless cities", ready: true, groups: 1 },
          { id: "6c", name: "Let's talk: the weather", ready: true, groups: 1 },
          { id: "6d", name: "Project: my town then and now", ready: true, groups: 1 },
          { id: "6e", name: "Story: The Time Capsule", ready: true, groups: 1 },
          { id: "6f", name: "Phonics: or and o sounds", ready: true, groups: 1 } ] },
        { id: "7", name: "Module 7: Make a difference", lessons: [
          { id: "7a", name: "Whose is it? Possessives and object pronouns", ready: true, groups: 3 },
          { id: "7b", name: "Our world: protect the oceans", ready: true, groups: 2 },
          { id: "7c", name: "Let's talk: Is there anything...?", ready: true, groups: 1 },
          { id: "7d", name: "Project: how to make a bookmark", ready: true, groups: 1 },
          { id: "7e", name: "Phonics: air sounds and -ed endings", ready: true, groups: 1 } ] },
        { id: "x", name: "تدريب للاختبار (قراءة خارجية وأسئلة عامة)", pill: "ملخص تدريب الاختبار", lessons: [
          { id: "ex", name: "Unseen reading and general questions", ready: true, groups: 1 } ] }
      ]
    },
    math: {
      subj: "رياضيات الصف الرابع",
      exam: "نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام). الدروس 6-3 و7-2 و8-6 خارج النطاق حالياً بانتظار الخطة الجديدة، والوحدة 9 مضافة مؤقتاً.",
      units: [
        { id: "6", name: "الوحدة 6: العوامل والمضاعفات", lessons: [
          { id: "6-1", name: "العوامل والمضاعفات", ready: true, groups: 2 }, { id: "6-2", name: "إيجاد جميع العوامل", ready: true, groups: 3 }, { id: "6-4", name: "الأعداد الأولية وغير الأولية", ready: true, groups: 3 }, { id: "6-5", name: "المضاعفات", ready: true, groups: 4 } ] },
        { id: "7", name: "الوحدة 7: توسيع فهم تكافؤ الكسور وترتيبها", lessons: [
          { id: "7-1", name: "الكسور المتكافئة: نماذج المساحة", ready: true, groups: 2 }, { id: "7-3", name: "إنشاء كسور متكافئة: الضرب", ready: true, groups: 3 }, { id: "7-4", name: "إنشاء كسور متكافئة: القسمة", ready: true, groups: 3 }, { id: "7-5", name: "استعمال الكسور المرجعية لمقارنة الكسور", ready: true, groups: 2 }, { id: "7-6", name: "مقارنة الكسور", ready: true, groups: 3 } ] },
        { id: "8", name: "الوحدة 8: فهم جمع وطرح الكسور", lessons: [
          { id: "8-1", name: "نمذجة جمع الكسور", ready: true, groups: 2 }, { id: "8-2", name: "تجزئة الكسور", ready: true, groups: 2 }, { id: "8-3", name: "جمع الكسور ذات المقامات المتشابهة", ready: true, groups: 3 }, { id: "8-4", name: "نمذجة طرح الكسور", ready: true, groups: 2 }, { id: "8-5", name: "طرح الكسور ذات المقامات المتشابهة", ready: true, groups: 3 }, { id: "8-7", name: "نمذجة جمع وطرح الأعداد الكسرية", ready: true, groups: 2 }, { id: "8-8", name: "جمع الأعداد الكسرية", ready: true, groups: 3 }, { id: "8-9", name: "طرح الأعداد الكسرية", ready: true, groups: 4 } ] },
        { id: "9", name: "الوحدة 9: التوسع في مفهوم ضرب الكسور (مضافة مؤقتاً)", lessons: [
          { id: "9-1", name: "الكسور كمضاعفات كسور الوحدة: استعمال النماذج", ready: true, groups: 3 }, { id: "9-2", name: "ضرب كسر في عدد كلي: استعمال النماذج", ready: true, groups: 2 }, { id: "9-3", name: "ضرب كسر في عدد كلي: استعمال الرموز", ready: true, groups: 3 }, { id: "9-4", name: "ضرب عدد كلي في عدد كسري", ready: true, groups: 2 } ] }
      ]
    }
  }
};


// المراجع: كل الملفات التي أُخذ منها المحتوى، مصنّفة. path = مكان الملف داخل الموقع
window.REFS = {
  "atiya/soc": [
    {
      "cat": "الكتاب",
      "items": [
        {
          "name": "كتاب الدراسات الاجتماعية للصف الرابع، الفصل الثاني (الوحدتان 1 و2)",
          "desc": "نسخة مصغّرة من الصفحات 10 إلى 46",
          "path": "refs/social/g4-book.pdf"
        }
      ]
    },
    {
      "cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)",
      "items": [
        {
          "name": "مواصفات اختبار الدراسات الإجتماعية للابتدائي منتصف الفصل الثاني",
          "desc": "من العام الماضي (مرجع مؤقت)",
          "path": "refs/social/g4-ref-5525.pdf"
        },
        {
          "name": "الخطة الفصلية في الدراسات الاجتماعية للمستوى الرابع الفصل الثاني",
          "desc": "من العام الماضي (مرجع مؤقت)",
          "path": "refs/social/g4-ref-5661.pdf"
        }
      ]
    },
    {
      "cat": "أوراق المدارس والملخصات والحلول",
      "items": [
        {
          "name": "إثراء ودعم الفرقان في الدراسات الاجتماعية للرابع الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g4-ws-174-1.pdf"
        },
        {
          "name": "إثراء ودعم الفرقان في الدراسات الاجتماعية للرابع الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g4-ws-174-2.pdf"
        },
        {
          "name": "اوراق اثرائية للوحدة 1 في الدراسات الاجتماعية للرابع فصل ثاني",
          "desc": "",
          "path": "refs/social/g4-ws-188.pdf"
        },
        {
          "name": "تدريبات علاجية في الدراسات الاجتماعية للمستوى الرابع منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g4-ws-407-1.pdf"
        },
        {
          "name": "تدريبات علاجية في الدراسات الاجتماعية للمستوى الرابع منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g4-ws-407-2.pdf"
        },
        {
          "name": "أوراق الأندلس في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g4-ws-4666-1.pdf"
        },
        {
          "name": "أوراق الأندلس في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g4-ws-4666-2.pdf"
        },
        {
          "name": "أوراق الأندلس في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (3)",
          "desc": "",
          "path": "refs/social/g4-ws-4666-3.pdf"
        },
        {
          "name": "أوراق الأندلس في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (4)",
          "desc": "",
          "path": "refs/social/g4-ws-4666-4.pdf"
        },
        {
          "name": "أوراق العمل الإثرائية في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g4-ws-5563-1.pdf"
        },
        {
          "name": "أوراق العمل الإثرائية في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g4-ws-5563-2.pdf"
        },
        {
          "name": "تدريبات مدرسة جابر في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g4-ws-5566-1.pdf"
        },
        {
          "name": "تدريبات مدرسة جابر في الدراسات الاجتماعية للرابع منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g4-ws-5566-2.pdf"
        },
        {
          "name": "ملخص الأنشطة الإقتصادية في الدراسات للرابع منتصف الفصل الثاني",
          "desc": "ملخصات وملازم",
          "path": "refs/social/g4-ws-5562.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (1)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-1.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (2)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-2.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (3)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-3.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (4)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-4.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (5)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-5.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (6)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-6.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (7)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-7.pdf"
        },
        {
          "name": "حلول كتاب الدراسات الإجتماعية للمستوى الرابع الفصل الثاني (8)",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g4-ws-406-8.pdf"
        }
      ]
    }
  ],
  "nahla/soc": [
    {
      "cat": "الكتاب",
      "items": [
        {
          "name": "كتاب الدراسات الاجتماعية للصف السادس، الفصل الثاني (الوحدتان 1 و2)",
          "desc": "نسخة مصغّرة من الصفحات 10 إلى 64",
          "path": "refs/social/g6-book.pdf"
        }
      ]
    },
    {
      "cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)",
      "items": [
        {
          "name": "الخطة الفصلية في الدراسات الاجتماعية للسادس الفصل الثاني",
          "desc": "من العام الماضي (مرجع مؤقت)",
          "path": "refs/social/g6-ref-354.pdf"
        },
        {
          "name": "مواصفات اختبار الدراسات الإجتماعية للابتدائي منتصف الفصل الثاني",
          "desc": "من العام الماضي (مرجع مؤقت)",
          "path": "refs/social/g6-ref-5525.pdf"
        }
      ]
    },
    {
      "cat": "أوراق المدارس والملخصات والحلول",
      "items": [
        {
          "name": "الأنشطة الإقتصادية في الدراسات الإجتماعية للسادس الفصل الثاني",
          "desc": "",
          "path": "refs/social/g6-ws-1571.pdf"
        },
        {
          "name": "الدولة الأموية دراسات الإجتماعية للسادس الفصل الثاني",
          "desc": "",
          "path": "refs/social/g6-ws-1966.pdf"
        },
        {
          "name": "أوراق محلولة في الدراسات الإجتماعية للسادس فصل ثاني (1)",
          "desc": "",
          "path": "refs/social/g6-ws-2104-1.pdf"
        },
        {
          "name": "أوراق محلولة في الدراسات الإجتماعية للسادس فصل ثاني (2)",
          "desc": "",
          "path": "refs/social/g6-ws-2104-2.pdf"
        },
        {
          "name": "إثراء ودعم الفرقان في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g6-ws-353-1.pdf"
        },
        {
          "name": "إثراء ودعم الفرقان في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g6-ws-353-2.pdf"
        },
        {
          "name": "مراجعة محلولة في الدراسات للسادس منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g6-ws-364-1.pdf"
        },
        {
          "name": "مراجعة محلولة في الدراسات للسادس منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g6-ws-364-2.pdf"
        },
        {
          "name": "تدريبات علاجية في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g6-ws-4639-1.pdf"
        },
        {
          "name": "تدريبات علاجية في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g6-ws-4639-2.pdf"
        },
        {
          "name": "تدريبات إثرائية في الدراسات الإجتماعية للسادس منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g6-ws-4709-1.pdf"
        },
        {
          "name": "تدريبات إثرائية في الدراسات الإجتماعية للسادس منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g6-ws-4709-2.pdf"
        },
        {
          "name": "مراجعة منتصف الفصل الثاني في الدراسات الاجتماعية للسادس (1)",
          "desc": "",
          "path": "refs/social/g6-ws-4710-1.pdf"
        },
        {
          "name": "مراجعة منتصف الفصل الثاني في الدراسات الاجتماعية للسادس (2)",
          "desc": "",
          "path": "refs/social/g6-ws-4710-2.pdf"
        },
        {
          "name": "أوراق الأندلس الإثرائية في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (1)",
          "desc": "",
          "path": "refs/social/g6-ws-4711-1.pdf"
        },
        {
          "name": "أوراق الأندلس الإثرائية في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (2)",
          "desc": "",
          "path": "refs/social/g6-ws-4711-2.pdf"
        },
        {
          "name": "أوراق الأندلس الإثرائية في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (3)",
          "desc": "",
          "path": "refs/social/g6-ws-4711-3.pdf"
        },
        {
          "name": "أوراق الأندلس الإثرائية في الدراسات الاجتماعية للسادس منتصف الفصل الثاني (4)",
          "desc": "",
          "path": "refs/social/g6-ws-4711-4.pdf"
        },
        {
          "name": "حل تدريبات الدراسات الإجتماعية للمستوى السادس الفصل الثاني",
          "desc": "حلول وحدات الكتاب",
          "path": "refs/social/g6-ws-355.pdf"
        }
      ]
    }
  ],
  "faisal/soc": [
    {
      "cat": "الكتاب",
      "items": [
        {
          "name": "كتاب الدراسات الاجتماعية للصف الثامن، الفصل الثاني (الوحدتان 1 و2)",
          "desc": "نسخة مصغّرة من الصفحات 11 إلى 58",
          "path": "refs/social/g8-book.pdf"
        }
      ]
    },
    {
      "cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)",
      "items": [
        {
          "name": "مواصفات اختبار منتصف الفصل الثاني (إعدادي)",
          "desc": "الصف الثامن في الصفحة 2، 30 درجة",
          "path": "refs/social/g8-specs-5526.pdf"
        },
        {
          "name": "الخطة الفصلية للدراسات الاجتماعية، الفصل الثاني",
          "desc": "من العام الماضي",
          "path": "refs/social/g8-plan-586.pdf"
        }
      ]
    },
    {
      "cat": "أوراق المدارس",
      "items": [
        {
          "name": "تدريبات الفرقان",
          "desc": "",
          "path": "refs/social/g8-ws-216-furqan.pdf"
        },
        {
          "name": "أوراق مسيعيد (أسئلة)",
          "desc": "",
          "path": "refs/social/g8-ws-443-mesaieed-1.pdf"
        },
        {
          "name": "أوراق مسيعيد (مجابة)",
          "desc": "",
          "path": "refs/social/g8-ws-443-mesaieed-2.pdf"
        },
        {
          "name": "أوراق عمل الأندلس مجابة (1)",
          "desc": "",
          "path": "refs/social/g8-ws-1280-1.pdf"
        },
        {
          "name": "أوراق عمل الأندلس مجابة (2)",
          "desc": "",
          "path": "refs/social/g8-ws-1280-2.pdf"
        },
        {
          "name": "أوراق عمل الأندلس مجابة (3)",
          "desc": "",
          "path": "refs/social/g8-ws-1280-3.pdf"
        },
        {
          "name": "أوراق عمل الأندلس مجابة (4)",
          "desc": "",
          "path": "refs/social/g8-ws-1280-4.pdf"
        },
        {
          "name": "أوراق عمل الوحدتين 2 و3 (1)",
          "desc": "",
          "path": "refs/social/g8-ws-1283-1.pdf"
        },
        {
          "name": "أوراق عمل الوحدتين 2 و3 (2)",
          "desc": "",
          "path": "refs/social/g8-ws-1283-2.pdf"
        },
        {
          "name": "أوراق خالد بن أحمد (1)",
          "desc": "",
          "path": "refs/social/g8-ws-2023-1.pdf"
        },
        {
          "name": "أوراق خالد بن أحمد (2)",
          "desc": "",
          "path": "refs/social/g8-ws-2023-2.pdf"
        },
        {
          "name": "مراجعة أبو بكر (1)",
          "desc": "",
          "path": "refs/social/g8-ws-2011-1.pdf"
        },
        {
          "name": "مراجعة أبو بكر (2)",
          "desc": "",
          "path": "refs/social/g8-ws-2011-2.pdf"
        },
        {
          "name": "أوراق العمل الإثرائية",
          "desc": "",
          "path": "refs/social/g8-ws-1140.pdf"
        },
        {
          "name": "تدريبات إثرائية غير محلولة",
          "desc": "تشمل أيضًا الوحدة 3",
          "path": "refs/social/g8-ws-1089-1.pdf"
        },
        {
          "name": "تدريبات إثرائية محلولة",
          "desc": "تشمل أيضًا الوحدة 3",
          "path": "refs/social/g8-ws-1089-2.pdf"
        }
      ]
    },
    {
      "cat": "حلول أسئلة الكتاب",
      "items": [
        {
          "name": "حل كتاب الدراسات الاجتماعية للثامن",
          "desc": "",
          "path": "refs/social/g8-sol-215.pdf"
        }
      ]
    }
  ],
  "faisal/math": [
    { cat: "الكتاب", items: [
      { name: "كتاب الرياضيات للثامن، الفصل الثاني (الوحدتان 4 و5)", desc: "الصفحات 1 إلى 123 من نسخة 2025", path: "refs/math/book-83.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني 2025-2026", desc: "الوحدتان 4 و5، 30 درجة", path: "refs/math/specs-mid-2617.pdf" },
      { name: "الخطة الفصلية للرياضيات للفصل الثاني", desc: "من العام الماضي", path: "refs/math/plan-922.pdf" } ] },
    { cat: "أوراق المدارس والاختبارات", items: [
      { name: "أوراق علاجية الفرقان 2025-2026", desc: "من مدرسة فيصل (الوحدتان 4 و5، بلا إجابات)", path: "refs/math/ws-458-furqan.pdf" },
      { name: "أوراق مسيعيد", desc: "الوحدتان 4 و5", path: "refs/math/ws-1885-mesaieed-1.pdf" },
      { name: "اختبار الوحدة 4 الأندلس محلول", desc: "", path: "refs/math/test-1364-andalus-1.pdf" },
      { name: "مراجعة خالد بن أحمد", desc: "", path: "refs/math/ws-1882-khalid-1.pdf" },
      { name: "مراجعة أبو بكر", desc: "", path: "refs/math/ws-1883-abubakr-1.pdf" },
      { name: "أوراق العمل (1887)", desc: "ملف بلا اسم مدرسة", path: "refs/math/ws-1887.pdf" },
      { name: "أوراق صلاح الدين", desc: "", path: "refs/math/ws-4682.pdf" },
      { name: "تدريبات الخطاب", desc: "", path: "refs/math/ws-786.pdf" } ] },
    { cat: "الملازم والملخصات", items: [
      { name: "ملزمة الأوائل في الرياضيات", desc: "منتصف الفصل الثاني", path: "refs/math/sum-463-awael.pdf" } ] } ],
  "nahla/eng": [
    { cat: "الكتاب", items: [
      { name: "كتاب الطالب: Module 6 و Module 7", desc: "الصفحات 67 إلى 90. نسخة مصغّرة من الكتاب", path: "refs/eng-nahla/sb-m6-m7.pdf" },
      { name: "كتاب الأنشطة (Workbook): Module 6 و Module 7", desc: "نسخة مصغّرة", path: "refs/eng-nahla/wb-m6-m7.pdf" },
      { name: "مرجع القواعد (Grammar Reference)", desc: "نسخة مصغّرة", path: "refs/eng-nahla/grammar-ref.pdf" },
      { name: "حل كتاب الأنشطة (1)", desc: "ناقص: الصفحات 59 إلى 73 فقط", path: "refs/eng-nahla/1936-1.pdf" },
      { name: "حل كتاب الأنشطة (2)", desc: "", path: "refs/eng-nahla/1936-2.pdf" },
      { name: "حل كتاب الأنشطة (3)", desc: "", path: "refs/eng-nahla/1936-3.pdf" },
      { name: "حل كتاب الأنشطة (4)", desc: "", path: "refs/eng-nahla/1936-4.pdf" },
      { name: "حل كتاب الأنشطة (5)", desc: "", path: "refs/eng-nahla/1936-5.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني 2025-2026", desc: "Module 6 و 7، 30 درجة. تُستعمل مؤقتاً", path: "refs/eng-nahla/629.pdf" },
      { name: "الخطة الفصلية للإنجليزي، الفصل الثاني 2025-2026", desc: "من العام الماضي", path: "refs/eng-nahla/5477.pdf" } ] },
    { cat: "أوراق المدارس والاختبارات", items: [
      { name: "تدريبات الفرقان (1)", desc: "إثراء ودعم", path: "refs/eng-nahla/1076-1.pdf" },
      { name: "تدريبات الفرقان (2)", desc: "النسخة المحلولة", path: "refs/eng-nahla/1076-2.pdf" },
      { name: "أوراق مسيعيد (1)", desc: "تدريبات علاجية", path: "refs/eng-nahla/4636-1.pdf" },
      { name: "أوراق مسيعيد (2)", desc: "النسخة المحلولة", path: "refs/eng-nahla/4636-2.pdf" },
      { name: "أوراق الأندلس Module 6 المحلولة", desc: "", path: "refs/eng-nahla/4676-2.pdf" },
      { name: "اختبار الأندلس Module 7", desc: "", path: "refs/eng-nahla/4676-3.pdf" },
      { name: "اختبار الأندلس Module 7 المحلول", desc: "", path: "refs/eng-nahla/4676-4.pdf" },
      { name: "أوراق إثرائية (1)", desc: "", path: "refs/eng-nahla/1069-1.pdf" },
      { name: "أوراق إثرائية (2)", desc: "", path: "refs/eng-nahla/1069-2.pdf" },
      { name: "أوراق تدريبية Module 6 و 7 (1)", desc: "", path: "refs/eng-nahla/1072-1.pdf" },
      { name: "أوراق تدريبية Module 6 و 7 (2)", desc: "", path: "refs/eng-nahla/1072-2.pdf" },
      { name: "إثراء ودعم (1)", desc: "", path: "refs/eng-nahla/359-1.pdf" },
      { name: "إثراء ودعم (2)", desc: "", path: "refs/eng-nahla/359-2.pdf" },
      { name: "أوراق عمل Module 6", desc: "", path: "refs/eng-nahla/5033.pdf" },
      { name: "أوراق عمل Module 7 (1)", desc: "", path: "refs/eng-nahla/5034-1.pdf" },
      { name: "أوراق عمل Module 7 (2)", desc: "", path: "refs/eng-nahla/5034-2.pdf" } ] },
    { cat: "الملخصات والملازم", items: [
      { name: "ملخص Module 6 و 7", desc: "", path: "refs/eng-nahla/2110.pdf" },
      { name: "ملخص Module 6", desc: "", path: "refs/eng-nahla/4869.pdf" },
      { name: "ملزمة اللغة الإنجليزية للسادس", desc: "من عام 2021/2022", path: "refs/eng-nahla/360.pdf" },
      { name: "مواضيع الكتابة (1)", desc: "", path: "refs/eng-nahla/1074-1.pdf" },
      { name: "مواضيع الكتابة (2)", desc: "", path: "refs/eng-nahla/1074-3.pdf" },
      { name: "مواضيع الكتابة (3)", desc: "", path: "refs/eng-nahla/1074-4.pdf" } ] }
  ],
  "atiya/eng": [
    { cat: "الكتاب", items: [
      { name: "كتاب الطالب: Module 6 و Module 7", desc: "الصفحات 67 إلى 90. نسخة مصغّرة من الكتاب", path: "refs/eng-atiya/sb-m6-m7.pdf" },
      { name: "كتاب الأنشطة (Workbook): Module 6 و Module 7", desc: "نسخة مصغّرة", path: "refs/eng-atiya/wb-m6-m7.pdf" },
      { name: "مرجع القواعد (Grammar Reference)", desc: "نسخة مصغّرة", path: "refs/eng-atiya/grammar-ref.pdf" },
      { name: "حل كتاب الأنشطة", desc: "", path: "refs/eng-atiya/498.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني 2025-2026", desc: "Module 6 و 7، 30 درجة، فيها سؤال Phonics. تُستعمل مؤقتاً", path: "refs/eng-atiya/629.pdf" },
      { name: "الخطة الفصلية للإنجليزي، الفصل الثاني 2025-2026", desc: "من العام الماضي", path: "refs/eng-atiya/1282.pdf" } ] },
    { cat: "أوراق المدارس والاختبارات", items: [
      { name: "تدريبات الفرقان (1)", desc: "إثراء ودعم", path: "refs/eng-atiya/2022-1.pdf" },
      { name: "تدريبات الفرقان (2)", desc: "النسخة المحلولة", path: "refs/eng-atiya/2022-2.pdf" },
      { name: "أوراق مسيعيد (1)", desc: "تدريبات علاجية", path: "refs/eng-atiya/4618-1.pdf" },
      { name: "أوراق مسيعيد (2)", desc: "النسخة المحلولة", path: "refs/eng-atiya/4618-2.pdf" },
      { name: "أوراق الأندلس Module 6 (1)", desc: "", path: "refs/eng-atiya/4662-1.pdf" },
      { name: "أوراق الأندلس Module 6 المحلولة", desc: "", path: "refs/eng-atiya/4662-2.pdf" },
      { name: "اختبار الأندلس Module 7", desc: "", path: "refs/eng-atiya/4662-3.pdf" },
      { name: "اختبار الأندلس Module 7 المحلول", desc: "", path: "refs/eng-atiya/4662-4.pdf" },
      { name: "أوراق عمل إثرائية (1)", desc: "", path: "refs/eng-atiya/380-1.pdf" },
      { name: "أوراق عمل إثرائية المحلولة (2)", desc: "", path: "refs/eng-atiya/380-2.pdf" },
      { name: "إثرائي Module 7 (عمر بن الخطاب)", desc: "بلا إجابات", path: "refs/eng-atiya/4725.pdf" },
      { name: "تدريب Module 6 (الوكير) (1)", desc: "", path: "refs/eng-atiya/4726-1.pdf" },
      { name: "تدريب Module 6 (الوكير) (2)", desc: "النسخة المحلولة", path: "refs/eng-atiya/4726-2.pdf" },
      { name: "أوراق عمل 2023-2024 (1)", desc: "", path: "refs/eng-atiya/4727-1.pdf" },
      { name: "أوراق عمل 2023-2024 (2)", desc: "النسخة المحلولة", path: "refs/eng-atiya/4727-2.pdf" },
      { name: "ملخص واختبارات Module 6 و 7 (أحمد رجب)", desc: "", path: "refs/eng-atiya/61-1.pdf" },
      { name: "اختبار 1 (سلسلة اختبارات منتصف الفصل الثاني)", desc: "", path: "refs/eng-atiya/762-test-1.pdf" },
      { name: "اختبار 1: الإجابة", desc: "", path: "refs/eng-atiya/762-ans-1.pdf" },
      { name: "اختبار 2", desc: "صور ممسوحة", path: "refs/eng-atiya/762-test-2.pdf" },
      { name: "اختبار 2: الإجابة", desc: "صور ممسوحة", path: "refs/eng-atiya/762-ans-2.pdf" },
      { name: "اختبار 3", desc: "صور ممسوحة", path: "refs/eng-atiya/762-test-3.pdf" },
      { name: "اختبار 3: الإجابة", desc: "صور ممسوحة", path: "refs/eng-atiya/762-ans-3.pdf" },
      { name: "اختبار 4", desc: "صور ممسوحة", path: "refs/eng-atiya/762-test-4.pdf" },
      { name: "اختبار 4: الإجابة", desc: "صور ممسوحة", path: "refs/eng-atiya/762-ans-4.pdf" } ] },
    { cat: "الملخصات والملازم", items: [
      { name: "ملخص Module 6 و 7", desc: "", path: "refs/eng-atiya/1934.pdf" },
      { name: "ملزمة Module 7", desc: "صور ممسوحة", path: "refs/eng-atiya/405.pdf" },
      { name: "مواضيع الكتابة (1)", desc: "", path: "refs/eng-atiya/391-1.pdf" },
      { name: "مواضيع الكتابة (2)", desc: "صورة", path: "refs/eng-atiya/391-2.jpg" },
      { name: "مواضيع الكتابة (3)", desc: "", path: "refs/eng-atiya/391-3.pdf" } ] }
  ],
  "nahla/sci": [
    { cat: "الكتاب", items: [
      { name: "كتاب العلوم للسادس، الفصل الثاني: الجزء الأول (الوحدتان 4 و5)", desc: "نسخة مصغّرة", path: "refs/science/g6-book-1.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني (العلوم للسادس)", desc: "الوحدتان 4 و5، 30 درجة، من العام الماضي", path: "refs/science/g6-specs-646.pdf" },
      { name: "الخطة الفصلية للعلوم، الفصل الثاني", desc: "من العام الماضي", path: "refs/science/g6-plan-373.pdf" } ] },
    { cat: "أوراق المدارس والاختبارات", items: [
      { name: "إثراء ودعم الفرقان (1)", desc: "", path: "refs/science/g6-ws-371-1.pdf" },
      { name: "إثراء ودعم الفرقان (2)", desc: "", path: "refs/science/g6-ws-371-2.pdf" },
      { name: "تدريبات مسيعيد العلاجية (1)", desc: "", path: "refs/science/g6-ws-4634-1.pdf" },
      { name: "تدريبات مسيعيد العلاجية (2)", desc: "", path: "refs/science/g6-ws-4634-2.pdf" },
      { name: "أوراق الأندلس (1)", desc: "", path: "refs/science/g6-ws-4679-1.pdf" },
      { name: "أوراق الأندلس (2)", desc: "", path: "refs/science/g6-ws-4679-2.pdf" },
      { name: "أوراق الأندلس (3)", desc: "", path: "refs/science/g6-ws-4679-3.pdf" },
      { name: "أوراق الأندلس (4)", desc: "", path: "refs/science/g6-ws-4679-4.pdf" },
      { name: "اختبار قصير الأندلس للبنين (1)", desc: "", path: "refs/science/g6-ws-5516-1.pdf" },
      { name: "اختبار قصير الأندلس للبنين (2)", desc: "", path: "refs/science/g6-ws-5516-2.pdf" },
      { name: "تدريبات إثرائية الوحدة 4 (1)", desc: "", path: "refs/science/g6-ws-1578-1.pdf" },
      { name: "تدريبات إثرائية الوحدة 4 (2)", desc: "", path: "refs/science/g6-ws-1578-2.pdf" },
      { name: "أوراق عمل إثرائية (1)", desc: "", path: "refs/science/g6-ws-1580-1.pdf" },
      { name: "أوراق عمل إثرائية (2)", desc: "", path: "refs/science/g6-ws-1580-2.pdf" },
      { name: "أوراق العمل الإثرائية (5542)", desc: "", path: "refs/science/g6-ws-5542.pdf" },
      { name: "تدريبات الوحدتين 4 و5 (1582)", desc: "ملف ممسوح ضوئياً", path: "refs/science/g6-ws-1582.pdf" } ] },
    { cat: "حلول أسئلة الكتاب", items: [
      { name: "حل وحدة تأثيرات القوى", desc: "", path: "refs/science/g6-sol-1570.pdf" },
      { name: "حل الوحدة الخامسة (1)", desc: "", path: "refs/science/g6-sol-1507-1.pdf" },
      { name: "حل الوحدة الخامسة (2)", desc: "", path: "refs/science/g6-sol-1507-2.pdf" } ] },
    { cat: "الملازم والملخصات", items: [
      { name: "ملخص الجاذبية", desc: "", path: "refs/science/g6-sum-1508.pdf" },
      { name: "ملخص الوحدة الرابعة", desc: "", path: "refs/science/g6-sum-1509.pdf" },
      { name: "ملخص الوحدة الخامسة", desc: "", path: "refs/science/g6-sum-1511.pdf" } ] }
  ],
  "nahla/math": [
  {
    "cat": "الكتاب",
    "items": [
      {
        "name": "كتاب الرياضيات للسادس، الفصل الثاني (الوحدتان 5 و6)",
        "desc": "الصفحات حتى نهاية الوحدة 6، نسخة مصغّرة",
        "path": "refs/math/g6-book-54.pdf"
      }
    ]
  },
  {
    "cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)",
    "items": [
      {
        "name": "مواصفات اختبار منتصف الفصل الثاني (الرياضيات للسادس)",
        "desc": "الوحدتان 5 و6، من العام الماضي",
        "path": "refs/math/g6-specs-2515.pdf"
      },
      {
        "name": "الخطة الفصلية للرياضيات، الفصل الثاني",
        "desc": "من العام الماضي",
        "path": "refs/math/g6-plan-917.pdf"
      }
    ]
  },
  {
    "cat": "أوراق المدارس والاختبارات",
    "items": [
      {
        "name": "إثراء ودعم الفرقان (1)",
        "desc": "مدرسة نهلة، الوحدتان 5 و6 (بلا مفتاح إجابات)",
        "path": "refs/math/g6-ws-361-furqan-1.pdf"
      },
      {
        "name": "إثراء ودعم الفرقان (2)",
        "desc": "مدرسة نهلة، الوحدتان 5 و6 (بلا مفتاح إجابات)",
        "path": "refs/math/g6-ws-361-furqan-2.pdf"
      },
      {
        "name": "تدريبات علاجية مسيعيد (1)",
        "desc": "الوحدتان 5 و6، النسخة (2) محلولة",
        "path": "refs/math/g6-ws-4637-mesaieed-1.pdf"
      },
      {
        "name": "تدريبات علاجية مسيعيد (2)",
        "desc": "الوحدتان 5 و6، النسخة (2) محلولة",
        "path": "refs/math/g6-ws-4637-mesaieed-2.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (1)",
        "desc": "اختبارا الوحدتين 5 و6",
        "path": "refs/math/g6-ws-4677-andalus-1.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (2)",
        "desc": "اختبارا الوحدتين 5 و6",
        "path": "refs/math/g6-ws-4677-andalus-2.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (3)",
        "desc": "ملف رُفع خطأً من الشبكة: اختبار الوحدة 6 للصف الرابع، غير مستعمل هنا",
        "path": "refs/math/g6-ws-4677-andalus-3.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (4)",
        "desc": "اختبارا الوحدتين 5 و6",
        "path": "refs/math/g6-ws-4677-andalus-4.pdf"
      },
      {
        "name": "تدريبات الخور (1)",
        "desc": "الوحدة 5",
        "path": "refs/math/g6-ws-1065-khor-1.pdf"
      },
      {
        "name": "تدريبات الخور (2)",
        "desc": "الوحدة 5",
        "path": "refs/math/g6-ws-1065-khor-2.pdf"
      },
      {
        "name": "تدريبات إثرائية للوحدة 6 (1)",
        "desc": "العام 2023-2024",
        "path": "refs/math/g6-ws-1066-1.pdf"
      },
      {
        "name": "تدريبات إثرائية للوحدة 6 (2)",
        "desc": "العام 2023-2024",
        "path": "refs/math/g6-ws-1066-2.pdf"
      },
      {
        "name": "تدريبات أم القرى (1)",
        "desc": "دروس الوحدة 5 ودرس 6-1",
        "path": "refs/math/g6-ws-1067-umm-alqura-1.pdf"
      },
      {
        "name": "تدريبات أم القرى (2)",
        "desc": "دروس الوحدة 5 ودرس 6-1",
        "path": "refs/math/g6-ws-1067-umm-alqura-2.pdf"
      },
      {
        "name": "تقوية الوحدة 5 و6 (1)",
        "desc": "",
        "path": "refs/math/g6-ws-1502-1.pdf"
      },
      {
        "name": "تقوية الوحدة 5 و6 (2)",
        "desc": "",
        "path": "refs/math/g6-ws-1502-2.pdf"
      },
      {
        "name": "تدريبات على التطبيق (1)",
        "desc": "",
        "path": "refs/math/g6-ws-3279-1.pdf"
      },
      {
        "name": "تدريبات على التطبيق (2)",
        "desc": "",
        "path": "refs/math/g6-ws-3279-2.pdf"
      },
      {
        "name": "أوراق العمل الإثرائية (1)",
        "desc": "منتصف الفصل الثاني 2025-2026",
        "path": "refs/math/g6-ws-5547-1.pdf"
      },
      {
        "name": "أوراق العمل الإثرائية (2)",
        "desc": "منتصف الفصل الثاني 2025-2026",
        "path": "refs/math/g6-ws-5547-2.pdf"
      },
      {
        "name": "أوراق إثرائية للمستوى السادس (1)",
        "desc": "بلا حلول",
        "path": "refs/math/g6-ws-5548-1.pdf"
      },
      {
        "name": "أوراق إثرائية للمستوى السادس (2)",
        "desc": "بلا حلول",
        "path": "refs/math/g6-ws-5548-2.pdf"
      },
      {
        "name": "مراجعة الوحدة 5 (عبدالله بن تركي) (1)",
        "desc": "الصفحات 1 إلى 16 للوحدتين 5 و6، وما بعدها وحدتان 7 و8 خارج النطاق",
        "path": "refs/math/g6-rev-1064-1.pdf"
      },
      {
        "name": "مراجعة الوحدة 5 (عبدالله بن تركي) (2)",
        "desc": "الصفحات 1 إلى 16 للوحدتين 5 و6، وما بعدها وحدتان 7 و8 خارج النطاق",
        "path": "refs/math/g6-rev-1064-2.pdf"
      }
    ]
  },
  {
    "cat": "الملازم والملخصات",
    "items": [
      {
        "name": "سلم التحويلات المترية",
        "desc": "ملخص",
        "path": "refs/math/g6-sum-4893.pdf"
      }
    ]
  }
],
  "atiya/sci": [
    { cat: "الكتاب", items: [
      { name: "كتاب العلوم للرابع، الفصل الثاني: الجزء الأول (الوحدة 4: الحرارة)", desc: "نسخة مصغّرة", path: "refs/science/g4-book-1.pdf" },
      { name: "كتاب العلوم للرابع، الفصل الثاني: الجزء الثاني (الوحدة 5: الصوت والسمع)", desc: "نسخة مصغّرة، الصفحات 1 إلى 139", path: "refs/science/g4-book-2.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني (العلوم للرابع)", desc: "الوحدتان 4 و5، 30 درجة، من العام الماضي", path: "refs/science/g4-specs-5524.pdf" },
      { name: "الخطة الفصلية للعلوم، الفصل الثاني", desc: "من العام الماضي", path: "refs/science/g4-plan-4513.pdf" } ] },
    { cat: "أوراق المدارس والاختبارات", items: [
      { name: "إثراء ودعم الفرقان", desc: "من مدرسة عطية (نسخة فارغة)", path: "refs/science/g4-ws-424-furqan-1.pdf" },
      { name: "إثراء ودعم الفرقان بالإجابات", desc: "", path: "refs/science/g4-ws-424-furqan-2.pdf" },
      { name: "تدريبات مسيعيد (1)", desc: "", path: "refs/science/g4-ws-4621-mesaieed-1.pdf" },
      { name: "تدريبات مسيعيد (2) بالإجابات", desc: "", path: "refs/science/g4-ws-4621-mesaieed-2.pdf" },
      { name: "اختبارات الأندلس (1)", desc: "", path: "refs/science/g4-ws-4665-andalus-1.pdf" },
      { name: "اختبارات الأندلس (2)", desc: "", path: "refs/science/g4-ws-4665-andalus-2.pdf" },
      { name: "اختبارات الأندلس (3)", desc: "", path: "refs/science/g4-ws-4665-andalus-3.pdf" },
      { name: "اختبارات الأندلس (4)", desc: "", path: "refs/science/g4-ws-4665-andalus-4.pdf" },
      { name: "أوراق عمل وحدة الحرارة (أمامة) (1)", desc: "", path: "refs/science/g4-ws-4954-omama-1.pdf" },
      { name: "أوراق عمل وحدة الحرارة (أمامة) (2)", desc: "", path: "refs/science/g4-ws-4954-omama-2.pdf" },
      { name: "أوراق عمل الصوت والسمع (أمامة)", desc: "استخدمت منها أسئلة الدروس الثلاثة فقط", path: "refs/science/g4-ws-5048-omama.pdf" },
      { name: "بنك أسئلة الصوت والسمع (الوفاء)", desc: "", path: "refs/science/g4-ws-4955-wafa.pdf" },
      { name: "أوراق الأندلس للبنين (1)", desc: "", path: "refs/science/g4-ws-5571-andalus-boys-1.pdf" },
      { name: "أوراق الأندلس للبنين (2)", desc: "", path: "refs/science/g4-ws-5571-andalus-boys-2.pdf" },
      { name: "تدريبات إثرائية مع الحل", desc: "", path: "refs/science/g4-ws-5568-1.pdf" } ] },
    { cat: "الملازم والملخصات", items: [
      { name: "ملخص وأوراق عمل الحرارة (أمامة)", desc: "", path: "refs/science/g4-sum-1236.pdf" },
      { name: "ملخص وحدة الصوت والسمع", desc: "", path: "refs/science/g4-sum-1237.pdf" },
      { name: "ملخص وحدة الحرارة ودرجة الحرارة", desc: "", path: "refs/science/g4-sum-1238.pdf" },
      { name: "ملخص انتقال الصوت", desc: "", path: "refs/science/g4-sum-4833.pdf" } ] }
  ],
  "atiya/math": [
  {
    "cat": "الكتاب",
    "items": [
      {
        "name": "كتاب الرياضيات للرابع، الفصل الثاني: الجزء الأول (الوحدات 6 إلى 8)",
        "desc": "نسخة مصغّرة",
        "path": "refs/math/g4-book-1.pdf"
      },
      {
        "name": "كتاب الرياضيات للرابع، الفصل الثاني: الجزء الثاني (الوحدة 9، مؤقتاً)",
        "desc": "نسخة مصغّرة",
        "path": "refs/math/g4-book-2.pdf"
      }
    ]
  },
  {
    "cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)",
    "items": [
      {
        "name": "مواصفات اختبار منتصف الفصل الثاني (الرياضيات للرابع)",
        "desc": "الوحدات 6 و7 و8، من العام الماضي",
        "path": "refs/math/g4-specs-2613.pdf"
      },
      {
        "name": "الخطة الفصلية للرياضيات، الفصل الثاني",
        "desc": "من العام الماضي",
        "path": "refs/math/g4-plan-871.pdf"
      }
    ]
  },
  {
    "cat": "أوراق المدارس والاختبارات",
    "items": [
      {
        "name": "إثراء ودعم الفرقان (1)",
        "desc": "الوحدات 6 إلى 8",
        "path": "refs/math/g4-ws-429-furqan-1.pdf"
      },
      {
        "name": "إثراء ودعم الفرقان (2)",
        "desc": "الوحدات 6 إلى 8",
        "path": "refs/math/g4-ws-429-furqan-2.pdf"
      },
      {
        "name": "تدريبات علاجية مسيعيد (1)",
        "desc": "تدريبات أسبوعية، النسخة (2) محلولة",
        "path": "refs/math/g4-ws-4619-mesaieed-1.pdf"
      },
      {
        "name": "تدريبات علاجية مسيعيد (2)",
        "desc": "تدريبات أسبوعية، النسخة (2) محلولة",
        "path": "refs/math/g4-ws-4619-mesaieed-2.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (1)",
        "desc": "اختبارات الوحدات 6 و7 و8",
        "path": "refs/math/g4-ws-4663-andalus-1.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (2)",
        "desc": "اختبارات الوحدات 6 و7 و8",
        "path": "refs/math/g4-ws-4663-andalus-2.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (3)",
        "desc": "ملف رُفع خطأً من الشبكة: اختبار الوحدة 6 للصف الرابع، غير مستعمل هنا",
        "path": "refs/math/g4-ws-4663-andalus-3.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (4)",
        "desc": "اختبارات الوحدات 6 و7 و8",
        "path": "refs/math/g4-ws-4663-andalus-4.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (5)",
        "desc": "اختبارات الوحدات 6 و7 و8",
        "path": "refs/math/g4-ws-4663-andalus-5.pdf"
      },
      {
        "name": "أوراق الأندلس الإثرائية (6)",
        "desc": "اختبارات الوحدات 6 و7 و8",
        "path": "refs/math/g4-ws-4663-andalus-6.pdf"
      },
      {
        "name": "أوراق العمل الإثرائية (1)",
        "desc": "منتصف الفصل الثاني",
        "path": "refs/math/g4-ws-428-1.pdf"
      },
      {
        "name": "أوراق العمل الإثرائية (2)",
        "desc": "منتصف الفصل الثاني",
        "path": "refs/math/g4-ws-428-2.pdf"
      },
      {
        "name": "تدريبات الوحدة 8 (سعود بن عبدالرحمن) (1)",
        "desc": "",
        "path": "refs/math/g4-ws-1233-saud-1.pdf"
      },
      {
        "name": "تدريبات الوحدة 8 (سعود بن عبدالرحمن) (2)",
        "desc": "",
        "path": "refs/math/g4-ws-1233-saud-2.pdf"
      },
      {
        "name": "اختبار الوحدتين 8 و9 (الخور) (1)",
        "desc": "",
        "path": "refs/math/g4-ws-818-khor-1.pdf"
      },
      {
        "name": "اختبار الوحدتين 8 و9 (الخور) (2)",
        "desc": "",
        "path": "refs/math/g4-ws-818-khor-2.pdf"
      },
      {
        "name": "واجب الوحدة 6 (الشروق) (1)",
        "desc": "",
        "path": "refs/math/g4-hw-4769-shorouq-1.pdf"
      },
      {
        "name": "واجب الوحدة 6 (الشروق) (2)",
        "desc": "",
        "path": "refs/math/g4-hw-4769-shorouq-2.pdf"
      },
      {
        "name": "واجب الوحدة 7 (الشروق) (1)",
        "desc": "",
        "path": "refs/math/g4-hw-4770-shorouq-1.pdf"
      },
      {
        "name": "واجب الوحدة 7 (الشروق) (2)",
        "desc": "",
        "path": "refs/math/g4-hw-4770-shorouq-2.pdf"
      }
    ]
  },
  {
    "cat": "الملازم والملخصات",
    "items": [
      {
        "name": "ملخص الوحدة 6",
        "desc": "",
        "path": "refs/math/g4-sum-1953.pdf"
      }
    ]
  }
],
  "faisal/eng": [
    { cat: "كتاب الطالب Portal to English 8B (الفصل الثاني)", items: [
      { name: "كتاب الطالب: Module 5 (Get the message across)", desc: "الصفحات 58-70 مع مرجع القواعد ص 118-120. نسخة مصغّرة من الكتاب", path: "refs/eng/book-m5.pdf" },
      { name: "كتاب الطالب: Module 6 (Making a difference)", desc: "الصفحات 71-82 مع مرجع القواعد ص 119-120. نسخة مصغّرة من الكتاب", path: "refs/eng/book-m6.pdf" },
      { name: "حل كتاب الأنشطة (Workbook)", desc: "إجابات كتاب الأنشطة للوحدات 5 إلى 8", path: "refs/eng/wb-key-1362.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني 2025-2026", desc: "Module 5 و 6، 30 درجة: استماع، محادثة، قراءة، مفردات، قواعد، كتابة. تُستبدل بمواصفات هذا العام", path: "refs/eng/specs-634-midterm.pdf" },
      { name: "الخطة الفصلية للإنجليزي، الفصل الثاني 2025-2026", desc: "توزيع الدروس على الأسابيع. من العام الماضي", path: "refs/eng/plan-5446.pdf" } ] },
    { cat: "أوراق المدارس والاختبارات", items: [
      { name: "تدريبات الفرقان 2025-2026", desc: "من مدرسة فيصل", path: "refs/eng/ws-1368-furqan.pdf" },
      { name: "أوراق مسيعيد (1)", desc: "أوراق عمل الوحدتين 5 و6", path: "refs/eng/ws-785-mesaieed-1.pdf" },
      { name: "أوراق مسيعيد (2)", desc: "النسخة المحلولة", path: "refs/eng/ws-785-mesaieed-2.pdf" },
      { name: "أوراق الأندلس الإثرائية المحلولة", desc: "Module 5", path: "refs/eng/ws-1277-andalus.pdf" },
      { name: "مراجعة منتصف الفصل الثاني 2025-2026", desc: "مراجعة شاملة للوحدتين 5 و6", path: "refs/eng/ws-2018.pdf" },
      { name: "مراجعة خالد بن أحمد (1)", desc: "محلولة", path: "refs/eng/rev-2019-khaled-1.pdf" },
      { name: "مراجعة خالد بن أحمد (2)", desc: "غير محلولة", path: "refs/eng/rev-2019-khaled-2.pdf" },
      { name: "مراجعة أبو بكر (1)", desc: "مراجعة الوحدتين 5 و6", path: "refs/eng/rev-2021-abubakr-1.pdf" },
      { name: "مراجعة أبو بكر (2)", desc: "مراجعة الوحدتين 5 و6", path: "refs/eng/rev-2021-abubakr-2.pdf" },
      { name: "اختبار Module 5 (2022-2023) محلول", desc: "مع الإجابات", path: "refs/eng/test-1363-1.pdf" },
      { name: "اختبار Module 5 (2022-2023)", desc: "بدون إجابات", path: "refs/eng/test-1363-2.pdf" },
      { name: "اختبار Module 6 (2022-2023) (1)", desc: "", path: "refs/eng/test-1363-3.pdf" },
      { name: "اختبار Module 6 (2022-2023) (2)", desc: "مع الإجابات", path: "refs/eng/test-1363-4.pdf" } ] },
    { cat: "الملازم والملخصات", items: [
      { name: "ملزمة EZ English", desc: "صفحات الوحدتين 5 و6 فقط", path: "refs/eng/sum-4498-ez.pdf" },
      { name: "ملزمة Creative (1)", desc: "الوحدتان 5 و6", path: "refs/eng/sum-2013-creative-1.pdf" },
      { name: "ملزمة Creative (2)", desc: "الوحدتان 5 و6", path: "refs/eng/sum-2013-creative-2.pdf" },
      { name: "ملخص Module 5 (بخط اليد)", desc: "", path: "refs/eng/sum-2017-module5.pdf" },
      { name: "ملخص Module 6 (بخط اليد)", desc: "", path: "refs/eng/sum-2014-module6.pdf" } ] },
    { cat: "الكتابة (Writing)", items: [
      { name: "Write Rightly", desc: "تدريبات الكتابة 5E و6E", path: "refs/eng/sum-5146-write-rightly.pdf" },
      { name: "نماذج كتابة (1)", desc: "تقرير عن اليوم الرياضي", path: "refs/eng/writing-220-1.pdf" },
      { name: "نماذج كتابة (2)", desc: "إيميل رد على اقتراحات + وصف مهرجان", path: "refs/eng/writing-220-2.pdf" },
      { name: "نماذج كتابة (3)", desc: "صورة", path: "refs/eng/writing-220-3.jpg" },
      { name: "نماذج كتابة (4)", desc: "إيميل + وصف حدث", path: "refs/eng/writing-220-4.pdf" },
      { name: "نماذج كتابة (5)", desc: "وصف مهرجان قطر للأغذية", path: "refs/eng/writing-220-5.pdf" } ] }
  ],
  "faisal/sci": [
    { cat: "كتاب الطالب (الفصل الدراسي الثاني)", items: [
      { name: "كتاب العلوم للصف الثامن، الفصل الثاني، الجزء الأول", desc: "الوحدات 5 إلى 8. الوحدة 5 تبدأ من الصفحة 14 في الملف، والوحدة 6 من الصفحة 78، والوحدة 7 من الصفحة 136، والوحدة 8 من الصفحة 162", path: "refs/book-part1.pdf" } ] },
    { cat: "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", items: [
      { name: "مواصفات اختبار منتصف الفصل الثاني 2025-2026", desc: "الدروس المقرّرة ونسبة كل وحدة وشكل الاختبار: 12 سؤال اختيار من متعدد و3 أسئلة مقالية. من العام الماضي، تُستبدل بمواصفات هذا العام عند صدورها", path: "refs/specs-mid-2025.pdf" },
      { name: "الخطة الفصلية للعلوم، الفصل الثاني 2025-2026", desc: "توزيع الدروس على الأسابيع. من العام الماضي، تُستبدل بخطة هذا العام عند صدورها", path: "refs/plan-2025.pdf" } ] },
    { cat: "الملازم وأوراق العمل", items: [
      { name: "تدريبات مدارس الفرقان في العلوم للثامن، الفصل الثاني", desc: "من مدرسة فيصل", path: "refs/ws-474-furqan.pdf" },
      { name: "تدريبات مدرسة مسيعيد في العلوم للثامن، منتصف الفصل الثاني (1)", desc: "أوراق عمل مدرسة مسيعيد", path: "refs/ws-472-mesaieed-1.pdf" },
      { name: "تدريبات مدرسة مسيعيد في العلوم للثامن، منتصف الفصل الثاني (2)", desc: "أوراق عمل مدرسة مسيعيد", path: "refs/ws-472-mesaieed-2.pdf" },
      { name: "تدريبات أبو بكر المحلولة في العلوم للثامن (1)", desc: "تدريبات محلولة", path: "refs/ws-227-abubakr-1.pdf" },
      { name: "تدريبات أبو بكر المحلولة في العلوم للثامن (2)", desc: "تدريبات محلولة", path: "refs/ws-227-abubakr-2.pdf" },
      { name: "تدريبات إثرائية من أبو بكر في العلوم للثامن، منتصف الفصل الثاني", desc: "تدريبات إثرائية", path: "refs/ws-5505-abubakr.pdf" },
      { name: "أوراق العمل الإثرائية في العلوم للثامن، منتصف الفصل الثاني", desc: "أوراق إثرائية", path: "refs/ws-1213.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (1)", desc: "أوراق إثرائية", path: "refs/ws-1276-1.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (2)", desc: "أوراق إثرائية", path: "refs/ws-1276-2.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (3)", desc: "أوراق إثرائية", path: "refs/ws-1276-3.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (4)", desc: "أوراق إثرائية", path: "refs/ws-1276-4.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (5)", desc: "أوراق إثرائية", path: "refs/ws-1276-5.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (6)", desc: "أوراق إثرائية", path: "refs/ws-1276-6.pdf" },
      { name: "أوراق إثرائية في العلوم للثامن، منتصف الفصل الثاني (7)", desc: "أوراق إثرائية", path: "refs/ws-1276-7.pdf" },
      { name: "تدريبات إثرائية في انكسار الضوء", desc: "الوحدة 8", path: "refs/ws-549-refraction.pdf" },
      { name: "أوراق إثرائية في انكسار الضوء (1)", desc: "الوحدة 8", path: "refs/ws-5644-1.pdf" },
      { name: "أوراق إثرائية في انكسار الضوء (2)", desc: "الوحدة 8", path: "refs/ws-5644-2.pdf" } ] },
    { cat: "مراجعات واختبارات", items: [
      { name: "مراجعة عامة من خالد بن أحمد", desc: "مراجعة شاملة", path: "refs/rev-1871-khaled.pdf" },
      { name: "مراجعة الجهاز الهضمي", desc: "الوحدة 5", path: "refs/rev-5504-digestive.pdf" },
      { name: "مراجعة الجهاز التنفسي", desc: "الوحدة 6", path: "refs/rev-219-respiratory.pdf" },
      { name: "اختبار مجاب في الجهاز التنفسي", desc: "الوحدة 6، مع الإجابات", path: "refs/test-4563-respiratory.pdf" },
      { name: "درس سعة الرئتين", desc: "الدرس 6-2", path: "refs/lesson-4564-lungcap.pdf" },
      { name: "اختبار في انكسار الضوء", desc: "الوحدة 8", path: "refs/test-1873-refraction.pdf" } ] },
    { cat: "حلول أسئلة الكتاب", items: [
      { name: "حل وحدة الجهاز الهضمي", desc: "حل أسئلة الوحدة 5 في الكتاب", path: "refs/sol-5467-digestive.pdf" },
      { name: "حل وحدة الجهاز التنفسي", desc: "حل أسئلة الوحدة 6 في الكتاب", path: "refs/sol-5468-respiratory.pdf" },
      { name: "حل وحدة الضوء", desc: "حل أسئلة وحدة الضوء في الكتاب", path: "refs/sol-5466-light.pdf" } ] },
    { cat: "ملخصات خارجية", items: [
      { name: "ملزمة شاملة في العلوم للثامن، الفصل الثاني", desc: "ملخص شامل", path: "refs/sum-5147-comprehensive.pdf" },
      { name: "ملخص أنواع المواد الغذائية", desc: "الدرس 5-2", path: "refs/sum-5492-foodtypes.pdf" },
      { name: "ملخص كيف تحصل الكائنات الحية على غذائها؟", desc: "الدرس 5-1", path: "refs/sum-5493-nutrition.pdf" },
      { name: "الوحدة 7: انعكاس الضوء (ملزمة للمراجعة)", desc: "الوحدة 7", path: "refs/sum-4702-u7.pdf" },
      { name: "ملزمة الوحدة 8: انكسار الضوء", desc: "الوحدة 8", path: "refs/sum-1872-u8.pdf" } ] },
    { cat: "مراجع عامة", items: [
      { name: "التقويم الدراسي 2026-2027", desc: "مواعيد الاختبارات والإجازات لكل الصفوف", path: "refs/calendar-2026.pdf" },
      { name: "سياسة التقييم", desc: "توزيع الدرجات على الفصلين وأعمال السنة", path: "refs/assessment-policy.png" } ] }
  ]
};
