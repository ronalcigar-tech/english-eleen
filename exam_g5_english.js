addExam({
  id: "g5_english_t1",
  grade: "g5",
  subject: "english",
  title: "First Term Exam 2026/2027 — English (Grade 5)",
  durationMinutes: 90,
  rawTotal: 30,
  finalTotal: 30,
  lang: "en",
  note: "Listening 2 + Reading 11 + Writing 17 = 30 marks. 17 درجة موضوعية تلقائيًا + 13 درجة كتابية تُصحح بنموذج الإجابة.",
  sections: [
    {
      title: "A. Listening — Q1",
      instruction: "Listen to the text and decide whether the following sentences are True or False.",
      marks: 2,
      script: "Last Friday, Nour and her class visited the zoo. They went there by bus. In the morning, they saw lions, monkeys and a big elephant. Nour's favourite animal was the monkey because it was very funny. At noon, they ate sandwiches and drank orange juice in the park. They went back to school at three o'clock. It was a wonderful day.",
      questions: [
        {
          id: "q1",
          type: "tf",
          text: "Nour's class visited the zoo last Friday.",
          answer: 0,
          marks: 0.5,
          explanation: "النص يقول إن فصل نور زار حديقة الحيوان يوم الجمعة الماضية، إذن العبارة صحيحة."
        },
        {
          id: "q2",
          type: "tf",
          text: "They went to the zoo by train.",
          answer: 1,
          marks: 0.5,
          explanation: "النص يذكر أنهم ذهبوا بالحافلة by bus وليس بالقطار، إذن العبارة خاطئة."
        },
        {
          id: "q3",
          type: "tf",
          text: "Nour's favourite animal was the monkey.",
          answer: 0,
          marks: 0.5,
          explanation: "النص يقول إن حيوان نور المفضل كان القرد لأنه كان مضحكًا جدًا، إذن العبارة صحيحة."
        },
        {
          id: "q4",
          type: "tf",
          text: "They had lunch at school.",
          answer: 1,
          marks: 0.5,
          explanation: "تناولوا الغداء في الحديقة park وليس في المدرسة، إذن العبارة خاطئة."
        }
      ]
    },
    {
      title: "B. Reading — Q2: Vocabulary and Grammar",
      instruction: "Choose the correct answer.",
      marks: 2,
      questions: [
        {
          id: "q5",
          type: "mcq",
          text: "The sky is full of clouds. It is ___ today.",
          options: ["cloudy", "sunny", "hot", "dry"],
          answer: 0,
          marks: 0.5,
          explanation: "امتلاء السماء بالسحب يعني أن الطقس غائم، والكلمة المناسبة هي cloudy."
        },
        {
          id: "q6",
          type: "mcq",
          text: "You can buy food, books and clothes at a ___.",
          options: ["supermarket", "hospital", "library", "factory"],
          answer: 0,
          marks: 0.5,
          explanation: "الـ supermarket هو المكان الذي نشتري منه الطعام والكتب والملابس."
        },
        {
          id: "q7",
          type: "mcq",
          text: "My father ___ to work by car every day.",
          options: ["go", "goes", "going", "went"],
          answer: 1,
          marks: 0.5,
          explanation: "every day تدل على المضارع البسيط، والفاعل my father مفرد غائب، فنضيف s إلى الفعل go."
        },
        {
          id: "q8",
          type: "mcq",
          text: "Be quiet! The baby ___ now.",
          options: ["sleep", "sleeps", "is sleeping", "slept"],
          answer: 2,
          marks: 0.5,
          explanation: "Be quiet! و now تدلان على المضارع المستمر، ومع الفاعل المفرد the baby نستخدم is sleeping."
        }
      ]
    },
    {
      title: "C. Reading — Q3: Complete the Passage",
      instruction: "Read the passage and complete the blanks with the correct words from the word bank. There is one extra word.",
      marks: 2,
      questions: [
        {
          id: "q9",
          type: "cloze",
          text: "Last week, our class visited a small farm. The farmer showed us many kinds of {{1}}. We saw tomatoes, carrots and green beans. He said plants need water and {{2}} to grow. We helped him {{3}} the sheep and collect eggs. Then we ate a delicious {{4}} with fresh vegetables. What a great day!",
          wordBank: ["salad", "feed", "teacher", "vegetables", "sunlight"],
          answers: ["vegetables", ["sunlight", "sunshine"], "feed", "salad"],
          marks: 2,
          explanation: "1) vegetables: من الخضروات التي شاهدوها في المزرعة. 2) sunlight: تحتاجها النباتات للنمو. 3) feed: بمعنى يطعم. 4) salad: الطعام اللذيذ المصنوع من الخضروات الطازجة. كلمة teacher زائدة."
        }
      ]
    },
    {
      title: "D. Reading — Q4: Reading Comprehension",
      instruction: "Read the passage and answer the questions.",
      marks: 7,
      passage: "Last Saturday, Reem and her family went to a wildlife park in Giza. They left home early in the morning and travelled by car. At the park, Reem saw giraffes, zebras and two elephants. A guide told them that the park gives the animals food and water every day. Reem took many photos of the giraffes. In the afternoon, the family had lunch under a tree. Before going home, Reem bought a book about animals for her brother. She wants to be an animal doctor when she grows up.",
      questions: [
        {
          id: "q10",
          type: "mcq",
          text: "How did Reem's family travel to the wildlife park?",
          options: ["By bus", "By car", "By train", "By plane"],
          answer: 1,
          marks: 0.5,
          explanation: "النص يقول travelled by car، أي أن الأسرة سافرت بالسيارة."
        },
        {
          id: "q11",
          type: "mcq",
          text: "What does the park give the animals every day?",
          options: ["Food and water", "Books and toys", "Clothes and bags", "Fruit only"],
          answer: 0,
          marks: 0.5,
          explanation: "النص يقول إن الحديقة تعطي الحيوانات food and water كل يوم."
        },
        {
          id: "q12",
          type: "written",
          text: "Where did the family have lunch?",
          answer: "They had lunch under a tree in the wildlife park.",
          marks: 2,
          explanation: "النص يقول: In the afternoon, the family had lunch under a tree."
        },
        {
          id: "q13",
          type: "written",
          text: "What did Reem buy for her brother?",
          answer: "She bought a book about animals for her brother.",
          marks: 2,
          explanation: "النص يقول: Reem bought a book about animals for her brother."
        },
        {
          id: "q14",
          type: "written",
          text: "What does Reem want to be when she grows up?",
          answer: "She wants to be an animal doctor.",
          marks: 2,
          explanation: "النص يقول: She wants to be an animal doctor when she grows up."
        }
      ]
    },
    {
      title: "E. Writing — Q5: Correct the Verb",
      instruction: "Write the correct form of the word in brackets.",
      marks: 4,
      questions: [
        {
          id: "q15",
          type: "fill",
          text: "Last Sunday, my family {{1}} (have) a picnic by the Nile.",
          answers: ["had"],
          marks: 2,
          explanation: "الجملة في الماضي لأنها تبدأ بـ Last Sunday، وماضي الفعل have هو had."
        },
        {
          id: "q16",
          type: "fill",
          text: "I think our team {{1}} (win) the match tomorrow.",
          answers: [["will win", "is going to win"]],
          marks: 2,
          explanation: "tomorrow تدل على المستقبل، فنستخدم will ثم الفعل في المصدر win."
        }
      ]
    },
    {
      title: "F. Writing — Q6: Word Order",
      instruction: "Rearrange the words to make correct sentences.",
      marks: 2,
      questions: [
        {
          id: "q17",
          type: "ordering",
          text: "Make a question about your father's job.",
          words: ["your", "does", "what", "do", "father", "?"],
          answers: ["What does your father do?", "What does your father do"],
          marks: 1,
          explanation: "ترتيب السؤال: What + does + الفاعل your father + فعل do، وننهي السؤال بعلامة استفهام."
        },
        {
          id: "q18",
          type: "ordering",
          text: "Make a sentence about helping at home.",
          words: ["always", "I", "help", "my", "mother", "."],
          answers: ["I always help my mother.", "I always help my mother"],
          marks: 1,
          explanation: "يأتي ظرف التكرار always قبل الفعل الرئيسي help وبعد الفاعل I: I always help my mother."
        }
      ]
    },
    {
      title: "G. Writing — Q7: Punctuation",
      instruction: "Add the correct punctuation marks to complete the sentences.",
      marks: 4,
      questions: [
        {
          id: "q19",
          type: "fill",
          text: "Sara likes apples{{1}} bananas and grapes{{2}}",
          answers: [",", "."],
          marks: 2,
          explanation: "نضع فاصلة بعد apples لأنها أول عنصر في القائمة، وننهي الجملة بنقطة: Sara likes apples, bananas and grapes."
        },
        {
          id: "q20",
          type: "fill",
          text: "What is your favourite subject{{1}} I like English{{2}}",
          answers: ["?", "."],
          marks: 2,
          explanation: "نضع علامة استفهام في نهاية السؤال، وننهي الجملة الثانية بنقطة: What is your favourite subject? I like English."
        }
      ]
    },
    {
      title: "H. Writing — Q8: Composition",
      instruction: "Write a paragraph of about 40 words.",
      marks: 7,
      questions: [
        {
          id: "q21",
          type: "composition",
          text: "Write a short paragraph of about 40 words about your favourite season. Include these three points: (1) the name of the season, (2) the weather in this season, and (3) what you like to do in it.",
          answer: "My favourite season is spring. The weather is warm and sunny, and the sky is often clear. Trees are green and flowers open in the gardens. I like to walk in the park with my family and take photos. Spring makes me happy.",
          marks: 7,
          minWords: 35,
          maxWords: 45,
          explanation: "نكتب فقرة من حوالي 40 كلمة نتناول فيها اسم الفصل (spring)، وحالة الطقس فيه (warm and sunny)، والأنشطة المحببة فيه (walking in the park and taking photos)، مع مراعاة رؤوس الحروف وعلامات الترقيم."
        }
      ]
    }
  ]
});
