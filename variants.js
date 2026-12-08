// Additional Exercise Variants (Variant B, Variant C) & Rapid Blitz Data
// Covers 100% of the same lecturer word list and prep-test vocabulary in brand-new contexts.

window.EXAM_VARIANTS = {
  // =========================================================================
  // TASK 1A VARIANTS — Academic Register Paragraphs
  // =========================================================================
  task1A: {
    "1a-orig": {
      label: "Prep Test (Original)",
      badge: "10 blanks",
      instruction: window.EXAM_DATA.task1A.instruction,
      extraWords: window.EXAM_DATA.task1A.extraWords,
      segments: window.EXAM_DATA.task1A.segments
    },
    "1a-varB": {
      label: "Variant B — Energy Policy",
      badge: "10 blanks",
      instruction: "Same academic words, brand-new paragraph about renewable energy policy. Drag and drop or click a word to replace each plain-English clue. There is ONE extra word.",
      extraWords: ["deviates"],
      segments: [
        { type: "text", value: "In her policy review, Dr. Lindholm " },
        { type: "clue", value: "(publicly supports)" },
        { type: "blank", id: "t1ab-1", answer: "advocates", vocabId: "advocate" },
        { type: "text", value: " a " },
        { type: "clue", value: "(moderately)" },
        { type: "blank", id: "t1ab-2", answer: "somewhat", vocabId: "somewhat" },
        { type: "text", value: " faster transition to regional microgrids. She " },
        { type: "clue", value: "(views)" },
        { type: "blank", id: "t1ab-3", answer: "perceives", vocabId: "perceive" },
        { type: "text", value: " outdated grid tariffs as a major barrier, noting that current forecasts rely too little on " },
        { type: "clue", value: "(field-observed)" },
        { type: "blank", id: "t1ab-4", answer: "empirical", vocabId: "empirical" },
        { type: "text", value: " measurements. She maintains that a " },
        { type: "clue", value: "(thorough and complete)" },
        { type: "blank", id: "t1ab-5", answer: "comprehensive", vocabId: "comprehensive" },
        { type: "text", value: " audit of storage capacity is " },
        { type: "clue", value: "(essential / critical)" },
        { type: "blank", id: "t1ab-6", answer: "crucial", vocabId: "crucial" },
        { type: "text", value: " before ministers publish any " },
        { type: "clue", value: "(definitive and reliable)" },
        { type: "blank", id: "t1ab-7", answer: "authoritative", vocabId: "authoritative" },
        { type: "text", value: " roadmap. " },
        { type: "clue", value: "(In spite of)" },
        { type: "blank", id: "t1ab-8", answer: "Notwithstanding", aliases: ["notwithstanding"], vocabId: "notwithstanding" },
        { type: "text", value: " these criticisms, she commends Denmark's pilot scheme for offering a " },
        { type: "clue", value: "(logically unified)" },
        { type: "blank", id: "t1ab-9", answer: "coherent", vocabId: "coherent" },
        { type: "text", value: " blueprint " },
        { type: "clue", value: "(by which)" },
        { type: "blank", id: "t1ab-10", answer: "whereby", vocabId: "whereby" },
        { type: "text", value: " coastal towns can share surplus wind power." }
      ]
    },
    "1a-varC": {
      label: "Variant C — Neuroscience & Extras",
      badge: "10 blanks",
      instruction: "Advanced academic paragraph combining core terms with your lecturer's Word List Extras (distort, confronted with, quest for, immune to). There is ONE extra word.",
      extraWords: ["overlaps"],
      segments: [
        { type: "text", value: "In the decades-long " },
        { type: "clue", value: "(dedicated search for)" },
        { type: "blank", id: "t1ac-1", answer: "quest for", vocabId: "quest-for" },
        { type: "text", value: " reliable biomarkers of memory loss, neuroscientists are frequently " },
        { type: "clue", value: "(faced directly with)" },
        { type: "blank", id: "t1ac-2", answer: "confronted with", vocabId: "confront" },
        { type: "text", value: " noisy brain scans that can easily " },
        { type: "clue", value: "(misrepresent / twist)" },
        { type: "blank", id: "t1ac-3", answer: "distort", vocabId: "distort" },
        { type: "text", value: " diagnostic comparisons. Because no laboratory method is completely " },
        { type: "clue", value: "(unaffected by)" },
        { type: "blank", id: "t1ac-4", answer: "immune to", vocabId: "immune-to" },
        { type: "text", value: " sampling error, setting cutoff scores in an " },
        { type: "clue", value: "(unsystematic / random)" },
        { type: "blank", id: "t1ac-5", answer: "arbitrary", vocabId: "arbitrarily" },
        { type: "text", value: " way undermines clinical trust. Recently, however, a new imaging protocol has begun " },
        { type: "clue", value: "(to overturn)" },
        { type: "blank", id: "t1ac-6", answer: "to upend", vocabId: "upend" },
        { type: "text", value: " the " },
        { type: "clue", value: "(leading / main)" },
        { type: "blank", id: "t1ac-7", answer: "predominant", vocabId: "predominant" },
        { type: "text", value: " view of hippocampal decline. By choosing " },
        { type: "clue", value: "(to attach / add)" },
        { type: "blank", id: "t1ac-8", answer: "to append", vocabId: "append" },
        { type: "text", value: " sleep-tracking records to MRI scans, researchers gained a far more " },
        { type: "clue", value: "(subtle and detailed)" },
        { type: "blank", id: "t1ac-9", answer: "nuanced", vocabId: "nuanced" },
        { type: "text", value: " picture of early aging, " },
        { type: "clue", value: "(as a result)" },
        { type: "blank", id: "t1ac-10", answer: "thereby", vocabId: "thereby" },
        { type: "text", value: " improving early screening accuracy." }
      ]
    }
  },

  // =========================================================================
  // TASK 1B VARIANTS — Academic Sentences
  // =========================================================================
  task1B: {
    "1b-orig": {
      label: "Prep Test (Original · 17)",
      instruction: window.EXAM_DATA.task1B.instruction,
      extraWords: window.EXAM_DATA.task1B.extraWords,
      items: window.EXAM_DATA.task1B.items
    },
    "1b-varB": {
      label: "Variant B — Fresh Contexts (17)",
      instruction: "17 brand-new academic sentences testing the exact same Task 1B expressions in fresh disciplines (economics, AI, linguistics, medicine). There is ONE extra word.",
      extraWords: ["distort"],
      items: [
        {
          id: "t1bb-1",
          before: "The contract's liability clause was deliberately ",
          after: ", allowing both legal teams to read opposite obligations into the same sentence.",
          answer: "ambiguous",
          vocabId: "ambiguity",
          explanation: "'Ambiguous' (adjective) means open to multiple interpretations."
        },
        {
          id: "t1bb-2",
          before: "Classical economists assumed lower interest rates always spur investment, whereas recent regional studies suggest ",
          after: ".",
          answer: "the converse",
          vocabId: "converse",
          explanation: "'The converse' refers to the exact reverse claim."
        },
        {
          id: "t1bb-3",
          before: "Given the angle measurements and side lengths in Table 2, students can easily ",
          after: " the missing height of the prism.",
          answer: "deduce",
          vocabId: "deduce",
          explanation: "'Deduce' is used for logical/mathematical calculation from explicit facts."
        },
        {
          id: "t1bb-4",
          before: "Qualitative interviews and large-scale surveys ",
          after: " each other: interviews reveal personal motivations while surveys verify broad population trends.",
          answer: "complement",
          vocabId: "complement",
          explanation: "'Complement' means two distinct methods enhance and complete each other."
        },
        {
          id: "t1bb-5",
          before: "The editor asked the authors to trim Chapter 3 because its literature review heavily ",
          after: " the background section of an earlier paper.",
          answer: "overlaps",
          vocabId: "overlap",
          explanation: "'Overlaps' means it partially duplicates or covers the same ground."
        },
        {
          id: "t1bb-6",
          before: "By cross-referencing bank ledger timestamps with login IP records, auditors were able to ",
          after: " the exact sequence of unauthorized transfers.",
          answer: "deduce",
          vocabId: "deduce",
          explanation: "'Deduce' = derive a concrete conclusion logically from hard records."
        },
        {
          id: "t1bb-7",
          before: "From the charred pottery shards and pollen grains preserved in the soil, archaeologists can ",
          after: " what crops the Bronze Age settlement cultivated.",
          answer: "infer",
          vocabId: "infer",
          explanation: "'Infer' = draw informed conclusions from indirect physical traces."
        },
        {
          id: "t1bb-8",
          before: "",
          after: " severe funding cuts over the past five years, the marine observatory continued to publish high-impact oceanography datasets.",
          answer: "Notwithstanding",
          aliases: ["notwithstanding"],
          vocabId: "notwithstanding",
          explanation: "'Notwithstanding' = despite / in spite of."
        },
        {
          id: "t1bb-9",
          before: "Critics argued that choosing 500 words as the essay cutoff was purely ",
          after: " and lacked any pedagogical justification.",
          answer: "arbitrary",
          vocabId: "arbitrarily",
          explanation: "'Arbitrary' means chosen without systematic reason or evidence."
        },
        {
          id: "t1bb-10",
          before: "To eliminate any ",
          after: " in the questionnaire, the research team rewrote every vague item before piloting it.",
          answer: "ambiguity",
          vocabId: "ambiguity",
          explanation: "'Ambiguity' (noun) fits after 'any'."
        },
        {
          id: "t1bb-11",
          before: "Room-temperature superconductors, if verified, have the potential ",
          after: " modern power distribution and computing hardware.",
          answer: "to upend",
          vocabId: "upend",
          explanation: "'To upend' = to drastically overturn or disrupt established systems."
        },
        {
          id: "t1bb-12",
          before: "Before submitting the thesis, Mei decided ",
          after: " the raw interview transcripts as a supplementary file at the back.",
          answer: "to append",
          vocabId: "append",
          explanation: "'To append' = to attach supplementary material to the end of a document."
        },
        {
          id: "t1bb-13",
          before: "Throughout the twentieth century, the ",
          after: " paradigm in urban planning prioritized private automobiles over pedestrian corridors.",
          answer: "predominant",
          vocabId: "predominant",
          explanation: "'Predominant' = main, strongest, or most widespread."
        },
        {
          id: "t1bb-14",
          before: "Rather than labeling screen time purely harmful, the longitudinal study offers a ",
          after: " assessment that distinguishes passive scrolling from collaborative creation.",
          answer: "nuanced",
          vocabId: "nuanced",
          explanation: "'Nuanced' = recognizing subtle distinctions rather than simplistic extremes."
        },
        {
          id: "t1bb-15",
          before: "Open-source protein-folding models have helped ",
          after: " biomedical discovery at a pace once thought impossible.",
          answer: "advance",
          vocabId: "advance",
          explanation: "'Advance' = move forward / accelerate development in a field."
        },
        {
          id: "t1bb-16",
          before: "The university launched a peer-mentoring scheme ",
          after: " final-year undergraduates guide incoming freshmen through research writing.",
          answer: "whereby",
          vocabId: "whereby",
          explanation: "'Whereby' (= by which) follows 'scheme' and introduces how it operates."
        },
        {
          id: "t1bb-17",
          before: "Automated drip irrigation delivers moisture straight to crop roots, ",
          after: " cutting agricultural water waste by nearly forty percent.",
          answer: "thereby",
          vocabId: "thereby",
          explanation: "'Thereby' (= as a result of that) is followed directly by the -ing result ('cutting')."
        }
      ]
    },
    "1b-varC": {
      label: "Variant C — Word-List Deep Cut (16)",
      instruction: "Exam-level mix combining all 7 extra Word-List terms (distort, confront, confronted with, quest for, contradictory, deviate, immune to) with high-frequency academic words. ONE extra word!",
      extraWords: ["perceives"],
      items: [
        {
          id: "t1bc-1",
          before: "Cherry-picking favorable trial outcomes can seriously ",
          after: " the perceived effectiveness of a new pharmaceutical.",
          answer: "distort",
          vocabId: "distort",
          explanation: "'Distort' = twist or misrepresent data so the picture becomes misleading."
        },
        {
          id: "t1bc-2",
          before: "Policy makers can no longer postpone reform; they must directly ",
          after: " the structural causes of housing unaffordability.",
          answer: "confront",
          aliases: ["to confront"],
          vocabId: "confront",
          explanation: "'Confront' = face and deal directly with a difficult problem."
        },
        {
          id: "t1bc-3",
          before: "When ",
          after: " unexpected outliers in the dataset, the analyst checked every sensor calibration log.",
          answer: "confronted with",
          vocabId: "confront",
          explanation: "'Confronted with' = brought face to face with a problem or anomaly."
        },
        {
          id: "t1bc-4",
          before: "The astronomer dedicated forty years to the ",
          after: " habitable exoplanets orbiting red dwarf stars.",
          answer: "quest for",
          vocabId: "quest-for",
          explanation: "'Quest for' = a long, determined pursuit or search."
        },
        {
          id: "t1bc-5",
          before: "The peer reviewers flagged ",
          after: " conclusions between Section 2, which claimed costs fell, and Table 4, which showed a 15% rise.",
          answer: "the contradictory",
          aliases: ["contradictory"],
          vocabId: "contradictory",
          explanation: "'Contradictory' describes claims that directly oppose each other."
        },
        {
          id: "t1bc-6",
          before: "Because the lab assistant did not ",
          after: " from the sterile procedure, the control samples remained uncontaminated.",
          answer: "deviate",
          vocabId: "deviate",
          explanation: "'Deviate (from)' = depart from an established standard or protocol."
        },
        {
          id: "t1bc-7",
          before: "No historical archive is wholly ",
          after: " the political biases of the era in which it was compiled.",
          answer: "immune to",
          aliases: ["to be immune to"],
          vocabId: "immune-to",
          explanation: "'Immune to' = unaffected by or exempt from an influence."
        },
        {
          id: "t1bc-8",
          before: "Rather than assigning funding ",
          after: ", the grant committee scored every proposal against transparent rubrics.",
          answer: "arbitrarily",
          vocabId: "arbitrarily",
          explanation: "'Arbitrarily' (adverb) = randomly, without a logical criterion."
        },
        {
          id: "t1bc-9",
          before: "Without ",
          after: " evidence gathered from real classroom trials, the new teaching theory remains purely speculative.",
          answer: "empirical",
          vocabId: "empirical",
          explanation: "'Empirical' = grounded in practical observation or experiment."
        },
        {
          id: "t1bc-10",
          before: "Her dissertation stands out for presenting a ",
          after: " argument in which every chapter builds smoothly on the previous one.",
          answer: "coherent",
          vocabId: "coherent",
          explanation: "'Coherent' = logically structured and unified."
        },
        {
          id: "t1bc-11",
          before: "The panel published an ",
          after: " handbook that is now cited as the standard reference across European hospitals.",
          answer: "authoritative",
          vocabId: "authoritative",
          explanation: "'Authoritative' = complete, accurate, and trusted as definitive."
        },
        {
          id: "t1bc-12",
          before: "Early detection is ",
          after: " for preventing invasive fungal infections from wiping out amphibian habitats.",
          answer: "crucial",
          vocabId: "crucial",
          explanation: "'Crucial' = decisively important."
        },
        {
          id: "t1bc-13",
          before: "Although the two reports reach ",
          after: " different estimates of inflation, both agree that wages lagged behind rent.",
          answer: "somewhat",
          vocabId: "somewhat",
          explanation: "'Somewhat' = rather / moderately."
        },
        {
          id: "t1bc-14",
          before: "Public-health scholars strongly ",
          after: " clearer front-of-pack nutrition labels to help shoppers compare sugar levels.",
          answer: "advocate",
          vocabId: "advocate",
          explanation: "'Advocate' = publicly support or recommend a policy."
        },
        {
          id: "t1bc-15",
          before: "Before passing the law, parliament commissioned a ",
          after: " review covering environmental, social, and fiscal impacts.",
          answer: "comprehensive",
          vocabId: "comprehensive",
          explanation: "'Comprehensive' = thorough and covering all major aspects."
        },
        {
          id: "t1bc-16",
          before: "Judging by the faded ink and hurried brushstrokes in the margin, art historians ",
          after: " that the artist revised the sketch shortly before exhibition.",
          answer: "infer",
          vocabId: "infer",
          explanation: "'Infer' = conclude from indirect visual clues."
        }
      ]
    },
    bonus: {
      label: "Bonus Extras Only (8)",
      instruction: window.EXAM_DATA.taskBonus.instruction,
      extraWords: window.EXAM_DATA.taskBonus.extraWords,
      items: window.EXAM_DATA.taskBonus.items
    }
  },

  // =========================================================================
  // TASK 2 VARIANTS — Phrasal Verbs (All 13 Phrasal Verbs in New Contexts)
  // =========================================================================
  task2: {
    "t2-orig": {
      label: "Prep Test (Original · 13)",
      instruction: window.EXAM_DATA.task2.instruction,
      items: window.EXAM_DATA.task2.items
    },
    "t2-varB": {
      label: "Variant B — Campus & Research (13)",
      instruction: "All 13 exam phrasal verbs in brand-new university, thesis, and student-life contexts. Watch out for verb tenses and gerunds!",
      items: [
        {
          id: "t2b-1",
          before: "During the seminar debate, Maya decided ",
          after: " an alternative hypothesis that none of the textbook authors had considered.",
          answer: "to put forward",
          vocabId: "pv-put-forward",
          explanation: "'To put forward' = propose an idea or hypothesis for consideration."
        },
        {
          id: "t2b-2",
          before: "After switching his major to robotics, Liam chose ",
          after: " lab workshops every evening to catch up with his classmates.",
          answer: "to throw himself into",
          vocabId: "pv-throw-into",
          explanation: "'To throw himself into' = dive in with full energy and dedication."
        },
        {
          id: "t2b-3",
          before: "While running simulations for her dissertation, Priya unexpectedly ",
          after: " memory limits that crashed the university cluster.",
          answer: "came up against",
          vocabId: "pv-come-up-against",
          explanation: "'Came up against' = encountered a serious obstacle or difficulty."
        },
        {
          id: "t2b-4",
          before: "Because of a severe snowstorm, the dean had ",
          after: " Friday's guest lecture and reschedule it for next month.",
          answer: "to call off",
          vocabId: "pv-call-off",
          explanation: "'To call off' = cancel a planned event."
        },
        {
          id: "t2b-5",
          before: "Academic advisors warn first-year students not ",
          after: " choosing a specialization before sampling introductory courses.",
          answer: "to rush into",
          vocabId: "pv-rush-into",
          explanation: "'To rush into' = make a big decision too hastily."
        },
        {
          id: "t2b-6",
          before: "Instead of ",
          after: " one disappointing midterm grade, Noah analyzed his errors and aced the final.",
          answer: "dwelling on",
          vocabId: "pv-dwell-on",
          explanation: "'Dwelling on' (gerund after 'Instead of') = brooding repeatedly over a setback."
        },
        {
          id: "t2b-7",
          before: "When the research grant was not renewed, the institute unfortunately had ",
          after: " three junior technicians.",
          answer: "to lay off",
          vocabId: "pv-lay-off",
          explanation: "'To lay off' = dismiss staff due to budget cuts."
        },
        {
          id: "t2b-8",
          before: "Before her exchange semester in Vienna, Sofia wanted ",
          after: " her conversational German so she could follow lectures comfortably.",
          answer: "to brush up on",
          vocabId: "pv-brush-up-on",
          explanation: "'To brush up on' = refresh and practice a previously learned skill."
        },
        {
          id: "t2b-9",
          before: "While digitizing nineteenth-century diaries in the basement archive, the student ",
          after: " an unpublished letter from a famous botanist.",
          answer: "came across",
          vocabId: "pv-come-across",
          explanation: "'Came across' = discovered unexpectedly by chance."
        },
        {
          id: "t2b-10",
          before: "Living in student halls felt overwhelming during Orientation Week, but within a month Lucas was able ",
          after: " and make close friends.",
          answer: "to settle in",
          vocabId: "pv-settle-in",
          explanation: "'To settle in' = adapt and feel comfortable in a new place."
        },
        {
          id: "t2b-11",
          before: "The hackathon finalists had only six hours ",
          after: " with a working prototype that could reduce campus food waste.",
          answer: "to come up",
          vocabId: "pv-come-up",
          explanation: "'To come up' (with) = invent or think of a solution."
        },
        {
          id: "t2b-12",
          before: "Writing 500 words every morning helped Clara ",
          after: " track to submit her bachelor's thesis a week early.",
          answer: "to stay on",
          aliases: ["stay on"],
          vocabId: "pv-stay-on",
          explanation: "'To stay on' (track/schedule) = keep progressing as planned."
        },
        {
          id: "t2b-13",
          before: "With dozens of machine-learning preprints published daily, even professors struggle to ",
          after: " the latest breakthroughs.",
          answer: "keep up with",
          vocabId: "pv-keep-up-with",
          explanation: "'Keep up with' = stay current with rapid change."
        }
      ]
    },
    "t2-varC": {
      label: "Variant C — Career & Grammar Shifts (13)",
      instruction: "A third set testing all 13 phrasal verbs with varied tenses and structures (past tense, gerunds, bare infinitives). Great preparation for Type Mode!",
      items: [
        {
          id: "t2c-1",
          before: "At yesterday's board review, the engineering lead ",
          after: " a bold proposal to cut server energy usage in half.",
          answer: "put forward",
          vocabId: "pv-put-forward",
          explanation: "'Put forward' (past tense of 'put' is 'put') = proposed an idea."
        },
        {
          id: "t2c-2",
          before: "Eager to prove herself in the new role, Elena immediately ",
          after: " learning every detail of the client onboarding workflow.",
          answer: "threw herself into",
          vocabId: "pv-throw-into",
          explanation: "'Threw herself into' (past tense) = engaged enthusiastically and energetically."
        },
        {
          id: "t2c-3",
          before: "Even well-funded startups often ",
          after: " strict regulatory hurdles when entering the healthcare market.",
          answer: "come up against",
          vocabId: "pv-come-up-against",
          explanation: "'Come up against' (present plural) = encounter tough obstacles."
        },
        {
          id: "t2c-4",
          before: "After the keynote speaker fell ill, the committee reluctantly ",
          after: " the evening banquet.",
          answer: "called off",
          vocabId: "pv-call-off",
          explanation: "'Called off' (past tense) = canceled."
        },
        {
          id: "t2c-5",
          before: "Signing a five-year commercial lease without an independent inspection would be ",
          after: " an avoidable financial trap.",
          answer: "rushing into",
          vocabId: "pv-rush-into",
          explanation: "'Rushing into' (continuous after 'would be') = acting too hastily."
        },
        {
          id: "t2c-6",
          before: "Our post-mortem meeting should extract lessons for next quarter rather than ",
          after: " who made each mistake.",
          answer: "dwelling on",
          vocabId: "pv-dwell-on",
          explanation: "'Dwelling on' = fixating unnecessarily on past faults."
        },
        {
          id: "t2c-7",
          before: "During the economic downturn, two regional airlines ",
          after: " hundreds of seasonal crew members.",
          answer: "laid off",
          vocabId: "pv-lay-off",
          explanation: "'Laid off' (past tense of 'lay off') = dismissed employees due to downturn."
        },
        {
          id: "t2c-8",
          before: "I spent Sunday afternoon ",
          after: " SQL joins ahead of Monday's technical interview.",
          answer: "brushing up on",
          vocabId: "pv-brush-up-on",
          explanation: "'Brushing up on' (gerund after 'spent') = refreshing an existing skill."
        },
        {
          id: "t2c-9",
          before: "Have you ever ",
          after: " a bug that only appears on the very last day of the month?",
          answer: "come across",
          vocabId: "pv-come-across",
          explanation: "'Come across' (past participle after 'Have you ever') = stumbled upon by chance."
        },
        {
          id: "t2c-10",
          before: "It took our newly hired designer only two weeks to ",
          after: " and start leading client critiques.",
          answer: "settle in",
          vocabId: "pv-settle-in",
          explanation: "'Settle in' (bare infinitive after 'to') = get comfortable in a new role."
        },
        {
          id: "t2c-11",
          before: "After three hours of brainstorming, the logistics crew finally ",
          after: " with a route that avoids the bridge closure.",
          answer: "came up",
          vocabId: "pv-come-up",
          explanation: "'Came up' (past tense before 'with') = invented/found a solution."
        },
        {
          id: "t2c-12",
          before: "Weekly milestone check-ins make it much easier for remote teams to ",
          after: " budget and deliver on time.",
          answer: "stay on",
          vocabId: "pv-stay-on",
          explanation: "'Stay on' (budget/schedule) = remain aligned with the plan."
        },
        {
          id: "t2c-13",
          before: "Junior analysts often work extra hours just to ",
          after: " shifting compliance standards.",
          answer: "keep up with",
          vocabId: "pv-keep-up-with",
          explanation: "'Keep up with' = stay pace with fast-changing rules."
        }
      ]
    }
  },

  // =========================================================================
  // TASK 3 VARIANTS — Academic Verbs Definitions & Scenarios
  // =========================================================================
  task3: {
    "t3-orig": {
      label: "Prep Test (Full Definitions)",
      instruction: window.EXAM_DATA.task3.instruction,
      items: window.EXAM_DATA.task3.items
    },
    "t3-varB": {
      label: "Variant B — Concise Definitions",
      instruction: "Match the same 13 academic verbs to shorter, paraphrased definitions — so you truly know each meaning rather than memorizing exact wording.",
      items: [
        { id: "t3b-1", answer: "To reiterate", vocabId: "av-reiterate", definition: "To state an earlier argument or warning a second time so the audience cannot miss how vital it is." },
        { id: "t3b-2", answer: "To summarize", vocabId: "av-summarize", definition: "To distill a lengthy chapter, speech, or report into a brief overview containing only its core takeaways." },
        { id: "t3b-3", answer: "To epitomise", vocabId: "av-epitomise", definition: "To serve as the textbook, quintessential model that captures the very essence of a movement or quality." },
        { id: "t3b-4", answer: "To assert", vocabId: "av-assert", definition: "To declare a claim or stance boldly and with conviction, signaling firm belief in its truth." },
        { id: "t3b-5", answer: "To expound", vocabId: "av-expound", definition: "To lay out a complex theory step by step in thorough, systematic detail for an audience." },
        { id: "t3b-6", answer: "To underscore", vocabId: "av-underscore", definition: "To spotlight or stress the special significance of a finding so that listeners give it priority." },
        { id: "t3b-7", answer: "To posit", vocabId: "av-posit", definition: "To put forward an unproven hypothesis or theoretical premise as a starting point for debate and testing." },
        { id: "t3b-8", answer: "To account for", vocabId: "av-account-for", definition: "To explain why a phenomenon occurred—or to constitute a specific share or proportion of a whole." },
        { id: "t3b-9", answer: "To comprise", vocabId: "av-comprise", definition: "To be composed of or contain specific constituent elements that together form a complete entity." },
        { id: "t3b-10", answer: "To subsume", vocabId: "av-subsume", definition: "To absorb narrower concepts or separate categories into one broader, overarching framework." },
        { id: "t3b-11", answer: "To embrace", vocabId: "av-embrace", definition: "To welcome and adopt a new methodology, cultural shift, or perspective with open enthusiasm." },
        { id: "t3b-12", answer: "To categorize", vocabId: "av-categorize", definition: "To sort items, observations, or arguments systematically into well-defined groups by shared traits." },
        { id: "t3b-13", answer: "To allude", vocabId: "av-allude", definition: "To hint at or indirectly reference an earlier author, event, or work without naming it outright." }
      ]
    },
    "t3-varC": {
      label: "Variant C — Academic Scenarios",
      instruction: "Read each real-life university scenario and match the academic verb that describes the speaker's or author's exact action!",
      items: [
        { id: "t3c-1", answer: "To reiterate", vocabId: "av-reiterate", definition: "Scenario: Before ending the lab briefing, the professor repeats the safety warning about acid disposal a third time so every student remembers it." },
        { id: "t3c-2", answer: "To summarize", vocabId: "av-summarize", definition: "Scenario: You condense a 40-page journal article into a single 150-word abstract capturing only the thesis, method, and conclusion." },
        { id: "t3c-3", answer: "To epitomise", vocabId: "av-epitomise", definition: "Scenario: Architectural historians call the Bauhaus building in Dessau the single purest embodiment of 1920s modernist functionalism." },
        { id: "t3c-4", answer: "To assert", vocabId: "av-assert", definition: "Scenario: In the opening sentence of her op-ed, the economist declares without hesitation that carbon pricing is the fastest route to decarbonization." },
        { id: "t3c-5", answer: "To expound", vocabId: "av-expound", definition: "Scenario: Over a 90-minute masterclass, the linguist walks through every rule, exception, and diagram of her syntax framework." },
        { id: "t3c-6", answer: "To underscore", vocabId: "av-underscore", definition: "Scenario: The committee bolds the mortality statistics in red on the cover page to draw urgent attention to hospital understaffing." },
        { id: "t3c-7", answer: "To posit", vocabId: "av-posit", definition: "Scenario: An astrophysicist proposes a speculative new particle to spark peer debate and inspire future collider experiments." },
        { id: "t3c-8", answer: "To account for", vocabId: "av-account-for", definition: "Scenario: A meteorologist explains the physical pressure shifts behind last summer's heatwave—and notes that urban surfaces made up 30% of the warming." },
        { id: "t3c-9", answer: "To comprise", vocabId: "av-comprise", definition: "Scenario: The syllabus states that the final course grade consists of three essays, one seminar presentation, and a written exam." },
        { id: "t3c-10", answer: "To subsume", vocabId: "av-subsume", definition: "Scenario: A new textbook merges three formerly separate subfields—phonetics, acoustics, and speech therapy—under one unified discipline." },
        { id: "t3c-11", answer: "To embrace", vocabId: "av-embrace", definition: "Scenario: Instead of resisting open-science norms, the biology department eagerly adopts preregistered trials and public code repositories." },
        { id: "t3c-12", answer: "To categorize", vocabId: "av-categorize", definition: "Scenario: Botanists sort 600 newly collected alpine specimens into four taxonomic families according to leaf vein geometry." },
        { id: "t3c-13", answer: "To allude", vocabId: "av-allude", definition: "Scenario: During his ethics talk, the speaker wryly mentions 'a certain famous allegory about shadows on a cave wall' without ever saying Plato's name." }
      ]
    }
  },

  // =========================================================================
  // TASK 4 VARIANTS — Full Academic Reading Cloze Passages
  // =========================================================================
  task4: {
    "t4-orig": {
      label: "Prep Test — Dr. Langston (16)",
      instruction: window.EXAM_DATA.task4.instruction,
      baseVerbs: window.EXAM_DATA.task4.baseVerbs,
      paragraphs: window.EXAM_DATA.task4.paragraphs
    },
    "t4-varB": {
      label: "Variant B — Prof. Alvarez (15)",
      instruction: "A brand-new 4-paragraph symposium report using all 13 active verbs from Task 3 in natural tenses and infinitive forms. Try Type Mode to test conjugation!",
      baseVerbs: window.EXAM_DATA.task4.baseVerbs,
      paragraphs: [
        [
          { type: "text", value: "Opening the International Symposium on Resilient Cities, Professor Elena Alvarez " },
          { type: "blank", num: 1, id: "t4b-1", answer: "reiterated", vocabId: "av-reiterate" },
          { type: "text", value: " her long-standing warning that twentieth-century concrete drainage systems cannot handle twenty-first-century storms. She began by asking her panel to " },
          { type: "blank", num: 2, id: "t4b-2", answer: "summarize", vocabId: "av-summarize" },
          { type: "text", value: " ten years of municipal flood records, pointing to Rotterdam's water plazas as projects that " },
          { type: "blank", num: 3, id: "t4b-3", answer: "epitomise", aliases: ["epitomize"], vocabId: "av-epitomise" },
          { type: "text", value: " adaptive urban design. Alvarez went on to " },
          { type: "blank", num: 4, id: "t4b-4", answer: "assert", vocabId: "av-assert" },
          { type: "text", value: " that engineering budgets alone cannot " },
          { type: "blank", num: 5, id: "t4b-5", answer: "account for", vocabId: "av-account-for" },
          { type: "text", value: " why some coastal districts recover swiftly while neighboring zones remain paralyzed." }
        ],
        [
          { type: "text", value: "During the afternoon workshop, she took a full hour to " },
          { type: "blank", num: 6, id: "t4b-6", answer: "expound", vocabId: "av-expound" },
          { type: "text", value: " on her 'sponge-corridor' blueprint, using satellite heat maps to " },
          { type: "blank", num: 7, id: "t4b-7", answer: "underscore", vocabId: "av-underscore" },
          { type: "text", value: " how tree canopies cool dense blocks during heatwaves. In her keynote paper, she " },
          { type: "blank", num: 8, id: "t4b-8", answer: "posited", vocabId: "av-posit" },
          { type: "text", value: " that future city charters ought " },
          { type: "blank", num: 9, id: "t4b-9", answer: "to comprise", vocabId: "av-comprise" },
          { type: "text", value: " both hydrological targets and neighborhood equity metrics. Rather than treating parks, transit, and housing as rival departments, a resilient plan must " },
          { type: "blank", num: 10, id: "t4b-10", answer: "subsume", vocabId: "av-subsume" },
          { type: "text", value: " all three under a single ecological mandate." }
        ],
        [
          { type: "text", value: "To help mayors implement the model, her research group built an open toolkit " },
          { type: "blank", num: 11, id: "t4b-11", answer: "to categorize", aliases: ["to categorise"], vocabId: "av-categorize" },
          { type: "text", value: " vulnerable blocks by soil permeability, elevation, and transit access. Throughout her remarks, Alvarez subtly " },
          { type: "blank", num: 12, id: "t4b-12", answer: "alluded", vocabId: "av-allude" },
          { type: "text", value: " to Jane Jacobs's classic critiques of top-down highway construction, trusting the urbanists in the hall to catch the historical parallel." }
        ],
        [
          { type: "text", value: "By the closing session, delegates agreed that her blueprint " },
          { type: "blank", num: 13, id: "t4b-13", answer: "epitomised", aliases: ["epitomized"], vocabId: "av-epitomise" },
          { type: "text", value: " pragmatic climate leadership—not least because impermeable asphalt currently seems " },
          { type: "blank", num: 14, id: "t4b-14", answer: "to account for", vocabId: "av-account-for" },
          { type: "text", value: " over half of urban runoff. Several visiting city councils immediately pledged to " },
          { type: "blank", num: 15, id: "t4b-15", answer: "embrace", vocabId: "av-embrace" },
          { type: "text", value: " the sponge-corridor standard in their next five-year plans." }
        ]
      ]
    },
    "t4-varC": {
      label: "Variant C — Dr. Okafor on AI (15)",
      instruction: "Third full reading cloze passage (AI Governance Keynote) with varied grammar cues (present 3rd-person, past participles, gerunds). Ideal for final exam readiness!",
      baseVerbs: window.EXAM_DATA.task4.baseVerbs,
      paragraphs: [
        [
          { type: "text", value: "In his widely cited keynote on algorithmic accountability, Dr. Samuel Okafor " },
          { type: "blank", num: 1, id: "t4c-1", answer: "underscored", vocabId: "av-underscore" },
          { type: "text", value: " the growing gap between rapid software deployment and public oversight. Rather than offering vague slogans, he opened by " },
          { type: "blank", num: 2, id: "t4c-2", answer: "summarizing", aliases: ["summarising"], vocabId: "av-summarize" },
          { type: "text", value: " five recent hospital-triage audits where automated scoring tools produced skewed recommendations. Okafor firmly " },
          { type: "blank", num: 3, id: "t4c-3", answer: "asserted", vocabId: "av-assert" },
          { type: "text", value: " that purely technical patches can never fully " },
          { type: "blank", num: 4, id: "t4c-4", answer: "account for", vocabId: "av-account-for" },
          { type: "text", value: " historical disparities embedded in medical records." }
        ],
        [
          { type: "text", value: "Moving into his core proposal, he " },
          { type: "blank", num: 5, id: "t4c-5", answer: "posited", vocabId: "av-posit" },
          { type: "text", value: " a three-tier auditing standard designed " },
          { type: "blank", num: 6, id: "t4c-6", answer: "to categorize", aliases: ["to categorise"], vocabId: "av-categorize" },
          { type: "text", value: " clinical models according to patient risk rather than model size. Under his framework, every high-risk review board " },
          { type: "blank", num: 7, id: "t4c-7", answer: "comprises", vocabId: "av-comprise" },
          { type: "text", value: " clinicians, statisticians, and patient advocates. He spent twenty minutes " },
          { type: "blank", num: 8, id: "t4c-8", answer: "expounding", vocabId: "av-expound" },
          { type: "text", value: " on how independent red-teaming can be " },
          { type: "blank", num: 9, id: "t4c-9", answer: "subsumed", vocabId: "av-subsume" },
          { type: "text", value: " into routine hospital accreditation rather than treated as an optional afterthought." }
        ],
        [
          { type: "text", value: "Halfway through the talk, Okafor playfully " },
          { type: "blank", num: 10, id: "t4c-10", answer: "alluded", vocabId: "av-allude" },
          { type: "text", value: " to Mary Shelley's most famous novel to remind engineers what happens when creators abandon responsibility for their creations. He then " },
          { type: "blank", num: 11, id: "t4c-11", answer: "reiterated", vocabId: "av-reiterate" },
          { type: "text", value: " that transparent error reporting is not a barrier to innovation, but its very foundation." }
        ],
        [
          { type: "text", value: "Critics noted that Okafor's balanced tone " },
          { type: "blank", num: 12, id: "t4c-12", answer: "epitomises", aliases: ["epitomizes"], vocabId: "av-epitomise" },
          { type: "text", value: " constructive technology ethics: instead of urging regulators to ban predictive tools, he invited hospitals to " },
          { type: "blank", num: 13, id: "t4c-13", answer: "embrace", vocabId: "av-embrace" },
          { type: "text", value: " continuous post-deployment monitoring. Even skeptical developers admitted that clear safety tiers could " },
          { type: "blank", num: 14, id: "t4c-14", answer: "account for", vocabId: "av-account-for" },
          { type: "text", value: " much of the public's hesitation—and help society " },
          { type: "blank", num: 15, id: "t4c-15", answer: "embrace", vocabId: "av-embrace" },
          { type: "text", value: " trustworthy medical AI." }
        ]
      ]
    }
  },

  // =========================================================================
  // RAPID BLITZ MULTIPLE-CHOICE BANK (Confusable Pairs, Usage & Subtle Traps)
  // =========================================================================
  blitzQuestions: [
    {
      id: "bz-1",
      tag: "Deduce vs. Infer",
      prompt: "From the sudden drop in bird song and the scent of ozone in the air, hikers could ___ that a thunderstorm was approaching.",
      options: ["infer", "deduce", "append", "comprise"],
      answer: "infer",
      vocabId: "infer",
      why: "'Infer' is used for drawing a likely conclusion from indirect sensory clues rather than formal calculation."
    },
    {
      id: "bz-2",
      tag: "Deduce vs. Infer",
      prompt: "Since all prime numbers greater than 2 are odd and x is a prime greater than 10, we can ___ that x is odd.",
      options: ["deduce", "infer", "allude", "deviate"],
      answer: "deduce",
      vocabId: "deduce",
      why: "'Deduce' applies to strict logical derivation from stated premises or mathematical rules."
    },
    {
      id: "bz-3",
      tag: "Overlap vs. Complement",
      prompt: "Her background in statistics and his training in molecular biology ___ each other, making them ideal co-authors.",
      options: ["complement", "overlap", "distort", "upend"],
      answer: "complement",
      vocabId: "complement",
      why: "Different skill sets that make a team stronger together 'complement' each other."
    },
    {
      id: "bz-4",
      tag: "Overlap vs. Complement",
      prompt: "Because our proposed study ___ heavily with a thesis submitted last semester, the supervisor asked us to narrow our scope.",
      options: ["overlaps", "complements", "advances", "subsumes"],
      answer: "overlaps",
      vocabId: "overlap",
      why: "Duplicating or sharing too much of the same ground = 'overlaps'."
    },
    {
      id: "bz-5",
      tag: "Whereby vs. Thereby",
      prompt: "The city replaced diesel buses with electric fleets, ___ lowering street-level nitrogen dioxide levels.",
      options: ["thereby", "whereby", "notwithstanding", "somewhat"],
      answer: "thereby",
      vocabId: "thereby",
      why: "'Thereby' (= as a result of that) is directly followed by the -ing participle ('lowering')."
    },
    {
      id: "bz-6",
      tag: "Whereby vs. Thereby",
      prompt: "Double-blind peer review is a mechanism ___ authors' identities are hidden from reviewers to minimize bias.",
      options: ["whereby", "thereby", "notwithstanding", "arbitrarily"],
      answer: "whereby",
      vocabId: "whereby",
      why: "'Whereby' (= by which) follows 'mechanism' and introduces a full clause explaining how it works."
    },
    {
      id: "bz-7",
      tag: "Ambiguous vs. Ambiguity",
      prompt: "The ___ of the survey's third question led half the respondents to answer about weekly rather than monthly spending.",
      options: ["ambiguity", "ambiguous", "arbitrary", "authoritative"],
      answer: "ambiguity",
      vocabId: "ambiguity",
      why: "After 'The ___ of', a noun ('ambiguity') is grammatically required."
    },
    {
      id: "bz-8",
      tag: "Word List Extra",
      prompt: "Framing the chart with a truncated y-axis can visually ___ a tiny 1% fluctuation into a dramatic spike.",
      options: ["distort", "append", "comprise", "epitomise"],
      answer: "distort",
      vocabId: "distort",
      why: "'Distort' means to twist or misrepresent data/visuals so they mislead."
    },
    {
      id: "bz-9",
      tag: "Word List Extra",
      prompt: "Even prestigious scientific journals are not ___ publication bias toward positive results.",
      options: ["immune to", "confronted with", "the converse of", "quest for"],
      answer: "immune to",
      vocabId: "immune-to",
      why: "'Immune to' means protected or exempt from a bias or negative effect."
    },
    {
      id: "bz-10",
      tag: "Word List Extra",
      prompt: "Because the pilot suddenly had to ___ from the scheduled flight path due to turbulence, arrival was delayed by 20 minutes.",
      options: ["deviate", "advocate", "posit", "subsume"],
      answer: "deviate",
      vocabId: "deviate",
      why: "'Deviate from' means to depart from a planned course or standard."
    },
    {
      id: "bz-11",
      tag: "Word List Extra",
      prompt: "Humanity's ___ clean fusion power has inspired international collaboration for over half a century.",
      options: ["quest for", "converse of", "ambiguity in", "contradictory"],
      answer: "quest for",
      vocabId: "quest-for",
      why: "'Quest for' = a long, determined pursuit."
    },
    {
      id: "bz-12",
      tag: "Comprise vs. Subsume",
      prompt: "The newly drafted curriculum ___ four core modules: macroeconomics, econometrics, trade law, and ethics.",
      options: ["comprises", "subsumes", "alludes", "posits"],
      answer: "comprises",
      vocabId: "av-comprise",
      why: "The whole ('curriculum') consists of parts ('four core modules') → 'comprises' (no 'of'!)."
    },
    {
      id: "bz-13",
      tag: "Comprise vs. Subsume",
      prompt: "Under the revised taxonomy, several formerly distinct coastal beetles were ___ into a single genus.",
      options: ["subsumed", "comprised", "asserted", "reiterated"],
      answer: "subsumed",
      vocabId: "av-subsume",
      why: "Absorbing smaller groups into a broader category = 'subsumed into'."
    },
    {
      id: "bz-14",
      tag: "Dual Meaning: Account For",
      prompt: "According to Eurostat, small and medium-sized enterprises ___ roughly two-thirds of private-sector jobs in the EU.",
      options: ["account for", "expound on", "allude to", "brush up on"],
      answer: "account for",
      vocabId: "av-account-for",
      why: "Meaning #2 on your lecturer's Word List: 'to account for' = to constitute or make up a share of a whole."
    },
    {
      id: "bz-15",
      tag: "Academic Verbs",
      prompt: "In his response, the philosopher did not merely mention his thesis briefly; he spent thirty pages ___ its ethical consequences.",
      options: ["expounding", "summarizing", "alluding", "calling off"],
      answer: "expounding",
      vocabId: "av-expound",
      why: "'Expound' = explain systematically in great detail and at length."
    },
    {
      id: "bz-16",
      tag: "Academic Verbs",
      prompt: "Without naming Orwell directly, the columnist ___ to 'Big Brother' while criticizing facial-recognition cameras.",
      options: ["alluded", "asserted", "categorized", "epitomised"],
      answer: "alluded",
      vocabId: "av-allude",
      why: "Making an indirect reference without explicit mention = 'alluded to'."
    },
    {
      id: "bz-17",
      tag: "Phrasal Verbs",
      prompt: "We were making rapid progress on the app until we ___ an undocumented security restriction in the mobile OS.",
      options: ["came up against", "came across", "came up with", "settled in"],
      answer: "came up against",
      vocabId: "pv-come-up-against",
      why: "Encountering an obstacle or restriction = 'came up against' (distinct from 'came across' = discovered by chance)."
    },
    {
      id: "bz-18",
      tag: "Phrasal Verbs",
      prompt: "Before flying to Madrid for the conference, I need to ___ my Spanish presentation vocabulary.",
      options: ["brush up on", "dwell on", "stay on", "keep up with"],
      answer: "brush up on",
      vocabId: "pv-brush-up-on",
      why: "Refreshing a skill you already learned earlier = 'brush up on'."
    },
    {
      id: "bz-19",
      tag: "Phrasal Verbs",
      prompt: "Stop ___ that minor typo in slide four — the committee loved your overall defense!",
      options: ["dwelling on", "rushing into", "laying off", "calling off"],
      answer: "dwelling on",
      vocabId: "pv-dwell-on",
      why: "Keep thinking or worrying about a past mistake = 'dwelling on'."
    },
    {
      id: "bz-20",
      tag: "Register Precision",
      prompt: "The journalist's investigation ___ the widely accepted narrative that the factory leak had been harmless.",
      options: ["upended", "appended", "perceived", "overlapped"],
      answer: "upended",
      vocabId: "upend",
      why: "'Upended' = completely overturned or disrupted an established belief."
    },
    {
      id: "bz-21",
      tag: "Register Precision",
      prompt: "___ the tight two-week deadline, the team delivered an exceptionally thorough environmental impact report.",
      options: ["Notwithstanding", "Whereby", "Thereby", "Somewhat"],
      answer: "Notwithstanding",
      vocabId: "notwithstanding",
      why: "'Notwithstanding' = despite / in spite of."
    },
    {
      id: "bz-22",
      tag: "Academic Verbs",
      prompt: "Before we have experimental proof, we can only ___ that deep-sea vents played a role in early RNA synthesis.",
      options: ["posit", "comprise", "epitomise", "lay off"],
      answer: "posit",
      vocabId: "av-posit",
      why: "'Posit' = put forward an idea or hypothesis for discussion/testing without yet proving it."
    },
    {
      id: "bz-23",
      tag: "Phrasal Verbs",
      prompt: "When the outdoor festival was hit by lightning alerts, safety marshals immediately ___ the main-stage concerts.",
      options: ["called off", "laid off", "put forward", "threw into"],
      answer: "called off",
      vocabId: "pv-call-off",
      why: "'Called off' = canceled an event (whereas 'laid off' is for dismissing workers)."
    },
    {
      id: "bz-24",
      tag: "Word List Extra",
      prompt: "___ mounting criticism from consumer groups, the software vendor finally agreed to publish its privacy audit.",
      options: ["Confronted with", "Immune to", "The converse of", "Deviating"],
      answer: "Confronted with",
      vocabId: "confront",
      why: "'Confronted with' = brought face to face with pressure, criticism, or a challenge."
    }
  ]
};
