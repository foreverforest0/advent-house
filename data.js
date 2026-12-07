window.ADVENT = {
  year: 2026,
  tagline: "31 окно. 31 слово. 7 минут в день.",

  types: {
    trend:   { ru: "Тренд",    ink: "#0F8C7E", glow: "#6FD3C7" },
    word:    { ru: "Слово",    ink: "#6B4BE0", glow: "#A98BFF" },
    screen:  { ru: "Экран",    ink: "#2C6BE0", glow: "#7FB0FF" },
    music:   { ru: "Музыка",   ink: "#C2417A", glow: "#FF9EC4" },
    fun:     { ru: "Игра",     ink: "#B26A00", glow: "#FFC46B" },
    culture: { ru: "Культура", ink: "#2E7D4F", glow: "#8FE0A5" },
    talk:    { ru: "Разговор", ink: "#C2492B", glow: "#FFA07A" },
    final:   { ru: "Финал",    ink: "#9A6B1F", glow: "#E8B86D" }
  },

  doors: [
    {
      d: 1, wd: "вт", type: "trend", min: 8, title: "Word of the Year",
      task: "Find Cambridge’s 2026 Word of the Year.",
      b1: "Why did Cambridge choose it? Use one detail from the article and explain how your most surprising word fits.",
      letterList: "human",
      animation: { src: "assets/day-01.webp", alt: "Snow falls around a red mailbox." },
      links: [
        { label: "Read the Cambridge article", href: "https://www.cambridgeenglish.org/news/view/human-is-the-cambridge-dictionary-word-of-the-year-2026/" }
      ]
    },
    {
      d: 2, wd: "ср", type: "word", min: 9, title: "Winter word bank",
      task: "Match each phrase to its meaning. Then finish the sentences.",
    animation: { src: "assets/day-02.gif", alt: "Moomin among snow-covered branches" },
      b1: "Match the phrases first. Then finish each sentence, using the expression in it.",
      b2: "Try to use each expression in a past-tense sentence. Add one sentence of your own with a different expression.",
      out: "5 пар + 5 законченных предложений.",
      word: "to be snowed under",
      note: "Сначала сопоставление. Потом ученик заканчивает предложение — фраза встаёт туда естественно.",
      prompt: "…",
      phrases: [
        { phrase: "to be snowed under", clip: "https://clip.cafe/total-recall-1990/would-you-like-to-ski/", meaning: "to have so much work that you can’t do anything else" },
        { phrase: "to get cold feet", clip: "https://clip.cafe/muppet-treasure-island-1996/you-left-standing-at-the-altar/", meaning: "to suddenly become too nervous to do something you planned" },
        { phrase: "festive spirit", clip: "https://tellyads.com/tv-ad/aldi-kevin-the-carrot/kevin-the-carrots-christmas-mission", meaning: "the generous, happy mood people have in December" },
        { phrase: "winter blues", clip: "https://clip.cafe/a-dance-in-the-snow-2024/so-the-christmas-dance-has-always-been-a-great-way/", meaning: "a low mood caused by short, dark days" },
        { phrase: "to wrap up warm", clip: "https://clip.cafe/three-pines-2022/emilie-s4/", meaning: "to put on enough clothes for cold weather" }
      ],
      prompts: [
        "Last week I couldn't do anything else because I was…",
        "I had planned to do it, but at the last moment I…",
        "As soon as I see the first decorations, I feel the…",
        "When the days get short and dark, I get…",
        "When it's freezing outside, I always…"
      ]
    },
    {
      d: 3, wd: "чт", type: "screen", min: 10, title: "Best Christmas Ever",
      task: "Watch the short film, put the events in order, and describe the gift.",
      videoId: "9GlTylX4S7Y",
      animation: { src: "assets/day-03-motion.gif", alt: "" },
      sequence: [
        "Molly draws a character on her Christmas list.",
        "She finds her drawing alive under the Christmas tree.",
        "Doodle is really sad and wants to talk.",
        "Molly gives Doodle a mouth so he can speak."
      ]
    },
    {
      d: 4, wd: "пт", type: "fun", min: 7, title: "Print a meme",
      animation: { src: "assets/day-04-motion.gif", alt: "" },
      images: [
        { src: "assets/day-04-photo-1.webp", alt: "A selfie in a Christmas tree costume", starter: "My family said “just wear something green,” so naturally I" },
        { src: "assets/day-04-photo-2.webp", alt: "A black cat wrapped in Christmas lights", starter: "My last two brain cells at 2 a.m.," },
        { src: "assets/day-04-photo-3.webp", alt: "An office worker sitting on Santa’s lap", starter: "When Santa asks if I’ve been good and I say," },
        { src: "assets/day-04-photo-4.webp", alt: "A family gathered around a burning Christmas tree", starter: "Quiet Christmas but" },
        { src: "assets/day-04-photo-5.webp", alt: "A tired-looking mouse with a game controller", starter: "Me" }
      ]
    },
    {
      d: 5, wd: "сб", type: "word", min: 5, title: "Snowstorm cipher",
      shapePuzzle: {
        clue: "A severe snowstorm with strong winds.",
        pattern: [0, 1, 2, 3, 3, 4, 5, 6],
        answer: "BLIZZARD"
      }
    },
    {
      d: 6, wd: "вс", type: "talk", min: 8, title: "Would you rather",
      animation: { src: "assets/day-06.gif", alt: "" },
      task: "Answer three questions. Give a reason and an example for each. Avoid the word “better”.",
      b1: "Answer two. Use “I’d rather … because …”.",
      b2: "Answer four. Add “It depends on whether …” to one of them.",
      out: "Три ответа, 60 секунд.",
      word: "I’d rather",
      note: "Запрет на «better» — самый быстрый способ вытащить аргументацию вместо оценки.",
      prompt: "I’d rather … because …",
      items: {
        a: [
          "A white Christmas or a 25 °C Christmas?",
          "Presents at midnight on December 31 or at 8 a.m. on January 1?",
          "The same film every year or a new one each time?",
          "Host dinner for twelve or be a guest at twelve dinners?",
          "No Christmas music until December or Christmas music all year?",
          "One perfect gift or ten small ones?",
          "New Year’s Eve in a club or on the sofa?",
        ]
      }
    },
    {
      d: 7, wd: "пн", type: "music", min: 8, title: "Christmas in ten seconds",
      animation: { src: "assets/day-07-art.webp", alt: "" },
      songQuiz: {
        tracks: [
          {
            id: "bells", title: "Jingle Bells", artist: "Frank Sinatra",
            answers: ["Jingle Bells", "The One Horse Open Sleigh", "One Horse Open Sleigh"],
            gaps: [
              ["The bells are jingling all the ___.", "way"],
              ["It is fun to ___ in the sleigh.", "ride"],
              ["The sleigh is pulled by one ___.", "horse"],
              ["They dash through the ___.", "snow"],
              ["They go across the ___.", "fields"],
              ["They are ___ as they go.", "laughing"],
              ["The bells make their spirits ___.", "bright"],
              ["They sing a sleighing song ___.", "tonight"],
              ["At the end, listen for the word that follows the spelled-out J-I-N-G-L-E. ___.", "bells"]
            ]
          },
          {
            id: "christmas", title: "All I Want for Christmas Is You", artist: "Mariah Carey",
            answers: ["All I Want for Christmas Is You", "All I Want for Christmas"],
            gaps: [
              ["She says she needs just one ___.", "thing"],
              ["She does not care about the presents under the ___.", "tree"],
              ["She wants her wish to come ___.", "true"],
              ["She will not hang a stocking by the ___.", "fireplace"],
              ["She says she will not even wish for ___.", "snow"],
              ["She will not make a ___ for the North Pole.", "list"],
              ["She wants the person to hold her ___.", "tight"],
              ["The lights are shining brightly ___.", "everywhere"],
              ["She hears the sound of children’s ___.", "laughter"],
              ["She asks Santa to bring her ___ to her.", "baby"],
              ["In the final refrain, the only thing she wants for Christmas is ___.", "you"]
            ]
          },
          {
            id: "snow", title: "Let It Snow!", artist: "Dean Martin",
            answers: ["Let It Snow", "Let It Snow Let It Snow Let It Snow"],
            gaps: [
              ["The ___ outside is terrible.", "weather"],
              ["Inside, the ___ is lovely.", "fire"],
              ["He has brought some ___ to pop.", "corn"],
              ["The lights are turned down ___.", "low"],
              ["They finally kiss good ___.", "night"],
              ["He does not want to go out in the ___.", "storm"],
              ["If she holds him tight, he will feel ___ on the way home.", "warm"],
              ["The fire is slowly ___.", "dying"],
              ["All he needs is for her to ___ him.", "love"],
              ["At the end, he keeps asking for more ___.", "snow"]
            ]
          }
        ]
      }
    },
    {
      d: 8, wd: "вт", type: "trend", min: 8, title: "Your Wrapped",
      task: "Find your top artist, top song and total minutes in Wrapped or your playlist. Compare your listening time with last year.",
      b1: "Three facts with comparatives: more, less, -er.",
      b2: "Turn your Wrapped into a one-line newspaper headline: “Local woman…”",
      out: "Три предложения.",
      word: "to be hooked on",
      note: "Выходит в начале декабря — идеальное совпадение с календарём. Если нет Spotify, берём любую статистику из приложения.",
      prompt: "I spent … minutes listening to … — that’s … than last year.",
      links: [{ label: "Spotify Wrapped", href: "https://www.spotify.com/wrapped/" }]
    },
    {
      d: 9, wd: "ср", type: "word", min: 8, title: "Over- and under-",
      task: "Add over- or under- to each word. What did you overspend on in 2026?",
      b1: "Use the definitions. Then one sentence about yourself.",
      b2: "Three sentences: one about you, two about other people — at least one with “underrated”.",
      out: "Восемь ответов + одно предложение.",
      word: "underrated",
      note: "Приставки — скучная тема, которая становится смешной, как только речь заходит о личных провалах.",
      key: "oversleep, overspend, overthink, overdecorate, overcook, underestimate, underdress, underrate",
      prompt: "I overspent on …",
      items: {
        a: ["___sleep", "___spend", "___think", "___decorate", "___cook", "___estimate", "___dress", "___rate"],
        b: [
          "A — to think something is smaller or easier than it really is",
          "B — to wear too few clothes for the occasion",
          "C — to sleep longer than you planned",
          "D — to spend more than you can afford",
          "E — not to appreciate something enough",
          "F — to put up too many decorations",
          "G — to think about something far too much",
          "H — to cook something for too long"
        ]
      }
    },
    {
      d: 10, wd: "чт", type: "screen", min: 8, title: "Describe the film",
      task: "Describe a Christmas film in three sentences. Leave out its title, actors and character names.",
      b1: "Genre + hero + problem. “It’s a comedy about a boy who …”",
      b2: "Not one cliché from the trailer. And the description must work for someone who has never seen it.",
      out: "Три предложения.",
      word: "a plot",
      note: "Говорение без подготовки и без материалов. Хорошо работает и в группе: все угадывают.",
      prompt: "It’s a film about …",
      items: { a: ["Rule: no title, no actors, no character names."] }
    },
    {
      d: 11, wd: "пт", type: "fun", min: 7, title: "Expectation vs reality",
      task: "Describe each picture in two sentences. Add one sentence starting “In reality…”.",
      b1: "Use “In the first photo… In the second…”.",
      b2: "Turn it into a meme caption plus a 20-second rant about Christmas photos.",
      out: "Четыре предложения или один мем.",
      word: "relatable",
      note: "Противопоставление — базовая структура B1–B2: while, whereas, on the other hand. Здесь она рождается сама.",
      prompt: "In reality, …",
      images: [
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Christmas_room_in_Sweden.jpg/1280px-Christmas_room_in_Sweden.jpg", alt: "A perfectly decorated Christmas room" },
        { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Tabby_cat_in_Christmas_tree.jpg/1280px-Tabby_cat_in_Christmas_tree.jpg", alt: "A cat inside the Christmas tree" }
      ]
    },
    {
      d: 12, wd: "сб", type: "culture", min: 10, title: "The recipe",
      task: "Put the recipe steps in order. Describe a festive dish without naming its country.",
      b1: "Use first, then, after that, finally.",
      b2: "Explain it to someone who has never cooked it, and add one warning.",
      out: "Порядок шагов + объяснение 40 секунд.",
      word: "to bring to the boil",
      note: "Рецепт — это sequencing, императив и меры. И лучший способ узнать, что студент ест на самом деле.",
      key: "2 → 3 → 5 → 4 → 6 → 7 → 1 → 8 (в карточке порядок перемешан)",
      prompt: "First, … Then, … After that, … Finally, …",
      links: [{ label: "BBC Good Food: gingerbread", href: "https://www.bbcgoodfood.com/recipes/gingerbread-men" }],
      items: {
        a: [
          "Bake for 10–12 minutes.",
          "Heat the oven to 180 °C.",
          "Mix the flour, ginger and cinnamon in a bowl.",
          "Melt the butter and the sugar in a pan.",
          "Add the melted butter to the dry ingredients.",
          "Beat in the egg and the honey.",
          "Roll the dough out and cut out the shapes.",
          "Let them cool completely before you decorate them."
        ]
      }
    },
    {
      d: 13, wd: "вс", type: "talk", min: 9, title: "A photo from childhood",
      task: "Choose a childhood winter photo. Describe who’s there, what you’re wearing and how you felt.",
      b1: "“I can see… I was wearing… I think I felt…”",
      b2: "What is NOT in the photo — what stayed outside the frame?",
      out: "5 предложений или 60 секунд.",
      word: "to look back on",
      note: "Если детского фото нет — пусть опишет то, которого нет, но которое помнит. Задание от этого только выигрывает: появляется воображение и might have been.",
      prompt: "In this photo I can see …",
      items: { a: ["Если фото нет: опишите кадр, которого у вас нет, но который помните."] }
    },
    {
      d: 14, wd: "пн", type: "music", min: 8, title: "Three seconds",
      task: "Guess the three songs from their clips. Describe the mood each one creates.",
      b1: "“It sounds like… It makes me want to…”",
      b2: "Which of the three is the most overrated, and what would you play instead?",
      out: "Три ответа.",
      word: "catchy",
      note: "Первые три секунды — самый честный тест на узнаваемость. Если студент не знает песню, он всё равно опишет настроение.",
      prompt: "It sounds like …",
      media: [
        { label: "Wham! — Last Christmas (0:00–0:03)", url: "https://www.youtube.com/watch?v=E8gmARGvPlI", note: "включите ровно три секунды" },
        { label: "Mariah Carey — All I Want for Christmas (0:00–0:03)", url: "https://www.youtube.com/watch?v=yXQViqx6GMY", note: "включите ровно три секунды" },
        { label: "Michael Bublé — It’s Beginning to Look a Lot Like Christmas", url: "https://www.youtube.com/watch?v=0bhsXykXxfg", note: "включите ровно три секунды" }
      ]
    },
    {
      d: 15, wd: "вт", type: "trend", min: 9, title: "What did the world google?",
      task: "Pick three unfamiliar searches from Year in Search. Explain one to someone who missed the news.",
      b1: "One sentence about each: “People searched for ___ because ___.”",
      b2: "Which single search says the most about 2026? Defend it in three sentences.",
      out: "Три предложения.",
      word: "to look up",
      note: "Бесконечный источник трендов, который обновляется каждый год сам. Тренирует объяснение и догадку.",
      prompt: "People searched for … because …",
      links: [{ label: "Google: Year in Search", href: "https://trends.google.com/trends/yis/" }]
    },
    {
      d: 16, wd: "ср", type: "word", min: 8, title: "Make, do, have, take",
      task: "Match each word to its verb. Use four phrases to describe your ideal 25 December.",
      b1: "Match first, then four sentences.",
      b2: "Add three collocations of your own and test me with them.",
      out: "Соответствия + 4 предложения.",
      word: "to make a toast",
      note: "Коллокации — главный маркер «звучит по-английски». Ошибки здесь самые заметные, поэтому и прогресс самый заметный.",
      key: "make a wish / make a toast · do the shopping / do the dishes · have a blast / have a go / have a lie-in · take a photo",
      prompt: "On 25 December I usually …",
      items: {
        a: ["___ a wish", "___ the shopping", "___ a blast", "___ a toast", "___ the dishes", "___ a photo", "___ a go", "___ a lie-in"],
        b: ["make", "do", "have", "take"]
      }
    },
    {
      d: 17, wd: "чт", type: "screen", min: 10, title: "What would you say?",
      task: "Watch with subtitles off. Pause before the last line and write what the character might say. Compare with the film.",
      b1: "Write two lines of dialogue.",
      b2: "Rewrite the scene so that it ends badly — five lines.",
      out: "Ваша реплика.",
      word: "to storm off",
      note: "Сцена без последней реплики — мгновенный speaking task, который невозможно сделать «правильно».",
      prompt: "My line: …",
      media: [
        { label: "Elf — Buddy meets his dad — 2:48", url: "https://www.youtube.com/watch?v=WeYA5OKAFPQ", note: "остановите за 20 секунд до конца" },
        { label: "The Office US — Yankee Swap — 4:18", url: "https://www.youtube.com/watch?v=19ulSNSRKyU", note: "для B2, если группа любит сериалы" }
      ]
    },
    {
      d: 18, wd: "пт", type: "fun", min: 8, title: "Meme translation",
      task: "Translate a Russian New Year meme for an English-speaking reader. Explain the joke in two sentences.",
      b1: "Translate, then add “It’s funny because…”.",
      b2: "Adapt it: change the reference so that a British person gets it instantly.",
      out: "Мем + перевод.",
      word: "to land a joke",
      note: "Лучшее упражнение на культурный перенос. Сразу видно, где калька, а где живой язык.",
      prompt: "It’s funny because …"
    },
    {
      d: 19, wd: "сб", type: "culture", min: 9, title: "A tradition that died out",
      task: "Describe a childhood tradition you no longer follow. Explain why it disappeared.",
      b1: "“Every year we… Now nobody…”",
      b2: "Would you bring it back? What would it cost, and who would object?",
      out: "60–90 секунд или 6–8 предложений.",
      word: "to die out",
      note: "Исчезнувшие традиции — это одновременно past simple, used to и культурная рефлексия.",
      prompt: "Every year we … Now nobody …",
      items: { a: ["Например: карнавальные костюмы из марли, стенгазеты, походы в баню 31-го, самодельные ёлочные игрушки."] }
    },
    {
      d: 20, wd: "вс", type: "talk", min: 9, title: "2026 in five words",
      task: "Summarise your 2026 in five words. Avoid “good” and “bad”. Tell the story behind two of them.",
      b1: "Five words plus one sentence for each.",
      b2: "Then write your year as a 30-word news headline and explain the choice.",
      out: "Пять слов + история двух.",
      word: "a turning point",
      note: "Ограничение «не good и не bad» — самый быстрый способ вытащить настоящую лексику.",
      prompt: "My five words: …",
      items: { a: ["chaotic", "quiet", "expensive", "finally", "unexpected", "slow", "brave", "lucky"] }
    },
    {
      d: 21, wd: "пн", type: "music", min: 8, title: "The song of your year",
      task: "Choose a song that sums up your 2026. Quote two lines and explain your choice in one sentence.",
      b1: "“This song is about… It reminds me of…”",
      b2: "Convince me to add it to my playlist in three sentences, as if I hated your genre.",
      out: "Песня + две строки + причина.",
      word: "to resonate with",
      note: "Музыка как личный артефакт: студент приносит своё. Мотивация резко выше.",
      prompt: "This song is about … It reminds me of …"
    },
    {
      d: 22, wd: "вт", type: "trend", min: 8, title: "In and out for 2027",
      task: "List three things in and three out for 2027. Defend your most controversial choice.",
      b1: "Two and two, using “I think ___ will be in.”",
      b2: "Four and four, plus “the most overhyped thing of 2026 was…”.",
      out: "Список.",
      word: "overhyped",
      note: "Формат, который студенты видят в соцсетях каждый декабрь, — поэтому язык берут охотно.",
      prompt: "IN: … OUT: …",
      items: { a: ["IN: slow mornings, physical books, voice notes", "OUT: 5 a.m. workouts, endless group chats, “let’s circle back”"] }
    },
    {
      d: 23, wd: "ср", type: "word", min: 7, title: "Word chain",
      task: "Start with SNOW. Each new word starts with the previous word’s last letter. Write ten words without repeats.",
      b1: "Any words are fine — the point is speed.",
      b2: "Winter words only, and at least one compound (snowman, ice-skating).",
      out: "10 слов.",
      word: "to come up with",
      note: "Быстрая игра на скорость и на первую букву. Хорошо работает голосом: студент диктует цепочку.",
      prompt: "snow → window → …",
      items: { a: ["snow → window → …", "Подсказка: думайте о буквах, а не о смысле."] }
    },
    {
      d: 24, wd: "чт", type: "screen", min: 9, title: "No words needed",
      task: "Retell the silent animation in five sentences. Avoid “and then”.",
      b1: "Five sentences in the past simple.",
      b2: "Add one line of dialogue for each of the two main characters.",
      out: "5 предложений или голосовое.",
      word: "heartwarming",
      note: "Paperman — 6 минут, можно смотреть первые три. Пересказ без “and then” тренирует linking words.",
      prompt: "First, … Later, … In the end, …",
      media: [
        { label: "Paperman (Disney) — 6:20", url: "https://www.youtube.com/watch?v=XrqSF2OOz_M", note: "смотрите первые 3 минуты" },
        { label: "Sainsbury’s «1914» — 3:40", url: "https://www.youtube.com/watch?v=NWF2JBb1bvM", note: "сильнее и мрачнее, для B2" }
      ]
    },
    {
      d: 25, wd: "пт", type: "fun", min: 6, title: "Alphabet in two minutes",
      task: "Write one Christmas word for each letter of the alphabet. You have two minutes.",
      b1: "Ten letters is already a win.",
      b2: "All 26 — plus one word with a story behind it.",
      out: "Список букв и слов.",
      word: "hearty",
      note: "25-го почти никто не учится: задание должно занимать пять минут и не требовать подготовки.",
      prompt: "A — advent … B — bells …",
      items: { a: ["A — advent calendar", "B — bells", "C — candle", "…"] }
    },
    {
      d: 26, wd: "сб", type: "culture", min: 8, title: "Explain it to a twelve-year-old",
      task: "Describe a childhood object a twelve-year-old might not recognise. Use four sentences and leave out its name.",
      b1: "“It was for… You used it when…”",
      b2: "What did we lose when it disappeared?",
      out: "4 предложения, я угадываю.",
      word: "obsolete",
      note: "Описание функции без названия — это парафраз, самый переносимый навык на свете.",
      prompt: "It was for … You used it when …",
      items: { a: ["Например: пейджер, дискета, кассета, плёнка, мыло, бумажная карта, телефон с кнопками."] }
    },
    {
      d: 27, wd: "вс", type: "talk", min: 9, title: "New Year then and now",
      task: "Compare New Year’s Eve at age ten and now. Include food, people, bedtime and one thing you miss.",
      b1: "Past simple and present simple, side by side.",
      b2: "Which version is actually better — and why is that an uncomfortable question?",
      out: "Таблица + 45 секунд.",
      word: "to see in the New Year",
      note: "Сравнение двух жизней в одной таблице — готовый материал на 5–6 предложений.",
      prompt: "When I was ten, … Now I …",
      items: { a: ["Food: then / now", "People: then / now", "Bedtime: then / now", "One thing you miss"] }
    },
    {
      d: 28, wd: "пн", type: "music", min: 8, title: "Pitch a song",
      task: "Recommend your best song of 2026 to someone who hates the genre. Use three sentences and avoid “It’s good”.",
      b1: "“It’s perfect for… You’ll like it if…”",
      b2: "Sell it to a sixty-year-old classical music fan.",
      out: "Три предложения или 45 секунд.",
      word: "catchy",
      note: "Навык «продать идею» переносится прямо в рабочий английский.",
      prompt: "It’s perfect for … You’ll like it if …",
      items: { a: ["Forbidden: good, nice, cool, amazing."] }
    },
    {
      d: 29, wd: "вт", type: "trend", min: 9, title: "Mini survey",
      task: "Ask five people about their resolutions for 2027. Report their answers.",
      b1: "“Three out of five people said…”",
      b2: "Add one surprising finding and one conclusion: “This suggests that…”",
      out: "Мини-отчёт, 60 секунд.",
      word: "to carry out a survey",
      note: "Настоящие данные вместо выдуманной статистики. Плюс reported speech и квантификаторы — сами, без правила.",
      prompt: "Three out of five people said …",
      items: { a: ["3 out of 5 people said…", "The most popular answer was…", "Nobody mentioned…"] }
    },
    {
      d: 30, wd: "ср", type: "word", min: 8, title: "3–2–1",
      task: "List three things you learned in English, two habits you’ll keep and one you’ll drop. Recall three calendar words.",
      b1: "A short list is fine.",
      b2: "Add: what would you tell yourself in January 2026?",
      out: "Список + 30 секунд.",
      word: "to look back on",
      note: "Финальная рефлексия — половина удержания. И к 31-му у студента уже есть слова для финальной истории.",
      prompt: "3 learned · 2 keep · 1 drop",
      items: { a: ["3 learned", "2 keep", "1 drop", "3 words you still remember"] }
    },
    {
      d: 31, wd: "чт", type: "final", min: 10, title: "Snow globe story",
      task: "Write a story using ten calendar words. End with a one-sentence wish for 2027.",
      b1: "Six words, sixty seconds.",
      b2: "Ten words, ninety seconds, and one plot twist.",
      out: "История + одно желание.",
      word: "to ring in the New Year",
      note: "Финал собирает месяц в одно. Желания можно собрать в общий пост или открытку группы.",
      prompt: "My wish for 2027: …",
      items: { a: ["All 23 “words of the day” from this calendar."] }
    }
  ]
};
