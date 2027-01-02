addExam({
  id: "g3_english_t1",
  grade: "g3",
  subject: "english",
  title: "First Term Exam 2026/2027 — English (Grade 3)",
  durationMinutes: 90,
  rawTotal: 30,
  finalTotal: 30,
  lang: "en",
  note: "Listening 2 + Reading 11 + Writing 17 = 30 marks. 17 درجة موضوعية تلقائيًا + 13 درجة كتابية تُصحح بنموذج الإجابة.",
  sections: [
    {
      title: "A. Listening — Q1",
      instruction: "Listen to the text and decide whether the following sentences are True or False.",
      script: "Hello! My name is Salma. I am eight years old. I live in a small house in Cairo with my mother, father and brother. Every morning I go to school by bus at eight o'clock. I like my teacher, Miss Noha. My favourite colour is blue. After school, I play with my cat and read books. I am happy.",
      marks: 2,
      questions: [
        {
          id: "q1",
          type: "tf",
          text: "Salma is eight years old.",
          answer: 0,
          marks: 0.5,
          explanation: "النص يقول I am eight years old، أي أن عمرها ثماني سنوات، فالعبارة صحيحة."
        },
        {
          id: "q2",
          type: "tf",
          text: "Salma goes to school by car.",
          answer: 1,
          marks: 0.5,
          explanation: "النص يقول I go to school by bus، أي بالأوتوبيس وليس بالسيارة، فالعبارة خطأ."
        },
        {
          id: "q3",
          type: "tf",
          text: "Salma's favourite colour is blue.",
          answer: 0,
          marks: 0.5,
          explanation: "النص يقول My favourite colour is blue، فالعبارة صحيحة."
        },
        {
          id: "q4",
          type: "tf",
          text: "Salma plays with her dog after school.",
          answer: 1,
          marks: 0.5,
          explanation: "النص يقول I play with my cat، أي مع القطة وليس الكلب، فالعبارة خطأ."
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
          text: "We learn to read and write at ___.",
          options: ["school", "zoo", "farm", "shop"],
          answer: 0,
          marks: 0.5,
          explanation: "كلمة school تعني المدرسة، وهي المكان الذي نتعلم فيه القراءة والكتابة."
        },
        {
          id: "q6",
          type: "mcq",
          text: "A ___ helps us when we are ill.",
          options: ["farmer", "doctor", "pilot", "driver"],
          answer: 1,
          marks: 0.5,
          explanation: "كلمة doctor تعني الطبيب، وهو الذي يساعدنا عندما نمرض."
        },
        {
          id: "q7",
          type: "mcq",
          text: "This is my brother. ___ name is Ali.",
          options: ["His", "Her", "Their", "Your"],
          answer: 0,
          marks: 0.5,
          explanation: "نستخدم His مع المذكر المفرد، والضمير هنا يعود على الأخ brother."
        },
        {
          id: "q8",
          type: "mcq",
          text: "There ___ four chairs in the room.",
          options: ["is", "am", "are", "be"],
          answer: 2,
          marks: 0.5,
          explanation: "نستخدم There are مع الجمع، وكلمة chairs جمع، فالإجابة are."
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
          text: "Every Friday, my family and I go to the {{1}}. It is a big and clean place. The weather is usually warm. We play football and {{2}} under the trees. My mother gives us sandwiches and {{3}}. After that, we go home and I read a {{4}} in my room. I am very happy.",
          wordBank: ["book", "water", "park", "run", "kitchen"],
          answers: ["park", "run", "water", "book"],
          marks: 2,
          explanation: "نختار park للحديث عن مكان نذهب إليه، وrun بعد and، وwater مع sandwiches، وbook بعد read، أما kitchen فلا تناسب أي فراغ."
        }
      ]
    },
    {
      title: "D. Reading — Q4: Reading Comprehension",
      instruction: "Read the passage and answer the questions.",
      passage: "My name is Omar. I am nine years old. I live in Alexandria with my mother, father and two sisters. My school is near my house. Every day, I get up at seven o'clock. I have bread and milk for breakfast. Then I walk to school with my friend, Ali. My favourite subject is English. I like my English teacher because she tells us funny stories. After school, I do my homework and play with my dog. In the evening, I read a book before I go to bed.",
      marks: 7,
      questions: [
        {
          id: "q10",
          type: "mcq",
          text: "How old is Omar?",
          options: ["Seven", "Eight", "Nine", "Ten"],
          answer: 2,
          marks: 0.5,
          explanation: "النص يقول I am nine years old، إذن عمره تسع سنوات."
        },
        {
          id: "q11",
          type: "mcq",
          text: "How does Omar go to school?",
          options: ["By bus", "By car", "On foot", "By bike"],
          answer: 2,
          marks: 0.5,
          explanation: "النص يقول I walk to school، أي أنه يذهب سيرًا على الأقدام on foot."
        },
        {
          id: "q12",
          type: "written",
          text: "Where does Omar live?",
          answer: "He lives in Alexandria.",
          marks: 2,
          explanation: "ورد في النص I live in Alexandria، فالإجابة He lives in Alexandria."
        },
        {
          id: "q13",
          type: "written",
          text: "What does Omar have for breakfast?",
          answer: "He has bread and milk for breakfast.",
          marks: 2,
          explanation: "ورد في النص I have bread and milk for breakfast."
        },
        {
          id: "q14",
          type: "written",
          text: "Why does Omar like his English teacher?",
          answer: "Because she tells them funny stories.",
          marks: 2,
          explanation: "النص يقول I like my English teacher because she tells us funny stories."
        }
      ]
    },
    {
      title: "E. Writing — Q5: Correct the Word",
      instruction: "Write the correct form of the word in brackets.",
      marks: 4,
      questions: [
        {
          id: "q15",
          type: "fill",
          text: "My brother {{1}} (play) football every Friday.",
          answers: ["plays"],
          marks: 2,
          explanation: "الفاعل My brother مفرد، فنضيف s إلى الفعل في المضارع البسيط: plays."
        },
        {
          id: "q16",
          type: "fill",
          text: "There are three {{1}} (child) in the garden.",
          answers: ["children"],
          marks: 2,
          explanation: "جمع كلمة child شاذ، وهو children وليس childs."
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
          text: "Make a sentence about your family.",
          words: ["two", "brothers", "have", "I"],
          answers: ["I have two brothers.", "I have two brothers"],
          marks: 1,
          explanation: "الترتيب الصحيح: I have two brothers، أي الفاعل I ثم الفعل have ثم two brothers."
        },
        {
          id: "q18",
          type: "ordering",
          text: "Make a sentence about your school.",
          words: ["school", "We", "bus", "by", "go", "to"],
          answers: ["We go to school by bus.", "We go to school by bus"],
          marks: 1,
          explanation: "الترتيب الصحيح: We go to school by bus، فالفعل go يأتي بعد الفاعل We."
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
          text: "I have a pen{{1}} a book and a bag{{2}}",
          answers: [",", "."],
          marks: 2,
          explanation: "نضع فاصلة بعد أول عنصر في القائمة، وننهي الجملة بنقطة: I have a pen, a book and a bag."
        },
        {
          id: "q20",
          type: "fill",
          text: "Where do you live{{1}} I live in Cairo{{2}}",
          answers: ["?", "."],
          marks: 2,
          explanation: "نضع علامة استفهام في نهاية السؤال، وننهي الجملة الثانية بنقطة: Where do you live? I live in Cairo."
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
          text: "Write a short paragraph of about 40 words about your school. Include these three points: (1) the name of your school, (2) your favourite subject, and (3) why you like your school.",
          answer: "My school is Al-Noor Primary School. It is big and clean. My favourite subject is English because it is fun. I like my school because my teachers are kind and my friends are nice. I am happy at school.",
          marks: 7,
          minWords: 35,
          maxWords: 45,
          explanation: "نكتب فقرة من حوالي 40 كلمة نتناول فيها اسم المدرسة، والمادة المفضلة (English)، وسبب حب المدرسة، مع مراعاة رؤوس الحروف وعلامات الترقيم."
        }
      ]
    }
  ]
});
