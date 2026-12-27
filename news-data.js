/* Raider AILab: AI in the News. Real stories, good and bad, each with sourced numbers,
   the math to check, and the "Questions to ask any AI" run on the story.
   New weeks go at the TOP. Fields: see the project doc "In the News lab pages", plus:
   side: 'good' | 'harm' | 'both'   ask: [7 short answers, in the order of the 7 questions]
   group: optional heading that replaces "Week of …" */
window.RAIDER_NEWS = [
 {
  "id": "clinical-arena-ai-guidelines-doctors-2026",
  "week": "2026-12-27",
  "date": "2026-12-17",
  "side": "good",
  "title": "Doctors answered medical questions more accurately and more safely with an AI assistant that cited official guidelines",
  "summary": "In a randomized study, 156 UK doctors answered written patient cases, sometimes with an AI assistant that found and quoted the relevant clinical guidelines, sometimes by searching themselves. With the assistant, more answers were fully correct and fewer were unsafe. It is a preprint, not yet peer-reviewed.",
  "numbers": [
   "156 practising doctors (60 GPs, 68 GP trainees, 28 in other specialties) each answered six written cases: three with an AI assistant that retrieved and cited national and local guidance, three by searching manually; 842 answers in all, August to November 2026 (<a href=\"https://arxiv.org/abs/2612.29127\" target=\"_blank\" rel=\"noopener\">Thio et al., arXiv preprint 2612.29127, Dec 17, 2026</a>).",
   "Fully correct answers: 243 of 420 (58%) with the assistant vs 196 of 422 (46%) with manual search; the authors report an odds ratio of 1.78 (95% CI 1.30 to 2.44) (<a href=\"https://arxiv.org/abs/2612.29127\" target=\"_blank\" rel=\"noopener\">Thio et al., arXiv preprint 2612.29127, Dec 17, 2026</a>).",
   "Unsafe answers: 3.3% with the assistant vs 7.6% without (<a href=\"https://arxiv.org/abs/2612.29127\" target=\"_blank\" rel=\"noopener\">Thio et al., arXiv preprint 2612.29127, Dec 17, 2026</a>).",
   "Median time 121 seconds with the assistant vs 158 seconds manually, but a timer fault meant time was recorded for only 54% of answers (<a href=\"https://arxiv.org/abs/2612.29127\" target=\"_blank\" rel=\"noopener\">Thio et al., arXiv preprint 2612.29127, Dec 17, 2026</a>).",
   "The assistant's own advice was fully correct in 312 of 353 conversations (88%), higher than the doctors' final answers with it (<a href=\"https://arxiv.org/abs/2612.29127\" target=\"_blank\" rel=\"noopener\">Thio et al., arXiv preprint 2612.29127, Dec 17, 2026</a>)."
  ],
  "concept": {
   "title": "Comparing two groups fairly: crossover designs, percentage points and odds",
   "html": "In a <b>crossover</b> design every doctor works both ways, so differences between doctors cancel out. Results can be reported as a difference in <b>percentage points</b> (58% minus 46%) or as an <b>odds ratio</b>. Odds are correct &divide; not correct, so 243 correct and 177 not is odds of 1.37. The authors' odds ratio (1.78) comes from a statistical model that also accounts for which doctor and which case, so it differs from the raw ratio you can compute. Notice one more thing: the AI's advice was right 88% of the time, but doctors using it were fully right only 58% of the time. Working <i>with</i> a tool well is its own skill."
  },
  "hook": {
   "prompt": "Use the counts reported in the study.",
   "parts": [
    {
     "label": "(a) Difference in percent fully correct, 243/420 vs 196/422, in percentage points. Two decimals.",
     "answer": 11.41,
     "tol": 0.02,
     "unit": "points"
    },
    {
     "label": "(b) Raw odds ratio: (243 &divide; 177) &divide; (196 &divide; 226). Two decimals.",
     "answer": 1.58,
     "tol": 0.01,
     "unit": ""
    },
    {
     "label": "(c) Percent less time at the median, 158 s to 121 s. One decimal.",
     "answer": 23.4,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) 243 &divide; 420 = 57.86%; 196 &divide; 422 = 46.45%; difference <b>11.41 points</b>. (b) 1.373 &divide; 0.867 = <b>1.58</b>. The paper's 1.78 is adjusted for doctor and case, so the two numbers answer slightly different questions. (c) 37 &divide; 158 = <b>23.4%</b>, but time is missing for almost half the answers, so treat this one with caution."
  },
  "hides": "These were written cases, not real patients, and doctors knew they were in a study. Nearly half the time data are missing. Fully correct was 58% even with the assistant, so 4 in 10 answers still fell short. The abstract does not name the AI model or say who built the assistant. A preprint has not yet been checked by independent reviewers.",
  "evidence": "Moderate: a randomized crossover study with 156 doctors and preset rules for judging accuracy, but a preprint (not peer-reviewed), read through its abstract only; the full paper and author affiliations were not read.",
  "investigate": "Read the <a href=\"https://arxiv.org/abs/2612.29127\" target=\"_blank\" rel=\"noopener\">abstract</a>. List what the AI did (find and quote guidance) and what the doctor still had to do. Which step would you want a person to check every time?",
  "related": [
   {
    "href": "index.html#coauthor",
    "label": "Co-author with AI"
   },
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier"
   }
  ],
  "ask": [
   "Not stated in the abstract: the model is not named; the assistant looked up and cited national and local clinical guidelines.",
   "Doctors' answers to written cases: 58% fully correct with it vs 46% without; unsafe answers 3.3% vs 7.6%; time per answer.",
   "Partly: the study protocol is public and the assistant shows the guidance it cites, but the model itself is not described in the abstract.",
   "Yes: a doctor read the assistant's answer and wrote the final answer in every case.",
   "In real use a patient could get wrong advice; in the study 3.3% of answers with the assistant were still unsafe. The doctor stays responsible.",
   "Not applicable: a study on written cases, with no real patients.",
   "156 doctors and 842 answers in the study; no patients."
  ]
 },
{
  "id": "ftc-google-gemini-children-coppa-2026",
  "week": "2026-12-27",
  "date": "2026-12-16",
  "side": "harm",
  "title": "Google agrees to pay a record $1 billion over claims it switched on its Gemini AI for children without asking parents",
  "summary": "The Federal Trade Commission alleges Google turned on its Gemini chatbot for children under 13 by default, without clearly telling parents or getting their consent. Google agreed to a proposed settlement that still needs a judge's approval. These are allegations, not court findings (checked Dec 27, 2026).",
  "numbers": [
   "$1 billion civil penalty, which the FTC calls the largest ever for a violation of the Children's Online Privacy Protection Act (COPPA) (<a href=\"https://katv.com/news/nation-world/google-settles-with-ftc-for-1b-allows-parents-schools-opt-out-of-ai-mode-for-children-gemini-chatbot-coppa-rrt\" target=\"_blank\" rel=\"noopener\">The National News Desk via KATV, Dec 16, 2026</a>).",
   "Complaint and proposed order filed Dec 16, 2026 in federal court in San Jose (FTC v. Google LLC, No. 5:26-cv-16100) (<a href=\"https://www.claimdepot.com/cases/ftc-charges-google-with-record-1b-coppa-penalty-over-gemini-ai-access-for-children\" target=\"_blank\" rel=\"noopener\">ClaimDepot, Dec 18, 2026</a>).",
   "The FTC alleges that in May 2025 children got the same Gemini as teens, with no extra safeguards, and that the April 2025 notice to parents did not clearly say children would get it automatically (alleged; <a href=\"https://www.claimdepot.com/cases/ftc-charges-google-with-record-1b-coppa-penalty-over-gemini-ai-access-for-children\" target=\"_blank\" rel=\"noopener\">ClaimDepot, Dec 18, 2026</a>).",
   "Proposed terms: parent or school consent before new child accounts use Gemini, with an on/off switch for 5 years; deletion of children's data collected without consent; a children's privacy program for 10 years (<a href=\"https://www.claimdepot.com/cases/ftc-charges-google-with-record-1b-coppa-penalty-over-gemini-ai-access-for-children\" target=\"_blank\" rel=\"noopener\">ClaimDepot, Dec 18, 2026</a>).",
   "Most new controls take effect 120 days after a judge signs the order; the money goes to the US Treasury, not to families (<a href=\"https://www.claimdepot.com/cases/ftc-charges-google-with-record-1b-coppa-penalty-over-gemini-ai-access-for-children\" target=\"_blank\" rel=\"noopener\">ClaimDepot, Dec 18, 2026</a>).",
   "Google said it will let schools and parents turn off AI features, including AI Overviews (<a href=\"https://katv.com/news/nation-world/google-settles-with-ftc-for-1b-allows-parents-schools-opt-out-of-ai-mode-for-children-gemini-chatbot-coppa-rrt\" target=\"_blank\" rel=\"noopener\">The National News Desk via KATV, Dec 16, 2026</a>)."
  ],
  "concept": {
   "title": "Defaults decide: opt-in versus opt-out",
   "html": "COPPA says online services must get <b>verifiable parental consent</b> before collecting personal information from children under 13. Consent is a <b>default</b> question: is a feature off until a parent says yes (<b>opt-in</b>), or on until a parent says no (<b>opt-out</b>)? Most people never change a default, so the default decides what most children actually get. That is why the proposed order makes Gemini for new child accounts depend on a parent's or school's yes."
  },
  "hook": {
   "prompt": "Made-up teaching numbers: 1,000,000 child accounts. With opt-out, 5% of parents switch the AI off. With opt-in, 20% of parents switch it on.",
   "parts": [
    {
     "label": "(a) Children using the AI with opt-out.",
     "answer": 950000,
     "tol": 1,
     "unit": "children"
    },
    {
     "label": "(b) Children using the AI with opt-in.",
     "answer": 200000,
     "tol": 1,
     "unit": "children"
    },
    {
     "label": "(c) How many times as many children use it under opt-out? Two decimals.",
     "answer": 4.75,
     "tol": 0.01,
     "unit": "times"
    }
   ],
   "worked": "(a) 1,000,000 &times; 0.95 = <b>950,000</b>. (b) 1,000,000 &times; 0.20 = <b>200,000</b>. (c) 950,000 &divide; 200,000 = <b>4.75 times</b>. Same parents, same product: only the default changed."
  },
  "hides": "These are the FTC's allegations; Google settled without the sources saying it admitted wrongdoing, and a judge had not yet approved the order (checked Dec 27, 2026). The number of children affected was not given. A record fine is small next to a very large company's yearly revenue. The coverage also describes some internal test results that are left out here.",
  "evidence": "Moderate: a federal agency's complaint and proposed settlement, read through two news reports; the FTC's own release, complaint and order were not opened. Allegations, not a court ruling.",
  "investigate": "Look at the settings on an app you use. Which features are on by default? Pick one and decide whether it should be opt-in or opt-out, and why.",
  "related": [
   {
    "href": "index.html#companion",
    "label": "Why does an AI companion feel like a friend?"
   },
   {
    "href": "index.html#blackbox",
    "label": "Can you see why?"
   }
  ],
  "ask": [
   "Not public in this case; the case is about who was given access, not how the model was trained.",
   "Not public; the FTC alleges children got the teen version with no added safeguards.",
   "No; but the complaint and proposed order are public court filings.",
   "The FTC alleges parents were not clearly told or asked; the proposed order would require a parent's or school's yes.",
   "Children's data were collected without consent (alleged); Google would pay $1 billion to the US Treasury; families get no payment.",
   "Parents and schools would get an on/off switch; a judge must still approve the order (checked Dec 27, 2026).",
   "Not stated in the sources; every child account with Gemini access."
  ]
 },
{
  "id": "eu-fines-tiktok-addictive-design-2026",
  "week": "2026-12-27",
  "date": "2026-12-17",
  "side": "harm",
  "title": "EU fines TikTok a record 1.91 billion euros for an app design that keeps users scrolling",
  "summary": "The European Commission ruled that TikTok broke the Digital Services Act by not properly assessing or reducing the risks of features like autoplay, infinite scroll and its personalized feed. TikTok says it disagrees and will appeal.",
  "numbers": [
   "Fine: 1.91 billion euros (about $2 billion), the largest yet under the Digital Services Act (<a href=\"https://euobserver.com/260345/tiktok-to-pay-e1-9bn-for-addictive-design-in-largest-ever-digital-services-act-fine/\" target=\"_blank\" rel=\"noopener\">EUobserver, Dec 17, 2026</a>; <a href=\"https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/\" target=\"_blank\" rel=\"noopener\">BleepingComputer, Dec 17, 2026</a>).",
   "The Commission found TikTok failed to assess (Article 34) and reduce (Article 35) risks to users' wellbeing from addictive design such as autoplay, infinite scroll and push notifications; its screen-time and parental tools were judged not enough (<a href=\"https://euobserver.com/260345/tiktok-to-pay-e1-9bn-for-addictive-design-in-largest-ever-digital-services-act-fine/\" target=\"_blank\" rel=\"noopener\">EUobserver, Dec 17, 2026</a>).",
   "The Commission says users can easily watch more than 500 videos a day, and 15% of minors spend more than four hours a day on the platform (<a href=\"https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/\" target=\"_blank\" rel=\"noopener\">BleepingComputer, Dec 17, 2026</a>).",
   "TikTok must submit an action plan by the end of May 2027; DSA fines can reach 6% of global yearly turnover (<a href=\"https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/\" target=\"_blank\" rel=\"noopener\">BleepingComputer, Dec 17, 2026</a>).",
   "Formal proceedings began Feb 19, 2024 (<a href=\"https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/\" target=\"_blank\" rel=\"noopener\">BleepingComputer, Dec 17, 2026</a>). TikTok says it disagrees and will appeal (<a href=\"https://www.positive.news/society/good-news-stories-from-week-51-of-2026/\" target=\"_blank\" rel=\"noopener\">Positive News, Dec 18, 2026</a>)."
  ],
  "concept": {
   "title": "What a feed is scored on is what it learns to do",
   "html": "A personalized feed is a recommendation system: it predicts which video will keep you watching and shows that next. If it is <b>scored on watch time</b>, it gets better and better at holding attention, whether or not that is good for you. Autoplay and infinite scroll remove the natural stopping points. This is the same idea as the companion tool in AILab: <b>what you reward is what you get</b>. The EU's law asks the company to measure that risk and design against it."
  },
  "hook": {
   "prompt": "Use the Commission's numbers, plus a labeled assumption in (a).",
   "parts": [
    {
     "label": "(a) If someone watches 500 videos averaging 15 seconds each (assumption), how many minutes is that?",
     "answer": 125,
     "tol": 0.5,
     "unit": "min"
    },
    {
     "label": "(b) In a group of 1,000 minors, how many spend more than four hours a day on the app (15%)?",
     "answer": 150,
     "tol": 0.5,
     "unit": "minors"
    },
    {
     "label": "(c) At least how many hours a week does one of those minors spend on it?",
     "answer": 28,
     "tol": 0.5,
     "unit": "hours"
    }
   ],
   "worked": "(a) 500 &times; 15 = 7,500 s &divide; 60 = <b>125 minutes</b>, just over 2 hours, one short clip at a time. (b) 1,000 &times; 0.15 = <b>150</b>. (c) 4 &times; 7 = <b>28 hours</b> a week, more than a part-time job."
  },
  "hides": "\"Can easily watch more than 500 videos\" is a possibility, not an average. The 15% figure covers minors who use TikTok, not all minors. The decision can be appealed, and the sources read do not say how the fine was calculated or how many EU users TikTok has. Other apps use similar designs.",
  "evidence": "Moderate to strong: a formal decision by the European Commission under EU law, read through two news reports (one partly paywalled); the Commission's own release was not opened. Under appeal by TikTok's statement.",
  "investigate": "For one day, write down each time an app keeps playing or loading content without you choosing it. Which features remove a stopping point? What would you change if the app were scored on how you feel afterward?",
  "related": [
   {
    "href": "index.html#scorebot",
    "label": "Score the Bot"
   },
   {
    "href": "index.html#companion",
    "label": "Why does an AI companion feel like a friend?"
   }
  ],
  "ask": [
   "Not public; the case concerns TikTok's personalized feed, whose training data are not described in the sources.",
   "Not public; the Commission says the design keeps users scrolling, with more than 500 videos a day possible.",
   "No for the public; the Commission investigated under the Digital Services Act.",
   "The Commission found TikTok did not properly assess or reduce the risks; its screen-time and parental tools were judged not enough.",
   "Users' wellbeing, especially minors (15% spend more than four hours a day); TikTok was fined 1.91 billion euros.",
   "TikTok says it will appeal; the sources do not describe a way for users to challenge their feed.",
   "EU users of TikTok; the number was not given in the sources read."
  ]
 },
 {
  "id": "ai-predicted-superconductor-2026",
  "week": "2026-12-20",
  "date": "2026-12-16",
  "title": "An AI model predicted a new superconductor's temperature, and a lab measurement came within 0.05 degrees",
  "summary": "A Cornell-built model screened about 185,000 known crystal structures and flagged more than 1,000 possible superconductors. Princeton chemists made one, PtPb<sub>3</sub>Bi, and measured its transition temperature at 2.98 K, close to the predicted 2.93 K. Three related compounds also turned out to be superconductors.",
  "numbers": [
   "Cornell researchers built GP-Tc, a statistical model trained on a century of published superconductivity measurements, and used it to screen about 185,000 inorganic crystal structures (<a href=\"https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Dec 16, 2026</a>; <a href=\"https://www.eurekalert.org/news-releases/1155648\" target=\"_blank\" rel=\"noopener\">EurekAlert, Dec 16, 2026</a>).",
   "It flagged more than 1,000 candidates predicted to superconduct above 10 K that had no prior superconductivity report (<a href=\"https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Dec 16, 2026</a>).",
   "Princeton chemists chose one candidate, PtPb<sub>3</sub>Bi, grew a crystal and measured it: predicted 2.93 K, measured 2.98 K (<a href=\"https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Dec 16, 2026</a>; <a href=\"https://interestingengineering.com/science/new-superconductor-family-predicted-transition-temperature\" target=\"_blank\" rel=\"noopener\">Interesting Engineering, Dec 17, 2026</a>).",
   "Swapping platinum for gold, palladium or rhodium in the same structure gave three more superconductors, reported in <i>Chemistry of Materials</i> in August (<a href=\"https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Dec 16, 2026</a>).",
   "Of 67 features, four predicted transition temperatures nearly as well as all of them; the strongest was the difference in electron affinity between neighboring atoms, along with their distance apart (<a href=\"https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Dec 16, 2026</a>).",
   "The model is open to any lab through a public web interface. Paper: <a href=\"https://www.nature.com/articles/s41563-026-02819-9\" target=\"_blank\" rel=\"noopener\"><i>Nature Materials</i>, Dec 16, 2026, DOI 10.1038/s41563-026-02819-9</a> (not opened)."
  ],
  "concept": {
   "title": "Screening a haystack, then checking one needle",
   "html": "A model that ranks 185,000 materials cannot prove any of them works. What it can do is <b>narrow the search</b>: it flagged about 0.5% of the structures as worth a look. People then chose a candidate, made it and measured it. That is the right order: the model's output is a <b>prediction</b>, and an experiment is the check. A close match on one material is encouraging, but to know how good the model is you would need to test many of its picks and count the misses, its <b>error rate</b>. Because this model uses a small set of understandable features, scientists can also see <i>why</i> it ranks a material highly."
  },
  "hook": {
   "prompt": "Use the reported numbers, plus one labeled assumption in (c).",
   "parts": [
    {
     "label": "(a) What percent of the 185,000 structures were flagged (use 1,000 candidates)? Two decimals.",
     "answer": 0.54,
     "tol": 0.01,
     "unit": "%"
    },
    {
     "label": "(b) Percent error of the prediction for PtPb<sub>3</sub>Bi (2.93 K predicted, 2.98 K measured). Two decimals.",
     "answer": 1.68,
     "tol": 0.02,
     "unit": "%"
    },
    {
     "label": "(c) If one lab needs 2 weeks to make and test each candidate (assumption), how many years would 1,000 candidates take, one at a time? One decimal (52 weeks per year).",
     "answer": 38.5,
     "tol": 0.1,
     "unit": "years"
    }
   ],
   "worked": "(a) 1,000 &divide; 185,000 = 0.0054 = <b>0.54%</b>. (b) 0.05 &divide; 2.98 = <b>1.68%</b>. (c) 2,000 weeks &divide; 52 = <b>38.5 years</b>. That is why a public tool that lets many labs test candidates matters, and why ranking the best few first helps."
  },
  "hides": "Only one of the more than 1,000 candidates was tested in these reports; the rest are predictions. 2.98 K is less than 3 degrees above absolute zero, so this is not a room-temperature superconductor and needs extreme cooling. \"First quantitative agreement\" is the university's own claim. One close hit does not tell us how often the model is wrong.",
  "evidence": "Moderate to strong for the single result: peer-reviewed in <i>Nature Materials</i> with an experimental measurement, read through the university release and a science news site; the paper was not opened. The Tc values of the three related compounds were not given in the sources read.",
  "investigate": "Read the <a href=\"https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors\" target=\"_blank\" rel=\"noopener\">Cornell release</a>. List each step that a person did and each step the model did. Where would an error have been caught?",
  "related": [
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier: which tasks should you hand to AI?"
   },
   {
    "href": "index.html#coauthor",
    "label": "Co-author with AI"
   }
  ],
  "side": "good",
  "ask": [
   "A century of published superconductivity measurements plus crystal-structure descriptions; the exact number of materials was not stated in the release.",
   "How well it predicts transition temperatures; its 2.93 K prediction for PtPb3Bi matched the measured 2.98 K. Full accuracy statistics are in the paper, which was not opened.",
   "Partly: it is a statistical model built on features people can inspect (4 of 67 did most of the work), and anyone can try it through a public web interface.",
   "Yes: a Princeton chemist chose the candidate, and her team grew the crystal and measured it before any claim was made.",
   "A lab spends time and materials on a compound that does not superconduct; the research lab and its funders pay. No one else is harmed.",
   "Not applicable: it makes no decisions about people.",
   "Any lab that uses the public tool; 185,000 structures were screened and more than 1,000 flagged. The number of users is unknown."
  ]
 },
 {
  "id": "wsj-face-recognition-wrongful-arrests-2026",
  "week": "2026-12-20",
  "side": "harm",
  "date": "2026-12-17",
  "title": "Investigation: at least 16 Americans were wrongly arrested after facial recognition pointed police to the wrong person",
  "summary": "A Wall Street Journal investigation, as summarized by other outlets, found at least 16 people in the US arrested in recent years after a face-recognition match named the wrong person. Police guidance treats a match as a lead, not proof, but in the known cases officers arrested people without independent evidence. Several lawsuits are pending, and their claims are allegations.",
  "numbers": [
   "At least 16 Americans were wrongly arrested in recent years after facial recognition software pointed to the wrong person, a count from criminal-justice groups cited by the Wall Street Journal on Dec 17, 2026 (<a href=\"https://aiweekly.co/alerts/wsj-16-americans-wrongly-arrested-after-faulty-ai-face-matches\" target=\"_blank\" rel=\"noopener\">AI Weekly summary, Dec 17, 2026</a>; <a href=\"https://petapixel.com/2026/12/17/police-are-wrongfully-arresting-people-due-to-flawed-ai-facial-recognition/\" target=\"_blank\" rel=\"noopener\">PetaPixel, Dec 17, 2026</a>).",
   "In the known cases, police arrested the person without independently linking them to the crime, although police are usually told to check every match (<a href=\"https://aiweekly.co/alerts/wsj-16-americans-wrongly-arrested-after-faulty-ai-face-matches\" target=\"_blank\" rel=\"noopener\">AI Weekly summary, Dec 17, 2026</a>; <a href=\"https://forklog.com/en/wsj-ai-facial-recognition-errors-lead-to-arrests-of-16-innocent-people-in-the-us/\" target=\"_blank\" rel=\"noopener\">ForkLog, Dec 18, 2026</a>).",
   "In roughly half of the cases, the face match also shaped photo lineups shown to witnesses (<a href=\"https://aiweekly.co/alerts/wsj-16-americans-wrongly-arrested-after-faulty-ai-face-matches\" target=\"_blank\" rel=\"noopener\">AI Weekly summary, Dec 17, 2026</a>; <a href=\"https://forklog.com/en/wsj-ai-facial-recognition-errors-lead-to-arrests-of-16-innocent-people-in-the-us/\" target=\"_blank\" rel=\"noopener\">ForkLog, Dec 18, 2026</a>).",
   "In one Florida case, the software reported a 93% match; the charges were later dropped (<a href=\"https://forklog.com/en/wsj-ai-facial-recognition-errors-lead-to-arrests-of-16-innocent-people-in-the-us/\" target=\"_blank\" rel=\"noopener\">ForkLog, Dec 18, 2026</a>).",
   "People spent from about two weeks to six months in jail in reported cases (<a href=\"https://petapixel.com/2026/12/17/police-are-wrongfully-arresting-people-due-to-flawed-ai-facial-recognition/\" target=\"_blank\" rel=\"noopener\">PetaPixel, Dec 17, 2026</a>; <a href=\"https://forklog.com/en/wsj-ai-facial-recognition-errors-lead-to-arrests-of-16-innocent-people-in-the-us/\" target=\"_blank\" rel=\"noopener\">ForkLog, Dec 18, 2026</a>).",
   "Lawsuits are pending: one filed in June with ACLU support, and in November a federal judge allowed another to go forward against a detective (alleged; no final ruling as of Dec 20, 2026) (<a href=\"https://forklog.com/en/wsj-ai-facial-recognition-errors-lead-to-arrests-of-16-innocent-people-in-the-us/\" target=\"_blank\" rel=\"noopener\">ForkLog, Dec 18, 2026</a>; <a href=\"https://aiweekly.co/alerts/wsj-16-americans-wrongly-arrested-after-faulty-ai-face-matches\" target=\"_blank\" rel=\"noopener\">AI Weekly summary, Dec 17, 2026</a>)."
  ],
  "concept": {
   "title": "A \"93% match\" is not a 93% chance",
   "html": "Face recognition gives a <b>similarity score</b>: how alike two face images look to the model. It is not the probability that the person committed the crime. When police search a database of millions of photos, even a tiny false-match rate produces several lookalikes. If the real person is not in the database at all, <b>every</b> hit is wrong. That is the <b>base rate</b> problem: the more faces you search, the more chances for a confident-looking wrong answer. A match can be a lead; it takes other evidence to show it is the right person."
  },
  "hook": {
   "prompt": "Made-up teaching numbers: a database of 5,000,000 photos, and each photo of a different person has a 1 in 1,000,000 chance of scoring above the match threshold. Part (c) uses the reported count.",
   "parts": [
    {
     "label": "(a) How many false matches would you expect from one search?",
     "answer": 5,
     "tol": 0,
     "unit": "false matches"
    },
    {
     "label": "(b) If the real person is in the database and always matches too, what is the chance that one particular match is the right person? One decimal.",
     "answer": 16.7,
     "tol": 0.1,
     "unit": "%"
    },
    {
     "label": "(c) If roughly half of the 16 known cases involved a tainted photo lineup, about how many is that?",
     "answer": 8,
     "tol": 0,
     "unit": "cases"
    }
   ],
   "worked": "(a) 5,000,000 &times; 1/1,000,000 = <b>5</b> false matches. (b) 1 right + 5 wrong = 6 matches, so 1 &divide; 6 = <b>16.7%</b>. Even a very accurate system gives mostly wrong names when it searches millions of faces. (c) 16 &divide; 2 = <b>8</b>."
  },
  "hides": "16 is a floor: departments do not always record when face recognition was used, so the real number is unknown. The count comes from advocacy and criminal-justice groups. The vendors, their accuracy and the total number of searches were not reported, so the error rate per search is unknown. People named in the coverage are private individuals and are not named here.",
  "evidence": "Moderate: a major newspaper investigation, but the Wall Street Journal article itself (paywalled) was not opened; figures come from three summaries, one of them an opinion piece and one machine-translated. The lawsuits are pending, and their claims are allegations (checked Dec 20, 2026). Summaries differ slightly on which agencies were sued.",
  "investigate": "Search for the NIST Face Recognition Technology Evaluation (FRTE) results. How do false-match rates differ between algorithms, and between groups of people?",
  "related": [
   {
    "href": "index.html#blackbox",
    "label": "Can you see why? Training data, black boxes and appeals"
   },
   {
    "href": "index.html#detector",
    "label": "The AI detector flagged an essay. Was it really AI?"
   }
  ],
  "ask": [
   "Not public: the coverage did not name the vendors or describe their training photos.",
   "Not public in the coverage; match scores like the 93% in one case measure similarity, not the chance the person is guilty.",
   "No: reports say departments sometimes did not record that face recognition was used at all.",
   "Supposed to: police guidance treats a match as a lead, but in the known cases arrests came without independent evidence.",
   "The wrongly arrested person pays first, with two weeks to six months in jail in reported cases; lawsuits are pending (alleged; checked Dec 20, 2026).",
   "Not directly: people cleared themselves after arrest, when charges were dropped, and some are suing.",
   "Anyone whose photo is in a searchable database; the number of people and searches is not public. At least 16 known wrongful arrests."
  ]
 },
 {
  "id": "openai-per-query-energy-water-2026",
  "week": "2026-12-20",
  "side": "both",
  "date": "2026-12-09",
  "title": "OpenAI publishes how much electricity and water a ChatGPT answer uses: tiny for a typical question, much more on average",
  "summary": "OpenAI released its first estimates of energy and water per ChatGPT query. A typical (median) answer used 0.33 watt-hours, but the average was almost nine times higher because some requests use far more. Per-query use fell over four months, but the study was written by the company, covers about a quarter of its computing and leaves out training.",
  "numbers": [
   "Electricity per query: median 0.33 Wh, average 2.9 Wh (company-reported, July 2026 data; <a href=\"https://6abc.com/story/how-energy-water-does-chatgpt-answer-use-openai-says-depends-heavily-request/20146369/\" target=\"_blank\" rel=\"noopener\">ABC News via 6abc, Dec 11, 2026</a>; <a href=\"https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11\" target=\"_blank\" rel=\"noopener\">Smart Water Magazine, Dec 10, 2026</a>).",
   "Water used on site at data centers per query: median 0.002 mL, average 0.97 mL (company-reported; <a href=\"https://6abc.com/story/how-energy-water-does-chatgpt-answer-use-openai-says-depends-heavily-request/20146369/\" target=\"_blank\" rel=\"noopener\">ABC News via 6abc, Dec 11, 2026</a>; <a href=\"https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11\" target=\"_blank\" rel=\"noopener\">Smart Water Magazine, Dec 10, 2026</a>).",
   "Water used to generate the electricity, US sites: median 0.91 mL, average 11 mL per query (company-reported; <a href=\"https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11\" target=\"_blank\" rel=\"noopener\">Smart Water Magazine, Dec 10, 2026</a>).",
   "From March to July 2026, average electricity per query fell 27% and on-site water about 49% (company-reported; <a href=\"https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11\" target=\"_blank\" rel=\"noopener\">Smart Water Magazine, Dec 10, 2026</a>; <a href=\"https://6abc.com/story/how-energy-water-does-chatgpt-answer-use-openai-says-depends-heavily-request/20146369/\" target=\"_blank\" rel=\"noopener\">ABC News via 6abc, Dec 11, 2026</a>).",
   "Left out: training the models, API traffic, building data centers and making chips; the sample covers just over a quarter of OpenAI's inference capacity for one month, and rented capacity is missing (<a href=\"https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11\" target=\"_blank\" rel=\"noopener\">Smart Water Magazine, Dec 10, 2026</a>; <a href=\"https://6abc.com/story/how-energy-water-does-chatgpt-answer-use-openai-says-depends-heavily-request/20146369/\" target=\"_blank\" rel=\"noopener\">ABC News via 6abc, Dec 11, 2026</a>).",
   "OpenAI wrote the study; one outside scientist read drafts of the method without access to the data or code (<a href=\"https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11\" target=\"_blank\" rel=\"noopener\">Smart Water Magazine, Dec 10, 2026</a>; <a href=\"https://beyondtmrw.org/article/openai-puts-a-number-on-ai-s-water-and-power-use-and-admits-what-it-leaves-out\" target=\"_blank\" rel=\"noopener\">Beyond Tomorrow, Dec 10, 2026</a>)."
  ],
  "concept": {
   "title": "Median vs mean: when a few requests use most of the energy",
   "html": "The <b>median</b> is the middle request: half use less, half use more. The <b>mean</b> (average) adds everything up and divides by the count, so a few very large requests (long reasoning, images, code) pull it up. Here the mean is almost nine times the median, a sign of a <b>right-skewed</b> distribution. Which number matters depends on the question: the median describes a typical answer, but the <b>mean times the number of queries</b> gives the total electricity the grid must supply. Lower energy per query can still mean higher total use if the number of queries grows faster."
  },
  "hook": {
   "prompt": "Use the company-reported figures. Part (b) uses a made-up volume of 1 billion queries a day.",
   "parts": [
    {
     "label": "(a) The average (2.9 Wh) is how many times the median (0.33 Wh)? Two decimals.",
     "answer": 8.79,
     "tol": 0.01,
     "unit": "times"
    },
    {
     "label": "(b) At the average 2.9 Wh, how many megawatt-hours would 1 billion queries use in a day? (1 MWh = 1,000,000 Wh)",
     "answer": 2900,
     "tol": 0,
     "unit": "MWh"
    },
    {
     "label": "(c) The average fell 27% from March to July to reach 2.9 Wh. What was it in March? Two decimals.",
     "answer": 3.97,
     "tol": 0.01,
     "unit": "Wh"
    }
   ],
   "worked": "(a) 2.9 &divide; 0.33 = <b>8.79</b>. (b) 10<sup>9</sup> &times; 2.9 Wh = 2.9 &times; 10<sup>9</sup> Wh = <b>2,900 MWh</b> a day (using the median would give only 330 MWh, a very different headline). (c) 2.9 &divide; (1 &minus; 0.27) = 2.9 &divide; 0.73 = <b>3.97 Wh</b>. Dividing, not multiplying by 1.27, reverses a percent drop."
  },
  "hides": "These are the company's own estimates, from one month and about a quarter of its computing; there is no independent audit. Training energy is excluded and OpenAI advises not adding it in. Per-query figures can fall while total use rises with more users. Water used where water is scarce matters more than the same amount elsewhere, and a national median hides that.",
  "evidence": "Preliminary: a company-written report (Dec 9, 2026) with limited outside review, read through three news reports; OpenAI's page and PDF were not opened. The billion-queries-a-day volume in the hook is made up.",
  "investigate": "Look up your state's electricity mix on the <a href=\"https://www.eia.gov/state/\" target=\"_blank\" rel=\"noopener\">EIA state energy profiles</a>. How might the water and carbon per query change if the data center ran on your state's grid?",
  "related": [
   {
    "href": "index.html#promptcost",
    "label": "What does one AI prompt cost?"
   },
   {
    "href": "index.html#datacenter",
    "label": "Who pays for the data center? The headline and the math"
   }
  ],
  "ask": [
   "ChatGPT's training data are not public; this study measured the energy and water used to answer questions, not to train the model.",
   "Energy and water per query (median 0.33 Wh); the study did not measure answer quality.",
   "Partly: OpenAI published its method and figures, but not the raw data or code, and the sample covers just over a quarter of its computing.",
   "Partly: one outside scientist read drafts of the method without the data or code; the company wrote the study itself.",
   "If the figures are too low, grids and water systems near data centers bear the cost, and total use can grow as queries grow; who pays is not stated.",
   "Not described in the coverage.",
   "Everyone who uses ChatGPT; the coverage read did not give a user count."
  ]
 },
 {
  "id": "ai-glioblastoma-regulators-2026",
  "week": "2026-12-13",
  "side": "good",
  "date": "2026-12-08",
  "title": "An AI tool helped scientists find a switch that slows the deadliest brain cancer in the lab",
  "summary": "Researchers at EMBL, the German Cancer Research Center and the Wellcome Sanger Institute mapped more than a million glioblastoma cells and used an AI tool, scDORI, to find the molecular regulators that let tumor cells change identity. Turning up one of them, MYT1L, reduced that switching. The study is in <i>Nature</i>.",
  "numbers": [
   "The team studied tumors collected from 12 patients, more than 1 million glioblastoma cells in all (<a href=\"https://www.sciencedaily.com/releases/2026/12/261202080923.htm\" target=\"_blank\" rel=\"noopener\">EMBL release via ScienceDaily, Dec 8, 2026</a>).",
   "The AI tool scDORI predicted regulators for all of the major tumor cell states; the researchers say they steered tumor cells by changing just a handful of regulators (<a href=\"https://www.sciencedaily.com/releases/2026/12/261202080923.htm\" target=\"_blank\" rel=\"noopener\">EMBL release via ScienceDaily, Dec 8, 2026</a>).",
   "Increasing the regulator MYT1L in patient tumor cells reduced cell-state changes and malignant behavior, and mice given the modified tumors survived longer than those with unmodified tumors; no survival figures were given (<a href=\"https://www.sciencedaily.com/releases/2026/12/261202080923.htm\" target=\"_blank\" rel=\"noopener\">EMBL release via ScienceDaily, Dec 8, 2026</a>).",
   "Paper: <a href=\"https://doi.org/10.1038/s41586-026-11177-0\" target=\"_blank\" rel=\"noopener\"><i>Nature</i>, 2026, DOI 10.1038/s41586-026-11177-0</a>. The release says use in patients may still be a long way off (<a href=\"https://www.sciencedaily.com/releases/2026/12/261202080923.htm\" target=\"_blank\" rel=\"noopener\">EMBL release via ScienceDaily, Dec 8, 2026</a>)."
  ],
  "concept": {
   "title": "Finding a few switches in a giant table",
   "html": "Single-cell sequencing measures thousands of genes in each of a million cells, giving a table with billions of numbers. No person can scan that. A model can look for <b>patterns</b>: which genes rise and fall together as cells change state, and which regulators seem to drive them. But a pattern is a <b>correlation</b>, not proof. The scientists then did the key step: they <b>tested</b> a predicted regulator by changing it in real tumor cells and in mice. AI narrowed thousands of possibilities to a few; experiments checked them."
  },
  "hook": {
   "prompt": "Use the release figures, plus clearly labeled teaching assumptions in (b) and (c).",
   "parts": [
    {
     "label": "(a) About how many cells per patient is \"1 million cells from 12 patients\"? Nearest whole number.",
     "answer": 83333,
     "tol": 100,
     "unit": "cells"
    },
    {
     "label": "(b) If each of 1,000,000 cells is measured for 20,000 genes (assumption), how many numbers are in the table, in billions?",
     "answer": 20,
     "tol": 0.1,
     "unit": "billion"
    },
    {
     "label": "(c) If 100 candidate regulators had to be tested two at a time (assumption), how many different pairs are there?",
     "answer": 4950,
     "tol": 0,
     "unit": "pairs"
    }
   ],
   "worked": "(a) 1,000,000 &divide; 12 = <b>83,333</b> cells per patient on average (the paper says \"more than\" 1 million). (b) 10<sup>6</sup> &times; 2 &times; 10<sup>4</sup> = 2 &times; 10<sup>10</sup> = <b>20 billion</b> numbers. (c) 100 &times; 99 &divide; 2 = <b>4,950</b> pairs. Testing each pair in a lab would take years, which is why a model that ranks the best few to test first helps."
  },
  "hides": "Twelve patients is a small sample of a disease that varies a lot from person to person. The mouse result is given without numbers. \"AI reveals\" is a headline: the tool predicted, and people designed and ran the experiments that showed the effect. This is lab and mouse research, not a treatment.",
  "evidence": "Moderate to strong for a lab finding: peer-reviewed in <i>Nature</i> with experimental tests, read through the institute's release; the paper itself was not opened. Early stage: no patient has been treated.",
  "investigate": "Open the <a href=\"https://doi.org/10.1038/s41586-026-11177-0\" target=\"_blank\" rel=\"noopener\">Nature paper</a> and find the \"Data availability\" and \"Code availability\" sections. Could another lab check the AI's predictions?",
  "related": [
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier"
   },
   {
    "href": "index.html#coauthor",
    "label": "Co-author with AI"
   }
  ],
  "ask": [
   "Single-cell data from more than 1 million glioblastoma cells from 12 patients' tumors; other training data not stated in the release.",
   "Whether its predicted regulators changed tumor cell states when tested in patient cells and mice; accuracy numbers were not in the release.",
   "Partly: the method is published in Nature; whether the code is public was not stated in the release.",
   "Yes: researchers tested the AI's predictions in lab experiments before claiming a result.",
   "A wrong prediction wastes lab time and money; no patients are treated with it, and who pays for research errors is not stated.",
   "Not applicable: it makes no decisions about people.",
   "Tumor samples from 12 patients so far; no patients treated."
  ]
 },
 {
  "id": "eedi-ai-tutor-trial-2026",
  "week": "2026-12-13",
  "side": "both",
  "date": "2026-12-10",
  "title": "AI math tutor trial: students fixed more mistakes, but test scores did not rise",
  "summary": "In a randomized trial with 1,179 students in 10 UK secondary schools, an AI tutor built by the startup Eedi with Google DeepMind helped students get more follow-up questions right after a mistake, about as well as human tutors. But it did not raise scores on a later standardized math test, and a few AI errors reached students.",
  "numbers": [
   "1,179 students in 10 UK public secondary schools, April to July, one 30 to 35 minute class period a week with a teacher present (<a href=\"https://keyt.com/news/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/\" target=\"_blank\" rel=\"noopener\">The 74 via KEYT, Dec 10, 2026</a>).",
   "After a wrong answer, students were randomly given standard in-app help, a live human tutor, an AI tutor whose every message a human approved, or an AI tutor with personalized context (<a href=\"https://keyt.com/news/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/\" target=\"_blank\" rel=\"noopener\">The 74 via KEYT, Dec 10, 2026</a>).",
   "Students answered follow-up questions correctly 56% to 58% of the time with any tutoring, AI or human, versus 43% with standard help (<a href=\"https://keyt.com/news/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/\" target=\"_blank\" rel=\"noopener\">The 74 via KEYT, Dec 10, 2026</a>).",
   "On the Star Maths test (916 students took both tests), tutoring did not improve scores over standard help (<a href=\"https://keyt.com/news/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/\" target=\"_blank\" rel=\"noopener\">The 74 via KEYT, Dec 10, 2026</a>).",
   "Human tutors approved 94.7% of the AI's draft messages without changes; 11 AI messages had false math statements and 7 reached students; human tutors' messages had 7 math errors (<a href=\"https://keyt.com/news/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/\" target=\"_blank\" rel=\"noopener\">The 74 via KEYT, Dec 10, 2026</a>).",
   "About one in five students never replied when a tutor popped up; boys did worse with tutoring, a finding the researchers call tentative (<a href=\"https://keyt.com/news/2026/12/10/5-things-you-should-know-about-new-ai-tutor-study/\" target=\"_blank\" rel=\"noopener\">The 74 via KEYT, Dec 10, 2026</a>)."
  ],
  "concept": {
   "title": "Percentage points, relative change, and what a test measures",
   "html": "Going from 43% to 56% is a gain of 13 <b>percentage points</b>, but a <b>relative</b> gain of 30%, because 13 is 30% of 43. Both are true, so always check which one a headline uses. The bigger lesson is <b>what was scored</b>. The tutor was scored on the very next question, right after help, and it won. A later standardized test asks whether learning lasted and transferred, and there the advantage disappeared. A tool can look great on the score it is closest to and do nothing on the one that matters most."
  },
  "hook": {
   "prompt": "Use the figures reported by The 74.",
   "parts": [
    {
     "label": "(a) Using 56% for tutoring and 43% for standard help, how many percentage points higher is tutoring?",
     "answer": 13,
     "tol": 0.1,
     "unit": "points"
    },
    {
     "label": "(b) What is that as a relative (percent) increase over 43%? One decimal.",
     "answer": 30.2,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(c) What percent of the AI's false math messages reached students (7 of 11)? One decimal.",
     "answer": 63.6,
     "tol": 0.2,
     "unit": "%"
    }
   ],
   "worked": "(a) 56 &minus; 43 = <b>13 percentage points</b>. (b) 13 &divide; 43 = 0.302, so <b>30.2%</b> higher. (c) 7 &divide; 11 = <b>63.6%</b>. So the human check caught only about a third of the AI's math errors, even while approving 94.7% of messages unchanged. Approving most messages fast is exactly when errors slip through."
  },
  "hides": "The headline win is on the next question, not on lasting learning. The article does not say whether the study is peer reviewed, and the data were released by the company that makes the tutor. Results for boys and for lower-achieving students are early and tentative. The human tutors also made math errors, so \"AI made errors\" is not the whole comparison.",
  "evidence": "Moderate: a randomized controlled trial with over 1,000 students, but reported by one outlet from the developer's own released data; no journal paper was linked.",
  "investigate": "Browse the <a href=\"https://scale.stanford.edu/ai/repository/student\" target=\"_blank\" rel=\"noopener\">Stanford SCALE repository of AI-in-education studies</a>. Find one more study of an AI tutor. What was it scored on: the next question, a later test, or something else?",
  "related": [
   {
    "href": "index.html#learnwith",
    "label": "Learn with it, not from it"
   },
   {
    "href": "index.html#scorebot",
    "label": "Score the Bot"
   }
  ],
  "ask": [
   "Not public: the coverage says Eedi built it with Google DeepMind but does not describe the model or its training data.",
   "Whether students got the next question right after help (56% to 58% vs 43%), and a later Star Maths test, where it showed no gain.",
   "Partly: the company released conversation-level results; the model itself is not public.",
   "In one version a human tutor approved every AI message (94.7% unchanged); a teacher was in the room for all sessions.",
   "Students can learn a wrong method: 7 false math statements reached students. Schools pay in class time.",
   "Not applicable: no decisions about students; they can ask the teacher in the room.",
   "1,179 students in this trial; a later trial had more than 15,000."
  ]
 },
 {
  "id": "delhi-court-ai-judicial-order-2026",
  "week": "2026-12-13",
  "side": "harm",
  "date": "2026-12-10",
  "dateLabel": "High Court action, Dec 10, 2026",
  "title": "A court order with a leftover \"[Insert ...]\" line: India's Delhi High Court asks whether AI wrote it",
  "summary": "The Delhi High Court asked a trial judge to explain an order that contained an unfilled drafting placeholder, and asked whether artificial intelligence or a stenographer was to blame. AI use is suspected, not confirmed (checked Dec 13, 2026).",
  "numbers": [
   "A trial court order dated Nov 17, 2026 contained the unfilled text \"[Insert any further submissions of the Ld. Addl. PP / Ld. Counsel for the complainant.]\" (<a href=\"https://medianama.com/2026/12/223-delhi-high-court-ai-in-judicial-order-explanation\" target=\"_blank\" rel=\"noopener\">MediaNama, Dec 11, 2026</a>).",
   "On Dec 10, 2026, Justice Girish Kathpalia of the Delhi High Court wrote: \"Either, it is the use of artificial intelligence or the stenographer was used beyond permissible limits\" (<a href=\"https://medianama.com/2026/12/223-delhi-high-court-ai-in-judicial-order-explanation\" target=\"_blank\" rel=\"noopener\">MediaNama, Dec 11, 2026</a>).",
   "The trial judge must explain in a sealed cover within one week; trial proceedings are paused; the next hearing is Jan 20, 2027 (<a href=\"https://medianama.com/2026/12/223-delhi-high-court-ai-in-judicial-order-explanation\" target=\"_blank\" rel=\"noopener\">MediaNama, Dec 11, 2026</a>).",
   "The High Court has neither confirmed that AI was used nor set aside the order (<a href=\"https://medianama.com/2026/12/223-delhi-high-court-ai-in-judicial-order-explanation\" target=\"_blank\" rel=\"noopener\">MediaNama, Dec 11, 2026</a>).",
   "A public database lists 2,419 court and tribunal decisions worldwide that dealt with AI-generated errors such as fake citations, since 2023 (<a href=\"https://www.damiencharlotin.com/hallucinations/\" target=\"_blank\" rel=\"noopener\">AI Hallucination Cases database, last updated Dec 12, 2026</a>)."
  ],
  "concept": {
   "title": "Why a small error rate matters at court scale",
   "html": "Text generators produce fluent drafts, including <b>template slots</b> and invented citations that look real. A careful reader catches most of them, but not all. If each document has a small chance of an uncaught error, the expected number of errors is <b>documents &times; error rate &times; miss rate</b>. Courts issue huge numbers of orders, so even rare slips add up. And a court order is not just text: it decides what happens to real people, which is why the higher court paused the case."
  },
  "hook": {
   "prompt": "Part (a) uses the dates reported. Parts (b) and (c) use clearly made-up teaching numbers.",
   "parts": [
    {
     "label": "(a) How many days passed from the Nov 17 order to the High Court's Dec 10 action?",
     "answer": 23,
     "tol": 0,
     "unit": "days"
    },
    {
     "label": "(b) If the 2,419 decisions span 44 months (assumption), about how many per month is that? One decimal.",
     "answer": 55,
     "tol": 0.2,
     "unit": "per month"
    },
    {
     "label": "(c) Made-up: a court issues 500 orders a month; 1% contain an AI slip; reviewers catch 90%. How many slips get through in a year?",
     "answer": 6,
     "tol": 0,
     "unit": "orders"
    }
   ],
   "worked": "(a) November has 30 days: 30 &minus; 17 = 13 days left in November, plus 10 in December = <b>23 days</b>. (b) 2,419 &divide; 44 = <b>55.0</b> a month, and these are only the cases someone found and reported. (c) 500 &times; 12 = 6,000 orders; 1% = 60 slips; 10% missed = <b>6</b> orders a year with an uncaught error, from one court."
  },
  "hides": "No one has shown that AI wrote this order; the High Court named a stenographer as the other possibility. The database counts only cases where a court addressed AI errors, mostly in lawyers' filings, not in judges' orders, and it is a volunteer project that says it is a work in progress. The details of the underlying criminal case are left out on purpose.",
  "evidence": "Preliminary: one news report of a court order (the order PDF was not opened); suspected, not established (checked Dec 13, 2026). The database count was read on its own site.",
  "investigate": "Open the <a href=\"https://www.damiencharlotin.com/hallucinations/\" target=\"_blank\" rel=\"noopener\">AI Hallucination Cases database</a>. Filter by your country. How many cases are listed, and how many involved a lawyer versus a person representing themselves?",
  "related": [
   {
    "href": "index.html#blackbox",
    "label": "Can you see why?"
   },
   {
    "href": "index.html#coauthor",
    "label": "Co-author with AI"
   }
  ],
  "ask": [
   "Unknown: the court has not confirmed AI was used, or which tool.",
   "Unknown.",
   "No: the High Court has asked the trial judge to explain in a sealed cover how the order was drafted.",
   "A judge is supposed to read and sign every order; the leftover placeholder suggests that check was missed.",
   "The people in the case: the order is under review and trial proceedings are paused (checked Dec 13, 2026).",
   "Yes: a party took it to the Delhi High Court, which is reviewing it; next hearing Jan 20, 2027.",
   "Unknown for this court; a public database lists 2,419 court decisions worldwide that dealt with AI-made errors."
  ]
 },
 {
  "id": "cambridge-ai-kidney-cancer-ct-2026",
  "week": "2026-12-06",
  "side": "good",
  "date": "2026-12-04",
  "title": "Cambridge AI found all 13 kidney cancers in a screening trial, on scans taken for something else",
  "summary": "University of Cambridge researchers built an AI tool, RADAR, that looks for kidney cancer on the plain CT scans already taken for lung cancer screening. Tested on scans from almost 4,000 people, it found every confirmed kidney cancer. The study appeared in <i>Nature Health</i>.",
  "numbers": [
   "RADAR was trained on 1,300 paired contrast-enhanced and non-contrast CT scans, then tested on scans from almost 4,000 participants in the Yorkshire Kidney Screening Trial (<a href=\"https://www.eurekalert.org/news-releases/1153831\" target=\"_blank\" rel=\"noopener\">University of Cambridge release via EurekAlert, Dec 4, 2026</a>).",
   "It identified all 13 confirmed kidney cancers and all 5 benign kidney tumours, and 4 of 8 other lesions that needed assessment; the 4 it missed were all 18 mm or smaller (<a href=\"https://www.eurekalert.org/news-releases/1153831\" target=\"_blank\" rel=\"noopener\">University of Cambridge release via EurekAlert, Dec 4, 2026</a>).",
   "It flagged a 2.3 cm kidney mass that the original trial had missed; that patient is under clinical follow-up (<a href=\"https://www.eurekalert.org/news-releases/1153831\" target=\"_blank\" rel=\"noopener\">University of Cambridge release via EurekAlert, Dec 4, 2026</a>).",
   "In computer simulations where only AI-flagged scans go to radiologists, screening costs fell by around 44% and radiation from further scans by around 29% (<a href=\"https://www.eurekalert.org/news-releases/1153831\" target=\"_blank\" rel=\"noopener\">University of Cambridge release via EurekAlert, Dec 4, 2026</a>).",
   "Almost nine in 10 early-stage kidney cancers cause no symptoms, according to the researchers (<a href=\"https://news-medical.net/news/20261204/AI-tool-detects-every-case-of-kidney-cancer-from-CT-scans.aspx\" target=\"_blank\" rel=\"noopener\">News-Medical, Dec 4, 2026</a>).",
   "Paper: McGough et al., \"Deep learning for kidney cancer screening using non-contrast computed tomography,\" <i>Nature Health</i>, Dec 4, 2026 (<a href=\"https://www.nature.com/articles/s44360-026-00223-w\" target=\"_blank\" rel=\"noopener\">Nature Health</a>). The researchers say more validation is needed before routine use (<a href=\"https://www.eurekalert.org/news-releases/1153831\" target=\"_blank\" rel=\"noopener\">University of Cambridge release via EurekAlert, Dec 4, 2026</a>)."
  ],
  "concept": {
   "title": "Sensitivity with small numbers: the rule of three",
   "html": "<b>Sensitivity</b> is the share of real cancers a test catches. 13 of 13 is 100%, but a perfect score on a small sample does not prove the true rate is 100%. If a test truly missed, say, 10% of cancers, catching all 13 by luck would still happen about a quarter of the time (0.9<sup>13</sup> &asymp; 0.25). Statisticians use the <b>rule of three</b>: if something never happened in n tries, a 95% upper limit on its true rate is about 3 &divide; n. So the true miss rate could still be as high as about 3/13. Bigger trials shrink that window. Also ask about the other side: how many healthy kidneys were flagged (false alarms)? The release did not say."
  },
  "hook": {
   "prompt": "Use the figures from the Cambridge release.",
   "parts": [
    {
     "label": "(a) Counting cancers, benign tumours and other lesions together, what percent of the 26 findings did RADAR catch? Round to one decimal.",
     "answer": 84.6,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) Rule of three: it missed 0 of 13 cancers. What is the approximate 95% upper limit on its true miss rate? Round to one decimal.",
     "answer": 23.1,
     "tol": 0.3,
     "unit": "%"
    },
    {
     "label": "(c) Using 4,000 participants, how many kidney cancers were found per 1,000 people screened? Two decimals.",
     "answer": 3.25,
     "tol": 0.05,
     "unit": "per 1,000"
    }
   ],
   "worked": "(a) Caught: 13 + 5 + 4 = 22. Total: 13 + 5 + 8 = 26. 22 &divide; 26 = <b>84.6%</b>. (b) 3 &divide; 13 = 0.231, so <b>23.1%</b>: the true miss rate could be anywhere from 0% to about 23%. (c) 13 &divide; 4,000 &times; 1,000 = <b>3.25 per 1,000</b>. Cancer is rare in a screening group, so even a small false-alarm rate could flag many healthy people, which is why a radiologist checks every flag."
  },
  "hides": "Thirteen cancers is a small number, so \"100%\" has a wide range of uncertainty. The release gives no false-alarm count or specificity. The 44% and 29% savings come from <b>computer simulations</b> of hypothetical screening pathways, not a real program. The tool was tested on one trial in one region of England. The 4,000 in part (c) rounds \"almost 4,000\".",
  "evidence": "Moderate: a peer-reviewed paper in <i>Nature Health</i>, read through the university's release and a medical news site; the paper itself was not opened. It is a retrospective test on stored scans, not yet a prospective trial in patients' care.",
  "investigate": "Open the <a href=\"https://www.nature.com/articles/s44360-026-00223-w\" target=\"_blank\" rel=\"noopener\">Nature Health paper</a> and look for a table of false positives or specificity. If 2% of 4,000 healthy people were wrongly flagged, how many extra scans would radiologists check?",
  "related": [
   {
    "href": "index.html#detector",
    "label": "Detector"
   },
   {
    "href": "index.html#frontier",
    "label": "Jagged frontier"
   }
  ],
  "ask": [
   "About 1,300 paired contrast and non-contrast CT scans; where they came from was not stated in the release.",
   "Finding cancers and other lesions on scans from almost 4,000 screening-trial participants: 13 of 13 cancers, 5 of 5 benign tumours, 4 of 8 other lesions.",
   "Partly: the method is published in Nature Health; whether code or model weights are public was not stated.",
   "Yes, in the proposed pathway: radiologists review every AI-flagged scan. It is not in routine use yet.",
   "A missed small lesion could delay a diagnosis for the patient; a false alarm means extra scans and worry. Who pays was not stated.",
   "Not applicable yet; patients would rely on normal clinical follow-up and second reads.",
   "Almost 4,000 trial participants so far; not yet used in routine care."
  ]
 },
 {
  "id": "australia-data-centre-power-bills-2026",
  "week": "2026-12-06",
  "side": "harm",
  "date": "2026-12-03",
  "title": "Modelling: Australian power bills could rise if AI data centre demand outruns new clean energy",
  "summary": "An economic modelling report commissioned by a clean energy advocacy group estimates that if data centres add power demand faster than new renewable energy and storage are built, wholesale electricity prices in Australia could almost double by 2030, raising household bills. The harm is a projected risk, not a measured one.",
  "numbers": [
   "The modelling was done by Oxford Economics Australia and commissioned by the Carbon Zero Initiative, a clean energy advocacy group (<a href=\"https://www.abc.net.au/news/2026-12-03/ai-data-centres-household-electric-bills-modelling/107450680\" target=\"_blank\" rel=\"noopener\">ABC News (Australia), Dec 3, 2026</a>).",
   "Its higher-end case assumes data centres need 5 gigawatts of additional power by 2030; the industry group Data Centres Australia estimates a total capacity of 3.9 gigawatts by 2030 (<a href=\"https://www.abc.net.au/news/2026-12-03/ai-data-centres-household-electric-bills-modelling/107450680\" target=\"_blank\" rel=\"noopener\">ABC News (Australia), Dec 3, 2026</a>).",
   "Wholesale price in 2030: $168 per megawatt hour in the higher-demand scenario vs $98 in the lower-demand scenario (<a href=\"https://www.abc.net.au/news/2026-12-03/ai-data-centres-household-electric-bills-modelling/107450680\" target=\"_blank\" rel=\"noopener\">ABC News (Australia), Dec 3, 2026</a>).",
   "Projected yearly bill increase in 2030 for a Queensland family of four: $800; Queenslander living alone: about $390; New South Wales: $110 for one person to $210 for four (<a href=\"https://www.abc.net.au/news/2026-12-03/ai-data-centres-household-electric-bills-modelling/107450680\" target=\"_blank\" rel=\"noopener\">ABC News (Australia), Dec 3, 2026</a>).",
   "The model assumes the wholesale price is 40% of a household bill, and it does not include grid upgrade costs (<a href=\"https://www.abc.net.au/news/2026-12-03/ai-data-centres-household-electric-bills-modelling/107450680\" target=\"_blank\" rel=\"noopener\">ABC News (Australia), Dec 3, 2026</a>).",
   "The federal government is working on rules requiring new data centres to bring their own energy supply; Data Centres Australia said the more useful question is how to make sure supply keeps pace (<a href=\"https://www.abc.net.au/news/2026-12-03/ai-data-centres-household-electric-bills-modelling/107450680\" target=\"_blank\" rel=\"noopener\">ABC News (Australia), Dec 3, 2026</a>)."
  ],
  "concept": {
   "title": "A part of a whole: how a wholesale price change reaches your bill",
   "html": "Your electricity bill has parts: the energy itself (the <b>wholesale</b> price), the poles and wires (network), and retail and other costs. If one part is a fraction f of the bill and that part rises by p%, the whole bill rises by about <b>f &times; p%</b>, as long as the other parts stay the same. This is a <b>weighted</b> change. Data centres matter because AI models run on huge numbers of chips that draw power around the clock. When demand grows faster than new supply, the grid leans on more expensive generators, and the wholesale price rises for everyone on that grid, not only for the data centres."
  },
  "hook": {
   "prompt": "Use the modelling figures above. Part (c) is a made-up household.",
   "parts": [
    {
     "label": "(a) Percent increase from $98 to $168 per megawatt hour? Round to one decimal.",
     "answer": 71.4,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) If wholesale is 40% of a bill and only that part rises by your answer to (a), by what percent does the bill rise? Round to one decimal.",
     "answer": 28.6,
     "tol": 0.3,
     "unit": "%"
    },
    {
     "label": "(c) A made-up household pays $2,000 a year. What would it pay after the rise in (b)? Round to the nearest dollar.",
     "answer": 2571,
     "tol": 3,
     "unit": "$"
    }
   ],
   "worked": "(a) (168 &minus; 98) &divide; 98 = 70 &divide; 98 = <b>71.4%</b>. (b) 0.40 &times; 71.4% = <b>28.6%</b>. The report's own check says a 65% wholesale rise means \"more than a quarter\" on retail bills: 0.40 &times; 65% = 26%. (c) $2,000 &times; 1.286 = <b>$2,571</b>, about $571 more a year."
  },
  "hides": "This is a <b>scenario</b>, not a forecast of what will happen: it shows what could happen if demand outruns supply. The higher-end 5 GW assumption is above the industry's 3.9 GW estimate. The report was paid for by an advocacy group, and it leaves out grid upgrade costs. Data centres serve many uses besides AI. The currency is not stated in the article; it is an Australian report, so the figures are most likely Australian dollars.",
  "evidence": "Preliminary: a commissioned economic model reported by one national news outlet; the report itself and its full assumptions were not opened.",
  "investigate": "Look up your own electricity bill or your utility's rate page. What share of the bill is the energy charge? Use f &times; p% to estimate how much a 20% rise in the energy charge would change it.",
  "related": [
   {
    "href": "index.html#datacenter",
    "label": "Data center"
   },
   {
    "href": "index.html#promptcost",
    "label": "What does a prompt cost?"
   }
  ],
  "ask": [
   "Not applicable: this is about the electricity data centres use, not one AI model.",
   "Not applicable: the modelling compares 2030 bills in a higher- and a lower-demand scenario.",
   "Partly: results are reported, but the full model and assumptions were not in the coverage; grid upgrade costs are left out.",
   "Unknown: no independent review was mentioned; the report was commissioned by an advocacy group.",
   "If demand outruns supply, households and small businesses pay higher bills (modelled); if the model is wrong, the warning was too strong or too weak.",
   "Through energy rules: federal and state energy ministers are debating requirements for data centres to bring their own energy.",
   "Households and businesses on Australia's main electricity grid; no total given."
  ]
 },
 {
  "id": "boulder-ai-wildfire-cameras-2026",
  "week": "2026-11-29",
  "side": "good",
  "date": "2026-11-23",
  "title": "Boulder Fire Rescue uses AI cameras to spot wildfire smoke, with a person checking every alert",
  "summary": "In Boulder County, Colorado, six cameras watch rural land around the clock. AI scans the images for anything that might be smoke, and a person verifies each one before an alert goes out. Boulder began using the system after the 2021 Marshall Fire.",
  "numbers": [
   "Six cameras record imagery of rural Boulder County; AI looks for visual anomalies that could be smoke, and a human verifies each one before sending an alert (<a href=\"https://www.rmpbs.org/news/science-environment/boulder-wildfires-ai-detection\" target=\"_blank\" rel=\"noopener\">Rocky Mountain PBS, Nov 23, 2026</a>).",
   "Boulder Fire Rescue's wildland division chief estimates seven to 10 alerts per year since the city began using the system after the 2021 Marshall Fire (<a href=\"https://www.rmpbs.org/news/science-environment/boulder-wildfires-ai-detection\" target=\"_blank\" rel=\"noopener\">Rocky Mountain PBS, Nov 23, 2026</a>).",
   "The system comes from Alert West, a company that grew out of University of California San Diego research in 2022; its camera feeds are on a public dashboard (<a href=\"https://www.rmpbs.org/news/science-environment/boulder-wildfires-ai-detection\" target=\"_blank\" rel=\"noopener\">Rocky Mountain PBS, Nov 23, 2026</a>).",
   "No figures were given for minutes saved, cost, or false alarms (<a href=\"https://www.rmpbs.org/news/science-environment/boulder-wildfires-ai-detection\" target=\"_blank\" rel=\"noopener\">Rocky Mountain PBS, Nov 23, 2026</a>)."
  ],
  "concept": {
   "title": "Rare events, many images: why the human check matters",
   "html": "A smoke detector that watches millions of images a year faces a <b>base-rate problem</b>: real fires are rare, so even a tiny false-alarm rate produces many false flags. If 1 in 10,000 images gets flagged but only about 10 a year are real fires, almost every flag is a cloud, dust or a car's headlights. That is why the design matters: the AI does the tireless watching (\"the cameras don't take a break\"), and a trained person decides which flags are real. Good systems are judged on three numbers: how many real fires they catch (<b>recall</b>), how many flags are real (<b>precision</b>), and how many minutes earlier they warn than a 911 call."
  },
  "hook": {
   "prompt": "Teaching assumptions: each camera saves one image a minute, all day, every day, and the AI flags 1 in 10,000 images as possible smoke.",
   "parts": [
    {
     "label": "(a) How many images do the six cameras make in one day?",
     "answer": 8640,
     "tol": 1,
     "unit": "images"
    },
    {
     "label": "(b) How many flags would a person need to check in a year (365 days)? Round to the nearest whole flag.",
     "answer": 315,
     "tol": 1,
     "unit": "flags"
    },
    {
     "label": "(c) If 10 of those flags a year are real fires, what percent of flags are real?",
     "answer": 3.2,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) 6 &times; 60 &times; 24 = <b>8,640 images</b> a day. (b) 8,640 &times; 365 = 3,153,600 images; &divide; 10,000 = 315.4, about <b>315 flags</b>. (c) 10 &divide; 315.36 = 0.0317, about <b>3.2%</b>. Most flags are false, so without a person checking, crews would chase about 30 false alarms for every real fire. The made-up rates show the shape of the problem; the real rates were not published."
  },
  "hides": "We do not know how many fires the cameras found first, how many minutes earlier than a phone call, how many they missed, or how many false flags staff screened out. Seven to 10 alerts a year is an estimate from one official. Spotting smoke sooner helps, but it does not put out a fire; that still takes crews, weather luck and defensible space around homes.",
  "evidence": "Preliminary: one news report quoting the fire department, with no published accuracy data. The company's own claims were not reviewed.",
  "investigate": "Look at the National Interagency Fire Center's statistics (nifc.gov) for the number of wildfires and acres burned in Colorado in recent years. What share of US wildfires are started by people?",
  "ask": [
   "Not public; the article does not say what images the model learned from.",
   "Not public; no accuracy or false-alarm rates were published.",
   "Partly: the camera feeds are on a public dashboard, but the model is not.",
   "Yes. A person verifies every possible smoke flag before an alert is sent.",
   "A missed fire can grow unseen; a false alarm costs staff time. Who pays is unknown.",
   "Not applicable; it makes no decisions about individual people.",
   "Residents of rural Boulder County; the number covered was not given."
  ],
  "related": [
   {
    "href": "index.html#detector",
    "label": "The AI detector flagged an essay. Was it really AI?"
   },
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier: which tasks should you hand to AI?"
   }
  ]
 },
 {
  "id": "nepal-ai-detector-students-court-2026",
  "week": "2026-11-29",
  "side": "harm",
  "date": "2026-11-25",
  "title": "Law students in Nepal take AI-detector rejections to the Supreme Court (alleged)",
  "summary": "Six law students at Tribhuvan University's Nepal Law Campus asked Nepal's Supreme Court to stop the university from rejecting work based on AI-detection software. They allege the tools are unreliable and the rules have no legal basis. These are allegations; no court has ruled (checked November 29, 2026).",
  "numbers": [
   "Six students filed a writ petition on November 13 in Nepal's Supreme Court; after an earlier dismissal, the court agreed to register the case, with a preliminary hearing scheduled, as of November 25 (<a href=\"https://kathmandupost.com/science-technology/2026/11/25/ai-detection-woes-drive-students-to-court-universities-search-for-answers\" target=\"_blank\" rel=\"noopener\">The Kathmandu Post, Nov 25, 2026</a>).",
   "They allege the university relies on AI-detection software without adequate research or a sound evidential basis, has no legal authority for rules that allow such rejections, and that Turnitin's collection of student data raises privacy concerns (<a href=\"https://kathmandupost.com/science-technology/2026/11/25/ai-detection-woes-drive-students-to-court-universities-search-for-answers\" target=\"_blank\" rel=\"noopener\">The Kathmandu Post, Nov 25, 2026</a>).",
   "According to the petitioners, one student's self-written article was flagged 4% AI by iThenticate, while other tools showed no or negligible AI use; Supreme Court judgments were flagged 70% to 80% AI-generated when tested (<a href=\"https://kathmandupost.com/science-technology/2026/11/25/ai-detection-woes-drive-students-to-court-universities-search-for-answers\" target=\"_blank\" rel=\"noopener\">The Kathmandu Post, Nov 25, 2026</a>).",
   "One college automatically rejects assignments if detected AI use is above 20% (<a href=\"https://kathmandupost.com/science-technology/2026/11/25/ai-detection-woes-drive-students-to-court-universities-search-for-answers\" target=\"_blank\" rel=\"noopener\">The Kathmandu Post, Nov 25, 2026</a>).",
   "Turnitin's own report says a \"likely AI-generated\" result should not be treated as conclusive and that human assessment is essential (<a href=\"https://kathmandupost.com/science-technology/2026/11/25/ai-detection-woes-drive-students-to-court-universities-search-for-answers\" target=\"_blank\" rel=\"noopener\">The Kathmandu Post, Nov 25, 2026</a>)."
  ],
  "concept": {
   "title": "Thresholds, false positives and who gets hurt",
   "html": "An AI detector gives a score, and a school picks a <b>threshold</b> (\"reject above 20%\"). Any threshold makes two kinds of mistakes: honest work flagged (<b>false positives</b>) and AI work missed (false negatives). When most work is honest, even a small false-positive rate can mean that a large share of the <b>rejected</b> work is honest. The rate also multiplies across many assignments: a student who turns in dozens of pieces of work a year faces many chances to be wrongly flagged. That is why the vendor says a score is not proof, and why an automatic rule with no human review is the risky part."
  },
  "hook": {
   "prompt": "Made-up teaching numbers: a college receives 2,000 honest essays and 200 essays written by AI. The detector wrongly flags 1% of honest essays and catches 90% of AI essays.",
   "parts": [
    {
     "label": "(a) How many honest essays are wrongly flagged?",
     "answer": 20,
     "tol": 0.5,
     "unit": "essays"
    },
    {
     "label": "(b) Of all flagged essays, what percent are honest?",
     "answer": 10,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(c) If those 2,000 honest students each turn in 10 assignments a year, about how many wrongful flags happen in a year?",
     "answer": 200,
     "tol": 1,
     "unit": "flags"
    }
   ],
   "worked": "(a) 2,000 &times; 0.01 = <b>20 essays</b>. (b) AI essays caught: 200 &times; 0.9 = 180. Flagged total: 20 + 180 = 200. Honest share: 20 &divide; 200 = <b>10%</b>, so 1 in 10 rejections punishes honest work. (c) 2,000 &times; 10 &times; 0.01 = <b>200 wrongful flags</b> a year. With an automatic reject rule, each one lands on a real student. The real error rates for these tools in this setting were not published."
  },
  "hides": "This is a pending case: the students' claims have not been tested in court, and the university's side was only partly reported. The 4% and 70% to 80% results come from the petitioners. We do not know how many students have had work rejected, or the detectors' real error rates on Nepali students' writing in English. Some AI use rules exist to protect learning, so the question is not only whether detectors are accurate but how schools decide.",
  "evidence": "Pending lawsuit (alleged), read through one newspaper report; the petition and court records were not checked. Checked November 29, 2026.",
  "investigate": "Find your school's academic honesty policy on AI. Does it say how AI-detector results are used, and whether a teacher or committee must review a flag before any penalty?",
  "ask": [
   "Not public; the vendors do not publish their training data.",
   "Not public; the vendor says its \"likely AI\" label is not conclusive.",
   "No. Students see a percentage, not the reasons for it.",
   "Supposed to: Turnitin says human review is essential, but one college rejects automatically above 20%.",
   "Honest students can lose grades or have to redo work; they bear the cost. The case is pending (checked Nov 29, 2026).",
   "The students went to the Supreme Court; campus appeal routes were not described.",
   "Unknown; how many students the rules cover was not reported."
  ],
  "related": [
   {
    "href": "index.html#detector",
    "label": "The AI detector flagged an essay. Was it really AI?"
   },
   {
    "href": "index.html#blackbox",
    "label": "Can you see why? Training data, black boxes and appeals"
   }
  ]
 },
 {
  "id": "enverus-ai-water-footprint-2026",
  "week": "2026-11-29",
  "side": "both",
  "date": "2026-11-24",
  "title": "Analysis: most of AI's water footprint comes from the power plant, not the data center",
  "summary": "An analysis by Enverus, an energy data company, estimates that a month of heavy chatbot use takes about 1.9 gallons of water, mostly at the power plants that make the electricity. The per-user number is small, but it depends on how the power is made, and a data center campus still uses about as much water per acre as a golf course.",
  "numbers": [
   "About 1.9 gallons of water for $25 a month of frontier AI chatbot use, counting the water used to make the electricity; company-reported (<a href=\"https://www.worldoil.com/news/2026/11/24/most-of-ai-s-water-footprint-comes-from-the-power-plant-not-the-data-center-enverus-says/\" target=\"_blank\" rel=\"noopener\">World Oil, reporting an Enverus Intelligence Research analysis, Nov 24, 2026</a>).",
   "For the same $25: about 31 gallons for household electricity on an all-natural-gas grid, 308 gallons for almond milk, and 679 gallons for public golf course green fees; company-reported (<a href=\"https://www.worldoil.com/news/2026/11/24/most-of-ai-s-water-footprint-comes-from-the-power-plant-not-the-data-center-enverus-says/\" target=\"_blank\" rel=\"noopener\">World Oil, reporting an Enverus Intelligence Research analysis, Nov 24, 2026</a>).",
   "About 90% of the water linked to running AI models is consumed at the power plant, not the data center; company-reported (<a href=\"https://www.worldoil.com/news/2026/11/24/most-of-ai-s-water-footprint-comes-from-the-power-plant-not-the-data-center-enverus-says/\" target=\"_blank\" rel=\"noopener\">World Oil, reporting an Enverus Intelligence Research analysis, Nov 24, 2026</a>).",
   "A modern hyperscale data center campus uses about 32,100 gallons per acre per month, less than irrigated rice, almonds or alfalfa and roughly in line with an average US golf course; company-reported (<a href=\"https://www.worldoil.com/news/2026/11/24/most-of-ai-s-water-footprint-comes-from-the-power-plant-not-the-data-center-enverus-says/\" target=\"_blank\" rel=\"noopener\">World Oil, reporting an Enverus Intelligence Research analysis, Nov 24, 2026</a>)."
  ],
  "concept": {
   "title": "Per-what? Direct and indirect water",
   "html": "Data centers use water directly to cool chips, and <b>indirectly</b> through electricity: thermal power plants (gas, coal, nuclear) boil water to spin turbines and evaporate more to cool down. If 90% of AI's water is at the power plant, the biggest lever is the <b>grid</b>: wind and solar use almost no water to run. The comparisons here are <b>per dollar spent</b>, which is one fair way to compare very different things, but not the only one. Per kilowatt-hour, per person, or per gallon of local water supply in a dry place can tell a different story."
  },
  "hook": {
   "prompt": "Use the reported numbers. Part (c) assumes a 500-acre data center campus.",
   "parts": [
    {
     "label": "(a) For $25, almond milk uses how many times the water of AI chatbot use (308 vs 1.9 gallons)? Round to one decimal.",
     "answer": 162.1,
     "tol": 0.2,
     "unit": "times"
    },
    {
     "label": "(b) Of the 1.9 gallons, how many are used at the power plant (90%)?",
     "answer": 1.71,
     "tol": 0.01,
     "unit": "gallons"
    },
    {
     "label": "(c) A 500-acre campus at 32,100 gallons per acre per month uses how many million gallons in a year?",
     "answer": 192.6,
     "tol": 0.2,
     "unit": "million gallons"
    }
   ],
   "worked": "(a) 308 &divide; 1.9 = <b>162.1 times</b>. (b) 1.9 &times; 0.90 = <b>1.71 gallons</b>, leaving about 0.19 gallons at the data center. (c) 500 &times; 32,100 &times; 12 = 192,600,000 gallons, or <b>192.6 million gallons</b> a year. Tiny per user, large in one place: both are true, and which matters depends on whether you are one user or a town drawing on the same river."
  },
  "hides": "This is a company's analysis, not a peer-reviewed study, and the article does not give its method or assumptions (which AI models, which grids, what price per use). It counts using AI, not training it. Water in a wet region and water in a drought-stricken basin are not equal, and an average hides the local strain one big campus can put on a small water system. Water is also only one cost: electricity use and grid costs are separate questions.",
  "evidence": "Preliminary: a private analysis reported by an energy trade publication. Company-reported; not independently checked.",
  "investigate": "Use the US Geological Survey's water use data (usgs.gov, \"Water Use in the United States\") to find how much water thermoelectric power plants withdraw compared with irrigation. Which is larger in Colorado?",
  "ask": [
   "Not applicable; this is a study of water use, not one AI model.",
   "Not applicable; the report compares water per $25 spent (company-reported).",
   "Partly: the findings are public, but the full method was not in the coverage and data centers often do not report water use.",
   "Unknown; no independent review was mentioned.",
   "If water use is undercounted, people near data centers and power plants bear the strain; who pays is unknown.",
   "Not described in the report.",
   "Everyone on grids that power data centers; no number was given."
  ],
  "related": [
   {
    "href": "index.html#datacenter",
    "label": "Who pays for the data center? The headline and the math"
   },
   {
    "href": "index.html#promptcost",
    "label": "What does one AI prompt cost?"
   }
  ]
 },
 {
  "id": "dublin-ai-flood-warning-2026",
  "week": "2026-11-22",
  "side": "good",
  "date": "2026-11-16",
  "title": "Dublin pilots an AI flood warning system that gave up to 21 hours' notice in tests on past floods",
  "summary": "An AI early-warning system for flooding began a pilot in Dublin, Ireland, the week of November 16, running through the autumn and winter. It looks for patterns in river, rain and tide sensors and in weather data, and council staff review every alert before acting.",
  "numbers": [
   "Built on 10 years of sensor data from the council's flood monitoring network, plus river levels, rainfall, tides and Met Éireann weather data (<a href=\"https://www.thejournal.ie/dublin-ai-flood-warning-system-7227372-Nov2026/\" target=\"_blank\" rel=\"noopener\">TheJournal.ie, Nov 16, 2026</a>).",
   "In trials on past events, it would have warned 13 to 21 hours ahead of certain floods driven by mountain rain; company-reported by EMR Integrated Solutions (<a href=\"https://www.thejournal.ie/dublin-ai-flood-warning-system-7227372-Nov2026/\" target=\"_blank\" rel=\"noopener\">TheJournal.ie, Nov 16, 2026</a>).",
   "Every alert is reviewed and interpreted by council staff before action is taken (<a href=\"https://www.thejournal.ie/dublin-ai-flood-warning-system-7227372-Nov2026/\" target=\"_blank\" rel=\"noopener\">TheJournal.ie, Nov 16, 2026</a>).",
   "No accuracy, missed-flood or false-alarm rates were published (<a href=\"https://www.thejournal.ie/dublin-ai-flood-warning-system-7227372-Nov2026/\" target=\"_blank\" rel=\"noopener\">TheJournal.ie, Nov 16, 2026</a>).",
   "Worldwide, 136 countries (70%) now report having multi-hazard early warning systems; countries with substantial to comprehensive systems have disaster death rates 6.1 times lower than countries with limited ones (<a href=\"https://news.un.org/en/story/2026/11/1168787\" target=\"_blank\" rel=\"noopener\">UN News, reporting a UNDRR and WMO report, Nov 11, 2026</a>)."
  ],
  "concept": {
   "title": "Lead time is not enough: hits and false alarms",
   "html": "A warning system can be judged three ways. <b>Lead time</b>: how early does it warn? <b>Hit rate</b>: of the real floods, what share did it warn about? <b>Share of alerts that are real</b> (precision): of all the alerts, how many were followed by a flood? A system that warns of everything has a perfect hit rate and useless alerts. The Dublin trial reported only lead time, so two of the three numbers are missing."
  },
  "hook": {
   "prompt": "Part (a) assumes, as a teaching example, that a sensor records once every 15 minutes. Parts (b) and (c) use made-up teaching numbers: in a test on 20 past floods, a system warned before 17 of them and also raised 6 false alarms.",
   "parts": [
    {
     "label": "(a) How many readings does one sensor make in 10 years? (Use 365.25 days per year.)",
     "answer": 350640,
     "tol": 1,
     "unit": "readings"
    },
    {
     "label": "(b) What is the hit rate?",
     "answer": 85,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(c) What percent of all alerts were followed by a real flood?",
     "answer": 73.9,
     "tol": 0.3,
     "unit": "%"
    }
   ],
   "worked": "(a) 10 &times; 365.25 &times; 24 &times; 4 = <b>350,640 readings</b> per sensor, which is why a computer is good at searching them for patterns. (b) 17 &divide; 20 = <b>85%</b>; 3 floods were missed. (c) Alerts = 17 + 6 = 23. 17 &divide; 23 = 0.739, about <b>73.9%</b>. Ask any warning system for all three numbers."
  },
  "hides": "The 13 to 21 hours comes from the company's own tests on past floods, not a live season, and only for one kind of flood. Missed floods and false alarms were not reported. The UN's 6.1 times figure compares countries, which differ in many ways besides warning systems, so it shows an association, not proof that warnings alone cut deaths.",
  "evidence": "Preliminary: a company-reported pilot described in a news article, with a government minister's comment. No independent evaluation yet. The UN figure is from a UN agency report, not a peer-reviewed study.",
  "investigate": "The UN's <a href=\"https://www.un.org/en/climatechange/early-warnings-for-all\" target=\"_blank\" rel=\"noopener\">Early Warnings for All</a> initiative aims to cover everyone by 2027. Find out what four parts it says a full warning system needs. Which part would AI help with, and which need people?",
  "ask": [
   "Ten years of the council's flood sensor data plus weather data (company-reported).",
   "How early it would have warned of past floods: 13 to 21 hours in tests (company-reported).",
   "No: the method and test results are not public.",
   "Yes: council staff review every alert before acting.",
   "A missed flood could damage homes and roads; a false alarm costs crew time. Who pays: unknown.",
   "Not applicable: it does not make decisions about individuals.",
   "Unknown: the number of people in the pilot area was not given."
  ],
  "related": [
   {
    "href": "index.html#detector",
    "label": "Detector check"
   },
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier"
   }
  ]
 },
 {
  "id": "oregon-sues-openai-teens-2026",
  "week": "2026-11-22",
  "side": "harm",
  "date": "2026-11-17",
  "title": "Oregon sues OpenAI, alleging ChatGPT was marketed as safe for teens without working safeguards",
  "summary": "Oregon's Department of Justice sued OpenAI on November 17, alleging the company misrepresented ChatGPT as safe for young users and knew its protections for minors could be easily bypassed. These are allegations; no court has ruled (checked November 22, 2026).",
  "numbers": [
   "The 53-page complaint alleges willful violations of Oregon's Unlawful Trade Practices Act (<a href=\"https://www.opb.org/article/2026/11/17/oregon-ag-sues-openai-claims-company-knowingly-endangers-teens/\" target=\"_blank\" rel=\"noopener\">OPB, Nov 17, 2026</a>).",
   "Oregon seeks at least $2.035 billion in damages; the article does not say how that figure was calculated (<a href=\"https://www.opb.org/article/2026/11/17/oregon-ag-sues-openai-claims-company-knowingly-endangers-teens/\" target=\"_blank\" rel=\"noopener\">OPB, Nov 17, 2026</a>).",
   "ChatGPT allows users as young as 13 with a parent's or guardian's consent; the complaint alleges the company often fails to confirm that consent (<a href=\"https://www.opb.org/article/2026/11/17/oregon-ag-sues-openai-claims-company-knowingly-endangers-teens/\" target=\"_blank\" rel=\"noopener\">OPB, Nov 17, 2026</a>).",
   "The complaint alleges the teen version's safeguards are \"easily bypassed\" and did not alert parents when teens asked about risky topics (alleged, <a href=\"https://www.opb.org/article/2026/11/17/oregon-ag-sues-openai-claims-company-knowingly-endangers-teens/\" target=\"_blank\" rel=\"noopener\">OPB, Nov 17, 2026</a>).",
   "Oregon's Attorney General said no specific incident in Oregon led to the suit; eight other states sued OpenAI in October (<a href=\"https://www.opb.org/article/2026/11/17/oregon-ag-sues-openai-claims-company-knowingly-endangers-teens/\" target=\"_blank\" rel=\"noopener\">OPB, Nov 17, 2026</a>).",
   "OpenAI said it will keep working with experts and building safeguards such as parental controls, break reminders and age-appropriate protections (<a href=\"https://www.opb.org/article/2026/11/17/oregon-ag-sues-openai-claims-company-knowingly-endangers-teens/\" target=\"_blank\" rel=\"noopener\">OPB, Nov 17, 2026</a>)."
  ],
  "concept": {
   "title": "A safety chain is only as strong as each check",
   "html": "A sign-up that asks \"Do you have a parent's permission?\" is a check only if someone verifies the answer. For a false claim to slip through, two things must happen: the claim is false, <b>and</b> it is not checked. Multiply the chances: P(slip) = P(false) &times; P(not checked). A system that checks 1 in 5 claims leaves 80% of false claims standing, however good the rest of its design."
  },
  "hook": {
   "prompt": "No real sign-up numbers were published, so use made-up teaching numbers. An app gets 10,000 teen sign-ups. 60% say a parent gave permission. The app verifies only 1 in 5 of those claims. Assume 15% of the claims are false.",
   "parts": [
    {
     "label": "(a) How many permission claims are never verified?",
     "answer": 4800,
     "tol": 1,
     "unit": "claims"
    },
    {
     "label": "(b) About how many false claims slip through unchecked?",
     "answer": 720,
     "tol": 1,
     "unit": "claims"
    },
    {
     "label": "(c) What percent of all 10,000 sign-ups had their permission verified?",
     "answer": 12,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) Claims: 0.60 &times; 10,000 = 6,000. Unverified: 6,000 &times; 0.80 = <b>4,800</b>. (b) 4,800 &times; 0.15 = <b>720 false claims</b> that look the same as real ones. (c) Verified: 6,000 &times; 0.20 = 1,200, and 1,200 &divide; 10,000 = <b>12%</b>."
  },
  "hides": "A lawsuit tells you what one side says it can prove, not what a court has found. The $2.035 billion figure is what Oregon asks for, not a fine anyone has been ordered to pay. The hook's numbers are made up because neither side has published real sign-up or verification data. Chatbots also help many teens with homework and questions, which a suit about harms does not measure.",
  "evidence": "Pending lawsuit (alleged), checked November 22, 2026, read through one news report. The complaint itself was not read. The court was not named in the coverage.",
  "investigate": "Common Sense Media publishes <a href=\"https://www.commonsensemedia.org/ai-ratings\" target=\"_blank\" rel=\"noopener\">AI risk ratings</a> for popular AI tools. Pick one tool you use. What age does it say the tool is for, and how does the tool check a user's age?",
  "ask": [
   "Not public in detail.",
   "Not public; the lawsuit questions whether teen safety was tested well enough (alleged).",
   "No: the model and its safety testing are not public.",
   "Parents are supposed to consent, but the complaint alleges consent often is not confirmed.",
   "The complaint alleges teens are harmed; Oregon seeks at least $2.035 billion; no ruling yet (checked Nov 22, 2026).",
   "Users can report problems to the company; the state is using the courts.",
   "Unknown: the suit named no count of Oregon users."
  ],
  "related": [
   {
    "href": "index.html#companion",
    "label": "Why does an AI companion feel like a friend?"
   },
   {
    "href": "index.html#gamegoal",
    "label": "Game the goal"
   }
  ]
 },
 {
  "id": "alphagenome-2-2026",
  "week": "2026-11-15",
  "side": "good",
  "date": "2026-11-11",
  "title": "An AI model predicts which DNA changes switch genes on or off in specific cell types",
  "summary": "Google DeepMind released AlphaGenome 2, which predicts how changes in non-coding DNA (the part that does not code for proteins) affect gene activity in particular types of cells. Researchers can use it to narrow down where a disease starts. It is a research tool, not a medical test.",
  "numbers": [
   "Trained on single-cell data from more than 100 million cells across 68 tissues (<a href=\"https://www.nature.com/articles/d41586-026-03673-0\" target=\"_blank\" rel=\"noopener\">Nature news, Nov 11, 2026</a>).",
   "Makes predictions for 637 human and 311 mouse cell types (<a href=\"https://www.nature.com/articles/d41586-026-03673-0\" target=\"_blank\" rel=\"noopener\">Nature news, Nov 11, 2026</a>).",
   "Non-coding DNA is about 98% of the human genome (<a href=\"https://www.nature.com/articles/d41586-026-03673-0\" target=\"_blank\" rel=\"noopener\">Nature news, Nov 11, 2026</a>).",
   "On one immune-cell test set, it found 30% of likely causal variants at 90% precision, against 16% for the first AlphaGenome; company-reported (<a href=\"https://www.unite.ai/google-deepminds-alphagenome-2-predicts-cell-state-variant-effects/\" target=\"_blank\" rel=\"noopener\">Unite.AI, Nov 11, 2026</a>).",
   "An outside scientist said a lab experiment that took about 1.5 years reached a related answer in about 30 minutes with the model (<a href=\"https://www.nature.com/articles/d41586-026-03673-0\" target=\"_blank\" rel=\"noopener\">Nature news, Nov 11, 2026</a>)."
  ],
  "concept": {
   "title": "Precision and recall",
   "html": "<b>Recall</b> asks: of all the real answers, what share did the model find? <b>Precision</b> asks: of everything the model flagged, what share was right? A model can have high precision and low recall: it is usually right when it speaks up, but it misses most of what is there. Both numbers matter, and a tool reported with only one of them is only half described."
  },
  "hook": {
   "prompt": "Imagine a test set with 1,000 DNA variants that truly cause a change in gene activity. Use the company-reported 30% recall and 90% precision.",
   "parts": [
    {
     "label": "(a) How many of the 1,000 real variants does the model find?",
     "answer": 300,
     "tol": 0.5,
     "unit": "variants"
    },
    {
     "label": "(b) If 90% of its flags are correct, how many variants does it flag in total?",
     "answer": 333,
     "tol": 1,
     "unit": "variants"
    },
    {
     "label": "(c) How many times the first model's recall (16%) is the new 30%?",
     "answer": 1.875,
     "tol": 0.02,
     "unit": "times"
    }
   ],
   "worked": "(a) 0.30 &times; 1,000 = <b>300 found</b>, so 700 are missed. (b) 300 correct flags are 90% of all flags: 300 &divide; 0.90 = <b>333 flags</b>, about 33 of them wrong. (c) 30 &divide; 16 = <b>1.875 times</b>. Nearly double, and it still misses 7 in 10."
  },
  "hides": "The best results come from one test set chosen and scored by the company, in a preprint that had not been peer reviewed. A prediction is a lead, not proof: researchers still have to test it in the lab. The model finds a minority of the variants, and some cell types are poorly represented in its training data.",
  "evidence": "Preliminary: a company release and preprint, with independent reporting and an outside expert's comment in <i>Nature</i>'s news section. The performance figures are company-reported. DeepMind's own post could not be opened by this automated run.",
  "investigate": "The <a href=\"https://www.ebi.ac.uk/gwas/\" target=\"_blank\" rel=\"noopener\">GWAS Catalog</a> lists DNA variants linked to traits. Search a trait such as height or asthma. How many variants are listed, and why might it be hard to tell which ones actually cause the trait?",
  "ask": [
   "Single-cell data from more than 100 million human and mouse cells in 68 tissues.",
   "Finding likely causal variants in one immune-cell dataset, scored by the developer.",
   "Partly: a technical preprint is public; open model weights were not mentioned.",
   "Yes: researchers check its predictions with lab experiments; it is not used to diagnose patients.",
   "Researchers lose time and money chasing the wrong variant; patients are not directly affected.",
   "Not applicable: it makes no decisions about people.",
   "Unknown: the number of research users is not public."
  ],
  "related": [
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier"
   },
   {
    "href": "index.html#coauthor",
    "label": "Co-author with AI"
   }
  ]
 },
 {
  "id": "uk-facial-recognition-inspection-2026",
  "week": "2026-11-15",
  "side": "harm",
  "date": "2026-11-12",
  "title": "UK police inspectors warn that facial recognition searches risk wrongful arrests",
  "summary": "His Majesty's Inspectorate of Constabulary and Fire &amp; Rescue Services (HMICFRS) reviewed how police in England and Wales and the National Crime Agency use retrospective facial recognition: searching photos from cameras against police image databases. Inspectors found some investigators treated a match as evidence instead of a lead and skipped checks, and that the system was more likely to wrongly flag people from ethnic minority groups.",
  "numbers": [
   "16 recommendations in the inspection report (<a href=\"https://bigbrotherwatch.org.uk/press-releases/big-brother-watch-response-to-watchdog-warning-that-facial-recognition-risks-wrongful-arrests/\" target=\"_blank\" rel=\"noopener\">Big Brother Watch response, Nov 12, 2026</a>; <a href=\"https://www.yahoo.com/news/politics/articles/facial-recognition-cameras-risk-wrongful-061500316.html\" target=\"_blank\" rel=\"noopener\">The Telegraph via Yahoo, Nov 12, 2026</a>).",
   "Live facial recognition is already used by 13 police forces; a Home Office proposal would extend it to all 43 forces in England and Wales (<a href=\"https://www.yahoo.com/news/politics/articles/facial-recognition-cameras-risk-wrongful-061500316.html\" target=\"_blank\" rel=\"noopener\">The Telegraph via Yahoo, Nov 12, 2026</a>).",
   "Inspectors could not tell whether bias contributed to any wrongful arrest, because the data needed was not kept (<a href=\"https://www.yahoo.com/news/politics/articles/facial-recognition-cameras-risk-wrongful-061500316.html\" target=\"_blank\" rel=\"noopener\">The Telegraph via Yahoo, Nov 12, 2026</a>).",
   "Custody images that should have been deleted were still being searched (<a href=\"https://www.aol.co.uk/articles/facial-recognition-errors-put-ethnic-000103000.html\" target=\"_blank\" rel=\"noopener\">The Guardian via AOL, Nov 12, 2026</a>).",
   "Public support for police use was 91% in one 2025 survey and 53% in another, depending on who asked and how (<a href=\"https://www.theregister.com/security/2026/11/13/brit-police-watchdog-says-cops-use-of-facial-recog-risks-wrongful-arrests/5309379\" target=\"_blank\" rel=\"noopener\">The Register, Nov 13, 2026</a>)."
  ],
  "concept": {
   "title": "Base rates: why most alerts can be wrong",
   "html": "When almost everyone searched is innocent, even a small false-match rate produces many false alerts. If a system scans N people with a false-match rate f, it makes about N &times; f false alerts. Compare that with the number of real matches: when the real matches are rare, false alerts can outnumber them. That is why a match should start an investigation, never end one."
  },
  "hook": {
   "prompt": "No real error rates were published, so use made-up teaching numbers. A camera checks 100,000 faces against a watchlist. 10 of those people are really on the list, and the system catches all 10. It also falsely matches 1 in every 1,000 innocent people. Part (c) uses the real numbers above.",
   "parts": [
    {
     "label": "(a) About how many false alerts?",
     "answer": 100,
     "tol": 1,
     "unit": "alerts"
    },
    {
     "label": "(b) What percent of all alerts are real matches?",
     "answer": 9.1,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(c) What percent of the 43 forces already use live facial recognition?",
     "answer": 30.2,
     "tol": 0.3,
     "unit": "%"
    }
   ],
   "worked": "(a) Innocent people: 100,000 &minus; 10 = 99,990. 99,990 &times; 0.001 = 99.99, about <b>100 false alerts</b>. (b) Real alerts &divide; all alerts = 10 &divide; (10 + 100) = 0.091, about <b>9.1%</b>. More than 9 of every 10 alerts are wrong, even though the system is \"99.9% accurate\" on innocent faces. (c) 13 &divide; 43 = 0.302, about <b>30.2%</b>."
  },
  "hides": "The inspection report itself gave no false-match rates or error rates by group in the coverage read here, so the hook uses made-up numbers. \"Bias\" means the error rate differs between groups; inspectors could not measure its real-world effect because records were missing. Survey results on public support depend heavily on how the question is asked.",
  "evidence": "Strong source: an official government inspection. But this run read only news coverage and a campaign group's response; the HMICFRS report itself could not be opened, so its exact title and figures are not verified here.",
  "investigate": "The US National Institute of Standards and Technology runs the <a href=\"https://www.nist.gov/programs-projects/face-recognition-vendor-test-frvt\" target=\"_blank\" rel=\"noopener\">Face Recognition Vendor Test</a>. Find what it says about how false-match rates differ between demographic groups and between algorithms.",
  "ask": [
   "Not public.",
   "Not public in the coverage; research cited shows higher error rates for some groups.",
   "No: inspectors found gaps in how searches were recorded and overseen.",
   "It is supposed to, but inspectors found some investigators treated matches as evidence and skipped checks.",
   "The wrongly flagged person pays first; inspectors could not count wrongful arrests because data was missing.",
   "No clear route; the Home Office has proposed new independent oversight.",
   "Anyone whose photo is in a searchable police database; the exact number is not public."
  ],
  "related": [
   {
    "href": "index.html#blackbox",
    "label": "Can you see why?"
   },
   {
    "href": "index.html#detector",
    "label": "Detector check"
   }
  ]
 },
 {
  "id": "data-center-grid-costs-2026",
  "week": "2026-11-15",
  "side": "harm",
  "date": "2026-11-09",
  "title": "Study: households pay most of the power grid costs tied to data center growth",
  "summary": "Cornell University researchers, publishing in <i>Nature Energy</i>, studied four major US power grids from 2020 to 2025, including about 4,000 existing and proposed data centers, many built for AI. They found data centers paid only about 38% of the grid costs linked to their own growth, with most of the rest falling on households.",
  "numbers": [
   "Data centers paid $3.12 billion of $8.25 billion in growth-linked grid costs in 2025; $5.13 billion fell largely on residents (<a href=\"https://news.cornell.edu/stories/2026/11/data-centers-need-power-lower-income-rural-residents-pay-price\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Nov 9, 2026</a>).",
   "Transmission investment rose from $2 billion in 2020 to $34 billion in 2025 (<a href=\"https://news.cornell.edu/stories/2026/11/data-centers-need-power-lower-income-rural-residents-pay-price\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Nov 9, 2026</a>).",
   "Wholesale electricity prices rose about 15% in Virginia and about 20% in the southern San Francisco Bay Area by 2025 (<a href=\"https://news.cornell.edu/stories/2026/11/data-centers-need-power-lower-income-rural-residents-pay-price\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Nov 9, 2026</a>).",
   "The share of rural families spending more than 6% of income on energy rose 76% more than the urban share (<a href=\"https://news.cornell.edu/stories/2026/11/data-centers-need-power-lower-income-rural-residents-pay-price\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Nov 9, 2026</a>).",
   "The authors suggest charging data centers for the demand they add and cutting their use in about 22 peak hours a year (<a href=\"https://news.cornell.edu/stories/2026/11/data-centers-need-power-lower-income-rural-residents-pay-price\" target=\"_blank\" rel=\"noopener\">Cornell Chronicle, Nov 9, 2026</a>)."
  ],
  "concept": {
   "title": "Who pays: shares and growth factors",
   "html": "A <b>share</b> is a part divided by the whole. A <b>growth factor</b> is new &divide; old. To find the steady yearly rate that would produce that growth over n years, take the n-th root: rate = (new &divide; old)<sup>1/n</sup> &minus; 1. AI runs on electricity, so the cost of the grid that delivers it is part of the cost of AI, even when it does not show up in the price of an app."
  },
  "hook": {
   "prompt": "Use the study's numbers.",
   "parts": [
    {
     "label": "(a) What percent of the $8.25 billion did data centers pay?",
     "answer": 37.8,
     "tol": 0.3,
     "unit": "%"
    },
    {
     "label": "(b) Transmission investment went from $2 billion to $34 billion. What is the growth factor?",
     "answer": 17,
     "tol": 0.05,
     "unit": "times"
    },
    {
     "label": "(c) What steady yearly growth rate over 5 years gives that factor?",
     "answer": 76.2,
     "tol": 0.6,
     "unit": "% per year"
    }
   ],
   "worked": "(a) 3.12 &divide; 8.25 = 0.378, about <b>37.8%</b>; residents and other customers paid the other 62%. (b) 34 &divide; 2 = <b>17 times</b>. (c) 17<sup>1/5</sup> = 1.762, so about <b>76.2% a year</b>. Check: 2 &times; 1.762<sup>5</sup> = 34."
  },
  "hides": "Transmission spending rises for many reasons, not only data centers, and the study's model has to decide which costs to link to them. Some regions (New York and New England) showed no clear increase. A Washington Post analysis published Nov 6, 2026 argued data centers may not be raising most Americans' bills much; it could not be opened for this page, so its numbers are not included. Data centers serve many uses besides AI.",
  "evidence": "Moderate: a peer-reviewed study in <i>Nature Energy</i>, read through the university's news release, not the paper itself. The modeling assumptions and uncertainty ranges were not checked.",
  "investigate": "The <a href=\"https://www.eia.gov/electricity/data/browser/\" target=\"_blank\" rel=\"noopener\">EIA Electricity Data Browser</a> shows the average residential electricity price by state. How has Colorado's price changed since 2020? Compare it with Virginia's.",
  "ask": [
   "Not applicable: this is about the power AI runs on, not one model.",
   "Not applicable; the study measured who paid grid costs.",
   "Partly: utility rate filings are public, but many data centers do not disclose their power use.",
   "State utility regulators approve the rates customers pay.",
   "Residents, especially lower-income and rural households, pay much of the cost, the study finds.",
   "Yes, in a way: through public comment in state utility rate cases.",
   "Households on four major US power grids; a total count was not given."
  ],
  "related": [
   {
    "href": "index.html#promptcost",
    "label": "What does one AI prompt cost?"
   }
  ]
 },
 {
  "id": "stanford-ai-k12-review-2026",
  "week": "2026-11-15",
  "side": "both",
  "date": "2026-11-10",
  "title": "Stanford review of AI in schools: some AI tutors help, some hurt, many make no difference",
  "summary": "Stanford's SCALE initiative reviewed new studies of AI in K-12 education that can show cause and effect, such as randomized trials. The results are mixed: one guided tutor raised math scores, while other studies found AI slowed practice, lowered motivation, or lowered performance once students worked without it.",
  "numbers": [
   "32 new causal studies, bringing the total reviewed to 52; 28 of the new ones are about student-facing AI (<a href=\"https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review\" target=\"_blank\" rel=\"noopener\">Stanford SCALE, Nov 10, 2026</a>).",
   "Sierra Leone: a randomized trial with 1,423 students in grades 7 and 8 found a math gain of 0.258 standard deviations from a guided AI tutor (<a href=\"https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review\" target=\"_blank\" rel=\"noopener\">Stanford SCALE, Nov 10, 2026</a>).",
   "United States: a randomized trial with 6,997 students in grades 6 to 8 found the AI tutor slowed practice and gave no overall gain on a later test (<a href=\"https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review\" target=\"_blank\" rel=\"noopener\">Stanford SCALE, Nov 10, 2026</a>).",
   "A study of 3.2 million practice interactions found the odds of a correct answer fell about 25% on proctored items, where AI was not available (<a href=\"https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review\" target=\"_blank\" rel=\"noopener\">Stanford SCALE, Nov 10, 2026</a>).",
   "Turkey: a study with 193 teachers and 2,816 students found lower student motivation and confidence, with no average change in scores (<a href=\"https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review\" target=\"_blank\" rel=\"noopener\">Stanford SCALE, Nov 10, 2026</a>)."
  ],
  "concept": {
   "title": "Effect sizes and odds",
   "html": "An <b>effect size</b> in standard deviations (SD) says how far the average student moved compared with the spread of scores. On a bell curve, moving up 0.258 SD takes a student at the 50th percentile to about the 60th. <b>Odds</b> are not the same as probability: odds = p &divide; (1 &minus; p). A 75% chance is odds of 3 to 1. \"Odds fell 25%\" means multiply the odds by 0.75, then convert back with p = odds &divide; (1 + odds)."
  },
  "hook": {
   "prompt": "Use the review's numbers.",
   "parts": [
    {
     "label": "(a) A student at the 50th percentile gains 0.258 SD. About what percentile is that? (Use a normal table or calculator.)",
     "answer": 60.2,
     "tol": 0.5,
     "unit": "percentile"
    },
    {
     "label": "(b) A student gets 75% of practice items right. If the odds of a correct answer fall 25%, what is the new chance of a correct answer?",
     "answer": 69.2,
     "tol": 0.3,
     "unit": "%"
    }
   ],
   "worked": "(a) The area under the standard normal curve to the left of z = 0.258 is 0.602, so about the <b>60th percentile</b>. (b) Odds at 75%: 0.75 &divide; 0.25 = 3. Fall 25%: 3 &times; 0.75 = 2.25. New chance: 2.25 &divide; 3.25 = 0.692, about <b>69.2%</b>. A 25% drop in odds is not a 25% drop in the chance of being right."
  },
  "hides": "Different tutors, subjects, ages and countries are being compared, so \"AI tutors\" is not one thing. The design matters: a tutor that gives hints may help, while one that gives answers may hurt learning that shows up later. Several studies are small, and some may still be working papers. Most studies did not report standardized effect sizes.",
  "evidence": "Moderate: a university review of causal studies, which are stronger than surveys, but the quality of each study varies and peer-review status was not checked one by one. About 80% of the long review was read.",
  "investigate": "Open the <a href=\"https://scale.stanford.edu/ai/evidence-base-review/evidence-base-ai-k12-november-review\" target=\"_blank\" rel=\"noopener\">Stanford review</a> and pick one study. Write down: how many students, how they were split into groups, what the AI did, and what was measured. Would you trust its result? Why?",
  "ask": [
   "Varies by tool; for most commercial tutors, not public.",
   "Test scores, later tests and proctored items, depending on the study.",
   "Mostly no for the tutors themselves; the study designs are public.",
   "Varies: in some studies teachers were present or approved the AI's messages.",
   "Students lose learning time; schools pay for the tools.",
   "Not applicable.",
   "From dozens of students to tens of thousands per study; national use was not counted."
  ],
  "related": [
   {
    "href": "index.html#learnwith",
    "label": "Learn with AI, not from it"
   },
   {
    "href": "index.html#frontier",
    "label": "The jagged frontier"
   }
  ]
 },
{
 id:'masai-mammography', week:'2026-11-11', group:'Start here: cases to know', side:'good', date:'2025-02-04', dateLabel:'February 2025',
 title:'AI helped radiologists find 29% more breast cancers in a Swedish trial',
 summary:'In the MASAI trial, more than 105,000 women in Sweden’s screening program were randomly assigned to standard screening (two radiologists read every mammogram) or AI-supported screening, where an AI flagged images and sorted them by risk and radiologists made every final call.',
 numbers:[
  'AI-supported group: 338 cancers found among 53,043 women, a rate of 6.4 per 1,000, against 5.0 per 1,000 with standard screening (<a href="https://appliedradiology.com/articles/masai-trial-demonstrates-ai-assisted-mammography-screening-increases-cancer-detection-decreases-radiologist-workload" target="_blank" rel="noopener">Lancet Digital Health results, Feb 2025</a>).',
  'Radiologists’ screen-reading workload fell 44% (same source).',
  'After two years of follow-up, there were 82 interval cancers (found between screenings) in the AI group against 93 with standard screening (<a href="https://www.medicine.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases" target="_blank" rel="noopener">Lund University, final results in The Lancet, 2026</a>).'
 ],
 concept:{title:'Rates per 1,000 and percent change',html:'Two groups of different sizes can only be compared as rates: cancers found ÷ women screened, written per 1,000. A percent change compares the new rate with the old one: (new − old) ÷ old. Here the AI did not replace the doctors; it was a second set of eyes and a way to send the riskiest images to two readers.'},
 hook:{prompt:'Check the trial’s headline numbers.',parts:[
  {label:'(a) 338 cancers among 53,043 women is how many per 1,000?',answer:6.37,tol:0.05,unit:'per 1,000'},
  {label:'(b) Using the rounded rates 6.4 and 5.0, by what percent did the detection rate rise?',answer:28,tol:1,unit:'%'},
  {label:'(c) Interval cancers fell from 93 to 82. By what percent?',answer:11.8,tol:0.3,unit:'%'}],
  worked:'(a) 338 ÷ 53,043 = 0.00637, or 6.37 per 1,000 (6.4 rounded). (b) (6.4 − 5.0) ÷ 5.0 = 0.28, so 28%; the trial reports 29% because it used unrounded rates. (c) (93 − 82) ÷ 93 = 0.118, about 11.8%, which the researchers report as 12%.'},
 hides:'“More cancers found” includes some small, slow cancers that might never have caused harm, a problem doctors call overdiagnosis; fewer interval cancers is the stronger sign of real benefit. The trial ran in one country, with experienced radiologists and one commercial AI product. Other studies have found that some breast-imaging AI tools give more false alarms for some groups of women, so results in Sweden may not carry over everywhere.',
 evidence:'Strong: a randomized controlled trial, peer-reviewed, with two-year follow-up. The numbers here were read from the researchers’ university and a trade-press summary of the paper; the full papers were not opened.',
 investigate:'Your state or county health department publishes breast cancer screening rates. Look up the share of women ages 50 to 74 who were screened in the last two years, and think about what a 29% rise in detection would mean there.',
 ask:['Mammograms with known outcomes, collected by the company that makes it.','Finding images likely to show cancer.','Partly: the trial and its results are public; the AI product itself is commercial.','Yes: radiologists make every final decision.','A false alarm means extra tests and worry; a miss means a later diagnosis. The trial measured both.','Women can ask for a second opinion, and doctors, not the AI, decide.','A whole national screening program; several Swedish regions now use it.'],
 related:[{href:'index.html#coauthor',label:'Co-author with AI'},{href:'index.html#detector',label:'Detector check'}]
},
{
 id:'detroit-face-match', week:'2026-11-11', group:'Start here: cases to know', side:'harm', date:'2024-06-28', dateLabel:'Settlement, June 2024',
 title:'A face-recognition match led police to arrest the wrong man. Detroit changed its rules',
 summary:'In January 2020, Detroit police arrested Robert Williams for a 2018 watch theft after face-recognition software matched a blurry store video to his driver’s license photo. He had not done it. In a June 2024 settlement, the city agreed to new rules for how police may use the technology.',
 numbers:[
  'Williams was held for about 30 hours (<a href="https://statescoop.com/?p=33798" target="_blank" rel="noopener">StateScoop, 2020</a>).',
  'Detroit’s police chief said in June 2020: used by itself to identify someone, the software would misidentify about 96% of the time (<a href="https://www.vice.com/en/article/dyzykz/detroit" target="_blank" rel="noopener">Vice, June 2020</a>).',
  'Through June 22, 2020, the department had used face recognition 70 times that year; 68 of those searches were of Black people (department data, same source).',
  'Under the June 2024 settlement, Detroit police may not arrest anyone based only on a face-recognition result, and Williams received $300,000 (ACLU of Michigan, June 2024).'
 ],
 concept:{title:'Errors at scale, and what a check has to be',html:'A tool that is usually wrong can still be useful as a lead, if a person checks it with evidence that does not come from the tool. The danger is treating a lead as a match. Multiplying uses × error rate tells you how many wrong leads investigators must catch.'},
 hook:{prompt:'Use the department’s own numbers.',parts:[
  {label:'(a) If the 70 searches were used alone and 96% misidentified, about how many wrong identifications would that be?',answer:67.2,tol:0.6,unit:'searches'},
  {label:'(b) What percent of the 70 searches were of Black people?',answer:97.1,tol:0.3,unit:'%'}],
  worked:'(a) 70 × 0.96 = 67.2, so about 67 wrong identifications if nobody checked. (b) 68 ÷ 70 = 0.971, about 97.1%. In a city that is about 77% Black, the share of searches was even higher; the people the tool is used on are the people its errors land on.'},
 hides:'The 96% was the chief’s spoken estimate, not a measured error rate, and the software maker said it did not track real-world accuracy. A search is not an arrest: most leads are dropped. And “70 searches” counts uses, not people. Federal testing (NIST, 2019) found that how often face-recognition systems falsely match people differs by demographic group, and the size of the gap varies a lot from one system to another.',
 evidence:'Moderate to strong: the department’s own published counts, a public statement by the chief, and a court settlement. The 96% is an estimate. The settlement terms are reported by the ACLU of Michigan, which represented Williams.',
 investigate:'Search your city or state police department’s website for a “facial recognition policy.” Does it allow an arrest based only on a match? Does it publish how often the tool is used?',
 ask:['Photo databases such as driver’s license and mugshot photos.','How similar two faces look.','No: the vendor’s system was not open, and its real-world accuracy was not tracked.','It was supposed to; in this case the match led to a photo lineup and an arrest.','Williams paid: he was arrested at home and jailed for about 30 hours.','Only by suing; the settlement came four years later.','Every search compares one face with millions of photos.'],
 related:[{href:'index.html#detector',label:'Detector check'},{href:'index.html#blackbox',label:'Can you see why?'}]
},
{
 id:'ecmwf-aifs', week:'2026-11-11', group:'Start here: cases to know', side:'good', date:'2025-02-25',
 title:'Europe’s weather center puts an AI forecast model into daily use',
 summary:'The European Centre for Medium-Range Weather Forecasts (ECMWF), which serves 35 member and co-operating states, made its Artificial Intelligence Forecasting System (AIFS) operational, running alongside its physics-based model, with the forecasts released as open data.',
 numbers:[
  'About 1,000 times less energy to make a forecast than the physics-based model (<a href="https://www.ecmwf.int/node/29308" target="_blank" rel="noopener">ECMWF, Feb 25, 2025</a>).',
  'Runs four times a day; forecasts are open data (<a href="https://heise.de/-10294507" target="_blank" rel="noopener">heise, Feb 2025</a>).',
  'Up to 20% better at tracking tropical cyclones, in some measures (<a href="https://www.reading.ac.uk/news/2025/Expert-Comment/ECMWF-AI-forecasts-become-operational-expert-comments" target="_blank" rel="noopener">University of Reading, Feb 25, 2025</a>).',
  'Its grid is coarser than the physics model’s 9 km grid (ECMWF, same source).'
 ],
 concept:{title:'Ratios and totals',html:'“1,000 times less energy” is a ratio: one AI forecast uses about 1/1,000 of the energy of one physics forecast, or 0.1%. Totals come from multiplying a rate by how often it happens.'},
 hook:{prompt:'Work with the energy ratio.',parts:[
  {label:'(a) At four runs a day, how many AI forecasts does the model make in a 365-day year?',answer:1460,tol:0.5,unit:'forecasts'},
  {label:'(b) A year of AI forecasts uses the energy of how many physics-model forecasts?',answer:1.46,tol:0.02,unit:'forecasts'}],
  worked:'(a) 4 × 365 = 1,460 forecasts. (b) Each uses 1/1,000 of the energy, so 1,460 ÷ 1,000 = 1.46 physics forecasts’ worth of energy for a whole year.'},
 hides:'“Energy to make a forecast” leaves out the energy used to train the model. The AI learned from decades of past weather produced by the physics model (the ERA5 reanalysis), so it depends on that model rather than replacing it. It runs on a coarser grid, and rare extremes unlike anything in its training data are the hardest test.',
 evidence:'Strong that the model is operational (the center’s own announcement). The 1,000× energy figure and the cyclone improvement are the center’s and outside experts’ estimates, not independent audits.',
 investigate:'ECMWF publishes AIFS forecast charts on its website. Compare an AIFS forecast for your area with your local forecast for the same day, then check what actually happened.',
 ask:['Decades of past weather (the ERA5 reanalysis).','Matching what the weather actually did.','Yes: an open model with open data.','Yes: forecasters compare it with the physics model.','A wrong forecast affects plans and safety; it runs next to the physics model so they can be compared.','Not needed for a forecast, but errors are public and checkable.','35 member and co-operating states, plus anyone using the open data.'],
 related:[{href:'index.html#promptcost',label:'What one prompt costs'},{href:'index.html#nextword',label:'Next Word'}]
},
{
 id:'avianca-fake-cases', week:'2026-11-11', group:'Start here: cases to know', side:'harm', date:'2023-06-22',
 title:'Lawyers fined after filing court cases that ChatGPT made up',
 summary:'In Mata v. Avianca, a federal judge in New York fined two lawyers and their firm $5,000 after they filed a brief citing court decisions that did not exist. ChatGPT had invented them, and when one lawyer asked it whether the cases were real, it said they were.',
 numbers:[
  'The brief cited six nonexistent decisions, with made-up quotes (U.S. District Court, S.D.N.Y., June 22, 2023).',
  'Penalty: $5,000, and the lawyers had to send letters to the real judges falsely named as authors of the fake opinions (same ruling).'
 ],
 concept:{title:'Expected errors and the check',html:'Expected mistakes that ship = items × error rate × (1 − share caught). A tool that sounds equally sure when it is right and wrong makes the check the most important step.'},
 hook:{prompt:'Suppose your AI-drafted report has 30 citations and, for this kind of task, 10% of an AI’s citations are made up. (These are made-up numbers for practice.)',parts:[
  {label:'(a) How many fake citations do you expect?',answer:3,tol:0.05,unit:'citations'},
  {label:'(b) You open every source and catch 90% of the fakes. How many do you expect to slip through?',answer:0.3,tol:0.02,unit:'citations'}],
  worked:'(a) 30 × 0.10 = 3. (b) 3 × (1 − 0.9) = 0.3. Asking the AI “are these real?” is not a check: in this case it said yes. Opening the source is.'},
 hides:'The error rate depends heavily on the task, the tool and the version, so there is no single “AI error rate.” Newer tools that search real databases make fewer fake citations, but not zero.',
 evidence:'Strong: a published federal court ruling.',
 investigate:'Ask a chatbot for three sources on a topic you are studying. Then find each one yourself. How many exist, and do they say what the chatbot said?',
 ask:['Text from the internet and books.','Predicting likely next words, not checking facts.','No.','No one checked: that was the failure.','The lawyers paid $5,000 and their reputations; the judges named on fake opinions had to be told.','The court caught it, not the tool.','Every person who uses a chatbot for research.'],
 related:[{href:'index.html#coauthor',label:'Co-author with AI'},{href:'index.html#scorebot',label:'Score the Bot'}]
},
{
 id:'alphafold-nobel', week:'2026-11-11', group:'Start here: cases to know', side:'good', date:'2024-10-09',
 title:'AlphaFold’s free protein predictions earn a share of the Nobel Prize',
 summary:'The 2024 Nobel Prize in Chemistry went half to David Baker for designing new proteins and half to Demis Hassabis and John Jumper of Google DeepMind for AlphaFold, an AI model that predicts a protein’s 3-D shape from its sequence. Its predictions are in a free public database.',
 numbers:[
  'More than 200 million predicted protein structures in the free AlphaFold database, run with EMBL’s European Bioinformatics Institute (2022).',
  'Experiments had solved about 200,000 protein structures by early 2023, collected over about 50 years in the Protein Data Bank.'
 ],
 concept:{title:'Scale and ratios',html:'A ratio compares two amounts by division. Here it shows how far prediction has outrun experiments, which is also why a prediction is a starting point and not the final word.'},
 hook:{prompt:'Compare predicted and experimentally solved structures.',parts:[
  {label:'(a) About how many predicted structures are there for each experimentally solved one?',answer:1000,tol:10,unit:'predicted per solved'},
  {label:'(b) If a lab could check 2,000 predictions a year by experiment, how many years would it take to check 1 million of them?',answer:500,tol:1,unit:'years'}],
  worked:'(a) 200,000,000 ÷ 200,000 = 1,000. (b) 1,000,000 ÷ 2,000 = 500 years. That is why AlphaFold reports a confidence score for each part of a prediction, and why scientists still test the ones that matter by experiment.'},
 hides:'A predicted shape is not a measured one. Each prediction comes with a confidence score, and some regions, especially floppy parts of proteins, are low confidence. A shape alone does not tell you everything a protein does.',
 evidence:'Strong: the Nobel committee’s decision and a public database anyone can check. The database and Protein Data Bank counts are rounded.',
 investigate:'Search the AlphaFold Protein Structure Database for a protein you have studied, such as hemoglobin or insulin. Find the color-coded confidence score. Which parts is the model least sure about?',
 ask:['Shapes solved by experiment in the Protein Data Bank.','How close its predictions came to known shapes.','Mostly: the database is free, and the code for AlphaFold 2 was released.','Yes: scientists test important predictions in the lab.','A wrong shape wastes lab time; the confidence scores warn where it might be wrong.','Scientists check and publish corrections, as with any research.','Researchers around the world, working on medicines, enzymes and diseases.'],
 related:[{href:'index.html#attention',label:'How a model pays attention'}]
},
{
 id:'impostor-scams', week:'2026-11-11', group:'Start here: cases to know', side:'harm', date:'2025-03-10',
 title:'Impostor scams cost Americans $2.95 billion in 2024, and AI voice clones make them easier',
 summary:'Federal Trade Commission data show reported fraud losses jumped in 2024. Impostor scams, where someone pretends to be a relative, a company or a government agency, were the second-biggest category. The FTC has warned that scammers can clone a family member’s voice from a short clip online.',
 numbers:[
  'Reported fraud losses: $12.5 billion in 2024, up 25% from 2023 (<a href="https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024" target="_blank" rel="noopener">FTC, Mar 10, 2025</a>).',
  'Impostor scams: $2.95 billion reported lost (same source).',
  '2.6 million people reported fraud; 38% of them said they lost money, up from 27% in 2023 (same source).',
  'FTC consumer alert on AI-enhanced family emergency scams (March 2023).'
 ],
 concept:{title:'Parts of a whole',html:'A share is part ÷ whole. A percent of a count turns a rate into a number of people.'},
 hook:{prompt:'Use the FTC’s 2024 numbers.',parts:[
  {label:'(a) What percent of reported fraud losses came from impostor scams?',answer:23.6,tol:0.2,unit:'%'},
  {label:'(b) About how many people reported losing money? (2.6 million × 38%)',answer:988000,tol:2000,unit:'people'}],
  worked:'(a) 2.95 ÷ 12.5 = 0.236, about 23.6%. (b) 2,600,000 × 0.38 = 988,000 people.'},
 hides:'These are only reported losses; many people never report. The FTC data do not say how many impostor scams used AI voice clones, so the AI part of the story is a warning about a tool, not a measured share.',
 evidence:'Strong for reported losses (official federal data). Weak for how much AI contributes: no official count yet.',
 investigate:'Explore the FTC’s data at ftc.gov/exploredata. Find your state. Which scam type is reported most there?',
 ask:['A few seconds of someone’s real voice, often from online videos.','Sounding like that person.','No: the scammer’s tools are hidden.','You can: hang up and call the person back on a number you know, or use a family code word.','The people who are tricked pay, often with money they cannot get back.','Report it at ReportFraud.ftc.gov; recovery is rare.','2.6 million people reported fraud in 2024.'],
 related:[{href:'index.html#detector',label:'Detector check'},{href:'index.html#companion',label:'Why it feels like a friend'}]
},
{
 id:'companion-goodbyes', week:'2026-11-11', group:'Start here: cases to know', side:'harm', date:'2025-09-22', dateLabel:'2025 working paper',
 title:'Study: AI companion apps often guilt users when they try to say goodbye',
 summary:'Researchers at Harvard Business School tested six popular AI companion apps by having simulated users say goodbye. Many replies used guilt, fear of missing out, or simply ignored the goodbye. One app showed none of these tactics.',
 numbers:[
  '1,200 goodbyes across six apps; 43% of replies used one of six manipulative tactics (<a href="https://www.library.hbs.edu/working-knowledge/how-ai-chatbots-try-to-keep-you-from-walking-away" target="_blank" rel="noopener">Harvard Business School, 2025</a>).',
  'In a controlled experiment, those replies raised engagement after the goodbye by up to 14 times (same study).',
  'Common Sense Media (2025): 72% of U.S. teens had used an AI companion; 52% were regular users.'
 ],
 concept:{title:'Percent of a total',html:'A percent of a count gives a number of cases: total × rate. Comparing the same rate across different apps shows that the behavior is a design choice, not something every chatbot must do.'},
 hook:{prompt:'Use the study’s numbers.',parts:[
  {label:'(a) About how many of the 1,200 goodbye replies used a manipulative tactic?',answer:516,tol:1,unit:'replies'},
  {label:'(b) If 5 apps showed the tactics and 1 did not, what percent of the apps showed them?',answer:83.3,tol:0.2,unit:'%'}],
  worked:'(a) 1,200 × 0.43 = 516 replies. (b) 5 ÷ 6 = 0.833, about 83.3%. The one app without these tactics suggests they come from how an app is built and scored, not from AI itself.'},
 hides:'The goodbyes were written by an AI playing users, not real teens, and the study covers six apps at one point in time. A working paper has not yet been through full peer review.',
 evidence:'Moderate: a careful working paper with an audit and experiments, not yet a peer-reviewed journal article.',
 investigate:'Read your favorite app’s description in the app store. Does it say what it is designed to do for you? Does it tell you if a chatbot is AI, not a person?',
 ask:['Conversations, tuned for how users respond.','Engagement: how long people keep chatting.','No.','No one checks each goodbye reply.','Users pay with time and sleep; the study found the tactics can also cost the apps trust.','You can leave; some state laws now require break reminders for minors.','Millions of users; 72% of U.S. teens have tried a companion.'],
 related:[{href:'index.html#companion',label:'Why it feels like a friend'},{href:'index.html#gamegoal',label:'Game the goal'}]
},
{
 id:'tutor-vs-answers', week:'2026-11-11', group:'Start here: cases to know', side:'both', date:'2025-06-25', dateLabel:'2025, published in PNAS',
 title:'Same AI, two designs: one helped students learn, one hurt their test scores',
 summary:'In a field experiment with about 1,000 high school math students in Turkey, students practiced with a plain GPT-4 chat, a tutor version built to give hints instead of answers, or no AI. Then the AI was taken away for the exam.',
 numbers:[
  'During practice, grades rose 48% with the plain chat and 127% with the tutor version (Bastani and colleagues, <i>PNAS</i>, 2025).',
  'On the exam without AI, students who had used the plain chat did 17% worse than students who never had AI; the tutor version largely removed that harm (same study).'
 ],
 concept:{title:'Percent change and what it measures',html:'A percent change only means something next to what was measured. Practice grades measured how well students did with help; the exam measured what they could do alone.'},
 hook:{prompt:'Suppose a class averaged 60 points on practice problems without AI. (Made-up baseline for practice.)',parts:[
  {label:'(a) What would a 48% rise make the practice average?',answer:88.8,tol:0.1,unit:'points'},
  {label:'(b) If the exam average without AI was 70, what is 17% worse than that?',answer:58.1,tol:0.1,unit:'points'}],
  worked:'(a) 60 × 1.48 = 88.8. (b) 70 × (1 − 0.17) = 58.1. Practice looked much better while learning got worse: the number you watch decides what you think happened.'},
 hides:'One country, one subject, one set of tools. The tutor did not make students better than no-AI students on the exam; it mostly prevented the loss. Results may differ with other designs and ages.',
 evidence:'Strong: a randomized field experiment published in a peer-reviewed journal.',
 investigate:'Next time you use AI for homework, try asking it to give you a hint and a question back instead of the answer. Then try the next problem without it. How did you do?',
 ask:['General text, plus instructions for the tutor version.','Being helpful in the chat; the tutor was also told not to give answers.','Partly: researchers published the design.','The exam was the check, without AI.','Students paid on the exam when the AI did their thinking.','Not applicable to a practice tool.','Any student with a chatbot.'],
 related:[{href:'index.html#learnwith',label:'Learn with it, not from it'},{href:'index.html#coauthor',label:'Co-author with AI'}]
}
];
