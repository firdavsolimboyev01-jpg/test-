(function () {
  const now = "2026-05-18T00:00:00.000Z";

  const defaultTests = [
    {
      id: "default-matematika",
      topicName: "Matematika",
      sourceType: "default",
      createdAt: now,
      questions: [
        {
          id: "math-1",
          question: "15 va 27 sonlarining yig‘indisi nechaga teng?",
          options: { A: "32", B: "42", C: "52", D: "62" },
          correctAnswer: "B",
          explanation: "15 ga 27 qo‘shilsa, 42 hosil bo‘ladi."
        },
        {
          id: "math-2",
          question: "9 sonining kvadrati nechaga teng?",
          options: { A: "18", B: "27", C: "81", D: "99" },
          correctAnswer: "C",
          explanation: "9 ning kvadrati 9 × 9 = 81."
        },
        {
          id: "math-3",
          question: "To‘g‘ri to‘rtburchak yuzi qanday topiladi?",
          options: {
            A: "Uzunlik va en ko‘paytiriladi",
            B: "Barcha tomonlar qo‘shiladi",
            C: "Uzunlik ikkiga bo‘linadi",
            D: "En uchga ko‘paytiriladi"
          },
          correctAnswer: "A",
          explanation: "To‘g‘ri to‘rtburchak yuzi uzunlik va en ko‘paytmasi bilan topiladi."
        },
        {
          id: "math-4",
          question: "1/2 kasri o‘nli kasrda qanday yoziladi?",
          options: { A: "0.25", B: "0.5", C: "1.2", D: "2.0" },
          correctAnswer: "B",
          explanation: "1 ni 2 ga bo‘lganda 0.5 chiqadi."
        }
      ]
    },
    {
      id: "default-ingliz-tili",
      topicName: "Ingliz tili",
      sourceType: "default",
      createdAt: now,
      questions: [
        {
          id: "eng-1",
          question: "“Book” so‘zining o‘zbekcha ma’nosi qaysi?",
          options: { A: "Daftar", B: "Kitob", C: "Qalam", D: "Sumka" },
          correctAnswer: "B",
          explanation: "“Book” so‘zi o‘zbek tilida “kitob” degan ma’noni bildiradi."
        },
        {
          id: "eng-2",
          question: "“I am a student” gapining ma’nosi qaysi?",
          options: {
            A: "Men o‘qituvchiman",
            B: "Men talabaman",
            C: "Men shifokorman",
            D: "Men sportchiman"
          },
          correctAnswer: "B",
          explanation: "“Student” so‘zi talaba yoki o‘quvchi ma’nosida ishlatiladi."
        },
        {
          id: "eng-3",
          question: "“Good morning” iborasi qachon aytiladi?",
          options: { A: "Ertalab", B: "Kechasi", C: "Tushdan keyin", D: "Yarim tunda" },
          correctAnswer: "A",
          explanation: "“Good morning” ertalab salomlashish uchun ishlatiladi."
        },
        {
          id: "eng-4",
          question: "“They” olmoshi qaysi ma’noni bildiradi?",
          options: { A: "Men", B: "Sen", C: "Ular", D: "Biz" },
          correctAnswer: "C",
          explanation: "“They” olmoshi “ular” ma’nosini beradi."
        }
      ]
    },
    {
      id: "default-tarix",
      topicName: "Tarix",
      sourceType: "default",
      createdAt: now,
      questions: [
        {
          id: "history-1",
          question: "Amir Temur davlatining poytaxti qaysi shahar bo‘lgan?",
          options: { A: "Buxoro", B: "Samarqand", C: "Xiva", D: "Termiz" },
          correctAnswer: "B",
          explanation: "Amir Temur davrida Samarqand yirik siyosiy va madaniy markaz bo‘lgan."
        },
        {
          id: "history-2",
          question: "Tarix fanining asosiy vazifasi nima?",
          options: {
            A: "O‘tmish voqealarini o‘rganish",
            B: "Kimyoviy tajribalar o‘tkazish",
            C: "Matematik misollar yechish",
            D: "Rasmlar chizish"
          },
          correctAnswer: "A",
          explanation: "Tarix fani insoniyat o‘tmishini manbalar asosida o‘rganadi."
        },
        {
          id: "history-3",
          question: "Arxeologlar asosan nimani o‘rganadi?",
          options: {
            A: "Yulduzlarni",
            B: "Qadimgi moddiy topilmalarni",
            C: "Faqat zamonaviy texnikani",
            D: "Musiqa asarlarini"
          },
          correctAnswer: "B",
          explanation: "Arxeologiya qadimgi buyumlar, inshootlar va topilmalar orqali tarixni o‘rganadi."
        },
        {
          id: "history-4",
          question: "Yozma manbalar tarix uchun nima beradi?",
          options: {
            A: "Ob-havo bashorati",
            B: "O‘tmish haqida ma’lumot",
            C: "Faqat rasm chizish usuli",
            D: "Sport natijalari"
          },
          correctAnswer: "B",
          explanation: "Yozma manbalar tarixiy voqealar va jamiyat hayoti haqida ma’lumot beradi."
        }
      ]
    },
    {
      id: "default-biologiya",
      topicName: "Biologiya",
      sourceType: "default",
      createdAt: now,
      questions: [
        {
          id: "bio-1",
          question: "Fotosintez jarayonida o‘simliklar nimani hosil qiladi?",
          options: { A: "Kislorod", B: "Temir", C: "Tuz", D: "Qum" },
          correctAnswer: "A",
          explanation: "Fotosintez jarayonida o‘simliklar kislorod ajratadi."
        },
        {
          id: "bio-2",
          question: "Inson tanasidagi eng katta organ qaysi?",
          options: { A: "Yurak", B: "Teri", C: "O‘pka", D: "Buyrak" },
          correctAnswer: "B",
          explanation: "Teri inson tanasidagi eng katta organ hisoblanadi."
        },
        {
          id: "bio-3",
          question: "Qon aylanishida yurakning vazifasi nima?",
          options: {
            A: "Qonni haydash",
            B: "Ovqatni hazm qilish",
            C: "Suyak hosil qilish",
            D: "Ko‘rishni ta’minlash"
          },
          correctAnswer: "A",
          explanation: "Yurak qon tomirlari bo‘ylab qonni haydaydi."
        },
        {
          id: "bio-4",
          question: "Hujayra nimaning asosiy tuzilish birligi hisoblanadi?",
          options: { A: "Tirik organizmning", B: "Tog‘ jinsining", C: "Kompyuterning", D: "Daryoning" },
          correctAnswer: "A",
          explanation: "Hujayra tirik organizmlarning asosiy tuzilish va faoliyat birligidir."
        }
      ]
    },
    {
      id: "default-informatika",
      topicName: "Informatika",
      sourceType: "default",
      createdAt: now,
      questions: [
        {
          id: "info-1",
          question: "Kompyuterning asosiy hisoblash qurilmasi qaysi?",
          options: { A: "Monitor", B: "Protsessor", C: "Printer", D: "Sichqoncha" },
          correctAnswer: "B",
          explanation: "Protsessor kompyuterda asosiy hisoblash amallarini bajaradi."
        },
        {
          id: "info-2",
          question: "HTML asosan nima uchun ishlatiladi?",
          options: {
            A: "Veb sahifa tuzilmasini yaratish uchun",
            B: "Kompyuterni o‘chirish uchun",
            C: "Viruslarni ko‘paytirish uchun",
            D: "Elektr simini ulash uchun"
          },
          correctAnswer: "A",
          explanation: "HTML veb sahifaning tuzilmasini belgilashda ishlatiladi."
        },
        {
          id: "info-3",
          question: "Fayl nomidagi kengaytma nimani bildiradi?",
          options: {
            A: "Fayl turi yoki formatini",
            B: "Kompyuter rangini",
            C: "Ekran o‘lchamini",
            D: "Klaviatura narxini"
          },
          correctAnswer: "A",
          explanation: "Kengaytma faylning qaysi formatda ekanini ko‘rsatadi."
        },
        {
          id: "info-4",
          question: "Algoritm nima?",
          options: {
            A: "Aniq ketma-ket bajariladigan amallar tartibi",
            B: "Faqat rasm fayli",
            C: "Kompyuter korpusi",
            D: "Internet tezligi"
          },
          correctAnswer: "A",
          explanation: "Algoritm masalani yechish uchun aniq amallar ketma-ketligidir."
        }
      ]
    },
    {
        "id": "word-taym-self-menejment",
        "topicName": "Maktabgacha ta’limda taym va self-menejment",
        "sourceType": "word-upload",
        "createdAt": "2026-05-19T00:00:00.000Z",
        "questions": [
            {
                "id": "taym-self-1",
                "question": "Taym-menejment tushunchasi nimani anglatadi?",
                "options": {
                    "A": "Faqat ish vaqtini nazorat qilish tizimini",
                    "B": "Dam olish vaqtini ko‘paytirish usulini",
                    "C": "Mehnat unumdorligini oshirish strategiyasini",
                    "D": "Vaqtni ongli rejalashtirish va samarali boshqarish jarayonini"
                },
                "correctAnswer": "D",
                "explanation": "To‘g‘ri javob: D."
            },
            {
                "id": "taym-self-2",
                "question": "Vaqt resursining asosiy xususiyati nimada?",
                "options": {
                    "A": "Uni jamg‘arib borish mumkinligida",
                    "B": "Qayta tiklab bo‘lmasligida",
                    "C": "Uni sotib olish imkoniyatida",
                    "D": "Uni boshqa resurslar bilan almashtirishda"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-3",
                "question": "Rahbar faoliyatida taym-menejmentning asosiy vazifasi nima?",
                "options": {
                    "A": "Barcha ishlarni shaxsan bajarish",
                    "B": "Ishlarni kechiktirmaslik",
                    "C": "Vaqtni ustuvorlik asosida taqsimlash",
                    "D": "Xodimlarni qat’iy nazorat qilish"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-4",
                "question": "Vaqtni rejalashtirish nimaga xizmat qiladi?",
                "options": {
                    "A": "Ish yukini kamaytirishga",
                    "B": "Majburiyatlardan qochishga",
                    "C": "Maqsad sari tizimli harakat qilishga",
                    "D": "Ish vaqtini qisqartirishga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-5",
                "question": "Ish vaqtining noto‘g‘ri tashkil etilishi nimaga olib keladi?",
                "options": {
                    "A": "Ish samaradorligining oshishiga",
                    "B": "Natijalarning barqarorlashuviga",
                    "C": "Vaqt yetishmasligi va kechikishlarga",
                    "D": "Mas’uliyatning kamayishiga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-6",
                "question": "Kundalik ish rejasida 40% vaqt nima uchun bo‘sh qoldiriladi?",
                "options": {
                    "A": "Dam olish uchun",
                    "B": "Nazorat uchun",
                    "C": "Kutilmagan va to‘satdan ishlar uchun",
                    "D": "Ikkinchi darajali ishlar uchun"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-7",
                "question": "Ishlarni darajalarga ajratish qaysi jarayon bilan bog‘liq?",
                "options": {
                    "A": "Motivatsiya",
                    "B": "Rejalashtirish",
                    "C": "Nazorat",
                    "D": "Hisobot"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-8",
                "question": "ALP metodining birinchi bosqichi qaysi?",
                "options": {
                    "A": "Nazorat qilish",
                    "B": "Vaqtni belgilash",
                    "C": "Topshiriqlarni aniqlash va taqsimlash",
                    "D": "Ustuvorlikni belgilash"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-9",
                "question": "ABC tahlilda “A” kategoriyaga qanday ishlar kiradi?",
                "options": {
                    "A": "Kam ahamiyatli va ko‘p vaqt oladigan",
                    "B": "O‘rtacha ahamiyatga ega",
                    "C": "Eng muhim va natijaga kuchli ta’sir etuvchi",
                    "D": "Xodimlarga topshiriladigan"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-10",
                "question": "Eyzenxauer prinsipi nimaga asoslanadi?",
                "options": {
                    "A": "Ishlarning murakkabligiga",
                    "B": "Zarurlik va shoshilinchlik darajasiga",
                    "C": "Ish hajmiga",
                    "D": "Xodimlar soniga"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-11",
                "question": "Darhol bajarilishi shart bo‘lgan va juda zarur ishlar kim tomonidan bajariladi?",
                "options": {
                    "A": "Xodimlar tomonidan",
                    "B": "Yordamchi tomonidan",
                    "C": "Rahbar tomonidan",
                    "D": "Guruh bo‘lib"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-12",
                "question": "Self-menejment tushunchasi nimani anglatadi?",
                "options": {
                    "A": "Boshqalarni boshqarish jarayonini",
                    "B": "O‘z faoliyatini ongli boshqarish va rivojlantirishni",
                    "C": "Faqat vaqtni tejashni",
                    "D": "Nazorat tizimini"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-13",
                "question": "Shaxsiy samaradorlik nima bilan belgilanadi?",
                "options": {
                    "A": "Ish hajmining ko‘pligi bilan",
                    "B": "Bandlik darajasi bilan",
                    "C": "Kam resurs bilan muhim natijaga erishish bilan",
                    "D": "Vaqtning yetishmasligi bilan"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-14",
                "question": "“Hayot davomida o‘qish” tamoyili nimani bildiradi?",
                "options": {
                    "A": "Faqat rasmiy ta’limni",
                    "B": "O‘qishni yosh bilan cheklashni",
                    "C": "Doimiy o‘z ustida ishlashni",
                    "D": "Faoliyatni o‘zgartirishni"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-15",
                "question": "Self-menejment zanjirining birinchi bo‘g‘ini qaysi?",
                "options": {
                    "A": "Natijani baholash",
                    "B": "Harakatlarni amalga oshirish",
                    "C": "Maqsad qo‘yish",
                    "D": "Resurslarni sarflash"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-16",
                "question": "Vakolatlarni uzatishning asosiy maqsadi nima?",
                "options": {
                    "A": "Mas’uliyatdan qochish",
                    "B": "Rahbar ish vaqtini tejash va xodimlarni rivojlantirish",
                    "C": "Nazoratni kamaytirish",
                    "D": "Ish sifatini pasaytirish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-17",
                "question": "Qaysi vazifalarni uzatib bo‘lmaydi?",
                "options": {
                    "A": "Qaytariladigan ishlar",
                    "B": "O‘rgatuvchi vazifalar",
                    "C": "Strategik va moliyaviy qarorlar",
                    "D": "Tajriba talab qiladigan ishlar"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-18",
                "question": "Subordinatsiya nima?",
                "options": {
                    "A": "Jamoa ichidagi norasmiy munosabat",
                    "B": "Xizmat munosabatlari va bo‘ysunish qoidalari",
                    "C": "Shaxsiy mas’uliyat tizimi",
                    "D": "Faoliyatni rag‘batlantirish usuli"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-19",
                "question": "Rahbar xodimini jamoa oldida keskin tanqid qilsa nima yuz beradi?",
                "options": {
                    "A": "Intizom kuchayadi",
                    "B": "Jamoa motivatsiyasi oshadi",
                    "C": "Rahbarga bo‘lgan ishonch pasayadi",
                    "D": "Ish tezlashadi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-20",
                "question": "“Aybdorni emas, aybni tanqid qilish” nimani anglatadi?",
                "options": {
                    "A": "Jazoni kuchaytirishni",
                    "B": "Mas’uliyatni kamaytirishni",
                    "C": "Shaxsga emas, muammoga e’tibor qaratishni",
                    "D": "Tanqidni bekor qilishni"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-21",
                "question": "Ish vaqtining ekstensiv koeffitsienti nimani ko‘rsatadi?",
                "options": {
                    "A": "Xodim malakasini",
                    "B": "Ish hajmini",
                    "C": "Ish vaqtidan foydalanish darajasini",
                    "D": "Dam olish samaradorligini"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-22",
                "question": "Xodimlarga bog‘liq ish vaqti yo‘qotilishi nimadan kelib chiqadi?",
                "options": {
                    "A": "Texnik nosozliklardan",
                    "B": "Tashkiliy kamchiliklardan",
                    "C": "Intizomsizlik va mas’uliyatsizlikdan",
                    "D": "Ish hajmining ko‘pligidan"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-23",
                "question": "Ish vaqtining yetishmasligi asosan nimaning natijasidir?",
                "options": {
                    "A": "Ish kunining qisqaligi",
                    "B": "Rejalashtirishning sustligi",
                    "C": "Dam olishning ko‘pligi",
                    "D": "Xodimlar sonining kamligi"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-24",
                "question": "Rahbar uchun vaqt yetishmasligining ilk belgisi qaysi?",
                "options": {
                    "A": "Hujjatlar ko‘pligi",
                    "B": "Xodimlar shikoyati",
                    "C": "Aniq kun tartibining yo‘qligi",
                    "D": "Nazoratning kuchayishi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-25",
                "question": "Telefon qo‘ng‘iroqlarining ko‘pligi nimaga olib keladi?",
                "options": {
                    "A": "Muloqot yaxshilanishiga",
                    "B": "Ish tezlashishiga",
                    "C": "Asosiy ishga chalg‘ishga",
                    "D": "Nazorat kuchayishiga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-26",
                "question": "Rahbar barcha ishni o‘zi bajarishga intilsa, qanday oqibat yuz beradi?",
                "options": {
                    "A": "Ish sifati oshadi",
                    "B": "Xodimlar faollashadi",
                    "C": "Rahbar tez toliqadi",
                    "D": "Natijalar tezlashadi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-27",
                "question": "Rejalashtirishning “doimiylik” tamoyili nimani bildiradi?",
                "options": {
                    "A": "Rejani vaqti-vaqti bilan tuzishni",
                    "B": "Faqat muhim ishlarni yozishni",
                    "C": "Rejalashtirishni muntazam olib borishni",
                    "D": "Rejani o‘zgartirmaslikni"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-28",
                "question": "Vaqt sarfini qayd etish rahbarga nima beradi?",
                "options": {
                    "A": "Nazoratni kamaytiradi",
                    "B": "Keyingi rejalashtirishni yengillashtiradi",
                    "C": "Ish yukini oshiradi",
                    "D": "Dam olishni qisqartiradi"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-29",
                "question": "Ikkinchi darajali ishlarning ko‘pligi nimaga sabab bo‘ladi?",
                "options": {
                    "A": "Asosiy ishlarning tez bajarilishiga",
                    "B": "Tizimlilikka",
                    "C": "Muhim vazifalarning kechikishiga",
                    "D": "Ish sifatining oshishiga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-30",
                "question": "ALP metodida “vaqtni belgilash” bosqichi nimani anglatadi?",
                "options": {
                    "A": "Ishlarni nazorat qilishni",
                    "B": "Har bir vazifa uchun vaqt chegarasini qo‘yishni",
                    "C": "Xodimlarni taqsimlashni",
                    "D": "Natijani baholashni"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-31",
                "question": "ABC tahlilning asosiy afzalligi nimada?",
                "options": {
                    "A": "Ish hajmini kamaytirishida",
                    "B": "Vazifalarni ahamiyatiga ko‘ra ajratishda",
                    "C": "Nazoratni kuchaytirishda",
                    "D": "Hisobotni soddalashtirishda"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-32",
                "question": "“C” toifadagi ishlar qanday xususiyatga ega?",
                "options": {
                    "A": "Juda muhim va strategik",
                    "B": "Natijaga kuchli ta’sir etuvchi",
                    "C": "Kam ahamiyatli va ko‘p sonli",
                    "D": "Faqat rahbar bajaradigan"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-33",
                "question": "Eyzenxauer matritsasida shoshilinch, lekin muhim bo‘lmagan ishlar qanday bajariladi?",
                "options": {
                    "A": "Bekor qilinadi",
                    "B": "Keyinga qoldiriladi",
                    "C": "Xodimlarga topshiriladi",
                    "D": "Rahbar tomonidan darhol bajariladi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-34",
                "question": "Self-menejmentning asosiy maqsadi nima?",
                "options": {
                    "A": "Ish vaqtini ko‘paytirish",
                    "B": "O‘z salohiyatidan maksimal foydalanish",
                    "C": "Nazoratni kuchaytirish",
                    "D": "Mas’uliyatni kamaytirish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-35",
                "question": "Shaxsiy samaradorlikda “resurs” tushunchasi nimani o‘z ichiga oladi?",
                "options": {
                    "A": "Faqat moliyaviy imkoniyatni",
                    "B": "Vaqt, bilim va kuchni",
                    "C": "Lavozim va vakolatni",
                    "D": "Ish tajribasini"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-36",
                "question": "O‘z hissiyotlarini boshqara bilish rahbar uchun nima beradi?",
                "options": {
                    "A": "Qattiqqo‘llikni",
                    "B": "Stressni kamaytirishni",
                    "C": "Nazoratni kuchaytirishni",
                    "D": "Jazoni ko‘paytirishni"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-37",
                "question": "“Hayot davomida o‘qish” tamoyili rahbar faoliyatida nimani ta’minlaydi?",
                "options": {
                    "A": "Lavozim barqarorligini",
                    "B": "Doimiy professional rivojlanishni",
                    "C": "Ish hajmining kamayishini",
                    "D": "Mas’uliyatning pasayishini"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-38",
                "question": "Vakolatlarni uzatishning eng muhim sharti qaysi?",
                "options": {
                    "A": "Topshiriqni tez berish",
                    "B": "Nazoratni saqlab qolish",
                    "C": "Jazoni belgilash",
                    "D": "Ishni shoshirish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-39",
                "question": "Subordinatsiya buzilganda qanday holat yuzaga keladi?",
                "options": {
                    "A": "Tezkorlik oshadi",
                    "B": "Tizimli boshqaruv izdan chiqadi",
                    "C": "Xodimlar faollashadi",
                    "D": "Natijalar barqarorlashadi"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-40",
                "question": "Rahbar uchun eng muhim self-menejment ko‘nikmasi qaysi?",
                "options": {
                    "A": "Boshqalarni tanqid qilish",
                    "B": "O‘z vaqtini va xatti-harakatini boshqarish",
                    "C": "Barcha ishni nazorat qilish",
                    "D": "Jazoni kuchaytirish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-41",
                "question": "Ish vaqtini tahlil qilishning asosiy maqsadi nimadan iborat?",
                "options": {
                    "A": "Xodimlar faoliyatini cheklash",
                    "B": "Dam olish vaqtini ko‘paytirish",
                    "C": "Ish hajmini qisqartirish",
                    "D": "Vaqt yo‘qotish sabablarini aniqlash"
                },
                "correctAnswer": "D",
                "explanation": "To‘g‘ri javob: D."
            },
            {
                "id": "taym-self-42",
                "question": "Rahbarning ish vaqtini rejalashtirishda 60% vaqt nimaga ajratiladi?",
                "options": {
                    "A": "Asosiy vazifalarni bajarishga",
                    "B": "Kutilmagan vaziyatlarga",
                    "C": "Nazorat ishlariga",
                    "D": "Ikkinchi darajali topshiriqlarga"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "taym-self-43",
                "question": "Rejalashtirish jarayonida ishlarni ustuvorlik bo‘yicha ajratish nimani ta’minlaydi?",
                "options": {
                    "A": "Ish yukining ortishini",
                    "B": "Nazoratning kamayishini",
                    "C": "Muhim maqsadlarga erishishni",
                    "D": "Dam olishning ko‘payishini"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-44",
                "question": "Vaqtni noto‘g‘ri baholash rahbar faoliyatida qanday oqibatga olib keladi?",
                "options": {
                    "A": "Intizomning kuchayishiga",
                    "B": "Kechikish va stress holatlariga",
                    "C": "Natijalar barqarorligiga",
                    "D": "Mas’uliyatning oshishiga"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-45",
                "question": "ALP metodining “birinchi va ikkinchi darajali ishlarni ajratish” bosqichi nimaga xizmat qiladi?",
                "options": {
                    "A": "Nazoratni kuchaytirishga",
                    "B": "Ish hajmini oshirishga",
                    "C": "Ustuvorlikni aniqlashga",
                    "D": "Xodimlarni baholashga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-46",
                "question": "ABC tahlilida B toifaga kiruvchi ishlar qanday tavsiflanadi?",
                "options": {
                    "A": "Juda muhim va strategik",
                    "B": "Kam ahamiyatli va ko‘p sonli",
                    "C": "O‘rtacha muhim va nazorat talab qiluvchi",
                    "D": "Faqat rahbar bajaradigan"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-47",
                "question": "Eyzenxauer matritsasida “zarur, ammo shoshilinch bo‘lmagan” ishlar qanday bajariladi?",
                "options": {
                    "A": "Bekor qilinadi",
                    "B": "Xodimlarga topshiriladi",
                    "C": "Rejalashtirib, belgilangan vaqtda bajariladi",
                    "D": "Darhol bajariladi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-48",
                "question": "Self-menejmentda resurslarni aniqlash bosqichi nimani anglatadi?",
                "options": {
                    "A": "Natijalarni baholashni",
                    "B": "Mavjud imkoniyatlarni hisobga olishni",
                    "C": "Harakatlarni boshlashni",
                    "D": "Maqsadlarni o‘zgartirishni"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-49",
                "question": "Shaxsiy samaradorlik pasayishining eng asosiy sababi qaysi?",
                "options": {
                    "A": "Ish hajmining ko‘pligi",
                    "B": "Maqsadlarning aniqlanmaganligi",
                    "C": "Dam olishning kamligi",
                    "D": "Texnik vositalarning yetishmasligi"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-50",
                "question": "Rahbar o‘z hissiyotlarini boshqara olmasa, jamoada qanday muammo yuzaga keladi?",
                "options": {
                    "A": "Intizom kuchayadi",
                    "B": "Ish tezlashadi",
                    "C": "Ishonch va motivatsiya pasayadi",
                    "D": "Nazorat yengillashadi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-51",
                "question": "Vakolatlarni uzatish rahbar faoliyatida nimani ta’minlaydi?",
                "options": {
                    "A": "Mas’uliyatdan ozod bo‘lishni",
                    "B": "Barcha qarorlarni yolg‘iz qabul qilishni",
                    "C": "Strategik masalalarga ko‘proq vaqt ajratishni",
                    "D": "Nazoratdan voz kechishni"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-52",
                "question": "Qaysi holatda vakolat uzatish samarasiz bo‘ladi?",
                "options": {
                    "A": "Nazorat saqlanmasa",
                    "B": "Topshiriq aniq bo‘lsa",
                    "C": "Mas’ul shaxs belgilansa",
                    "D": "Muddat ko‘rsatilsa"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "taym-self-53",
                "question": "Subordinatsiya qoidalariga amal qilinmasa qanday holat kuchayadi?",
                "options": {
                    "A": "Tashabbuskorlik",
                    "B": "Boshqaruvdagi chalkashlik",
                    "C": "Ish unumdorligi",
                    "D": "Jamoaviylik"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-54",
                "question": "Bevosita rahbar chetlab o‘tilib topshiriq berilishi nimaga olib keladi?",
                "options": {
                    "A": "Tezkorlikka",
                    "B": "Vakolat aniq bo‘lishiga",
                    "C": "Rahbar obro‘sining pasayishiga",
                    "D": "Mas’uliyatning kuchayishiga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-55",
                "question": "“Hamma oldida maqta, yolg‘iz qolganda tanbeh ber” qoidasi nimaga xizmat qiladi?",
                "options": {
                    "A": "Intizomni susaytirishga",
                    "B": "Rahbarlik obro‘sini mustahkamlashga",
                    "C": "Jazoni kuchaytirishga",
                    "D": "Nazoratni kamaytirishga"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-56",
                "question": "Shaxsiy samaradorlikni oshirish uchun birinchi navbatda nima zarur?",
                "options": {
                    "A": "Ko‘proq ishlash",
                    "B": "Aniq maqsad qo‘yish",
                    "C": "Nazoratni kuchaytirish",
                    "D": "Dam olishni qisqartirish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-57",
                "question": "“Vaqt sarflovchilar”ni aniqlash nimaga yordam beradi?",
                "options": {
                    "A": "Ish hajmini oshirishga",
                    "B": "Bekor vaqtni kamaytirishga",
                    "C": "Mas’uliyatni kamaytirishga",
                    "D": "Dam olishni ko‘paytirishga"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-58",
                "question": "Bo‘sh vaqtni boshqarish nimani ta’minlaydi?",
                "options": {
                    "A": "Ish vaqtining uzayishini",
                    "B": "Hayot va ish muvozanatini",
                    "C": "Nazoratning kuchayishini",
                    "D": "Mas’uliyatning kamayishini"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-59",
                "question": "Rahbarning shaxsiy intizomi nimaga bevosita ta’sir qiladi?",
                "options": {
                    "A": "Xodimlar soniga",
                    "B": "Tashkilot moliyasiga",
                    "C": "Taym-menejment samaradorligiga",
                    "D": "Texnik ta’minotga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-60",
                "question": "Taym va self-menejmentning yakuniy natijasi nimada namoyon bo‘ladi?",
                "options": {
                    "A": "Bandlik darajasida",
                    "B": "Hujjatlar sonida",
                    "C": "Samarali faoliyat va barqaror natijalarda",
                    "D": "Nazorat kuchayishida"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-61",
                "question": "Rahbar ish vaqtining asosiy qismi nimaga sarflanishi eng to‘g‘ri hisoblanadi?",
                "options": {
                    "A": "Joriy mayda masalalarga",
                    "B": "Hujjatlarni rasmiylashtirishga",
                    "C": "Strategik rejalashtirish va muhim qarorlarga",
                    "D": "Xodimlar o‘rniga ish bajarishga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-62",
                "question": "Vaqtni boshqarishda “ustuvorlik” tushunchasi nimani anglatadi?",
                "options": {
                    "A": "Ishlarni ahamiyatiga ko‘ra ketma-ket joylashtirishni",
                    "B": "Barcha ishlarni bir vaqtda bajarishni",
                    "C": "Faqat shoshilinch vazifalarni tanlashni",
                    "D": "Ishlarni kechiktirishni"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "taym-self-63",
                "question": "Ish jarayonida tez-tez chalg‘ish rahbar faoliyatida nimaga olib keladi?",
                "options": {
                    "A": "Muloqotning kuchayishiga",
                    "B": "Vaqt yo‘qotilishi va samaradorlik pasayishiga",
                    "C": "Nazoratning oshishiga",
                    "D": "Tashabbuskorlikka"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-64",
                "question": "Rejalashtirishda “moslashuvchanlik” tamoyili nimani bildiradi?",
                "options": {
                    "A": "Rejani butunlay bekor qilishni",
                    "B": "Faqat bitta variant bilan ishlashni",
                    "C": "Zarur holatda rejaga o‘zgartirish kiritish imkonini",
                    "D": "Rejani o‘zgartirmaslikni"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-65",
                "question": "Rahbar uchun eng xavfli vaqt yo‘qotuvchi omil qaysi?",
                "options": {
                    "A": "Hujjatlar bilan ishlash",
                    "B": "Rejasiz yig‘ilishlar",
                    "C": "Hisobot tayyorlash",
                    "D": "Nazorat jarayonlari"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-66",
                "question": "ABC tahlilda A toifaga kiruvchi ishlar qanday xususiyatga ega?",
                "options": {
                    "A": "Kam ahamiyatli, ammo ko‘p vaqt oladigan",
                    "B": "Natijaga eng katta ta’sir ko‘rsatadigan",
                    "C": "Faqat yordamchi xodimlar bajaradigan",
                    "D": "Kechiktirilishi mumkin bo‘lgan"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-67",
                "question": "Eyzenxauer matritsasida “na muhim, na shoshilinch” ishlar qanday hal etiladi?",
                "options": {
                    "A": "Darhol bajariladi",
                    "B": "Rejalashtiriladi",
                    "C": "Xodimlarga topshiriladi",
                    "D": "Bekor qilinadi yoki cheklanadi"
                },
                "correctAnswer": "D",
                "explanation": "To‘g‘ri javob: D."
            },
            {
                "id": "taym-self-68",
                "question": "Self-menejmentda natijalarni tahlil qilish bosqichi nimaga xizmat qiladi?",
                "options": {
                    "A": "Xatolarni yashirishga",
                    "B": "Keyingi faoliyatni takomillashtirishga",
                    "C": "Jazolash choralarini belgilashga",
                    "D": "Rejani bekor qilishga"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-69",
                "question": "Shaxsiy samaradorlikning barqaror bo‘lishi nimaga bog‘liq?",
                "options": {
                    "A": "Ish hajmining ko‘pligiga",
                    "B": "Lavozim darajasiga",
                    "C": "O‘zini boshqarish ko‘nikmalariga",
                    "D": "Tashqi nazoratga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-70",
                "question": "Rahbar o‘z vaqtini boshqara olmasa, jamoada qanday holat yuz beradi?",
                "options": {
                    "A": "Mustaqillik kuchayadi",
                    "B": "Ish jarayoni tezlashadi",
                    "C": "Tartibsizlik va noaniqlik kuchayadi",
                    "D": "Mas’uliyat ortadi"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-71",
                "question": "Vakolatlarni uzatishda topshiriq qanday bo‘lishi shart?",
                "options": {
                    "A": "Umumiy va qisqa",
                    "B": "Og‘zaki va erkin",
                    "C": "Aniq, tushunarli va muddatli",
                    "D": "Murakkab va keng qamrovli"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-72",
                "question": "Delegatsiya jarayonida eng ko‘p uchraydigan xato qaysi?",
                "options": {
                    "A": "Vazifani yozma berish",
                    "B": "Nazoratni butunlay yo‘qotish",
                    "C": "Mas’ul shaxsni belgilash",
                    "D": "Muddat qo‘yish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-73",
                "question": "Qaysi holatda delegatsiya xodim motivatsiyasini oshiradi?",
                "options": {
                    "A": "Ish nazoratsiz topshirilganda",
                    "B": "Jazolar bilan birga berilganda",
                    "C": "Ishonch va javobgarlik bilan berilganda",
                    "D": "Faqat mayda vazifalar topshirilganda"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-74",
                "question": "Subordinatsiya qoidalarining asosiy vazifasi nimadan iborat?",
                "options": {
                    "A": "Masofani oshirishdan",
                    "B": "Xodimlarni cheklashdan",
                    "C": "Tashkiliy tartib va boshqaruvni saqlashdan",
                    "D": "Jazoni kuchaytirishdan"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-75",
                "question": "Rahbar qarorini jamoa oldida tanqid qilish nimaga olib keladi?",
                "options": {
                    "A": "Ochiklikka",
                    "B": "Tizimli boshqaruvga",
                    "C": "Rahbar obro‘sining pasayishiga",
                    "D": "Ish sifatining oshishiga"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-76",
                "question": "Rahbar uchun o‘zini boshqarish nimadan boshlanadi?",
                "options": {
                    "A": "Boshqalarni nazorat qilishdan",
                    "B": "O‘zini tahlil qilish va anglashdan",
                    "C": "Qat’iy buyruq berishdan",
                    "D": "Jazolashdan"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-77",
                "question": "Shaxsiy intizom rahbar faoliyatida nimani shakllantiradi?",
                "options": {
                    "A": "Qattiqqo‘llikni",
                    "B": "Barqarorlik va ishonchlilikni",
                    "C": "Masofani",
                    "D": "Rasmiylikni"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-78",
                "question": "“Vaqt sarflovchilar”ni kamaytirishning eng samarali usuli qaysi?",
                "options": {
                    "A": "Ish vaqtini uzaytirish",
                    "B": "Ish hajmini oshirish",
                    "C": "Ularni aniqlash va cheklash",
                    "D": "Dam olishni qisqartirish"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "taym-self-79",
                "question": "Rahbarning hissiy barqarorligi nimaga bevosita ta’sir qiladi?",
                "options": {
                    "A": "Hujjatlar soniga",
                    "B": "Jamoa muhitiga",
                    "C": "Texnik ta’minotga",
                    "D": "Ish jadvaliga"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "taym-self-80",
                "question": "Yuqori darajadagi taym va self-menejment nimani ta’minlaydi?",
                "options": {
                    "A": "Kam bandlikni",
                    "B": "Nazoratning yo‘qligini",
                    "C": "Samarali faoliyat va professional yetuklikni",
                    "D": "Mas’uliyatning kamayishini"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            }
        ]
    },
    {
        "id": "word-uzluksiz-kasbiy-rivojlantirish",
        "topicName": "Uzluksiz kasbiy rivojlantirish",
        "sourceType": "word-upload",
        "createdAt": "2026-05-19T00:00:00.000Z",
        "questions": [
            {
                "id": "kasbiy-1",
                "question": "Uzluksiz kasbiy rivojlantirish tizimining asosiy maqsadi nimadan iborat?",
                "options": {
                    "A": "Pedagoglarni nazorat qilish",
                    "B": "Pedagoglarning kasbiy kompetensiyasini zamonaviy talablar bilan uyg‘unlashtirish",
                    "C": "Faqat malaka oshirish kurslarini o‘tkazish",
                    "D": "Faqat attestatsiya jarayonini tashkil etish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-2",
                "question": "Quyidagilardan qaysilari uzluksiz kasbiy rivojlantirish tizimining asosiy vazifalari hisoblanadi? 1. Pedagoglarning metodik kompetensiyasini oshirish 2. Ta’lim sifatini oshirish 3. Pedagoglarni qisqartirish 4. Zamonaviy pedagogik texnologiyalarni o‘zlashtirish",
                "options": {
                    "A": "1,2,4",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,3"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-3",
                "question": "Uzluksiz kasbiy rivojlantirishning vertikal tizimi to‘g‘ri berilgan variantni toping.",
                "options": {
                    "A": "Vazirlik → OTM → MTT",
                    "B": "Vazirlik → malaka oshirish muassasasi → ta’lim tashkiloti",
                    "C": "Hududiy boshqarma → direktor → pedagog",
                    "D": "Vazirlik → direktor → ota-ona"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-4",
                "question": "Quyidagilardan qaysi biri uzluksiz kasbiy rivojlantirish tizimida elektron platformaning vazifasiga kiradi?",
                "options": {
                    "A": "Pedagoglarni attestatsiyadan o‘tkazish",
                    "B": "O‘quv modullarini yaratish va tinglovchilarga taqdim etish",
                    "C": "Pedagoglarni ishga qabul qilish",
                    "D": "MTT moliyaviy hisobotini yuritish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-5",
                "question": "Moslikni toping Atamalar 1. Metodik mahorat kuni 2. Metodik mahorat soati 3. Master-trener 4. Yetakchi pedagog Tavsiflar a) Tayanch MTTda seminar va treninglar o‘tkaziladi b) Pedagog faoliyati tahlil qilinadi va metodik yordam beriladi c) Trenerlarni o‘qituvchi yuqori malakali mutaxassis d) O‘rgangan bilimlarini o‘z MTTsida joriy etadi",
                "options": {
                    "A": "1-a, 2-b, 3-c, 4-d",
                    "B": "1-b, 2-a, 3-d, 4-c",
                    "C": "1-c, 2-d, 3-a, 4-b",
                    "D": "1-a, 2-c, 3-b, 4-d"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-6",
                "question": "Pedagog xodimlar malaka oshirish kurslarini necha yilda bir marta o‘tashi belgilangan?",
                "options": {
                    "A": "3 yilda",
                    "B": "4 yilda",
                    "C": "5 yilda",
                    "D": "6 yilda"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "kasbiy-7",
                "question": "Quyidagilardan qaysilari uzluksiz kasbiy rivojlantirish shakllariga kiradi? 1. Ishlab chiqarishdan ajralgan holda ta’lim 2. Masofaviy ta’lim 3. Mustaqil ta’lim 4. Majburiy attestatsiya",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-8",
                "question": "“Metodik mahorat kuni” tadbirlari asosan qayerda o‘tkaziladi?",
                "options": {
                    "A": "Pedagogik universitetlarda",
                    "B": "Tayanch maktabgacha ta’lim tashkilotlarida",
                    "C": "Hududiy boshqarmalarda",
                    "D": "Onlayn platformada"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-9",
                "question": "“Metodik mahorat soati”ning asosiy vazifasi nima?",
                "options": {
                    "A": "Pedagoglarni attestatsiya qilish",
                    "B": "Pedagog faoliyatini tahlil qilish va metodik yordam berish",
                    "C": "Moliyaviy nazorat o‘tkazish",
                    "D": "Ta’lim muassasasini akkreditatsiya qilish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-10",
                "question": "MTTda metodik mahorat kuni o‘tkazildi. Direktor o‘rinbosari o‘quv mashg‘ulotida yangi metodlarni o‘rgandi, ammo ularni o‘z bog‘chasida joriy etmadi. Qaysi qaror eng to‘g‘ri?",
                "options": {
                    "A": "Metodik mahorat soatini bekor qilish",
                    "B": "O‘rganilgan metodlarni pedagoglar faoliyatida joriy etish va tahlil qilish",
                    "C": "Tadbirni faqat nazariy o‘tkazish",
                    "D": "Tadbirni faqat direktor uchun tashkil qilish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-11",
                "question": "Uzluksiz kasbiy rivojlantirish tizimining muhim tamoyillaridan biri qaysi?",
                "options": {
                    "A": "Bir martalik o‘qitish",
                    "B": "Davriy attestatsiya",
                    "C": "Doimiy kasbiy rivojlanish",
                    "D": "Majburiy nazorat"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "kasbiy-12",
                "question": "Quyidagilardan qaysi biri uzluksiz kasbiy rivojlantirish tizimining natijasi hisoblanadi?",
                "options": {
                    "A": "Pedagoglar sonini qisqartirish",
                    "B": "Pedagoglarning kasbiy mahoratini oshirish",
                    "C": "Ta’lim tashkilotlarini yopish",
                    "D": "Dars soatlarini kamaytirish"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-13",
                "question": "Uzluksiz kasbiy rivojlantirish tizimi quyidagi qaysi elementlarni o‘z ichiga oladi? 1. Malaka oshirish kurslari 2. Metodik tadbirlar 3. Elektron platformalar 4. Soliq nazorati",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-14",
                "question": "Kasbiy rivojlantirish ta’lim tashkilotlari qaysilar?",
                "options": {
                    "A": "Pedagogik mahorat markazlari",
                    "B": "Pedagogika universitetlari",
                    "C": "Malaka oshirish institutlari",
                    "D": "Barchasi"
                },
                "correctAnswer": "D",
                "explanation": "To‘g‘ri javob: D."
            },
            {
                "id": "kasbiy-15",
                "question": "Reyestr nima?",
                "options": {
                    "A": "Pedagoglar ro‘yxati",
                    "B": "Malaka oshirish tashkilotlari ma’lumotlar bazasi",
                    "C": "MTT moliyaviy hujjati",
                    "D": "Ta’lim dasturi"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-16",
                "question": "Pedagoglarning kasbiy rivojlanishini qo‘llab-quvvatlashning asosiy vositalaridan biri nima?",
                "options": {
                    "A": "Metodik tadbirlar",
                    "B": "Soliq tizimi",
                    "C": "Statistik hisobot",
                    "D": "Byudjet nazorati"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-17",
                "question": "Metodik mahorat kuni davomiyligi odatda qancha?",
                "options": {
                    "A": "20 daqiqa",
                    "B": "30 daqiqa",
                    "C": "45 daqiqa",
                    "D": "60 daqiqa"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "kasbiy-18",
                "question": "Metodik mahorat soati davomiyligi odatda qancha?",
                "options": {
                    "A": "15–20 daqiqa",
                    "B": "20–35 daqiqa",
                    "C": "45 daqiqa",
                    "D": "60 daqiqa"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-19",
                "question": "Metodik mahorat kuni tadbirlarini kim o‘tkazadi?",
                "options": {
                    "A": "Direktor",
                    "B": "Trener (mentor)",
                    "C": "Ota-ona",
                    "D": "Psixolog"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-20",
                "question": "Metodik mahorat soati kim tomonidan tashkil etiladi?",
                "options": {
                    "A": "Yetakchi pedagog yoki direktor o‘rinbosari",
                    "B": "Ota-onalar kengashi",
                    "C": "Vazirlik",
                    "D": "Talabalar"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-21",
                "question": "–30 TESTLAR 21. Metodik mahorat kunining asosiy vazifasi nima?",
                "options": {
                    "A": "Pedagoglarni attestatsiya qilish",
                    "B": "Pedagoglarni nazorat qilish",
                    "C": "Kasbiy mahoratni oshirish",
                    "D": "Ta’limni qisqartirish"
                },
                "correctAnswer": "C",
                "explanation": "To‘g‘ri javob: C."
            },
            {
                "id": "kasbiy-22",
                "question": "MTTda metodik mahorat kuni o‘tkazildi. Pedagoglar yangi metodlarni o‘rgandi, ammo amaliyotda qo‘llamadi. Qaysi qaror to‘g‘ri?",
                "options": {
                    "A": "Metodik mahorat soatini o‘tkazish",
                    "B": "Tadbirni bekor qilish",
                    "C": "Pedagoglarni almashtirish",
                    "D": "Nazoratni bekor qilish"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-23",
                "question": "Pedagoglarning metodik kompetensiyasini oshirish nimaga xizmat qiladi?",
                "options": {
                    "A": "Ta’lim sifatini oshirishga",
                    "B": "Darslarni qisqartirishga",
                    "C": "Pedagoglarni almashtirishga",
                    "D": "Moliyaviy nazoratga"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-24",
                "question": "Atamalar 1. Elektron platforma 2. Master trener 3. Mentor 4. Yetakchi pedagog Tavsiflar a) Pedagoglarni o‘qituvchi mutaxassis b) Trenerlarni tayyorlovchi ekspert c) O‘quv modullarini taqdim etuvchi tizim d) O‘rgangan bilimlarini joriy qiluvchi pedagog",
                "options": {
                    "A": "1-c, 2-b, 3-a, 4-d",
                    "B": "1-a, 2-c, 3-d, 4-b",
                    "C": "1-d, 2-a, 3-c, 4-b",
                    "D": "1-b, 2-d, 3-a, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-25",
                "question": "Pedagoglar metodik tadbirlarda qatnashishi qanday hisoblanadi?",
                "options": {
                    "A": "Ixtiyoriy",
                    "B": "Majburiy",
                    "C": "Faqat direktor uchun",
                    "D": "Faqat yangi pedagoglar uchun"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-26",
                "question": "Pedagoglarning kasbiy rivojlanishini baholash qanday amalga oshiriladi?",
                "options": {
                    "A": "Elektron diagnostika orqali",
                    "B": "Ota-ona fikri orqali",
                    "C": "Faqat direktor qarori bilan",
                    "D": "Faqat test orqali"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-27",
                "question": "Metodik mahorat kunida qaysi faoliyatlar o‘tkaziladi?",
                "options": {
                    "A": "Seminar",
                    "B": "Trening",
                    "C": "Tajriba almashish",
                    "D": "Barchasi"
                },
                "correctAnswer": "D",
                "explanation": "To‘g‘ri javob: D."
            },
            {
                "id": "kasbiy-28",
                "question": "Pedagoglarning uzluksiz kasbiy rivojlanishiga nima yordam beradi?",
                "options": {
                    "A": "Innovatsion metodlar",
                    "B": "Zamonaviy texnologiyalar",
                    "C": "Metodik yordam",
                    "D": "Barchasi"
                },
                "correctAnswer": "D",
                "explanation": "To‘g‘ri javob: D."
            },
            {
                "id": "kasbiy-29",
                "question": "Pedagoglarning kasbiy rivojlanish tizimining asosiy natijasi nima?",
                "options": {
                    "A": "Ta’lim sifatining oshishi",
                    "B": "Darslarning kamayishi",
                    "C": "Pedagoglar sonining kamayishi",
                    "D": "O‘quvchilar sonining kamayishi"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-30",
                "question": "MTTda pedagog metodik mahorat kuni mashg‘ulotiga kelmadi va sabab ko‘rsatmadi. Qanday qaror to‘g‘ri?",
                "options": {
                    "A": "Hech qanday choralar ko‘rilmaydi",
                    "B": "Ishga kelmagan deb qayd etiladi",
                    "C": "Mukofot beriladi",
                    "D": "Darsdan ozod qilinadi"
                },
                "correctAnswer": "B",
                "explanation": "To‘g‘ri javob: B."
            },
            {
                "id": "kasbiy-31",
                "question": "Uzluksiz kasbiy rivojlantirish tizimining asosiy vazifalarini aniqlang. 1. Pedagoglarning kasbiy mahoratini oshirish 2. Zamonaviy pedagogik texnologiyalarni joriy etish 3. Pedagoglarni qisqartirish 4. Ta’lim sifatini oshirish",
                "options": {
                    "A": "1,2,4",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,3"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-32",
                "question": "Quyidagilardan qaysilari uzluksiz kasbiy rivojlantirish shakllariga kiradi? 1. Ishlab chiqarishdan ajralgan holda ta’lim 2. Masofaviy ta’lim 3. Mustaqil ta’lim 4. Attestatsiya",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-33",
                "question": "Metodik mahorat kuni vazifalarini aniqlang. 1. Pedagoglarni o‘qitish 2. Tajriba almashish 3. Innovatsion metodlarni joriy etish 4. Moliyaviy nazorat",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-34",
                "question": "Pedagog kasbiy rivojlanish tizimining natijalari qaysilar? 1. Ta’lim sifatining oshishi 2. Pedagog kompetensiyasining oshishi 3. Ta’lim jarayonining samaradorligi 4. Pedagoglar sonining kamayishi",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-35",
                "question": "Metodik mahorat kuni tadbirida qanday faoliyatlar o‘tkaziladi? 1. Seminar 2. Trening 3. Amaliy mashg‘ulot 4. Moliyaviy audit",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-36",
                "question": "Pedagog kasbiy rivojlanishini qo‘llab-quvvatlovchi omillarni aniqlang. 1. Innovatsion metodlar 2. Axborot texnologiyalari 3. Metodik yordam 4. Byudjet nazorati",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-37",
                "question": "Uzluksiz kasbiy rivojlanish tizimi nimani ta’minlaydi? 1. Pedagog bilimlarini yangilash 2. Metodik kompetensiyani oshirish 3. Ta’lim sifatini oshirish 4. Pedagoglarni almashtirish",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-38",
                "question": "Pedagoglarning kasbiy rivojlanish jarayonida quyidagilardan qaysilari muhim? 1. Innovatsion pedagogik texnologiyalar 2. Zamonaviy metodlar 3. Tajriba almashish 4. Soliq nazorati",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-39",
                "question": "Metodik mahorat soatining vazifalarini aniqlang. 1. Pedagog faoliyatini tahlil qilish 2. Metodik yordam berish 3. Tavsiyalar berish 4. Pedagoglarni attestatsiya qilish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-40",
                "question": "Quyidagilardan qaysilari pedagog kasbiy rivojlanishiga yordam beradi? 1. Innovatsion metodlar 2. Axborot texnologiyalari 3. Metodik seminarlar 4. Moliyaviy audit",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-41",
                "question": "Moslikni toping Atamalar 1. Metodik mahorat kuni 2. Metodik mahorat soati 3. Master trener 4. Elektron platforma Tavsiflar a) Pedagog faoliyatini tahlil qilish b) O‘quv modullarini taqdim etuvchi tizim c) Trenerlarni tayyorlovchi mutaxassis d) Tayanch MTTda seminarlar o‘tkazish",
                "options": {
                    "A": "1-d, 2-a, 3-c, 4-b",
                    "B": "1-a, 2-d, 3-b, 4-c",
                    "C": "1-c, 2-b, 3-d, 4-a",
                    "D": "1-b, 2-c, 3-a, 4-d"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-42",
                "question": "Moslikni toping Atamalar 1. Yetakchi pedagog 2. Mentor 3. Koordinator 4. Pedagog Tavsiflar a) Metodik tadbirlarni tashkil etadi b) O‘quv mashg‘ulotlarini o‘tkazadi c) O‘rgangan bilimlarini joriy etadi d) Ta’lim jarayonini amalga oshiradi",
                "options": {
                    "A": "1-c, 2-b, 3-a, 4-d",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-b, 2-d, 3-c, 4-a",
                    "D": "1-d, 2-a, 3-b, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-43",
                "question": "Moslikni toping Atamalar 1. Seminar 2. Trening 3. Tajriba almashish 4. Amaliy mashg‘ulot Tavsiflar a) Tajriba o‘rganish b) Amaliy ko‘nikma hosil qilish c) Nazariy bilim berish d) Malaka oshirish faoliyati",
                "options": {
                    "A": "1-c, 2-d, 3-a, 4-b",
                    "B": "1-d, 2-c, 3-b, 4-a",
                    "C": "1-a, 2-b, 3-c, 4-d",
                    "D": "1-b, 2-a, 3-d, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-44",
                "question": "Moslikni toping Atamalar 1. Uzluksiz rivojlanish 2. Malaka oshirish 3. Metodik yordam 4. Innovatsiya Tavsiflar a) Pedagog faoliyatini takomillashtirish b) Yangi metodlarni joriy etish c) Pedagog bilimini oshirish d) Doimiy kasbiy o‘sish",
                "options": {
                    "A": "1-d, 2-c, 3-a, 4-b",
                    "B": "1-a, 2-d, 3-b, 4-c",
                    "C": "1-b, 2-a, 3-d, 4-c",
                    "D": "1-c, 2-b, 3-a, 4-d"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-45",
                "question": "Moslikni toping Atamalar 1. Diagnostika 2. Monitoring 3. Tahlil 4. Baholash Tavsiflar a) Natijalarni baholash b) Jarayonni kuzatish c) Muammoni aniqlash d) Ma’lumotlarni o‘rganish",
                "options": {
                    "A": "1-c, 2-b, 3-d, 4-a",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-b, 2-d, 3-a, 4-c",
                    "D": "1-d, 2-a, 3-c, 4-b"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-46",
                "question": "Pedagog kasbiy rivojlanish tizimining asosiy maqsadlarini aniqlang. 1. Pedagog kompetensiyasini oshirish 2. Zamonaviy pedagogik metodlarni joriy etish 3. Ta’lim sifatini oshirish 4. Pedagoglarni qisqartirish",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-47",
                "question": "Metodik mahorat kuni tadbirlarida quyidagilardan qaysilar o‘tkaziladi? 1. Seminar 2. Trening 3. Tajriba almashish 4. Audit",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-48",
                "question": "Pedagog kasbiy rivojlanishini ta’minlovchi omillarni aniqlang. 1. Innovatsion metodlar 2. Axborot texnologiyalari 3. Metodik yordam 4. Soliq nazorati",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-49",
                "question": "Uzluksiz kasbiy rivojlanish tizimi nimani ta’minlaydi? 1. Pedagog bilimlarini yangilash 2. Kasbiy kompetensiyani oshirish 3. Ta’lim sifatini oshirish 4. Pedagoglarni almashtirish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-50",
                "question": "Quyidagilardan qaysilari pedagog kasbiy rivojlanish tizimining tarkibiy qismlari? 1. Malaka oshirish kurslari 2. Metodik tadbirlar 3. Elektron platformalar 4. Soliq hisobotlari",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-51",
                "question": "Pedagog kasbiy rivojlanish tizimining natijalarini aniqlang. 1. Ta’lim sifatining oshishi 2. Pedagog kompetensiyasining oshishi 3. Ta’lim samaradorligining oshishi 4. Pedagoglar sonining kamayishi",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-52",
                "question": "Metodik mahorat soati vazifalarini aniqlang. 1. Pedagog faoliyatini tahlil qilish 2. Metodik yordam berish 3. Tavsiyalar berish 4. Attestatsiya o‘tkazish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-53",
                "question": "Pedagog kasbiy rivojlanishiga ta’sir etuvchi omillarni aniqlang. 1. Innovatsion metodlar 2. Tajriba almashish 3. Zamonaviy texnologiyalar 4. Moliyaviy audit",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-54",
                "question": "Metodik mahorat kuni tadbirlarining asosiy maqsadlarini aniqlang. 1. Pedagog mahoratini oshirish 2. Tajriba almashish 3. Innovatsiyalarni joriy etish 4. Pedagoglarni almashtirish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-55",
                "question": "Pedagog kasbiy rivojlanishining asosiy vazifalarini aniqlang. 1. Pedagog bilimlarini yangilash 2. Innovatsion metodlarni joriy etish 3. Metodik kompetensiyani oshirish 4. Pedagoglarni qisqartirish",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-56",
                "question": "Moslikni toping Atamalar 1. Uzluksiz rivojlanish 2. Malaka oshirish 3. Metodik yordam 4. Innovatsiya Tavsiflar a) Yangi metodlarni joriy etish b) Pedagog bilimini oshirish c) Pedagog faoliyatini takomillashtirish d) Doimiy kasbiy o‘sish",
                "options": {
                    "A": "1-d, 2-b, 3-c, 4-a",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-c, 2-a, 3-d, 4-b",
                    "D": "1-b, 2-d, 3-a, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-57",
                "question": "Moslikni toping Atamalar 1. Seminar 2. Trening 3. Tajriba almashish 4. Amaliy mashg‘ulot Tavsiflar a) Amaliy ko‘nikma hosil qilish b) Tajriba o‘rganish c) Nazariy bilim berish d) Malaka oshirish faoliyati",
                "options": {
                    "A": "1-c, 2-d, 3-b, 4-a",
                    "B": "1-d, 2-c, 3-a, 4-b",
                    "C": "1-a, 2-b, 3-c, 4-d",
                    "D": "1-b, 2-a, 3-d, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-58",
                "question": "Moslikni toping Atamalar 1. Elektron platforma 2. Mentor 3. Yetakchi pedagog 4. Koordinator Tavsiflar a) Tadbirlarni muvofiqlashtiradi b) O‘quv mashg‘ulotlarini o‘tkazadi c) O‘rgangan bilimlarini joriy etadi d) O‘quv modullarini taqdim etadi",
                "options": {
                    "A": "1-d, 2-b, 3-c, 4-a",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-c, 2-a, 3-d, 4-b",
                    "D": "1-b, 2-d, 3-a, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-59",
                "question": "Moslikni toping Atamalar 1. Diagnostika 2. Monitoring 3. Tahlil 4. Baholash Tavsiflar a) Natijalarni baholash b) Jarayonni kuzatish c) Muammoni aniqlash d) Ma’lumotlarni o‘rganish",
                "options": {
                    "A": "1-c, 2-b, 3-d, 4-a",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-b, 2-d, 3-a, 4-c",
                    "D": "1-d, 2-a, 3-c, 4-b"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-60",
                "question": "Moslikni toping Atamalar 1. Pedagog kompetensiyasi 2. Innovatsion metod 3. Metodik yordam 4. Tajriba almashish Tavsiflar a) Pedagog faoliyatini qo‘llab-quvvatlash b) Yangi usullarni qo‘llash c) Kasbiy bilim va ko‘nikmalar d) Tajribalarni o‘rganish",
                "options": {
                    "A": "1-c, 2-b, 3-a, 4-d",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-d, 2-a, 3-c, 4-b",
                    "D": "1-b, 2-d, 3-a, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-61",
                "question": "Pedagoglarning uzluksiz kasbiy rivojlanish tizimi nimani ta’minlaydi? 1. Pedagog bilimlarini muntazam yangilash 2. Metodik kompetensiyani oshirish 3. Ta’lim sifatini oshirish 4. Pedagoglarni qisqartirish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-62",
                "question": "Metodik mahorat kuni tadbirlarining asosiy vazifalarini aniqlang. 1. Pedagoglarni o‘qitish 2. Tajriba almashish 3. Innovatsion metodlarni joriy etish 4. Moliyaviy nazorat",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-63",
                "question": "Quyidagilardan qaysilari pedagog kasbiy rivojlanish tizimiga kiradi? 1. Malaka oshirish kurslari 2. Metodik tadbirlar 3. Elektron platformalar 4. Soliq tizimi",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-64",
                "question": "Pedagog kasbiy rivojlanishining asosiy natijalarini aniqlang. 1. Ta’lim samaradorligining oshishi 2. Pedagog kompetensiyasining oshishi 3. Innovatsion metodlarning joriy etilishi 4. Pedagoglar sonining kamayishi",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-65",
                "question": "Pedagog kasbiy rivojlanish tizimi quyidagi qaysi omillar orqali amalga oshiriladi? 1. Innovatsion metodlar 2. Axborot texnologiyalari 3. Tajriba almashish 4. Soliq nazorati",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-66",
                "question": "Metodik mahorat soati vazifalarini aniqlang. 1. Pedagog faoliyatini tahlil qilish 2. Metodik yordam berish 3. Tavsiyalar berish 4. Attestatsiya o‘tkazish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-67",
                "question": "Pedagog kasbiy rivojlanishini qo‘llab-quvvatlovchi omillarni aniqlang. 1. Zamonaviy pedagogik metodlar 2. Innovatsion texnologiyalar 3. Metodik seminarlar 4. Moliyaviy audit",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-68",
                "question": "Uzluksiz kasbiy rivojlanish tizimining asosiy elementlarini aniqlang. 1. Malaka oshirish 2. Metodik tadbirlar 3. Elektron o‘quv platformalari 4. Soliq tizimi",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-69",
                "question": "Pedagog kasbiy rivojlanish tizimining asosiy maqsadlarini aniqlang. 1. Pedagog bilimlarini yangilash 2. Innovatsion metodlarni joriy etish 3. Metodik kompetensiyani oshirish 4. Pedagoglarni almashtirish",
                "options": {
                    "A": "1,2,3",
                    "B": "1,3,4",
                    "C": "2,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-70",
                "question": "Metodik mahorat kuni tadbirlarining asosiy faoliyatlarini aniqlang. 1. Seminar 2. Trening 3. Tajriba almashish 4. Audit",
                "options": {
                    "A": "1,2,3",
                    "B": "2,3,4",
                    "C": "1,3,4",
                    "D": "1,2,4"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-71",
                "question": "Moslikni toping Atamalar 1. Uzluksiz rivojlanish 2. Malaka oshirish 3. Metodik yordam 4. Innovatsiya Tavsiflar a) Pedagog bilimini oshirish b) Yangi metodlarni joriy etish c) Pedagog faoliyatini qo‘llab-quvvatlash d) Doimiy kasbiy o‘sish",
                "options": {
                    "A": "1-d, 2-a, 3-c, 4-b",
                    "B": "1-a, 2-d, 3-b, 4-c",
                    "C": "1-c, 2-b, 3-d, 4-a",
                    "D": "1-b, 2-c, 3-a, 4-d"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-72",
                "question": "Moslikni toping Atamalar 1. Elektron platforma 2. Mentor 3. Yetakchi pedagog 4. Koordinator Tavsiflar a) Tadbirlarni muvofiqlashtiradi b) O‘quv mashg‘ulotlarini o‘tkazadi c) O‘rgangan bilimlarini joriy etadi d) O‘quv modullarini taqdim etadi",
                "options": {
                    "A": "1-d, 2-b, 3-c, 4-a",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-c, 2-a, 3-d, 4-b",
                    "D": "1-b, 2-d, 3-a, 4-c"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-73",
                "question": "Moslikni toping Atamalar 1. Seminar 2. Trening 3. Tajriba almashish 4. Amaliy mashg‘ulot Tavsiflar a) Nazariy bilim berish b) Amaliy ko‘nikma hosil qilish c) Tajribalarni o‘rganish d) Malaka oshirish faoliyati",
                "options": {
                    "A": "1-a, 2-d, 3-c, 4-b",
                    "B": "1-d, 2-a, 3-b, 4-c",
                    "C": "1-b, 2-c, 3-a, 4-d",
                    "D": "1-c, 2-b, 3-d, 4-a"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-74",
                "question": "Moslikni toping Atamalar 1. Diagnostika 2. Monitoring 3. Tahlil 4. Baholash Tavsiflar a) Natijalarni baholash b) Jarayonni kuzatish c) Muammoni aniqlash d) Ma’lumotlarni o‘rganish",
                "options": {
                    "A": "1-c, 2-b, 3-d, 4-a",
                    "B": "1-a, 2-c, 3-b, 4-d",
                    "C": "1-b, 2-d, 3-a, 4-c",
                    "D": "1-d, 2-a, 3-c, 4-b"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            },
            {
                "id": "kasbiy-75",
                "question": "Moslikni toping Atamalar 1. Pedagog kompetensiyasi 2. Innovatsion metod 3. Metodik yordam 4. Tajriba almashish Tavsiflar a) Kasbiy bilim va ko‘nikmalar b) Yangi usullarni qo‘llash c) Pedagog faoliyatini qo‘llab-quvvatlash d) Tajribalarni o‘rganish",
                "options": {
                    "A": "1-a, 2-b, 3-c, 4-d",
                    "B": "1-b, 2-c, 3-a, 4-d",
                    "C": "1-d, 2-a, 3-b, 4-c",
                    "D": "1-c, 2-d, 3-a, 4-b"
                },
                "correctAnswer": "A",
                "explanation": "To‘g‘ri javob: A."
            }
        ]
    }
  ];

  window.QuizPlatform = window.QuizPlatform || {};
  window.QuizPlatform.defaultTests = defaultTests;
})();
