// UniPath — university database (30 institutions)
// Each entry: documents required, target scores, and detailed admissions advice.

const UNIVERSITIES = [
  {
    id:"harvard", name:"Harvard University", country:"United States", city:"Cambridge, MA",
    ranking:1, acceptance:"3.4%", tuition:"$57,261 / year", founded:1636,
    image:"img/uni/harvard.jpg",
    description:"An Ivy League research university widely regarded as one of the most prestigious institutions in the world, with strength across nearly every discipline.",
    documents:["Common App or Coalition Application","Harvard supplement essays","Official high-school transcript","Two teacher recommendation letters","Counselor recommendation + School Report","SAT or ACT scores (test-optional through 2026)","TOEFL/IELTS for non-native English speakers","Application fee ($85) or fee waiver","Mid-Year School Report (after Q1 grades)","Optional: arts/research supplement"],
    scores:{"SAT (mid-50%)":"1500–1580","ACT (mid-50%)":"34–36","GPA (avg)":"4.18 (weighted)","TOEFL iBT":"100+ recommended","IELTS":"7.0+ recommended","IB Diploma":"40–45 (HL 6/7s)","A-Levels":"A*A*A — A*AA"},
    achievements:[
      "Aim for top 1–2% of your school class — Harvard reads grades in context of your school's profile, so push every available advanced course (AP/IB HL/A-Level).",
      "Show a 'spike': go very deep in 1–2 areas (research publication, national-level competition, founding a real organization with measurable impact) rather than 10 shallow clubs.",
      "Win at the highest level you can reach: national/international Olympiads, Intel/Regeneron ISEF, national debate, published research, music competitions, sports at state/national level.",
      "Personal Essay (650w): tell ONE specific story that reveals character — avoid generic 'leadership' essays. Show vulnerability, growth, and what you'll bring to a dorm conversation at 2 AM.",
      "Cultivate two teachers (junior year) who know your thinking — give them a 'brag sheet' with stories and goals so their letters are vivid, not generic.",
      "Demonstrated impact > titles. 'Built a tutoring program reaching 200 refugee students' beats 'Vice-President of 4 clubs'.",
      "Apply Restrictive Early Action (Nov 1) if Harvard is your clear first choice — acceptance roughly doubles vs. Regular Decision."
    ]
  },
  {
    id:"mit", name:"Massachusetts Institute of Technology", country:"United States", city:"Cambridge, MA",
    ranking:2, acceptance:"4.5%", tuition:"$60,156 / year", founded:1861,
    image:"img/uni/mit.jpg",
    description:"World-leading institute for science, technology, engineering and mathematics, with a culture of innovation, hands-on building, and rigorous research.",
    documents:["MIT-specific application (not Common App)","Five short-answer essays (200–250 words)","Official transcript","Two teacher evaluations (1 STEM, 1 humanities)","Secondary School Report + Counselor letter","SAT or ACT (required from 2024)","English proficiency test for international (TOEFL 100 / IELTS 7 / Duolingo 120)","Optional: maker portfolio, research portfolio, music supplement"],
    scores:{"SAT (mid-50%)":"1520–1580","ACT (mid-50%)":"34–36","TOEFL iBT":"100 minimum","IELTS":"7.0 minimum","IB HL Math/Science":"6–7","GPA (avg)":"3.95+","A-Levels":"A*A*A* in maths + science"},
    achievements:[
      "Take the hardest math/science available: Calculus BC (or HL Math AA), Physics C, and ideally one university-level course (linear algebra, MVC, organic chem).",
      "Olympiads matter a LOT here: USAMO/IMO, USAPhO/IPhO, USACO Platinum/Gold, IOI, IChO finalists are heavily favored. Train year-round.",
      "Build something real and document it: an open-source repo, a robot, a circuit, a bio-experiment, an app with users. MIT loves 'tinkerers'.",
      "Submit the Maker Portfolio: photos, sketches, code, schematics, and a 1–2 min video walkthrough of your most original project.",
      "The 5 short essays are read holistically — don't repeat the resume. Each one should reveal a different facet (curiosity, collaboration, failure, joy).",
      "Pick a STEM teacher who taught a project-based course; their letter should describe how you THINK, not just your grade.",
      "Apply Early Action (Nov 1) — non-binding, slight admit-rate boost, and you hear back by mid-December."
    ]
  },
  {
    id:"stanford", name:"Stanford University", country:"United States", city:"Stanford, CA",
    ranking:3, acceptance:"3.9%", tuition:"$62,484 / year", founded:1885,
    image:"img/uni/stanford.jpg",
    description:"Premier research university in Silicon Valley, famous for entrepreneurship, computer science, interdisciplinary programs and a vibrant campus culture.",
    documents:["Common App or Coalition Application","Stanford supplemental essays (3 short, ~250w each)","Official transcript + School Report","Two teacher recommendations + counselor letter","SAT or ACT (test-optional through 2026)","English proficiency for international applicants","Application fee $90 or waiver","Optional arts portfolio (Slideroom)"],
    scores:{"SAT (mid-50%)":"1500–1570","ACT (mid-50%)":"33–35","GPA (avg)":"3.96 unweighted","TOEFL iBT":"100+","IELTS":"7.0+","IB Diploma":"40+","A-Levels":"A*A*A — A*A*A*"},
    achievements:[
      "Stanford reads for 'intellectual vitality' — your essays must show how you THINK and what you LOVE, not just achievements.",
      "The 'What matters most to you, and why?' essay is critical: be specific, sensory, and unguarded. Generic 'family values' answers fail.",
      "Demonstrate entrepreneurial drive: launch something (app, nonprofit, business, research lab) with measurable users/customers/revenue.",
      "Show collaboration: Stanford explicitly values builders who share credit. Lead a team that delivered something the world can see.",
      "STEM applicants benefit from showcasing ML/AI projects with code on GitHub; humanities applicants from published writing or original research.",
      "Restrictive Early Action (Nov 1) gives a slight edge if Stanford is the clear top choice.",
      "Interview (alumni-conducted) is offered to many — prepare 2–3 stories you can tell with passion, and 3 specific questions about Stanford."
    ]
  },
  {
    id:"oxford", name:"University of Oxford", country:"United Kingdom", city:"Oxford",
    ranking:4, acceptance:"17.5%", tuition:"£28,950–£44,240 / year (intl.)", founded:1096,
    image:"img/uni/oxford.jpg",
    description:"The oldest university in the English-speaking world, using a unique tutorial system and college structure across 39 colleges.",
    documents:["UCAS application (deadline 15 October)","Personal statement (4,000 chars / 47 lines)","UCAS reference (one teacher)","Predicted A-Level / IB grades","Subject-specific admissions test (e.g. MAT, PAT, TSA, BMAT, LNAT, ELAT)","Written work for some humanities courses","Interview (Dec) for shortlisted candidates","English proficiency: IELTS 7.5 (7.0 each) or equivalent"],
    scores:{"A-Levels":"A*AA — A*A*A (course-dependent)","IB":"38–40 with 6,6,6 at HL","SAT":"1470+ with subject context","ACT":"32+","IELTS":"7.5 (min 7.0)","TOEFL":"110 (min 22 each)"},
    achievements:[
      "Oxford is SUBJECT-focused, not 'well-rounded'. 80% of your personal statement must be academic engagement with the subject — books read, problems solved, papers analysed.",
      "Crush the admissions test (MAT for maths/CS, PAT for physics, TSA for PPE/economics, LNAT for law, BMAT for medicine). Past papers are public — do every single one.",
      "The interview is a mini-tutorial: tutors give a hard problem and watch how you reason aloud. Practise thinking out loud, accepting hints, and revising your answer.",
      "Read 2–3 university-level books beyond the syllabus and reference them with original opinions, not summaries.",
      "Pick a college thoughtfully (or 'open application') — tutorial chemistry matters; admit rates vary across colleges.",
      "Flawless predicted grades: A*A*A for most science courses; humanities accept A*AA but with strong context.",
      "Submit by 6pm UK time on 15 October — there are NO extensions."
    ]
  },
  {
    id:"cambridge", name:"University of Cambridge", country:"United Kingdom", city:"Cambridge",
    ranking:5, acceptance:"21%", tuition:"£25,734–£67,194 / year (intl.)", founded:1209,
    image:"img/uni/cambridge.jpg",
    description:"World-renowned collegiate research university with 31 colleges, a supervisor system, and unmatched depth in mathematics, sciences and humanities.",
    documents:["UCAS application by 15 October","My Cambridge Application (post-UCAS questionnaire)","Personal statement","Teacher reference + predicted grades","Admissions assessment (e.g. ESAT, TMUA, STEP for Maths)","Written work submission for arts/humanities","Interview in December","IELTS 7.5 (min 7.0) or TOEFL 110"],
    scores:{"A-Levels":"A*A*A — A*A*A*","IB":"40–42 with 776 at HL","STEP":"1,1 for Maths","SAT":"1500+ + APs (5s)","IELTS":"7.5 (min 7.0)","TOEFL iBT":"110"},
    achievements:[
      "Demonstrate 'super-curricular' engagement: independent reading, MOOCs (e.g. Cambridge's NRICH for maths), summer schools, EPQ on a relevant topic.",
      "STEP papers (for Maths) are make-or-break — start in Year 12, do at least 4 hours/week of past STEP problems by Year 13.",
      "Personal statement: 75% subject-specific, 25% transferable skills. Cambridge tutors hate generic 'I have always been passionate' openings.",
      "Interviews test reasoning under pressure: be ready to derive things from first principles and to say 'I don't know, but here's how I'd approach it'.",
      "Choose between specific college vs. open application — open is fine and may be 'pooled' to a college with availability.",
      "Predicted grades must align: A*A*A is the standard offer for most sciences; some courses now use A*A*A* + STEP.",
      "Submit the SAQ (Supplementary Application Questionnaire) within a week of UCAS — many forget and self-disqualify."
    ]
  },
  {
    id:"imperial", name:"Imperial College London", country:"United Kingdom", city:"London",
    ranking:6, acceptance:"14.3%", tuition:"£37,900–£59,400 / year (intl.)", founded:1907,
    image:"img/uni/imperial.jpg",
    description:"Specialist STEM and medicine university, consistently ranked among the world's top for engineering, computing and life sciences.",
    documents:["UCAS application (15 January, 15 October for medicine)","Personal statement focused on STEM","Teacher reference + predicted grades","Admissions test for some courses (MAT, PAT, BMAT/UCAT, ESAT)","Interview for medicine, computing, design engineering","IELTS 6.5–7.0 or TOEFL 92–100"],
    scores:{"A-Levels":"A*AA — A*A*A","IB":"38–42 (6,6,6 — 7,7,6 HL)","SAT":"1470+ with APs","TOEFL":"92–100","IELTS":"6.5–7.0","Maths required":"A* / HL 7"},
    achievements:[
      "Imperial is unapologetically academic: PS should be ~90% subject content, with technical depth (specific theorems, lab techniques, papers).",
      "Strong maths is non-negotiable for almost every course — A* / HL Math AA 7 / equivalent.",
      "Showcase coding for CS/EE applicants: GitHub portfolio, hackathon wins, contributions to open source.",
      "Medicine applicants: UCAT 2700+, BMAT 5/5/5/A+, 70+ hours clinical work experience, reflective writing on ethics.",
      "Engineering Design students should submit a project portfolio (sketches, prototypes, CAD).",
      "Interviews (where required) are technical: expect maths/physics problems on a whiteboard.",
      "Imperial values measurable impact: research placements, Olympiad results, Royal Society Crest awards."
    ]
  },
  {
    id:"ethz", name:"ETH Zürich", country:"Switzerland", city:"Zürich",
    ranking:7, acceptance:"27%", tuition:"CHF 1,460 / year", founded:1855,
    image:"img/uni/ethz.jpg",
    description:"Swiss federal institute of technology, alma mater of Einstein and 21 Nobel laureates, world-class in engineering, science and architecture.",
    documents:["Online application + CHF 150 fee","Recognized secondary school diploma (IB 38+, A-Levels AAA, equivalent)","Proof of German proficiency for Bachelor's (C1) — most BSc taught in German","Or English C1 for English-taught Master's","Transcripts and final exam certificates","CV + motivation letter (Master's only)","Two recommendation letters (Master's)"],
    scores:{"IB Diploma":"38+ with HL 6,6,6","A-Levels":"AAA in 3 academic subjects","SAT":"1380+ with APs","German C1":"required for BSc","English (Master's)":"TOEFL 100 / IELTS 7","Maths/Sciences":"top grades expected"},
    achievements:[
      "Most Bachelor programmes are taught in German — invest in Goethe-Zertifikat C1 well before applying.",
      "ETH does NOT use holistic admissions: you must meet the academic equivalency table exactly. Check the country-specific list on the ETH website.",
      "The first-year exams ('Basisprüfung') are notoriously tough — about 50% of students retake; demonstrating strong self-study habits matters.",
      "Master's applicants: a quantitative undergrad transcript (≥80th percentile) and 1–2 research projects strongly help.",
      "Tuition is just CHF 730/semester — but cost of living in Zürich is high (~CHF 22,000/year). Plan finances early.",
      "There is no interview, no personal statement at BSc level — your transcript is the application.",
      "If you don't meet equivalency exactly, take the ETH entrance exam (Reduzierte Aufnahmeprüfung) in summer."
    ]
  },
  {
    id:"nus", name:"National University of Singapore", country:"Singapore", city:"Singapore",
    ranking:8, acceptance:"5%", tuition:"S$30,200–S$76,500 / year", founded:1905,
    image:"img/uni/nus.jpg",
    description:"Asia's leading global university with strengths in engineering, business, computing, life sciences and the arts.",
    documents:["Online application via NUS portal","High-school transcripts (final 2–3 years)","Standardized test scores (SAT/ACT for IB/A-Level applicants)","Predicted/final exam results","English proficiency (IELTS/TOEFL/MUET)","Personal statement (300 words)","Optional: portfolio, awards","Recommendation letter (selected courses)"],
    scores:{"A-Levels":"AAA — A*A*A","IB":"38–42 (HL 6,6,6+)","SAT":"1450–1550","ACT":"32–35","TOEFL":"93+","IELTS":"6.5+","GPA":"top 5–10% of class"},
    achievements:[
      "NUS is highly competitive for international applicants — aim for the top decile of your cohort with consistent grades.",
      "For Computing/Engineering, submit Olympiad results, hackathon wins, or research; the discretionary admissions track values these heavily.",
      "Business School (NUS Biz) values leadership and entrepreneurial activity — interviews are common for shortlisted candidates.",
      "Medicine and Dentistry require additional tests (BMAT/MMI interview) and Singapore citizenship is preferred.",
      "Apply early in the application window (October–March depending on qualification) to have priority for scholarships.",
      "ASEAN/Tuition Grant: most international students receive a partial subsidy in exchange for working in Singapore for 3 years post-graduation.",
      "Personal statement is short — pack it with specifics: one project, one impact, one reason for NUS specifically."
    ]
  },
  {
    id:"ucl", name:"University College London", country:"United Kingdom", city:"London",
    ranking:9, acceptance:"63%", tuition:"£28,100–£40,500 / year (intl.)", founded:1826,
    image:"img/uni/ucl.jpg",
    description:"London's leading multidisciplinary university, ranked among the world's best for arts, humanities, sciences, engineering and medicine.",
    documents:["UCAS application (15 January)","Personal statement (4,000 chars)","Teacher reference + predicted grades","English proficiency (IELTS 6.5–7.5 by course)","Subject-specific tests/portfolios for select courses","Interview for medicine, fine art, architecture"],
    scores:{"A-Levels":"ABB — A*A*A","IB":"34–40 (HL 5,5,5 — 6,6,6)","SAT":"1300+ with APs","ACT":"29+","IELTS":"6.5–7.5","TOEFL":"92–109"},
    achievements:[
      "Personal statement should be ~80% academic — UCL admits by department, and tutors look for genuine subject curiosity.",
      "Explore UCL-specific resources: the museums (Petrie, Grant), open lectures, MOOCs taught by UCL faculty — and reference them.",
      "For competitive courses (Economics, CS, Medicine, Architecture) push predicted grades to A*A*A and have a subject-specific spike.",
      "Architecture applicants must present a strong portfolio (sketches, models, photography, ideation) — quality > quantity.",
      "Medicine applicants need 70+ hours clinical work experience, UCAT 2700+, and reflective ethical writing.",
      "Use the Extended Project Qualification (EPQ) if available — UCL likes evidence of independent research.",
      "Apply by 15 January (15 October for Medicine); UCL responds late winter/early spring."
    ]
  },
  {
    id:"uchicago", name:"University of Chicago", country:"United States", city:"Chicago, IL",
    ranking:10, acceptance:"5.4%", tuition:"$64,260 / year", founded:1890,
    image:"img/uni/uchicago.jpg",
    description:"Renowned for its rigorous Core Curriculum, intellectual culture, and Nobel-winning faculty in economics, physics and humanities.",
    documents:["Common App, Coalition or UChicago app","UChicago supplement (the famous quirky essay + 'Why UChicago')","Official transcript + School Report","Two teacher recommendations","SAT, ACT, IB, A-Level scores OR test-optional","English proficiency for international","Optional video introduction","Application fee or waiver"],
    scores:{"SAT (mid-50%)":"1510–1580","ACT (mid-50%)":"34–35","GPA (avg)":"4.0+ unweighted","IB":"40–45","TOEFL":"104+","IELTS":"7.0+","A-Levels":"A*A*A"},
    achievements:[
      "The 'Uncommon Essay' is famous — choose the prompt that excites you most and answer it with originality, wit, and intellectual play.",
      "Show 'life of the mind': cite books read for pleasure, problems you've puzzled over, ideas you've changed your mind on.",
      "UChicago values intellectual depth over breadth — a student running a philosophy reading group will outshine 12 club memberships.",
      "Take the most rigorous coursework available, especially in your area of interest. Consider DDPs, Coursera, Brilliant courses.",
      "'Why UChicago' essay should reference specific Core classes, professors' work, traditions (Scav Hunt, Doc Films, House system).",
      "Early Decision I or II massively boosts admit rate (~13% vs ~3% RD) — apply ED if it's a top choice.",
      "Optional video introduction: a 2-min video showing personality, not polish — helps when essays don't fully capture you."
    ]
  },
  {
    id:"princeton", name:"Princeton University", country:"United States", city:"Princeton, NJ",
    ranking:11, acceptance:"4.5%", tuition:"$59,710 / year", founded:1746,
    image:"img/uni/princeton.jpg",
    description:"Ivy League research university with renowned undergraduate focus, generous financial aid, and senior thesis tradition.",
    documents:["Common App or Coalition or QuestBridge","Princeton Supplement (multiple essays)","Graded written paper (English/history)","Two teacher recommendations","Counselor letter + School Report","SAT or ACT","TOEFL/IELTS for international","Optional arts supplement"],
    scores:{"SAT (mid-50%)":"1500–1580","ACT (mid-50%)":"34–35","GPA (avg)":"3.94","TOEFL iBT":"108","IELTS":"7.5","IB":"40+ HL 7s","A-Levels":"A*A*A*"},
    achievements:[
      "Submit a STRONG graded paper — this is unique to Princeton; pick a piece (3–6 pages) with substantive teacher comments.",
      "Princeton requires undergraduates to write a senior thesis; demonstrate independent research now (science fair, EPQ, IB EE, published article).",
      "Engineering applicants need stronger STEM scores (Calculus by junior year, Physics with Calc, ideally one Olympiad).",
      "The personal essay should reflect specific service or community contribution — Princeton's motto is 'in the nation's service'.",
      "Diverse extracurriculars are fine, but committed depth in one or two — and visible impact — wins.",
      "Single-Choice Early Action (REA) on Nov 1 — non-binding but you can't apply ED elsewhere.",
      "Apply for need-based aid early: Princeton's aid is exceptional, including for international students."
    ]
  },
  {
    id:"yale", name:"Yale University", country:"United States", city:"New Haven, CT",
    ranking:12, acceptance:"4.6%", tuition:"$62,250 / year", founded:1701,
    image:"img/uni/yale.jpg",
    description:"Ivy League university with a strong residential college system, world-class arts, humanities, law and management programs.",
    documents:["Common App, Coalition or QuestBridge","Yale-specific short answers + 2 essays","Official transcript + Mid-Year Report","Two teacher recommendations + counselor letter","SAT or ACT (test-flexible: also accepts AP/IB)","English proficiency for non-native speakers","Optional arts/research supplements"],
    scores:{"SAT (mid-50%)":"1500–1580","ACT (mid-50%)":"33–35","GPA (avg)":"4.14 (weighted)","TOEFL":"100+","IELTS":"7.0+","IB":"40+","A-Levels":"A*A*A — A*A*A*"},
    achievements:[
      "Yale's short-answer questions reveal personality — use them to show humor, taste, voice. Don't waste them on resume bullet points.",
      "The 'Why Yale' essay (125 words) must be hyper-specific: cite a residential college, professor, course, tradition.",
      "Yale loves intellectually curious 'characters' — show one quirky obsession in detail (a niche blog, a reading list, a self-built artifact).",
      "Consistent arts, drama, music, or writing involvement is rewarded; submit the Slideroom arts supplement when relevant.",
      "Two teacher recommendations should come from junior-year academic teachers from different disciplines (one quantitative, one verbal ideal).",
      "Single-Choice Early Action (Nov 1) lifts admit rate ~10% vs ~4% RD.",
      "Yale meets 100% of demonstrated need — apply for aid; it does not affect admission decisions."
    ]
  },
  {
    id:"caltech", name:"California Institute of Technology", country:"United States", city:"Pasadena, CA",
    ranking:13, acceptance:"3.9%", tuition:"$60,816 / year", founded:1891,
    image:"img/uni/caltech.jpg",
    description:"Tiny, hyper-selective STEM powerhouse with one of the highest faculty-Nobel ratios in the world and a tight-knit honor-code culture.",
    documents:["QuestBridge or Coalition application","Caltech-specific essays (5+ short)","Two STEM teacher recommendations + counselor","Calculus + Calc-based Physics required","SAT or ACT (currently test-blind through 2025; check current policy)","TOEFL/IELTS for international","Optional research/maker portfolio"],
    scores:{"SAT (mid-50%)":"1530–1580","ACT (mid-50%)":"35–36","Math required":"BC Calc / IB HL Math AA 7 / FM A*","Physics required":"AP Phys C / IB HL 7 / A-Level A*","TOEFL":"100+","IELTS":"7.0+"},
    achievements:[
      "Caltech is the most STEM-extreme of the elite US schools — show abstract problem-solving (Putnam, USAMO/IMO, Physics Olympiad) at the highest level.",
      "Original research with a faculty mentor or Regeneron/ISEF placement weighs heavily.",
      "The 'creative' essays let you show personality outside STEM — Caltech wants quirky humans, not robots. Be specific about a passion (cooking, juggling, fanfic).",
      "Demonstrate fluency with calculus by 11th grade and ideally beyond; lacking calc-based physics is a near-fatal gap.",
      "Letters from STEM research mentors (not just teachers) carry significant weight.",
      "House system is core to Caltech life — your 'Why Caltech' should reference specific houses, traditions, and the honor code.",
      "Restrictive Early Action (Nov 1) is available; the boost is real but standards remain extreme."
    ]
  },
  {
    id:"tsinghua", name:"Tsinghua University", country:"China", city:"Beijing",
    ranking:14, acceptance:"2%", tuition:"¥30,000–¥40,000 / year (intl.)", founded:1911,
    image:"img/uni/tsinghua.jpg",
    description:"China's top engineering and science university with strong programs in business and humanities, and major government investment in research.",
    documents:["Online application via Tsinghua intl. portal","High-school transcripts + diploma","Standardized scores (SAT/ACT, A-Level, IB or Gaokao)","HSK 5/6 for Chinese-taught programs","English proficiency (TOEFL/IELTS) for English-taught","Personal statement (1,000 words)","Two academic recommendation letters","Passport + financial documents"],
    scores:{"SAT":"1450+ recommended","ACT":"32+","A-Levels":"A*AA","IB":"38+ (HL 6,6,6)","HSK":"5+ (Chinese-taught)","TOEFL":"100","IELTS":"7.0"},
    achievements:[
      "International students apply through a separate track — competition is global but admit standards are explicit.",
      "Strong math and physics scores are non-negotiable for engineering majors; bring Olympiad medals if possible.",
      "Yenching/Schwarzman scholars: if you intend graduate work, Tsinghua's master's programs (Schwarzman College) are world-renowned.",
      "Personal statement should explain WHY China specifically — language plans, cultural interest, research alignment.",
      "Document interviews are conducted via video; prepare answers in clear English (or Mandarin) about your program choice.",
      "Government scholarships (CSC, Beijing Municipal) cover tuition and stipend — apply by mid-February.",
      "Visa & residence permit logistics take 2–3 months — start documents the moment of admission."
    ]
  },
  {
    id:"edinburgh", name:"University of Edinburgh", country:"United Kingdom", city:"Edinburgh",
    ranking:15, acceptance:"40%", tuition:"£26,500–£36,400 / year (intl.)", founded:1583,
    image:"img/uni/edinburgh.jpg",
    description:"Scotland's leading research university with strong AI, informatics, medicine, philosophy and literature programs.",
    documents:["UCAS application (15 January)","Personal statement focused on subject","Teacher reference + predicted grades","English proficiency (IELTS 6.5+ overall)","Portfolio for art/design courses","Interview for medicine and veterinary"],
    scores:{"A-Levels":"AAA — A*AA","IB":"34–43 (HL 6,5,5 — 7,6,6)","Scottish Highers":"AAAAB — AAAAA","SAT":"1290+ + APs","IELTS":"6.5 (5.5 minimum each)","TOEFL":"92"},
    achievements:[
      "Personal statement: 80% subject-specific. International students should explain choice of UK / Scotland.",
      "Edinburgh accepts a wide range of qualifications — check the international equivalency table carefully.",
      "Informatics/AI is among Europe's strongest — programming projects, hackathon results and Kaggle ranks help.",
      "Medicine: UCAT 2700+, ~70 hours of clinical work, ethical reflection in PS.",
      "Art college applicants require a portfolio (digital + interview) — focus on process and concept, not finished works only.",
      "Late-application strategy: many courses fill by January, but selected programmes still accept after.",
      "Scholarships: Edinburgh Global, GREAT, and Commonwealth — apply 1–2 months after offer."
    ]
  },
  {
    id:"toronto", name:"University of Toronto", country:"Canada", city:"Toronto",
    ranking:16, acceptance:"43%", tuition:"CA$60,510–CA$72,500 / year (intl.)", founded:1827,
    image:"img/uni/toronto.jpg",
    description:"Canada's top university, known for medicine (insulin discovered here), AI/CS, engineering and a vibrant downtown campus.",
    documents:["OUAC 105 application","High-school transcript","English proficiency: IELTS 6.5 / TOEFL 100 / Duolingo 120","Supplementary application (program-specific) — Engineering, Rotman, Architecture","Personal Profile / video for Engineering","Recommendation letters for some programs","Application fee CA$180"],
    scores:{"IB":"30–40 (HL 5,5,5+)","A-Levels":"AAB — A*AA","SAT":"1330+ + 5s on APs","ACT":"29+","IELTS":"6.5 (6.0 each)","TOEFL":"100 (22 writing)","GPA":"top 10–15% of class"},
    achievements:[
      "Toronto admits by program — Engineering, Rotman Commerce, Computer Science, Life Sci all have separate quotas and supplementary apps.",
      "The Engineering Profile (essays + 90-second video) is critical: practise concise storytelling about leadership and team impact.",
      "Computer Science (Stream) is harder than the overall acceptance rate — top 5% of class, contest results, GitHub portfolio recommended.",
      "Rotman Commerce wants leadership + business activity (DECA, JA, founded venture) and strong math (Calc + Advanced Functions A+).",
      "Apply by January 12 (some programs Nov), with supplementary apps by early February.",
      "Scholarships: National Scholarship + Lester B. Pearson (full-ride, intl.) — nominate by school by mid-November.",
      "Ontario residency is not required, but international students should plan for ~CA$30k/year living costs in Toronto."
    ]
  },
  {
    id:"anu", name:"Australian National University", country:"Australia", city:"Canberra",
    ranking:17, acceptance:"35%", tuition:"AU$48,000–AU$57,000 / year", founded:1946,
    image:"img/uni/anu.jpg",
    description:"Australia's national research university, with strengths in policy, Asia-Pacific studies, physics, astronomy and political science.",
    documents:["Direct online application","Academic transcripts","English proficiency (IELTS 6.5 / TOEFL 80 / PTE 64)","Personal statement (some programs)","Portfolio for Visual Arts","Reference (graduate programs)","Application fee AU$100"],
    scores:{"A-Levels":"BBB — AAA","IB":"28–37","ATAR":"80–98","SAT":"1240+","ACT":"26+","IELTS":"6.5 (6.0 each)","TOEFL":"80"},
    achievements:[
      "ANU offers automatic 'guaranteed entry' if you meet the published ATAR/IB threshold and any prerequisite — this removes admissions uncertainty.",
      "The Tuckwell Scholarship (full-ride, AU$25k/year) requires a separate, holistic application — the most competitive in Australia.",
      "International students: apply 6–9 months early to allow for visa processing.",
      "Policy / international relations students benefit from internships at embassies in Canberra (the political capital).",
      "Astronomy/Physics has access to Mt Stromlo and Siding Spring — cite these in your application.",
      "Indigenous Australian students have dedicated entry pathways and scholarships.",
      "Prerequisite check: many science programs require senior-secondary maths and a science."
    ]
  },
  {
    id:"tum", name:"Technical University of Munich", country:"Germany", city:"Munich",
    ranking:18, acceptance:"8%", tuition:"€2,000–€6,000 / semester (intl. UG from 2024)", founded:1868,
    image:"img/uni/tum.jpg",
    description:"Germany's top technical university, with strong engineering, computer science, life sciences and a rigorous Bavarian academic culture.",
    documents:["TUMonline application","Recognized HZB (univ. entrance qualification — IB 24+, A-Levels)","APS certificate (for Chinese, Indian, Vietnamese applicants)","German B2/C1 (TestDaF/DSH) for German-taught programs","English C1 for English-taught Master's","Motivation letter + CV","Aptitude assessment ('Eignungsverfahren') for many programs"],
    scores:{"IB":"30+ (HL 5,5,5+)","A-Levels":"BBB+","Abitur":"2.0 (German scale) or better","German":"TestDaF 4×4 or DSH-2","English (Master's)":"TOEFL 88 / IELTS 6.5","Maths":"strong required"},
    achievements:[
      "TUM uses the 'Eignungsverfahren' — a structured aptitude test (sometimes interview) on top of grades. Practise their sample tasks.",
      "Most Bachelor programs are German-taught — invest 12+ months in TestDaF prep (target 4×4 or 4×5).",
      "Tuition for international undergrads is now ~€6k/semester (since 2024) — apply for DAAD / Deutschlandstipendium scholarships.",
      "APS certificate (Akademische Prüfstelle) is mandatory and slow for some countries — start 6 months ahead.",
      "TUM rewards research engagement: REU programs, journal clubs, technical competitions (FRC, RoboCup) help.",
      "Munich is expensive (€1,200–€1,500/month) — secure housing (Studentenwerk) the moment of admission.",
      "For Master's, pick a 'TUM specialization' that matches your bachelor's quantitative profile precisely."
    ]
  },
  {
    id:"tokyo", name:"University of Tokyo", country:"Japan", city:"Tokyo",
    ranking:19, acceptance:"34%", tuition:"¥535,800 / year", founded:1877,
    image:"img/uni/tokyo.jpg",
    description:"Japan's premier national university with elite programs across the sciences, engineering, law and humanities, and 11 Nobel laureates.",
    documents:["Application via UTokyo PEAK or general entrance exam","High-school transcripts (last 3 years)","SAT/ACT/IB/A-Levels","English proficiency (TOEFL 100 / IELTS 7) for PEAK","Japanese (JLPT N1/N2) for Japanese-taught programs","Personal statement + study plan","Two recommendation letters"],
    scores:{"SAT":"1400+","ACT":"31+","IB":"38+ (HL 6,6,6)","A-Levels":"AAA","TOEFL":"100","IELTS":"7.0","JLPT":"N2 minimum (Japanese-taught)"},
    achievements:[
      "PEAK (Programs in English at Komaba) and GSC (Global Science Course) are the main English-taught entry tracks — admit rates ~10–15%.",
      "For Japanese-taught programs, you must pass the EJU (Examination for Japanese University Admission for International Students) — start prep 18 months out.",
      "Research interests should align with a specific UTokyo lab/professor — name them in your study plan.",
      "JASSO and MEXT scholarships are major: apply through your country's Japanese embassy 9–10 months ahead.",
      "Strong math and science background expected, especially for Engineering and Science Faculties.",
      "Interview (often via Zoom) covers your study plan, motivation for Japan, and basic subject knowledge.",
      "Application timing differs: PEAK opens in December; general entrance exams are in February."
    ]
  },
  {
    id:"epfl", name:"École Polytechnique Fédérale de Lausanne", country:"Switzerland", city:"Lausanne",
    ranking:20, acceptance:"30%", tuition:"CHF 1,560 / year", founded:1853,
    image:"img/uni/epfl.jpg",
    description:"Top Swiss federal institute for engineering, computer science, life sciences and architecture, set on the shores of Lake Geneva.",
    documents:["Online application + CHF 150 fee","Recognized secondary school diploma (IB 38+, Abitur, A-Levels AAA)","French proficiency for BSc (B2 minimum, taught in French)","English C1 for English-taught Master's","Transcripts + final exam certificates","CV and motivation letter (Master's)","Two academic recommendations (Master's)"],
    scores:{"IB":"38+ (HL 6,6,6)","A-Levels":"AAA","SAT":"1380+ + APs","French":"B2 (BSc)","English (Master's)":"TOEFL 100 / IELTS 7","Maths/Physics":"top grades"},
    achievements:[
      "First year is a 'sieve' — the propaedeutic exams fail ~50% of students; show strong autonomous study habits in your application.",
      "BSc programs are French-taught — attain Delf B2 (preferably C1) before arriving.",
      "EPFL has no holistic admissions; it follows strict equivalency tables — meet them or sit the entrance exam.",
      "For Master's, GPA in the top 10% of your undergrad cohort + 1–2 research projects is competitive.",
      "Excellence Fellowships at Master's level provide CHF 32k/year — apply concurrently with admission.",
      "Strong programming portfolio (open-source, hackathons, robotics) helps for IC (Computer & Communication Sciences).",
      "Lausanne is expensive (CHF 22k/year living costs); plan accommodations early via FMEL student housing."
    ]
  },
  // ----- 10 additional institutions -----
  {
    id:"columbia", name:"Columbia University", country:"United States", city:"New York, NY",
    ranking:21, acceptance:"3.9%", tuition:"$66,139 / year", founded:1754,
    image:"img/uni/columbia.jpg",
    description:"Ivy League research university in Manhattan with a famous Core Curriculum, strong programs in journalism, business, engineering and the arts.",
    documents:["Common App or Coalition","Columbia-specific list essays + 3 short answers","Two teacher recommendations + counselor letter","Official transcript + Mid-Year Report","SAT or ACT (test-optional through 2026)","TOEFL/IELTS for international","Optional arts/music supplement"],
    scores:{"SAT (mid-50%)":"1510–1570","ACT (mid-50%)":"34–35","GPA (avg)":"4.13 weighted","TOEFL":"105+","IELTS":"7.5","IB":"40+","A-Levels":"A*A*A — A*A*A*"},
    achievements:[
      "Columbia's signature 'list questions' (favourite books, films, media) reveal taste — answer them honestly, not strategically.",
      "Show how the Core Curriculum specifically excites you — not just 'I love NYC'.",
      "New York City engagement matters: cite a museum, theatre, dance company, internship, or research lab you'd plug into.",
      "Engineering applicants (SEAS) need very strong calc/physics + ideally a built project.",
      "Journalism aspirants benefit from published clips and student newspaper leadership.",
      "Early Decision is binding and lifts admit rate (~12% vs ~4% RD).",
      "Columbia meets full demonstrated need for international students — file CSS Profile carefully."
    ]
  },
  {
    id:"upenn", name:"University of Pennsylvania", country:"United States", city:"Philadelphia, PA",
    ranking:22, acceptance:"5.8%", tuition:"$63,452 / year", founded:1740,
    image:"img/uni/upenn.jpg",
    description:"Ivy League university with the Wharton School (top business UG), top engineering, nursing and medicine programs, and a strong pre-professional culture.",
    documents:["Common App or QuestBridge","Penn supplement essays (Why Penn + School-specific)","Two teacher recommendations + counselor letter","Transcript + Mid-Year Report","SAT or ACT (test-optional)","TOEFL/IELTS for international","Optional arts supplement","Coordinated Dual Degree applications (Huntsman, M&T, LSM, Vagelos) are separate"],
    scores:{"SAT (mid-50%)":"1500–1570","ACT (mid-50%)":"34–35","GPA (avg)":"3.9","TOEFL":"100+","IELTS":"7.5","IB":"40+","A-Levels":"A*A*A"},
    achievements:[
      "Apply to ONE specific school (CAS, Wharton, SEAS, Nursing) — the 'Why this school' essay must be hyper-specific.",
      "Wharton applicants: leadership in business activity (DECA medals, founded venture, FBLA) + strong quantitative scores essential.",
      "Engineering applicants benefit from Olympiad results, hackathon wins, and code on GitHub.",
      "Coordinated Dual Degrees (M&T, Huntsman, LSM, Vagelos) accept ~20–40 students yearly — extreme stats + thematic essays needed.",
      "Penn values pre-professional drive — show concrete career-relevant impact, not vague exploration.",
      "Early Decision (binding) is essentially required to be competitive — admit rate ~14% vs ~5% RD.",
      "Use the Penn-specific 'community' essay to highlight a niche identity or interest with concrete contributions."
    ]
  },
  {
    id:"johnshopkins", name:"Johns Hopkins University", country:"United States", city:"Baltimore, MD",
    ranking:23, acceptance:"7.5%", tuition:"$63,340 / year", founded:1876,
    image:"img/uni/johnshopkins.jpg",
    description:"America's first research university, world-renowned in medicine, public health, biomedical engineering, international studies and music (Peabody).",
    documents:["Common App or Coalition","Hopkins-specific 'collaborative spirit' essay","Two teacher recommendations + counselor letter","Transcript + School Report","SAT or ACT (test-optional through 2026)","TOEFL/IELTS for international","Portfolio for Peabody applicants"],
    scores:{"SAT (mid-50%)":"1520–1570","ACT (mid-50%)":"34–35","GPA (avg)":"3.93","TOEFL":"100+","IELTS":"7.0+","IB":"40+","A-Levels":"A*A*A"},
    achievements:[
      "Hopkins explicitly values collaboration — the supplemental essay must show how you've worked WITH others, not led despite them.",
      "Biomedical Engineering is the most competitive major — needs research experience plus very strong calc/bio/chem.",
      "Public-health applicants: volunteer experience and an understanding of systems-level thinking matter.",
      "Demonstrate impact via 'depth' rather than breadth — 1–2 long-term commitments outperform many shallow ones.",
      "Hopkins reads context: a high-school senior who innovated at a 1,000-student public school is read as favorably as a private-school over-achiever.",
      "Early Decision I & II both available — ED admit rates roughly double RD.",
      "Need-blind for US applicants; competitive aid for internationals via specific scholarships."
    ]
  },
  {
    id:"berkeley", name:"University of California, Berkeley", country:"United States", city:"Berkeley, CA",
    ranking:24, acceptance:"11.4%", tuition:"$48,636 / year (non-resident)", founded:1868,
    image:"img/uni/berkeley.jpg",
    description:"Top public research university in the US, renowned for computer science, engineering, economics, and a strong tradition of activism and innovation.",
    documents:["UC Application (one app for all 9 UCs)","4 Personal Insight Questions (PIQs, 350 words each)","Self-reported transcript (UC will verify after admit)","No teacher recommendations (except by invitation)","SAT/ACT — test-blind (not used)","English proficiency for international (TOEFL 80+ / IELTS 6.5+)","Application fee $80 per campus"],
    scores:{"GPA (avg)":"4.16 weighted","Test scores":"NOT considered (test-blind)","TOEFL":"80+","IELTS":"6.5+","IB":"38+","A-Levels":"A*AA — A*A*A"},
    achievements:[
      "Berkeley admissions are based on the 4 Personal Insight Questions — invest WEEKS on these. Pick 4 different facets of yourself.",
      "Test-blind means Olympiad/AP/IB performance + course rigor + GPA carry the weight.",
      "Engineering and Computer Science (L&S CS) are far harder than overall acceptance — research, hackathons, internships matter.",
      "Apply by November 30; all UC essays are due that day in one application.",
      "California residents get massive tuition discount (~$15k vs $48k); international students pay non-resident rates.",
      "Berkeley loves civic engagement — show involvement in social/community issues with measurable outcomes.",
      "PIQ 'Greatest Talent' is famously where students reveal personality — don't pick something cliché."
    ]
  },
  {
    id:"hku", name:"University of Hong Kong", country:"Hong Kong SAR", city:"Hong Kong",
    ranking:25, acceptance:"10%", tuition:"HK$182,000 / year (intl.)", founded:1911,
    image:"img/uni/hku.jpg",
    description:"Hong Kong's flagship English-medium research university, strong in medicine, law, business, architecture and Asian studies.",
    documents:["Online application via HKU portal","High-school transcripts","Standardized test scores (SAT/ACT/IB/A-Levels)","English proficiency (IELTS 6.5+ / TOEFL 93+)","Personal statement (300 words)","Two recommendation letters","Interview for selected programs"],
    scores:{"A-Levels":"AAA — A*A*A","IB":"36–42 (HL 6,6,6+)","SAT":"1300–1500","ACT":"30–33","TOEFL":"93+","IELTS":"6.5+","HKDSE":"5*5*5*5*"},
    achievements:[
      "Personal statement is short — focus on one reason for HKU specifically (a research lab, the dual-degree HKU-Sciences Po, etc.).",
      "Medicine, Law and Business are extremely competitive; strong English plus interview performance is decisive.",
      "MMI-style interviews for medicine, panel interviews for law/business — practise structured 'PREP' answers (Point, Reason, Example, Point).",
      "HKU offers many scholarships (full or partial) — ranked by application strength, no separate form.",
      "Apply early (Nov–Dec) for international consideration; non-JUPAS (international) deadline differs from local Hong Kong students.",
      "Cantonese isn't required (English is the medium of instruction), but learning basics enriches city life.",
      "Hong Kong cost of living is high — budget HK$8,000–12,000/month."
    ]
  },
  {
    id:"mcgill", name:"McGill University", country:"Canada", city:"Montréal", 
    ranking:26, acceptance:"46%", tuition:"CA$24,000–CA$60,000 / year (intl.)", founded:1821,
    image:"img/uni/mcgill.jpg",
    description:"Canada's leading bilingual research university, known for medicine, engineering, neuroscience, music, and an English-language program in francophone Montréal.",
    documents:["McGill online application","Self-reported curriculum form","Official transcripts","English proficiency (IELTS 6.5 / TOEFL 90+)","CASPer test for some programs (medicine, education)","Supplementary forms for music, architecture, social work","Application fee CA$129"],
    scores:{"IB":"32–40 (HL 5,5,5+)","A-Levels":"AAA","French Bac":"14–17/20","SAT":"1290–1500","ACT":"29–33","IELTS":"6.5","TOEFL":"90+"},
    achievements:[
      "McGill is grades-driven for most programs — meet the published cutoffs and you have a strong shot.",
      "The 'Self-Reported' curriculum form must be precise; missed prerequisites get auto-rejected.",
      "Engineering and Medicine cutoffs are well above headline averages — aim for top 5% of class.",
      "Schulich Leader Scholarship (CA$80–120k full-ride) requires nomination by your high school by January.",
      "Montréal cost of living is the lowest of major Canadian cities — CA$13–18k/year.",
      "French is not required (English instruction) but recommended for daily life; McGill offers free courses.",
      "Apply by January 15 — earlier for music (December) and medicine (November)."
    ]
  },
  {
    id:"hkust", name:"Hong Kong University of Science & Technology", country:"Hong Kong SAR", city:"Clear Water Bay",
    ranking:27, acceptance:"30%", tuition:"HK$170,000 / year (intl.)", founded:1991,
    image:"img/uni/hkust.jpg",
    description:"Young, world-class research university focused on science, engineering, business and management — one of Asia's fastest-rising institutions.",
    documents:["Online application via HKUST portal","High-school transcripts","SAT/ACT or IB/A-Levels","English proficiency (TOEFL 80+ / IELTS 6.5+)","Personal statement","Optional video introduction","Two recommendation letters","Interview for shortlisted candidates"],
    scores:{"A-Levels":"AAA","IB":"36–40 (HL 6,5,5+)","SAT":"1300–1500","ACT":"30–33","TOEFL":"80+","IELTS":"6.5+","Maths":"strong required"},
    achievements:[
      "HKUST's CS and Quantitative Finance programs feed directly into top global firms — competitive admission for these.",
      "Submit the optional video — it's the differentiator; show personality + a 60-second 'why HKUST'.",
      "Demonstrate quantitative strength: Olympiad medals, Math AA HL 7, AP Calc BC 5.",
      "Business School favors leadership in clubs/competitions (DECA, Entrepreneurship World Cup).",
      "International scholarships are auto-considered for top applicants — no separate application.",
      "The campus is on a remote peninsula with stunning sea views — clarify housing intent in your application.",
      "Apply early — the international round closes December–January depending on program."
    ]
  },
  {
    id:"sorbonne", name:"Sorbonne Université", country:"France", city:"Paris",
    ranking:28, acceptance:"21%", tuition:"€2,770 / year (intl. UG)", founded:1257,
    image:"img/uni/sorbonne.jpg",
    description:"Successor to the historic Sorbonne, leading in humanities, sciences, mathematics and medicine in central Paris.",
    documents:["For non-EU UG: 'Études en France' (Campus France) procedure","Translated/legalized transcripts","French B2/C1 (DELF/DALF or TCF) for French-taught programs","English proficiency for English Master's","CV + motivation letter","Two recommendation letters","Some programs require entrance exam or interview"],
    scores:{"French Bac":"14+/20 mention 'Bien'","IB":"34+","A-Levels":"BBB+","SAT":"1300+","DELF/DALF":"B2 minimum, C1 preferred","TOEFL (English Master's)":"90+","IELTS":"7.0"},
    achievements:[
      "Most undergraduate programs are French-taught — attain DELF B2 (preferably C1) one year before applying.",
      "The 'Études en France' platform (Campus France) is mandatory for most non-EU students — start September of senior year.",
      "Medicine in France uses the PASS/LAS pathway with a brutal first-year selection — only consider if you're committed to the system.",
      "For English-taught Master's, focus on academic fit with a specific lab / supervisor.",
      "Tuition for non-EU undergrads is now €2,770 (or €170 with mention 'exonération') — Sorbonne offers many partial fee waivers.",
      "Letters of motivation should be ~1.5 pages, in French, structured around academic project + career project + reasons for Sorbonne.",
      "Paris housing is famously hard — apply for CROUS (university housing) the day you accept."
    ]
  },
  {
    id:"melbourne", name:"University of Melbourne", country:"Australia", city:"Melbourne",
    ranking:29, acceptance:"70%", tuition:"AU$45,000–AU$55,000 / year (intl.)", founded:1853,
    image:"img/uni/melbourne.jpg",
    description:"Australia's top research university, with the 'Melbourne Model' (broad UG followed by specialized graduate degrees) and strong programs across disciplines.",
    documents:["VTAC (intl. via direct application)","Academic transcripts","English proficiency (IELTS 6.5 / TOEFL 79+)","Statement of Purpose (some programs)","Portfolio for fine arts","Recommendation letter (graduate)","Application fee AU$100"],
    scores:{"A-Levels":"BBB — A*AA","IB":"31–43","ATAR":"85–99","SAT":"1240+","ACT":"26+","IELTS":"6.5 (6.0 each)","TOEFL":"79+"},
    achievements:[
      "The 'Melbourne Model' means you choose a broad bachelor (Arts, Science, Commerce, Biomed, Design) — specialization comes later. Pick the bachelor that opens the right grad pathway.",
      "Medicine and Law are postgraduate-only via Doctor of Medicine (MD) and Juris Doctor (JD) — plan a 6–8 year pathway.",
      "Conservatorium auditions for music are competitive — prepare 2 contrasting pieces, sight-reading, and music theory test.",
      "Melbourne offers Hansen, International Undergraduate, and Country Award scholarships — auto-considered for most.",
      "International student visas require evidence of finances (~AU$30k/year for living) and Overseas Health Cover.",
      "Strong tutorial system — be ready to participate actively, not just attend lectures.",
      "Trinity College Foundation Studies is a recognized pathway if you don't meet direct entry."
    ]
  },
  {
    id:"kaist", name:"KAIST", country:"South Korea", city:"Daejeon",
    ranking:30, acceptance:"15%", tuition:"₩6,800,000 / year (waivable)", founded:1971,
    image:"img/uni/kaist.jpg",
    description:"Korea's leading STEM research university, with strong programs in engineering, computer science, biology and a culture of innovation.",
    documents:["Online application via KAIST portal","High-school transcripts (last 3 years)","SAT/ACT/IB/A-Levels","English proficiency (TOEFL 83+ / IELTS 6.5+) — instruction is 100% English","Two recommendation letters","Personal statement + study plan","Optional research portfolio","Interview for shortlisted candidates"],
    scores:{"SAT":"1400+","ACT":"31+","IB":"38+ (HL 6,6,6)","A-Levels":"AAA","TOEFL":"83+","IELTS":"6.5+","Maths/Science":"top grades"},
    achievements:[
      "KAIST is 100% English-taught at undergrad — strong English is essential, but Korean is helpful for daily life.",
      "Olympiad results in math/physics/chemistry/CS are heavily weighted; aim for national finalists or international medalists.",
      "Submit research / project portfolio (open-source, lab work, robotics, hackathon wins) — KAIST is project-driven.",
      "International scholarships: KAIST Scholarship covers full tuition + ₩350k/month stipend; auto-considered for top applicants.",
      "Personal statement should align with a specific KAIST research group — name professors and labs.",
      "Interview (Zoom) tests math/physics fundamentals and English fluency — practise whiteboard derivations.",
      "Apply early-round (September) for the highest scholarship probability; regular round closes November."
    ]
  }
];


