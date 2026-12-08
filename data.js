// Academic English Final Exam Word List & Prep Test Data
// Includes all vocabulary terms, phrasal verbs, academic verbs, and 4-part prep test exercises.

window.EXAM_DATA = {
  // =========================================================================
  // 1. COMPLETE VOCABULARY DECK (Word List + Prep Test)
  // =========================================================================
  vocabulary: [
    // --- Category: academic (Academic Vocabulary from Word List & Task 1) ---
    {
      id: "advocate",
      term: "Advocate",
      pos: "verb / noun",
      category: "academic",
      plain: "to be in favour of; publicly support or recommend",
      definition: "To publicly recommend, support, or argue in favour of a particular policy, approach, or idea.",
      example: "He advocates a somewhat different approach to the subject.",
      inPrepTest: true
    },
    {
      id: "arbitrarily",
      term: "Arbitrarily / Arbitrary",
      pos: "adverb / adjective",
      category: "academic",
      plain: "randomly; without a clear logical system",
      definition: "Based on random choice or personal whim rather than any reason, evidence, or consistent system.",
      example: "Although the initial categorization of marine species was somewhat arbitrary due to limited data, modern genetic techniques now allow for more precise classification.",
      inPrepTest: true
    },
    {
      id: "distort",
      term: "Distort",
      pos: "verb",
      category: "academic",
      plain: "twist or misrepresent the truth/data",
      definition: "To give a misleading or false account or impression of facts, data, or reality; to pull out of true shape.",
      example: "Selective reporting can distort the findings of an otherwise rigorous study.",
      inPrepTest: false,
      wordListExtra: true
    },
    {
      id: "coherent",
      term: "Coherent",
      pos: "adjective",
      category: "academic",
      plain: "logically structured; clear and consistent",
      definition: "Logical, consistent, and unified so that all parts fit together clearly into a sensible whole.",
      example: "He praises one study done by Braithwaite, arguing that it suggests a coherent method whereby larger-scale studies could be carried out.",
      inPrepTest: true
    },
    {
      id: "comprehensive",
      term: "Comprehensive",
      pos: "adjective",
      category: "academic",
      plain: "thorough; complete and wide-ranging",
      definition: "Complete and including all or nearly all elements, aspects, or details of a subject.",
      example: "He argues that more comprehensive surveys are crucial before any authoritative conclusions can be drawn.",
      inPrepTest: true
    },
    {
      id: "upend",
      term: "To upend",
      pos: "verb",
      category: "academic",
      plain: "completely overturn or disrupt",
      definition: "To turn something upside down; figuratively, to drastically disrupt or overturn established theories, systems, or expectations.",
      example: "The discovery of dark matter has the potential to upend classical physics.",
      inPrepTest: true
    },
    {
      id: "confront",
      term: "To confront / Confronted with",
      pos: "verb / phrase",
      category: "academic",
      plain: "face up to; be brought face to face with a challenge",
      definition: "To face, meet, or deal with a difficult situation, problem, or opposing argument directly. 'Confronted with' means being presented with a challenge that requires a response.",
      example: "Confronted with mounting empirical discrepancies, the researchers had to confront the flaws in their original model.",
      inPrepTest: false,
      wordListExtra: true
    },
    {
      id: "quest-for",
      term: "Quest for",
      pos: "noun phrase",
      category: "academic",
      plain: "long, dedicated search for something",
      definition: "A long, determined, or arduous search or pursuit of knowledge, truth, or a specific goal.",
      example: "The scientific quest for a unified theory of physics continues to inspire new experiments.",
      inPrepTest: false,
      wordListExtra: true
    },
    {
      id: "nuanced",
      term: "Nuanced",
      pos: "adjective",
      category: "academic",
      plain: "subtle; showing fine distinctions",
      definition: "Characterized by subtle shades of meaning, expression, or detail rather than simplistic extremes.",
      example: "Their recent findings provide a nuanced understanding of gene-environment interactions.",
      inPrepTest: true
    },
    {
      id: "somewhat",
      term: "Somewhat",
      pos: "adverb",
      category: "academic",
      plain: "rather; to a moderate degree",
      definition: "To a moderate extent or by a moderate amount; used in academic hedging to soften claims.",
      example: "He advocates a somewhat different approach to the subject.",
      inPrepTest: true
    },
    {
      id: "predominant",
      term: "Predominant",
      pos: "adjective",
      category: "academic",
      plain: "main; most common or influential",
      definition: "Present as the strongest, most frequent, or most influential element or theory.",
      example: "The predominant theory explaining cellular aging suggests that molecular damage accumulates over time.",
      inPrepTest: true
    },
    {
      id: "advance",
      term: "To advance",
      pos: "verb",
      category: "academic",
      plain: "move forward; promote or develop further",
      definition: "To make progress in, promote, or further develop research, knowledge, or an argument.",
      example: "To advance the research, scientists are developing personalized therapies targeting genetic mutations.",
      inPrepTest: true
    },
    {
      id: "complement",
      term: "To complement",
      pos: "verb",
      category: "academic",
      plain: "enhance by combining well together",
      definition: "To add to something in a way that enhances, completes, or improves it—two distinct things working better together.",
      example: "The enzyme and its cofactor complement each other in biochemical reactions.",
      note: "Confusable pair: 'complement' = work together to complete/enhance; 'overlap' = partially duplicate or share the same scope.",
      inPrepTest: true
    },
    {
      id: "overlap",
      term: "To overlap",
      pos: "verb",
      category: "academic",
      plain: "partially coincide or duplicate",
      definition: "To cover part of the same area, topic, or content as something else, often causing redundancy or shared scope.",
      example: "The information you included overlaps the information presented by German scientists.",
      note: "Confusable pair: 'overlap' = coincide/duplicate partially; 'complement' = enhance each other without duplicating.",
      inPrepTest: true
    },
    {
      id: "append",
      term: "To append",
      pos: "verb",
      category: "academic",
      plain: "attach or add to the end",
      definition: "To add something as an attachment, supplement, or extra data at the end of a document or dataset.",
      example: "To enhance the dataset, the scientists decided to append more recent field observations.",
      inPrepTest: true
    },
    {
      id: "converse",
      term: "The converse (of)",
      pos: "noun phrase",
      category: "academic",
      plain: "the opposite or reverse position",
      definition: "A situation, statement, or idea that is the reverse or opposite of one just mentioned.",
      example: "Perty advocates a conservative approach, whereas Gibb argues the converse.",
      inPrepTest: true
    },
    {
      id: "contradictory",
      term: "The contradictory / Contradictory",
      pos: "adjective / noun phrase",
      category: "academic",
      plain: "mutually opposed or inconsistent",
      definition: "Mutually opposed, incompatible, or inconsistent—unable to both be true at the same time.",
      example: "The reviewers pointed out the contradictory claims between the methodology and the final conclusion.",
      inPrepTest: false,
      wordListExtra: true
    },
    {
      id: "notwithstanding",
      term: "Notwithstanding",
      pos: "preposition / adverb",
      category: "academic",
      plain: "despite this; in spite of",
      definition: "In spite of; without being affected by a preceding limitation or objection.",
      example: "Notwithstanding the limitations of current climate models, recent studies provide substantial evidence of accelerating global warming trends.",
      inPrepTest: true
    },
    {
      id: "deviate",
      term: "Deviate",
      pos: "verb",
      category: "academic",
      plain: "depart from a standard or expected course",
      definition: "To depart from an established course, norm, standard, or expected pattern.",
      example: "The experimental results began to deviate significantly from the theoretical prediction.",
      inPrepTest: false,
      wordListExtra: true
    },
    {
      id: "immune-to",
      term: "To be immune to",
      pos: "phrase",
      category: "academic",
      plain: "unaffected by; protected or exempt from",
      definition: "Protected or exempt from a particular influence, criticism, bias, or negative effect.",
      example: "Even peer-reviewed studies are not entirely immune to confirmation bias.",
      inPrepTest: false,
      wordListExtra: true
    },
    {
      id: "ambiguity",
      term: "Ambiguity / Ambiguous",
      pos: "noun / adjective",
      category: "academic",
      plain: "unclear; open to multiple interpretations",
      definition: "The quality of being open to more than one interpretation; uncertainty or inexactness of meaning.",
      example: "Figures presented by Hall are ambiguous in that they can be interpreted in several different ways. / The ambiguity in the observed data prompted additional trials.",
      inPrepTest: true
    },
    {
      id: "empirical",
      term: "Empirical",
      pos: "adjective",
      category: "academic",
      plain: "practically observed; evidence-based",
      definition: "Based on, concerned with, or verifiable by practical observation or experiment rather than pure theory or logic.",
      example: "He perceives the main problem as being the lack of empirical data.",
      inPrepTest: true
    },
    {
      id: "authoritative",
      term: "Authoritative",
      pos: "adjective",
      category: "academic",
      plain: "complete, accurate, and trustworthy",
      definition: "Able to be trusted as being accurate, thorough, and reliable; commanding respect as a definitive source.",
      example: "More comprehensive surveys are crucial before any authoritative conclusions can be drawn.",
      inPrepTest: true
    },
    {
      id: "perceive",
      term: "Perceive",
      pos: "verb",
      category: "academic",
      plain: "see; interpret or view in a particular way",
      definition: "To become aware of, interpret, or regard something in a particular way.",
      example: "He perceives the main problem as being the lack of empirical data.",
      inPrepTest: true
    },
    {
      id: "deduce",
      term: "To deduce",
      pos: "verb",
      category: "academic",
      plain: "logically derive a conclusion from facts",
      definition: "To arrive at a fact or conclusion by logical reasoning from general principles, figures, or known facts.",
      example: "Look at the figures and facts and see if you can deduce a conclusion that would help you to calculate the value of x.",
      note: "Confusable pair: 'deduce' = logical calculation/derivation from facts/rules; 'infer' = reading between the lines / interpreting indirect clues (like fossils).",
      inPrepTest: true
    },
    {
      id: "infer",
      term: "To infer",
      pos: "verb",
      category: "academic",
      plain: "conclude from indirect evidence or clues",
      definition: "To deduce or conclude information from indirect evidence and reasoning rather than from explicit statements.",
      example: "From the fossilized footprints and skeletal remains, paleontologists can infer the size, speed, and behavioral patterns of ancient creatures.",
      note: "Confusable pair: 'infer' = draw a likely conclusion from indirect clues/evidence; 'deduce' = derive logically/mathematically from explicit facts.",
      inPrepTest: true
    },
    {
      id: "whereby",
      term: "Whereby",
      pos: "adverb / conjunction",
      category: "academic",
      plain: "by which (introducing a method or system)",
      definition: "By which; according to which—used after a noun like 'method', 'methodology', 'process', or 'system'.",
      example: "The study introduced a novel methodology whereby plant growth can be enhanced by adjusting light wavelengths.",
      note: "Confusable pair: 'whereby' = 'by which' (follows a method/system); 'thereby' = 'as a result of that' (usually followed by -ing).",
      inPrepTest: true
    },
    {
      id: "thereby",
      term: "Thereby",
      pos: "adverb",
      category: "academic",
      plain: "by that means; as a result of that",
      definition: "By that means; as a direct consequence of the action just mentioned (very often followed by an -ing participle).",
      example: "The new material absorbs harmful ultraviolet rays, thereby protecting skin cells from DNA damage.",
      note: "Confusable pair: 'thereby' + -ing = showing the result; 'whereby' + clause = explaining the mechanism ('by which').",
      inPrepTest: true
    },
    {
      id: "crucial",
      term: "Crucial",
      pos: "adjective",
      category: "academic",
      plain: "very important; decisive",
      definition: "Of great importance; decisive or critical, especially in determining the success or failure of something.",
      example: "More comprehensive surveys are crucial before any authoritative conclusions can be drawn.",
      inPrepTest: true
    },

    // --- Category: phrasal (13 Phrasal Verbs from Word List & Task 2) ---
    {
      id: "pv-put-forward",
      term: "To put forward",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "propose or suggest",
      definition: "To suggest or propose an idea, plan, or suggestion for others to consider.",
      example: "During the team meeting, Sarah decided to put forward a suggestion for streamlining the project timeline.",
      inPrepTest: true
    },
    {
      id: "pv-throw-into",
      term: "To throw oneself into",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "engage enthusiastically in",
      definition: "To begin doing something with great energy, enthusiasm, and total commitment.",
      example: "Despite facing personal challenges, Alex chose to throw himself into work as a way of staying focused and productive.",
      inPrepTest: true
    },
    {
      id: "pv-come-up-against",
      term: "To come up against",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "encounter obstacles or opposition",
      definition: "To be faced with or encounter difficulties, problems, or opposition.",
      example: "As the project unfolded, the team unexpectedly came up against various obstacles that required innovative solutions.",
      inPrepTest: true
    },
    {
      id: "pv-call-off",
      term: "To call off",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "cancel an event",
      definition: "To cancel a planned event, meeting, or activity so that it does not happen.",
      example: "Due to unforeseen circumstances, the organizers had to call off the outdoor event planned for this weekend.",
      inPrepTest: true
    },
    {
      id: "pv-rush-into",
      term: "To rush into",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "decide or act too hastily",
      definition: "To do something or make an important decision too quickly without thinking carefully about the consequences.",
      example: "It's important not to rush into major decisions without careful consideration of the potential consequences.",
      inPrepTest: true
    },
    {
      id: "pv-dwell-on",
      term: "To dwell on",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "keep thinking/talking about (often negative)",
      definition: "To spend too much time thinking, talking, or worrying about something, especially past mistakes or unpleasant events.",
      example: "Instead of dwelling on past mistakes, Emily decided to focus on her future goals and opportunities.",
      inPrepTest: true
    },
    {
      id: "pv-lay-off",
      term: "To lay off",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "dismiss employees due to cuts",
      definition: "To end the employment of workers, usually because of financial difficulties or a lack of work rather than employee fault.",
      example: "After the company faced financial challenges, they had to lay off several employees to cut costs.",
      inPrepTest: true
    },
    {
      id: "pv-brush-up-on",
      term: "To brush up on",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "refresh or review a skill",
      definition: "To quickly review and improve your knowledge or skill in something you learned before but haven't used recently.",
      example: "Before starting the new project, Jason decided to brush up on his programming skills.",
      inPrepTest: true
    },
    {
      id: "pv-come-across",
      term: "To come across",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "discover by chance",
      definition: "To find, meet, or discover someone or something unexpectedly by chance.",
      example: "During their travels, the explorers unexpectedly came across a hidden waterfall deep in the heart of the jungle.",
      inPrepTest: true
    },
    {
      id: "pv-settle-in",
      term: "To settle in",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "get comfortable in a new place",
      definition: "To become familiar with and feel comfortable and established in a new home, job, or country.",
      example: "Moving to a new country can be challenging, but with time and effort, Sarah was able to settle in and feel at home.",
      inPrepTest: true
    },
    {
      id: "pv-come-up",
      term: "To come up (with)",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "invent or think of an idea",
      definition: "To think of, produce, or suggest a new idea, plan, or solution (used with 'with').",
      example: "The creative team worked together to come up with innovative ideas for the marketing campaign.",
      inPrepTest: true
    },
    {
      id: "pv-stay-on",
      term: "To stay on (schedule)",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "remain on track / continue as planned",
      definition: "To remain on a planned course or schedule, or to continue in a place or role.",
      example: "During the meeting, the manager emphasized the need for the team to stay on schedule to meet the project deadline.",
      inPrepTest: true
    },
    {
      id: "pv-keep-up-with",
      term: "To keep up with",
      pos: "phrasal verb",
      category: "phrasal",
      plain: "stay current / move at the same pace",
      definition: "To stay informed about the latest developments or move at the same speed as something changing rapidly.",
      example: "It's challenging to keep up with all the new technology in the IT field.",
      inPrepTest: true
    },

    // --- Category: verbs (13 Academic Verbs from Word List, Task 3 & Task 4) ---
    {
      id: "av-reiterate",
      term: "To reiterate",
      pos: "academic verb",
      category: "verbs",
      plain: "repeat for emphasis or clarification",
      definition: "To say or do something again, usually to emphasize or clarify it, reinforcing a point so there is no doubt about its importance.",
      example: "Dr. Langston once again reiterated the significance of revisiting foundational principles.",
      inPrepTest: true
    },
    {
      id: "av-summarize",
      term: "To summarize",
      pos: "academic verb",
      category: "verbs",
      plain: "condense into essential main points",
      definition: "To present the main points of something briefly and clearly, omitting extraneous details while remaining faithful to the original context.",
      example: "He began by attempting to summarize the historical trajectory of key philosophical movements.",
      inPrepTest: true
    },
    {
      id: "av-epitomise",
      term: "To epitomise",
      pos: "academic verb",
      category: "verbs",
      plain: "be the perfect example of",
      definition: "To be a perfect or ideal example of a quality, type, or idea; to embody the quintessential characteristics of something.",
      example: "Each era has sought to epitomise the prevailing concerns of its time through distinct intellectual frameworks.",
      inPrepTest: true
    },
    {
      id: "av-assert",
      term: "To assert",
      pos: "academic verb",
      category: "verbs",
      plain: "state firmly and confidently",
      definition: "To state a fact, opinion, or belief firmly and confidently, conveying conviction and authority as part of an argument.",
      example: "Dr. Langston proceeded to assert that traditional approaches often failed to capture modern complexity.",
      inPrepTest: true
    },
    {
      id: "av-expound",
      term: "To expound",
      pos: "academic verb",
      category: "verbs",
      plain: "explain systematically in great detail",
      definition: "To explain or describe something in great detail, often systematically or at length, to clarify its meaning and implications.",
      example: "He took the opportunity to expound on his own theory.",
      inPrepTest: true
    },
    {
      id: "av-underscore",
      term: "To underscore",
      pos: "academic verb",
      category: "verbs",
      plain: "emphasize or highlight importance",
      definition: "To emphasize, highlight, or draw special attention to an idea, point, or fact so its importance is recognized.",
      example: "His theory seeks to underscore the need for a more inclusive perspective.",
      inPrepTest: true
    },
    {
      id: "av-posit",
      term: "To posit",
      pos: "academic verb",
      category: "verbs",
      plain: "propose an idea/theory for discussion",
      definition: "To put forward something (an idea, theory, or hypothesis) as a basis for argument, discussion, or further testing, often without fully proving it.",
      example: "He posited that a comprehensive model must be developed to account for human experience.",
      inPrepTest: true
    },
    {
      id: "av-account-for",
      term: "To account for",
      pos: "academic verb",
      category: "verbs",
      plain: "explain the cause of; or make up a part of",
      definition: "1. To explain the cause, reason, or basis of an event or phenomenon. 2. To constitute or make up a particular part of something.",
      example: "Traditional approaches often failed to fully account for the complexity of modern global challenges.",
      note: "Remember BOTH meanings from the lecturer's word list: (1) explain why/how something happens, and (2) constitute a proportion of a whole.",
      inPrepTest: true
    },
    {
      id: "av-comprise",
      term: "To comprise",
      pos: "academic verb",
      category: "verbs",
      plain: "consist of; be made up of",
      definition: "To consist of or be made up of various parts, elements, or components that together form a whole.",
      example: "He argued the model ought to comprise both subjective and objective realities.",
      note: "Grammar tip: Say 'X comprises A and B' (no 'of' after active 'comprise').",
      inPrepTest: true
    },
    {
      id: "av-subsume",
      term: "To subsume",
      pos: "academic verb",
      category: "verbs",
      plain: "absorb into a larger category",
      definition: "To include or absorb something within a larger, more general category, concept, or framework.",
      example: "Such a model would need to subsume traditional dichotomies into a unified framework.",
      inPrepTest: true
    },
    {
      id: "av-embrace",
      term: "To embrace",
      pos: "academic verb",
      category: "verbs",
      plain: "accept willingly and enthusiastically",
      definition: "To accept, adopt, or support an idea, change, or belief wholeheartedly, willingly, and enthusiastically.",
      example: "The audience seemed ready to embrace his call for intellectual transformation.",
      inPrepTest: true
    },
    {
      id: "av-categorize",
      term: "To categorize",
      pos: "academic verb",
      category: "verbs",
      plain: "classify into distinct groups",
      definition: "To systematically arrange or classify items, concepts, or phenomena into distinct groups based on shared characteristics.",
      example: "Dr. Langston employed a methodical approach to categorize the different dimensions of his theory.",
      inPrepTest: true
    },
    {
      id: "av-allude",
      term: "To allude",
      pos: "academic verb",
      category: "verbs",
      plain: "refer to indirectly or subtly",
      definition: "To make an indirect, brief, or subtle reference to something without mentioning it explicitly.",
      example: "At various points, he also alluded to the works of earlier thinkers.",
      note: "Usually followed by 'to': allude to something.",
      inPrepTest: true
    }
  ],

  // =========================================================================
  // 2. TASK 1A: ACADEMIC REGISTER PARAGRAPH (10 blanks + 1 extra word)
  // =========================================================================
  task1A: {
    title: "Part 1A — Academic Register Paragraph",
    instruction: "Replace each everyday expression in parentheses with a more academic word. Drag and drop or click a word to place it. There is ONE extra word in the bank.",
    extraWords: ["distorts"],
    segments: [
      { type: "text", value: "He " },
      { type: "clue", value: "(is in favour of)" },
      { type: "blank", id: "t1a-1", answer: "advocates", vocabId: "advocate", hint: "verb: publicly supports" },
      { type: "text", value: " a " },
      { type: "clue", value: "(rather)" },
      { type: "blank", id: "t1a-2", answer: "somewhat", vocabId: "somewhat", hint: "adverb: moderately" },
      { type: "text", value: " different approach to the subject. He " },
      { type: "clue", value: "(sees)" },
      { type: "blank", id: "t1a-3", answer: "perceives", vocabId: "perceive", hint: "verb: interprets/regards" },
      { type: "text", value: " the main problem as being the lack of " },
      { type: "clue", value: "(practically observed)" },
      { type: "blank", id: "t1a-4", answer: "empirical", vocabId: "empirical", hint: "adj: based on observation/experiment" },
      { type: "text", value: " data and argues that more " },
      { type: "clue", value: "(thorough)" },
      { type: "blank", id: "t1a-5", answer: "comprehensive", vocabId: "comprehensive", hint: "adj: complete and wide-ranging" },
      { type: "text", value: " surveys are " },
      { type: "clue", value: "(very important)" },
      { type: "blank", id: "t1a-6", answer: "crucial", vocabId: "crucial", hint: "adj: decisive/critical" },
      { type: "text", value: " before any " },
      { type: "clue", value: "(complete and accurate)" },
      { type: "blank", id: "t1a-7", answer: "authoritative", vocabId: "authoritative", hint: "adj: reliable and definitive" },
      { type: "text", value: " conclusions can be drawn. " },
      { type: "clue", value: "(Despite this)" },
      { type: "blank", id: "t1a-8", answer: "Notwithstanding", aliases: ["notwithstanding"], vocabId: "notwithstanding", hint: "prep/adv: in spite of this" },
      { type: "text", value: ", he praises one study done by Braithwaite in the 1990s, arguing that it suggests a " },
      { type: "clue", value: "(logically structured)" },
      { type: "blank", id: "t1a-9", answer: "coherent", vocabId: "coherent", hint: "adj: clear, logical, unified" },
      { type: "text", value: " method " },
      { type: "clue", value: "(by which)" },
      { type: "blank", id: "t1a-10", answer: "whereby", vocabId: "whereby", hint: "conj/adv: by which" },
      { type: "text", value: " larger-scale studies could be carried out." }
    ]
  },

  // =========================================================================
  // 3. TASK 1B: 17 ACADEMIC SENTENCES (+ 1 extra word)
  // =========================================================================
  task1B: {
    title: "Part 1B — Academic Sentences",
    instruction: "Complete each academic sentence with the correct expression. There is ONE extra word in the bank (notice that 'deduce' appears twice in the test).",
    extraWords: ["deviate"],
    items: [
      {
        id: "t1b-1",
        before: "It has to be mentioned, that figures presented by Hall are ",
        after: " in that they can be interpreted in several different ways.",
        answer: "ambiguous",
        vocabId: "ambiguity",
        explanation: "'Ambiguous' (adjective) means open to more than one interpretation."
      },
      {
        id: "t1b-2",
        before: "Perty advocates a conservative approach, whereas Gibb argues ",
        after: ".",
        answer: "the converse",
        vocabId: "converse",
        explanation: "'The converse' refers to the exact opposite or reverse position."
      },
      {
        id: "t1b-3",
        before: "Look at the figures and facts and see if you can ",
        after: " a conclusion that would help you to calculate the value of x.",
        answer: "deduce",
        vocabId: "deduce",
        explanation: "'Deduce' means to derive a logical or mathematical conclusion from given facts and figures."
      },
      {
        id: "t1b-4",
        before: "The enzyme and its cofactor ",
        after: " each other in biochemical reactions, with the enzyme acting as a catalyst while the cofactor provides essential ions, together creating an efficient pathway for metabolism.",
        answer: "complement",
        vocabId: "complement",
        explanation: "'Complement' means two distinct components enhance or complete each other when combined."
      },
      {
        id: "t1b-5",
        before: "There is a mistake made - the information you included ",
        after: " the information presented by German scientists.",
        answer: "overlaps",
        vocabId: "overlap",
        explanation: "'Overlaps' means it partially duplicates or covers the same ground as existing information."
      },
      {
        id: "t1b-6",
        before: "By studying the genetic markers associated with inherited disorders, researchers can ",
        after: " the likelihood of specific diseases being passed down through generations, aiding in early diagnosis and preventive care.",
        answer: "deduce",
        vocabId: "deduce",
        explanation: "'Deduce' is used here for logically deriving probabilities from known genetic marker data."
      },
      {
        id: "t1b-7",
        before: "From the fossilized footprints and skeletal remains, paleontologists can ",
        after: " the size, speed, and behavioral patterns of ancient creatures, providing invaluable insights into the ecosystems of prehistoric times.",
        answer: "infer",
        vocabId: "infer",
        explanation: "'Infer' means drawing informed conclusions from indirect clues or traces like fossils."
      },
      {
        id: "t1b-8",
        before: "",
        after: " the limitations of current climate models, recent studies provide substantial evidence of accelerating global warming trends that could have serious ecological impacts.",
        answer: "Notwithstanding",
        aliases: ["notwithstanding"],
        vocabId: "notwithstanding",
        explanation: "'Notwithstanding' is a formal preposition meaning 'in spite of' or 'despite'."
      },
      {
        id: "t1b-9",
        before: "Although the initial categorization of marine species was somewhat ",
        after: " due to limited data, modern genetic techniques now allow for more precise classification based on evolutionary lineage.",
        answer: "arbitrary",
        vocabId: "arbitrarily",
        explanation: "'Arbitrary' means based on random choice or convenience rather than systematic genetic evidence."
      },
      {
        id: "t1b-10",
        before: "The ",
        after: " in the observed data, potentially due to environmental fluctuations, prompted the researchers to conduct additional trials to ensure the robustness of their findings.",
        answer: "ambiguity",
        vocabId: "ambiguity",
        explanation: "Notice the article 'The' — a noun ('ambiguity') is needed here, unlike sentence 1 which used the adjective 'ambiguous'."
      },
      {
        id: "t1b-11",
        before: "The discovery of dark matter has the potential ",
        after: " classical physics, challenging long-standing theories and reshaping our understanding of the universe's structure and origin.",
        answer: "to upend",
        vocabId: "upend",
        explanation: "'To upend' means to completely overturn or disrupt established theories."
      },
      {
        id: "t1b-12",
        before: "To enhance the dataset, the scientists decided ",
        after: " more recent field observations, thus allowing a more comprehensive analysis of the species' population trends over the past decade.",
        answer: "to append",
        vocabId: "append",
        explanation: "'To append' means to attach or add extra observations to an existing dataset."
      },
      {
        id: "t1b-13",
        before: "The ",
        after: " theory explaining cellular aging suggests that the accumulation of molecular damage over time leads to a decline in cellular function, ultimately affecting overall health and longevity.",
        answer: "predominant",
        vocabId: "predominant",
        explanation: "'Predominant' means the leading, strongest, or most widely accepted theory."
      },
      {
        id: "t1b-14",
        before: "Their recent findings provide a ",
        after: " understanding of gene-environment interactions, illustrating how subtle genetic differences can influence individual susceptibility to environmental stressors.",
        answer: "nuanced",
        vocabId: "nuanced",
        explanation: "'Nuanced' highlights subtle distinctions rather than overly simple explanations."
      },
      {
        id: "t1b-15",
        before: "To ",
        after: " the research, scientists are developing personalized therapies that target specific genetic mutations in tumor cells, offering more effective and less invasive treatment options.",
        answer: "advance",
        vocabId: "advance",
        explanation: "'Advance' as a verb means to move forward or further develop a field of research."
      },
      {
        id: "t1b-16",
        before: "The study introduced a novel methodology ",
        after: " plant growth can be enhanced by adjusting light wavelengths, enabling optimized photosynthesis in controlled environments like greenhouses.",
        answer: "whereby",
        vocabId: "whereby",
        explanation: "'Whereby' (= by which) connects 'methodology' to how that methodology works."
      },
      {
        id: "t1b-17",
        before: "The new material absorbs harmful ultraviolet rays, ",
        after: " protecting skin cells from DNA damage and reducing the risk of skin cancer when used in sunscreens.",
        answer: "thereby",
        vocabId: "thereby",
        explanation: "'Thereby' (= as a result of that) introduces the direct outcome, followed by '-ing' ('protecting')."
      }
    ]
  },

  // =========================================================================
  // 4. BONUS PRACTICE: UNTESTED WORD-LIST TERMS (Exam Insurance!)
  // =========================================================================
  taskBonus: {
    title: "Bonus — Extra Word-List Practice",
    instruction: "These words appeared on your lecturer's Final Test Word List even though they were NOT tested in the prep test. Practice them here so there are zero surprises on exam day!",
    extraWords: ["authoritative"],
    items: [
      {
        id: "tb-1",
        before: "Using an unrepresentative sample can severely ",
        after: " the statistical results of a nationwide survey.",
        answer: "distort",
        vocabId: "distort",
        explanation: "'Distort' means to twist or misrepresent facts/data so they become misleading."
      },
      {
        id: "tb-2",
        before: "Modern universities must ",
        after: " the ethical challenges posed by generative artificial intelligence in academic writing.",
        answer: "confront",
        aliases: ["to confront"],
        vocabId: "confront",
        explanation: "'Confront' means to face and directly deal with a difficult issue."
      },
      {
        id: "tb-3",
        before: "When ",
        after: " conflicting experimental evidence, scientists must re-examine their core assumptions.",
        answer: "confronted with",
        vocabId: "confront",
        explanation: "'Confronted with' means brought face to face with a problem or opposing evidence."
      },
      {
        id: "tb-4",
        before: "Humanity's ",
        after: " renewable energy sources has accelerated major breakthroughs in battery storage.",
        answer: "quest for",
        vocabId: "quest-for",
        explanation: "'Quest for' describes a long, dedicated search or pursuit."
      },
      {
        id: "tb-5",
        before: "The committee rejected the proposal because of ",
        after: " statements between the budget forecast and the hiring plan.",
        answer: "the contradictory",
        aliases: ["contradictory"],
        vocabId: "contradictory",
        explanation: "'Contradictory' describes statements that directly oppose each other and cannot both be true."
      },
      {
        id: "tb-6",
        before: "Participants were instructed not to ",
        after: " from the standardized protocol during the clinical trial.",
        answer: "deviate",
        vocabId: "deviate",
        explanation: "'Deviate' (from) means to depart from an established procedure, standard, or course."
      },
      {
        id: "tb-7",
        before: "Even the most experienced researchers are not completely ",
        after: " unconscious bias when interpreting ambiguous outcomes.",
        answer: "immune to",
        aliases: ["to be immune to"],
        vocabId: "immune-to",
        explanation: "'Immune to' means unaffected by or exempt from something."
      },
      {
        id: "tb-8",
        before: "Thresholds should be set using empirical benchmarks rather than chosen ",
        after: " by individual reviewers.",
        answer: "arbitrarily",
        vocabId: "arbitrarily",
        explanation: "'Arbitrarily' (adverb) means in a random, unsystematic manner."
      }
    ]
  },

  // =========================================================================
  // 5. TASK 2: PHRASAL VERBS (13 Exact Sentences)
  // =========================================================================
  task2: {
    title: "Task 2 — Phrasal Verbs",
    instruction: "Fill in the correct phrasal verb in the appropriate grammatical form. Switch to 'Type Mode' to test active recall without a word bank!",
    items: [
      {
        id: "t2-1",
        before: "During the team meeting, Sarah decided ",
        after: " a suggestion for streamlining the project timeline and improving overall efficiency.",
        answer: "to put forward",
        vocabId: "pv-put-forward",
        explanation: "'To put forward' = to propose or suggest an idea for discussion."
      },
      {
        id: "t2-2",
        before: "Despite facing personal challenges, Alex chose ",
        after: " work as a way of staying focused and productive.",
        answer: "to throw himself into",
        vocabId: "pv-throw-into",
        explanation: "'To throw oneself into' = to engage in an activity with complete energy and enthusiasm."
      },
      {
        id: "t2-3",
        before: "As the project unfolded, the team unexpectedly ",
        after: " various obstacles that required innovative solutions to overcome.",
        answer: "came up against",
        vocabId: "pv-come-up-against",
        explanation: "'Came up against' (past tense of 'come up against') = encountered difficulties or obstacles."
      },
      {
        id: "t2-4",
        before: "Due to unforeseen circumstances, the organizers had ",
        after: " the outdoor event planned for this weekend.",
        answer: "to call off",
        vocabId: "pv-call-off",
        explanation: "'To call off' = to cancel a scheduled event."
      },
      {
        id: "t2-5",
        before: "It's important not ",
        after: " major decisions without careful consideration of the potential consequences and outcomes.",
        answer: "to rush into",
        vocabId: "pv-rush-into",
        explanation: "'To rush into' = to make a decision or act too hastily."
      },
      {
        id: "t2-6",
        before: "Instead of ",
        after: " past mistakes, Emily decided to focus on her future goals and opportunities.",
        answer: "dwelling on",
        vocabId: "pv-dwell-on",
        explanation: "'Dwelling on' (gerund after 'Instead of') = thinking or worrying continuously about the past."
      },
      {
        id: "t2-7",
        before: "After the company faced financial challenges, they had ",
        after: " several employees to cut costs and stabilize the business.",
        answer: "to lay off",
        vocabId: "pv-lay-off",
        explanation: "'To lay off' = to dismiss workers due to financial pressures or restructuring."
      },
      {
        id: "t2-8",
        before: "Before starting the new project, Jason decided ",
        after: " his programming skills to ensure he was well-prepared for the technical challenges ahead.",
        answer: "to brush up on",
        vocabId: "pv-brush-up-on",
        explanation: "'To brush up on' = to review and refresh a previously learned skill."
      },
      {
        id: "t2-9",
        before: "During their travels, the explorers unexpectedly ",
        after: " a hidden waterfall deep in the heart of the jungle.",
        answer: "came across",
        vocabId: "pv-come-across",
        explanation: "'Came across' (past tense of 'come across') = found or discovered by chance."
      },
      {
        id: "t2-10",
        before: "Moving to a new country can be challenging, but with time and effort, Sarah was able ",
        after: " and feel at home in her new environment.",
        answer: "to settle in",
        vocabId: "pv-settle-in",
        explanation: "'To settle in' = to become comfortable and established in a new place."
      },
      {
        id: "t2-11",
        before: "The creative team worked together ",
        after: " with innovative ideas for the marketing campaign, aiming to capture the attention of a broader audience.",
        answer: "to come up",
        vocabId: "pv-come-up",
        explanation: "'To come up' (followed by 'with' in the sentence) = to invent or think of new ideas."
      },
      {
        id: "t2-12",
        before: "During the meeting, the manager emphasized the need for the team ",
        after: " schedule to meet the project deadline.",
        answer: "to stay on",
        vocabId: "pv-stay-on",
        explanation: "'To stay on' (schedule) = to remain on track and meet deadlines."
      },
      {
        id: "t2-13",
        before: "It's challenging to ",
        after: " all the new technology in the IT field.",
        answer: "keep up with",
        vocabId: "pv-keep-up-with",
        explanation: "'Keep up with' (bare infinitive after 'to') = stay current with fast-changing developments."
      }
    ]
  },

  // =========================================================================
  // 6. TASK 3: ACADEMIC VERBS DEFINITIONS MATCH (13 Exact Definitions)
  // =========================================================================
  task3: {
    title: "Task 3 — Academic Verbs & Definitions",
    instruction: "Drag and drop (or click) each academic verb into its matching definition. Definitions are shuffled on each reset so you test true understanding.",
    items: [
      {
        id: "t3-1",
        answer: "To reiterate",
        vocabId: "av-reiterate",
        definition: "means to repeat a statement or idea, often for the purpose of emphasis or clarification, ensuring that the audience fully understands its significance or centrality. This act of repetition, especially in written or spoken communication, serves to reinforce a particular point, leaving no ambiguity or doubt regarding its importance or relevance to the larger discussion."
      },
      {
        id: "t3-2",
        answer: "To summarize",
        vocabId: "av-summarize",
        definition: "is to condense a larger body of information, such as a text, argument, or event, into its most essential points, capturing the core meaning or significance while omitting extraneous details. This process involves careful analysis to extract the primary themes or arguments, presenting them in a clear, concise manner that remains faithful to the original context."
      },
      {
        id: "t3-3",
        answer: "To epitomise",
        vocabId: "av-epitomise",
        definition: "is to represent or embody the quintessential characteristics of something, serving as a perfect or ideal example. It involves distilling the essence of an idea, concept, or phenomenon into a form that highlights its defining attributes, often symbolizing its broader meaning or significance in a concrete or illustrative way."
      },
      {
        id: "t3-4",
        answer: "To assert",
        vocabId: "av-assert",
        definition: "means to state a fact, opinion, or belief confidently and firmly, often as part of a larger argument or claim. This act conveys conviction and authority, implying that the statement is not only true but also significant. It often includes an underlying intent to persuade or convince others of the validity of the position being presented."
      },
      {
        id: "t3-5",
        answer: "To expound",
        vocabId: "av-expound",
        definition: "is to explain or describe something in great detail, often systematically or thoroughly, with the intention of clarifying its meaning, purpose, or implications. This process typically involves elaborating on complex ideas, providing examples, and connecting them to a broader context to ensure the audience gains a deep and nuanced understanding."
      },
      {
        id: "t3-6",
        answer: "To underscore",
        vocabId: "av-underscore",
        definition: "is to highlight, emphasize, or draw special attention to an idea, point, or fact, often to ensure its importance is recognized. This can be done through verbal or nonverbal means, such as repetition, tone, or formatting, and it typically serves to strengthen an argument or make a message more impactful."
      },
      {
        id: "t3-7",
        answer: "To posit",
        vocabId: "av-posit",
        definition: "means to propose or put forward an idea, theory, or hypothesis, often as a basis for discussion or further exploration. The act of positing typically involves presenting the idea as a starting point for argument or analysis, suggesting its potential validity while leaving room for debate or testing."
      },
      {
        id: "t3-8",
        answer: "To account for",
        vocabId: "av-account-for",
        definition: "means to provide an explanation or justification for an event, action, or phenomenon, demonstrating how or why it occurred. This often involves considering various factors, causes, or contributing circumstances and integrating them into a coherent narrative or framework that addresses the issue comprehensively."
      },
      {
        id: "t3-9",
        answer: "To comprise",
        vocabId: "av-comprise",
        definition: "means to consist of or be made up of various parts, elements, or components that together form a whole. This term emphasizes the relationship between the individual constituents and the larger entity they collectively create, often highlighting the inclusivity and diversity of the elements involved."
      },
      {
        id: "t3-10",
        answer: "To subsume",
        vocabId: "av-subsume",
        definition: "means to include or absorb something within a larger category or framework, often reinterpreting it as a part of the broader whole. This act involves recognizing commonalities or relationships that allow disparate elements to be unified under a single concept, often redefining their role or significance in the process."
      },
      {
        id: "t3-11",
        answer: "To embrace",
        vocabId: "av-embrace",
        definition: "means to accept or adopt something wholeheartedly, often with a sense of enthusiasm, openness, or commitment. It implies not only acknowledgment but also active engagement or support, whether it involves ideas, changes, values, or practices, and suggests a willingness to integrate them into one's beliefs or actions."
      },
      {
        id: "t3-12",
        answer: "To categorize",
        vocabId: "av-categorize",
        definition: "means to systematically arrange or classify items, concepts, or phenomena into distinct groups or classes based on shared characteristics, traits, or criteria. This process involves analysis and organization, aiming to create a logical structure that facilitates understanding, comparison, or use of the categorized elements."
      },
      {
        id: "t3-13",
        answer: "To allude",
        vocabId: "av-allude",
        definition: "is to make an indirect or subtle reference to something, often relying on the audience's familiarity with the subject to recognize the connection. This can be done through hints, implications, or suggestions rather than explicit mention, often enriching communication by invoking deeper meanings or associations."
      }
    ]
  },

  // =========================================================================
  // 7. TASK 4: DR. LANGSTON LECTURE CLOZE (16 Blanks across 4 Paragraphs)
  // =========================================================================
  task4: {
    title: "Task 4 — Active Vocabulary Reading (Dr. Langston's Lecture)",
    instruction: "Read the lecture summary and fill in the 16 blanks using the active vocabulary from Task 3. In Type Mode, you must also supply the right tense/infinitive form (e.g., reiterated, posited, to comprise).",
    baseVerbs: [
      "reiterate", "summarize", "epitomise", "assert", "account for",
      "expound", "underscore", "posit", "comprise", "subsume",
      "embrace", "categorize", "allude"
    ],
    paragraphs: [
      [
        { type: "text", value: "In his groundbreaking lecture on the evolution of philosophical thought, Dr. Langston once again " },
        { type: "blank", num: 1, id: "t4-1", answer: "reiterated", vocabId: "av-reiterate", hint: "past tense: repeated for emphasis" },
        { type: "text", value: " the significance of revisiting foundational principles to better understand contemporary issues. He began by attempting to " },
        { type: "blank", num: 2, id: "t4-2", answer: "summarize", vocabId: "av-summarize", hint: "base verb after 'to': condense main points" },
        { type: "text", value: " the historical trajectory of key philosophical movements, highlighting how each era has sought to " },
        { type: "blank", num: 3, id: "t4-3", answer: "epitomise", aliases: ["epitomize"], vocabId: "av-epitomise", hint: "base verb after 'to': be the perfect example of" },
        { type: "text", value: " the prevailing concerns of its time through distinct intellectual frameworks. Dr. Langston proceeded to " },
        { type: "blank", num: 4, id: "t4-4", answer: "assert", vocabId: "av-assert", hint: "base verb after 'to': state firmly" },
        { type: "text", value: " that while traditional approaches offered invaluable insights, they often failed to fully " },
        { type: "blank", num: 5, id: "t4-5", answer: "account for", vocabId: "av-account-for", hint: "base verb after 'to fully': explain/address" },
        { type: "text", value: " the complexity and interconnectedness of modern global challenges." }
      ],
      [
        { type: "text", value: "Taking this premise further, he took the opportunity to " },
        { type: "blank", num: 6, id: "t4-6", answer: "expound", vocabId: "av-expound", hint: "base verb before 'on': explain in detail" },
        { type: "text", value: " on his own theory, which seeks not only to integrate but also to " },
        { type: "blank", num: 7, id: "t4-7", answer: "underscore", vocabId: "av-underscore", hint: "base verb after 'to': emphasize/highlight" },
        { type: "text", value: " the need for a more inclusive perspective that bridges diverse schools of thought. In doing so, he " },
        { type: "blank", num: 8, id: "t4-8", answer: "posited", vocabId: "av-posit", hint: "past tense: proposed a theory/hypothesis" },
        { type: "text", value: " that a comprehensive model must be developed " },
        { type: "blank", num: 9, id: "t4-9", answer: "to account for", vocabId: "av-account-for", hint: "infinitive: to explain/address" },
        { type: "text", value: " the multifaceted nature of human experience, which he argued ought " },
        { type: "blank", num: 10, id: "t4-10", answer: "to comprise", vocabId: "av-comprise", hint: "infinitive after 'ought': to consist of" },
        { type: "text", value: " both subjective and objective realities. Such a model, he contended, would need " },
        { type: "blank", num: 11, id: "t4-11", answer: "to subsume", vocabId: "av-subsume", hint: "infinitive after 'need': to absorb into a larger framework" },
        { type: "text", value: " traditional dichotomies, such as reason versus emotion or science versus art, into a unified framework that could " },
        { type: "blank", num: 12, id: "t4-12", answer: "embrace", vocabId: "av-embrace", hint: "base verb after 'could': accept wholeheartedly" },
        { type: "text", value: " pluralistic and even contradictory perspectives." }
      ],
      [
        { type: "text", value: "To clarify his position, Dr. Langston employed a methodical approach " },
        { type: "blank", num: 13, id: "t4-13", answer: "to categorize", aliases: ["to categorise"], vocabId: "av-categorize", hint: "infinitive: to classify into groups" },
        { type: "text", value: " the different dimensions of his theory, breaking them down into philosophical, ethical, and practical components. At various points, he also " },
        { type: "blank", num: 14, id: "t4-14", answer: "alluded", vocabId: "av-allude", hint: "past tense before 'to': indirectly referenced" },
        { type: "text", value: " to the works of earlier thinkers, subtly referencing their contributions while illustrating how his model expanded upon their ideas. His ability to weave these references into his broader argument served not only to validate his claims but also to build a bridge between historical precedent and innovative thought." }
      ],
      [
        { type: "text", value: "By the conclusion of his lecture, Dr. Langston had effectively laid out a framework that not only " },
        { type: "blank", num: 15, id: "t4-15", answer: "epitomised", aliases: ["epitomized"], vocabId: "av-epitomise", hint: "past tense: perfectly embodied" },
        { type: "text", value: " his philosophical ideals but also challenged his audience to rethink the ways in which they organize and interpret knowledge. The audience, captivated by his eloquence, seemed ready to " },
        { type: "blank", num: 16, id: "t4-16", answer: "embrace", vocabId: "av-embrace", hint: "base verb after 'to': accept enthusiastically" },
        { type: "text", value: " his call for intellectual transformation, recognizing the importance of moving beyond rigid categorizations and toward a more integrative, adaptive approach to understanding the world." }
      ]
    ]
  },

  // =========================================================================
  // 8. EXAM TRAPS & CONFUSABLE PAIRS CHEAT SHEET
  // =========================================================================
  confusables: [
    {
      pair: "Deduce vs. Infer",
      summary: "Both appear on your exam — pay close attention to the evidence type.",
      left: { term: "Deduce", detail: "Logical derivation from explicit facts, figures, or genetic data (e.g., calculate x; calculate disease likelihood from markers)." },
      right: { term: "Infer", detail: "Reading indirect clues or traces to form a likely conclusion (e.g., paleontologists reading fossilized footprints)." }
    },
    {
      pair: "Overlap vs. Complement",
      summary: "Opposite relationships between two things working in the same space.",
      left: { term: "Overlap", detail: "Partially duplicate or coincide with existing material (often a mistake or redundancy)." },
      right: { term: "Complement", detail: "Two distinct roles enhance and complete each other (e.g., enzyme + cofactor)." }
    },
    {
      pair: "Whereby vs. Thereby",
      summary: "Classic academic connectors — look at the grammar immediately before and after.",
      left: { term: "Whereby (= by which)", detail: "Follows 'method', 'methodology', or 'system' and introduces a full clause explaining HOW it works." },
      right: { term: "Thereby (= as a result)", detail: "Introduces the RESULT of the previous action, usually followed directly by an -ing verb ('thereby protecting...')." }
    },
    {
      pair: "Ambiguous vs. Ambiguity",
      summary: "Same root, different parts of speech — both are tested in Task 1B!",
      left: { term: "Ambiguous (adj.)", detail: "Describes a noun: 'figures presented by Hall are ambiguous'." },
      right: { term: "Ambiguity (noun)", detail: "Follows 'The': 'The ambiguity in the observed data...'." }
    },
    {
      pair: "To account for (2 Meanings)",
      summary: "Your lecturer explicitly listed TWO definitions on the Word List.",
      left: { term: "Meaning 1: Explain", detail: "To explain the cause, reason, or basis of a phenomenon (tested in Tasks 3 & 4)." },
      right: { term: "Meaning 2: Constitute", detail: "To make up a specific percentage or share of a whole (e.g., 'Renewables account for 40% of energy')." }
    },
    {
      pair: "To comprise vs. To subsume",
      summary: "Both relate parts to a whole, but in opposite directions.",
      left: { term: "Comprise", detail: "The WHOLE consists of parts ('The model comprises subjective and objective realities')." },
      right: { term: "Subsume", detail: "A larger framework absorbs smaller concepts inside it ('subsume traditional dichotomies into a unified framework')." }
    }
  ]
};