function uniCard(u){
  return `<article class="uni-card">
    <div class="thumb" style="background-image:url('${u.image}')"></div>
    <div class="body">
      <h3>${u.name}</h3>
      <div class="loc">📍 ${u.city}, ${u.country}</div>
      <div class="meta">
        <span class="tag">Rank #${u.ranking}</span>
        <span class="tag gold">Acceptance ${u.acceptance}</span>
      </div>
      <p style="color:var(--muted);font-size:.92rem;margin:0 0 12px">${u.description.slice(0,110)}…</p>
      <div class="actions">
        <a class="btn btn-primary btn-sm" href="university.html?id=${u.id}">View Details</a>
        <button class="btn btn-ghost btn-sm" onclick="toggleSave('${u.id}')" style="border:1px solid var(--border)">★ Save</button>
      </div>
    </div>
  </article>`;
}

function getQuery(name){
  return new URLSearchParams(window.location.search).get(name);
}

// Profile - localStorage
function getProfile(){
  try { return JSON.parse(localStorage.getItem('uni_profile')||'{}'); } catch{ return {}; }
}
function saveProfile(p){ localStorage.setItem('uni_profile', JSON.stringify(p)); }
function getSaved(){
  try { return JSON.parse(localStorage.getItem('uni_saved')||'[]'); } catch{ return []; }
}
function setSaved(a){ localStorage.setItem('uni_saved', JSON.stringify(a)); }
function toggleSave(id){
  const s = getSaved();
  const i = s.indexOf(id);
  if(i>=0){ s.splice(i,1); } else { s.push(id); }
  setSaved(s);
  alert(i>=0 ? 'Removed from your list' : 'Added to your saved universities! View them in your Profile.');
}

// Mobile nav
function toggleNav(){
  document.querySelector('.nav-links').classList.toggle('open');
}

// Highlight active nav
document.addEventListener('DOMContentLoaded', ()=>{
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    if(a.getAttribute('href') === path) a.classList.add('active');
  });
});