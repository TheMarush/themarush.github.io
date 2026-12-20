import type { Semester } from "../types/study.js";

export const semester1: Semester = {
  id: "semester1",
  name: "1st Semester",
  note: "I started the semester not really knowing what I signed up for. AI, ethics, librarianship. It all sounded a bit abstract and a lot overwhelming. I was confused, undercaffeinated, and pretty sure I'd made a terrible mistake. But as the weeks went on, things started to connect. I built a chatbot, questioned capitalism, made peace with academic writing, and even developed a strange respect for library systems. Turns out, this place might just be for me after all.",
  credits: 39,
  color: "red",
  subjects: [
    {
      code: "AI001",
      name: "Elements of AI",
      image: "/certificates/elements-of-ai.png",
      description:
        "This course, developed by the University of Helsinki, introduced me to the fundamentals of artificial intelligence, including its definitions, core concepts (like autonomy and adaptability), and real-world applications such as self-driving cars, recommendation systems, and image recognition. I gained a deeper understanding of how AI systems operate, how they differ from human intelligence, and why common terms like learning or understanding can be misleading in this context. The course also encouraged critical reflection on the societal impact of AI and helped me build a clear conceptual foundation for future work in the field.",
    },
    {
      code: "AI002",
      name: "Building AI",
      description:
        "In the Building AI course, I deepened my understanding of algorithms and methods behind real-world applications of artificial intelligence. I learned how to use optimization techniques, apply probability-based reasoning such as Bayes' theorem in classification, and explored key machine learning methods including linear regression, nearest neighbor, and neural networks. I also gained insights into natural language processing, overfitting issues, and the importance of model generalization. Through practical exercises, I developed the ability to design realistic AI solutions and to effectively communicate both their value and limitations.",
    },
    {
      code: "AI003",
      name: "Ethics of AI",
      image: "/certificates/ethics-of-ai.png",
      description:
        "This course by the University of Helsinki introduced me to the ethical challenges surrounding artificial intelligence, expanding on the foundations laid in Elements of AI and Building AI. I explored philosophical frameworks like utilitarianism and deontology, and how they apply to AI development, especially in relation to transparency, accountability, fairness, and human rights. Through real-life case studies, I critically examined the risks of bias, discrimination, surveillance, and automation, and reflected on the role of regulation and interdisciplinary collaboration. The course helped me see AI not only as a technical innovation, but as a societal force that requires thoughtful and responsible design.",
    },
    {
      code: "CORE100",
      name: "AI Revolution",
      description:
        "This interdisciplinary course explored the transformative impact of artificial intelligence on society, focusing on both its opportunities and risks. Rather than technical details, the course emphasized real-world implications, encouraging students to critically engage with AI tools such as ChatGPT, generative models, and copilots. We examined how AI affects work, education, and everyday life, and reflected on its ethical and legal dimensions. As part of a hands-on workshop, my group developed a chatbot designed to assist older adults in using digital technologies through step-by-step instructions and illustrative screenshots. This practical experience highlighted the importance of designing accessible, responsible AI solutions that genuinely serve diverse users. The course deepened my understanding of AI's societal role and strengthened my ability to use it critically, creatively, and ethically.",
    },
    {
      code: "ESA915",
      name: "Europe and Revolution",
      description:
        "This course took me on a journey through Europe's cultural and political turning points, from the Renaissance to AI, using films as a mirror for each historical moment. Instead of dry timelines, we explored revolutions as deep societal breaks in art, religion, politics, and thought. Each lecture challenged me to think more critically about the structures that shape our world, why capitalism grew the way it did, how power expresses itself through culture, and what happens when art resists. Whether it was Protestant iconoclasm or postmodern irony, the course encouraged me to see history not as a straight line but as a series of questions, and art as a way of answering them.",
    },
    {
      code: "ISKB02",
      name: "Introduction to Librarianship",
      description:
        "Although I didn't start this course with much enthusiasm, as librarianship has never been my main passion, it surprised me in the best way. I learned that libraries are not just buildings filled with books but dynamic systems that connect people, preserve culture, and support communities, especially in smaller towns. The course covered essential terminology, legal frameworks, and the evolution of Czech librarianship since 1918. What struck me most was how interconnected library work is, both locally and globally. It helped me understand that librarianship is a fundamental part of how societies access knowledge, maintain democracy, and foster inclusivity.",
    },
    {
      code: "ISKB03",
      name: "Information Services and Retrieval",
      description:
        "This course helped me realize that I actually do belong at KISK, even though I had serious doubts at the beginning of my studies. Exploring how people search for and use information, and learning about various models and tools for information retrieval, gave me a clearer sense of purpose and direction. I discovered the strategic thinking behind service design and the value of innovation in information services, including commercial ones. The course encouraged a proactive mindset and taught me how to critically assess service models, understand user needs, and approach innovation with a focus on sustainability and inclusivity. It was a turning point in how I approached both my studies and my role as a future information professional.",
    },
    {
      code: "ISKB04",
      name: "Academic Text Writing",
      description:
        "This course helped me refine my academic writing skills and understand what truly matters in scholarly communication. While I already had some experience with research writing from high school, this course clarified what the real purpose of an academic text should be – not just to sound formal, but to clearly convey ideas, arguments, and evidence. I learned how to structure texts effectively, choose reliable sources, evaluate their credibility, and cite them properly. What I appreciated most was how these insights improved not only my writing, but also the way I approach reading academic texts. It gave me tools to read more critically and write more meaningfully.",
    },
    {
      code: "ISKB08",
      name: "Literature in Cultural Context",
      description:
        "At first, I was honestly intimidated by this course, since literary analysis has never been my strongest suit. However, over time I found myself discovering unexpected interests in things I had previously overlooked, like the evolution of encyclopedias, the diversity of literary genres, and the cultural frameworks behind them. The course traced literature across historical periods and showed how it reflects, shapes, and is shaped by broader cultural developments. I gained a better understanding of literature not just as art, but as a lens through which we can explore how knowledge, values, and identities are formed across time.",
    },
    {
      code: "ISKB60",
      name: "Prolegomena to Information Studies",
      description:
        'This was perhaps the most important course of the semester, as it shifted my perception of what studying at KISK actually means. I realized that it\'s not just about librarianship, but about working with information in a much broader and more meaningful sense. Through various experiential and reflective activities, I was introduced to concepts like "digital gardening", which helped me organize my sources and tools in ways that benefit not only my studies but also my personal and professional life. Thanks to this course, my formerly chaotic system of note-taking and knowledge tracking evolved into something more structured and sustainable. It gave me a sense of belonging, direction, and a much better grip on how to grow. Both academically and as a person.',
    },
    {
      code: "KPI55",
      name: "Technology in Education",
      description:
        "This course taught me how to meaningfully integrate digital tools into teaching by shifting the focus from delivering content to facilitating learning. I explored frameworks like ADDIE and design thinking, worked with tools such as Loom and Marvel App, and designed learner-centered activities that promote engagement, autonomy, and reflection. The course also deepened my understanding of accessibility, inclusion, and the pedagogical potential and limits of educational technology.",
    },
  ],
};

export const semester2: Semester = {
  id: "semester2",
  name: "2nd Semester",
  note: "In my second semester, theory met practice. I moved from foundations of information science to real-world media analysis, data-informed thinking, and hands-on digital competences. Along the way I built the base of this website, mapped Czech disinformation ecosystems, and co-created community learning spaces in Bratislava to a cybersecurity intervention in an NGO. The semester tied my interests together into a clearer, more confident professional direction.",
  credits: 39,
  color: "blue",
  subjects: [
    {
      code: "ISKB01",
      name: "Information Science",
      description:
        "This course served as an introduction to the theoretical foundations of information science, covering its history, key terminology, and core concepts such as data, information, knowledge, and information retrieval. Through lectures, readings, and discussions, I explored the discipline's complexity, from unified theories of information to the role of professionals in today's information society. The class also emphasized practical engagement, including creating wiki entries, working with definitions in TDKIV, and researching career opportunities in the field. Although it was one of the most challenging subjects I have taken in terms of processing and absorbing knowledge, it left me with valuable insights that I continue to draw on, shaping my understanding of both the academic and practical dimensions of information science.",
    },
    {
      code: "ISKB05",
      name: "Information Resources and Funds",
      description:
        "The module introduced a wide variety of document types and their specific characteristics, from books and periodicals to audiovisual materials, electronic resources, and data as an information source. I learned how to identify and organize these resources effectively, as well as how to approach their acquisition and long-term preservation. What proved most valuable were practical strategies for locating older publications, artworks, or materials no longer available online. Collecting these methods and tools has been extremely useful for my research work and remains part of my toolkit today.",
    },
    {
      code: "ISKB07",
      name: "Digital Literacy",
      description:
        "Focused on the European Digital Competence Framework (DigComp 2.1), this subject connected theory with hands-on skill-building. I learned to create infographics, visualize data, design educational modules in Moodle, and critically reflect on the role of digital competences in education and information work. The most valuable part was the practical orientation: I built the foundations of this website, practiced content creation, and explored a range of digital tools that I continue to use. Overall, the experience was highly practical and rewarding, giving me confidence to apply digital skills across academic and professional contexts.",
    },
    {
      code: "KPI33",
      name: "Digital Competence Course",
      description:
        "Delivered fully online, this training complemented DigComp with self-paced tasks and peer feedback. I worked through thematic assignments covering information and data literacy, collaboration, content creation, security, and problem-solving, which helped me structure my digital practices more deliberately. Particular highlights for me were introductory programming and experimenting with diverse tools for productivity, content workflows, and safer communication. The course strengthened my autonomy in learning and broadened my everyday digital toolkit.",
    },
    {
      code: "ISKB65",
      name: "Group of Experts",
      description:
        "An exclusive lecture series that brought in practitioners and scholars from across information studies and related fields. Each week offered a distinct perspective: spanning librarianship, information science, design of services, data management, and culture, followed by space for questions and reflection. Engaging with current trends and concrete case studies helped me connect theory with practice and refine my own interests within the field.",
    },
    {
      code: "ISKM38",
      name: "Media in the Information Age",
      description:
        "Centred on contemporary public affairs and media dynamics, the class combined critical reading with guided discussion of current events and their historical context. Together with a journalist, Bedřich Musil, we examined agenda-setting, propaganda, ownership and financing, platform effects, and AI-driven transformations of content and distribution. For the final project, I created an investigative media map of influential disinformation outlets in the Czech Republic, tracing ownership structures and histories via domain and registry sources and estimating reach across social platforms. The project received special recognition for investigative rigor.",
      projectLink: {
        url: "/about#disinformation-map",
        label: "See the disinformation map",
      },
    },
    {
      code: "CORE030",
      name: "Media and Society in the 21st Century",
      description:
        "Led by journalist Jakub Macek and Lenka Waschková Císařová, this university-wide course introduced key concepts from media theory and research while situating them in today's transforming media landscape. We discussed trust and credibility, public opinion, power and ownership, and the shifting roles of audiences and platforms. The class clarified why media literacy matters, how data-driven journalism operates, and what practical steps individuals and institutions can take to navigate an increasingly complex information environment.",
    },
    {
      code: "CORE042",
      name: "Data – the Answer to the Ultimate Question of Life, the Universe, and Everything...",
      description:
        "A cross-disciplinary exploration of research data, its lifecycle, FAIR principles, methods, and uses across domains from NLP to public policy and microbiology. The lectures highlighted both the promise and pitfalls of data-driven inquiry, from reproducibility and ethics to commercialization and open data in public administration. As someone fascinated by data, I appreciated the breadth of perspectives and came away with clearer standards for trustworthy analysis and collaboration across disciplines.",
    },
    {
      code: "AUT_TM1",
      name: "Introduction to scheduling and time management for students with special needs",
      description:
        "A practical seminar on planning, prioritization, habits, motivation, productivity, and (digital) hygiene tailored for students with specific needs. Working alongside peers with similar challenges helped me test concrete strategies, compare tools, and build routines that actually fit my life. The experience boosted my confidence that (with the right structures) I can organize anything I set my mind to.",
    },
    {
      code: "ISKB81",
      name: "Winter School: Crossing Borders",
      description:
        "A peer-to-peer learning intensive hosted in Bratislava focused on shared knowledge, creativity, and community building. Each participant prepared a session; mine covered feminism and fake news. Beyond the content itself, facilitating activities and co-creating the program strengthened my skills in communication, workshop design, and collaborative organization.",
      projectLink: {
        url: "/projects/feminism#zimni-skola",
        label: "Read more here",
      },
    },
    {
      code: "ISKB40",
      name: "Summer School: Master Course",
      description:
        "A four-day cybersecurity intensive delivered by experts from national bodies and industry. After foundational training, we designed and delivered a local community intervention: I led a five-hour workshop for the Czech branch of a well-known NGO on safe online practices. Both for individuals and at the organizational level. It was the most demanding subject logistically and administratively (documentation was meticulous as part of Google Security Seminars), but also one of the most impactful.",
    },
  ],
};

export const semester3: Semester = {
  id: "semester3",
  name: "3rd Semester",
  note: "This semester bridged theory and practice in unexpected ways. I explored research methodology, navigated legal frameworks, and discovered creative applications of information science through geocaching. The highlight was creating a digital art exhibition that examines how AI systems construct identity from personal data – a project that emerged from the Digital Curator course and became one of my most meaningful academic works.",
  credits: 26,
  color: "yellow",
  subjects: [
    {
      code: "ISKB06",
      name: "Research Methodology in Information Science and Library Studies",
      description:
        "This course provided comprehensive training in research methodologies with a specific focus on their application in Information Science and Library Studies. The curriculum covered fundamental topics including the philosophy of science, research paradigms, quantitative and qualitative research approaches, research design, validity and reliability, hypothesis testing, sampling methods, and research ethics. Through this course, I developed strong skills in academic communication and learned how to select appropriate methodological approaches for research projects. The course culminated in understanding how to structure research reports using the IMRaD format and navigate the peer-review process. This foundation has been invaluable for my academic work and has shaped my understanding of rigorous research practices in the information science field.",
    },
    {
      code: "ISKB09",
      name: "Tools and Possibilities of the Internet",
      description:
        "This course explored the multifaceted nature of the internet in modern information society, covering both theoretical concepts and practical tools. Key topics included net neutrality, web publishing platforms, information architecture, organizational metaphors of the web, information security and anonymity in cyberspace, IoT and automation, OSINT (Open Source Intelligence), the deep and dark web, and various iterations of the web (Web 2.0, 3.0, etc.). Beyond learning about various internet tools and capabilities, I gained skills in navigating information overload and understanding the evolution of web design aesthetics and their impact on information organization. The course included weekly lectures and discussions, with a final essay component.",
      externalLink: {
        url: "https://www.mahdalova-skop.cz/clanek/kontext-2025-12-21-ekonomie-pozornosti",
        label: "Read my published essay",
      },
    },
    {
      code: "ISKB11",
      name: "Overview of Czech Literature",
      description:
        "This course provided a chronological survey of Czech literature from its Old Church Slavonic origins through postmodernism, examining significant works within their cultural and historical contexts. While the primary focus was on literary interpretation, I gained valuable insights into how literary works reflect and respond to world events and historical developments. The seminar component involved collaborative work on research papers, which reinforced an important lesson about working in teams: I discovered that I have strong leadership tendencies and find it challenging to remain passive when group members lack clear direction or ideas. While this wasn't always comfortable, particularly when working with less engaged colleagues, it helped me understand my natural inclination toward active participation and initiative-taking in collaborative settings.",
    },
    {
      code: "ISKB13",
      name: "Legal Foundations for Information Services",
      description:
        "This course introduced the legal framework governing information services, with particular emphasis on Czech library law and copyright legislation. Rather than providing exhaustive legal coverage, it focused on equipping students with practical knowledge for common situations in information practice. The curriculum covered fundamental legal concepts and principles, methods for researching legal sources, information access laws (freedom of information, press law), data protection and privacy (GDPR), copyright law, and library-specific legislation. A significant achievement was learning to read and interpret legal texts – I read the entire GDPR and developed skills in decoding legal language and navigating legal databases. While challenging, this course gave me confidence in working with legal documents and understanding when professional legal consultation is necessary for information professionals.",
    },
    {
      code: "ISKB36",
      name: "Creative Laboratory – Geocaching and Information Science",
      description:
        "This innovative course combined creative problem-solving with geocaching as a medium for exploring connections to information science and library studies, coinciding with geocaching's 25th anniversary. The semester was structured around a comprehensive creative challenge: designing, implementing, and presenting a geocaching project that meaningfully incorporates information science principles. Topics explored included creating educational geocaches, integrating information resources and technologies (databases, digital collections, open data, QR codes, NFC, AR), working with geographic information systems and digital mapping, developing reading and information literacy through geocaching, organizing community events, and effective project communication. My practical experience included creating and finding numerous geocaches throughout Vienna and beyond, with highlights including my own cache \"Aus geologischer Sicht / From a Geological Stand\" (GCBHPAV), which I designed with considerable care – featuring a waterproof logbook, toys (despite not being kid-focused), decoration with stones including lava rocks from Mount Etna, and a Shawshank Redemption-inspired narrative. The course also involved completing several Adventure Lab series exploring Vienna's parks and urban art. The semester culminated in developing and presenting a functional geocaching project prototype or detailed specification.",
    },
    {
      code: "TIM_BM_017",
      name: "Digital Curator",
      description:
        "This course examined the intersection of digital technologies with museums, galleries, and archives, structured in three thematic blocks. The first block covered the historical development and current transformation of cultural institutions through digital technologies and new media. The second block focused specifically on archives of New Media art, addressing the complex challenges of preserving and curating digital artworks. The third block featured online sessions with international experts presenting their projects, including scholars from Università degli Studi di Cagliari and artists from Berlin. The course was delivered in English as e-learning with pre-prepared materials, complemented by expert guest lectures and mandatory comprehension questionnaires. The final project involved creating a media work accompanied by a critical text, using the Padlet platform for collaborative idea development.",
      projectLink: {
        url: "/projects/ai-view",
        label: "View my final project: Reimagined by LLM",
      },
    },
    {
      code: "p9911",
      name: "Physical Education – Outdoor Activities (Cycling)",
      description:
        "This self-directed outdoor activity course required students to independently plan and execute their chosen activity while tracking progress through the Strava app. I selected cycling with the goal of completing 250km total distance. Due to late registration (my first choice of running was full), I procrastinated and ended up completing the entire 250km requirement in just one week – an intense but ultimately therapeutic experience. Each recorded activity required photographic documentation showing recognizable facial features for verification purposes. This challenge taught me significant lessons about endurance, time management under pressure, and the mental aspects of sustained physical effort. Despite the demanding pace, the experience was memorable and reinforced my capabilities for pushing through challenging physical goals when necessary.",
    },
  ],
};

export const semester4: Semester = {
  id: "semester4",
  name: "4th Semester",
  note: "My fullest semester yet. I built Good Enough from the first interview to a working prototype, worked the desk of an academic library, rode a cyberbus across ten Czech cities teaching cybersecurity, took my notes to a journalism festival in Perugia, and ran workshops at both winter and summer school. Somewhere between all of it, research methods stopped being scary and started being fun.",
  credits: 45,
  color: "purple",
  subjects: [
    {
      code: "ISKB10",
      name: "Information Retrieval",
      description:
        "This course changed how I search for anything, in school and in life. We started with the basics: what information needs are, how people look for information, and how search systems are built. We went through search models, turning an information need into a query, catalogues, professional databases, open access and specialised searching in medicine, law and patents, and practised all of it hands-on. I got to experience the full range of what's possible, and the semester project, a literature search I had to defend in a debate at the exam, made it stick.",
    },
    {
      code: "ISKB12",
      name: "Information Systems",
      description:
        "A look into the core of how organisations run. The course followed an information system through its whole life cycle: gathering requirements, analysis and design, management, and maintenance and support. We covered how information systems are built and how they live and change over time, ERP, CRM and supply chain tools, and building reports in Power BI. Guests from practice showed us what it looks like in real companies and how to talk with employees about what they actually need from a system. The homework made one thing very clear: different people ask for different things, sometimes contradicting themselves, and the job is to listen, prioritise and find the version that works best.",
    },
    {
      code: "ISKB14",
      name: "Information Education",
      description:
        "Educational theory and teaching techniques for literacy, including SCONUL's Seven Pillars of Information Literacy (identify, scope, plan, gather, evaluate, manage and present). We also looked at Czech and international information policy, didactics for librarians, and how to plan, run and evaluate educational programmes. For the final project, our team of three designed Digital Triangle, a programme of three workshops for the school libraries of two vocational schools in South Moravia: digital wellbeing, information literacy and media literacy, built on the European DigComp 2.2 framework. Each workshop had clear learning goals based on Bloom's taxonomy, and we built in anonymous self-assessment before and after the series. I designed the digital wellbeing workshop. We chose apprentices aged 15 to 19 on purpose: they are left out of the big international literacy studies, and their schools often teach little or no media education.",
    },
    {
      code: "ISKB15",
      name: "Bachelor Thesis Seminar: Methodology of LIS",
      description:
        "The research methods course for our bachelor theses, walking through both quantitative and qualitative research: questionnaires, interviews, coding and descriptive statistics. It took us through the whole process: research questions, literature review and ethics, sampling and getting into the field, interview scenarios and coding, variables and questionnaires, data cleaning, and finally a group research project written up as a proper research report. I used it to collect and analyse the survey data for Good Enough, working in JASP, and honestly, it was really fun.",
      projectLink: {
        url: "/projects/good-enough",
        label: "See the research in Good Enough",
      },
    },
    {
      code: "ISKB16",
      name: "Reference and Information Services 1",
      description:
        "Hands-on practice in Masaryk University's Central Library. After an introduction to the library's services, its collection and the university's electronic resources, it was time for the real thing. For five days in a row I worked at the desk, helping users and getting to know the collection. I also learned how to run a reference interview: the short conversation that figures out what someone is really looking for. It was calm, quiet and really interesting, and I learned a lot about how an academic library actually runs.",
    },
    {
      code: "ISKB40",
      name: "Summer School: Master Course",
      description:
        "A five-day peer-learning week in the woods at Prudká to close the school year, with days on the animal turn in information science, who steers the future, ed-tech and art as a way to information. It brought together students from every year, teachers and alumni. The animal turn day covered interspecies communication and bioacoustics, and the future day connected degrowth, democratic schools and the Pause AI movement. Part of the programme was run by us students. I ran my own workshop on feminism again, this time closer to the people: we sat on the grass and talked about how patriarchy shows up in everyday life and how to catch ourselves repeating its patterns.",
    },
    {
      code: "ISKB45",
      name: "Participation at Conferences",
      description:
        "A course about stepping out of the classroom and into the professional world: you pick a conference, take part, and write a report about it. This one sent me to Perugia for the International Journalism Festival. Three days, nineteen panels on gender, cybersecurity, conflict reporting and the future of journalism, with notes taken in the rooms, in real time. My report became the IJF26 coverage on this site.",
      projectLink: {
        url: "/projects/ijf26",
        label: "Read my IJF26 coverage",
      },
    },
    {
      code: "ISKB81",
      name: "Winter School",
      description:
        "A weekend of peer learning in Mikulov, all about resilience. Every participant prepared part of the programme, so it was as much about facilitating, communicating and teamwork as about the topics. I ran a mental health workshop on the window of tolerance and working with your inner child.",
      // TODO: add externalLink { url: <LinkedIn post URL>, label: "See the post on LinkedIn" } once the URL is known
    },
    {
      code: "ISKB82",
      name: "AI in Practice: Skills for the Future and Better Services",
      description:
        "A hands-on course in using AI well: prompting, data analysis and visualisation, prototyping, personalising services, and the ethics and security of it all, practised with tools like the Tarot Cards of Tech and the Ethical Canvas. This is where Good Enough was born. Over one semester I took it from a stuck opening message to a deployed prototype, using the Double Diamond design framework I learned here, and kept an honest record of what AI could and couldn't do along the way.",
      projectLink: {
        url: "/projects/good-enough",
        label: "See Good Enough",
      },
    },
    {
      code: "ISKM111",
      name: "CyberImpact Roadshow",
      description:
        "Five days on a cyberbus across ten Czech regional cities, running cybersecurity and digital literacy workshops for social workers, librarians, carers and other community groups, side by side with experts from the university. In May, a team of 45 (20 students, 10 experts and 15 representatives of the communities we worked with) travelled around 1,400 km and reached more than 200 people, with workshops on phishing, passwords and password managers, multi-factor authentication, device security and privacy. I led the device security workshop in Ústí nad Labem. The course ended with reflection, impact evaluation and our contribution to the Cybersecurity Atlas of Czechia 2026.",
      projectLink: {
        url: "/projects/cybersecurity",
        label: "Read about the roadshow",
      },
    },
    {
      code: "KPI22",
      name: "Creative Work with Information",
      description:
        "An online course about working with information creatively. Mind maps, brainstorming, thinking hats, creative writing, visual thinking and sketchnotes, with a written task every single week. We also practised critical and fast reading, infographics and learning how to learn. I loved it. The weekly deadlines were stressful, but I managed them all, and I got to be creative with information in a whole lot of ways.",
    },
    {
      code: "p9911",
      name: "Physical Education – Outdoor Activities",
      description:
        "A distance PE course from the Faculty of Sports Studies: you choose your sport, log every activity in Strava and prove it with selfies from the route. I chose running and had the time of my life. Twenty hours of logged runs sounds easy until you have a pollen allergy and the course runs through spring. I made it anyway, sneezing.",
    },
  ],
};

export const semester5: Semester = {
  id: "semester5",
  name: "5th Semester",
  note: "Coming soon...",
  credits: 25,
  color: "green",
  subjects: [
    {
      code: "CJVVsT",
      name: "Entrance Test",
      description:
        "A standardised language placement test, checking reading and listening against the European framework (CEFR). You need at least B1 to take it, and the result decides whether you go to a preparatory B1 course or straight to the B2 exam course. I took it in German, and it sent me to the B2 course.",
    },
    {
      code: "CJVN2B",
      name: "German for Academic Purposes II",
      description:
        "German for academic and professional life, taught entirely in German and finishing at level B2. Even with an Austrian Matura, I took it to refresh my German and reinforce the basics. We talked, read and presented on cultural heritage, literature, society and education, traditions, art and architecture, worked with academic texts and listening, wrote formal letters and practised arguing a point. The final exam was oral: a conversation, giving my opinion on a picture, and a presentation.",
    },
    {
      code: "ENTRE01",
      name: "Introduction to Entrepreneurship",
      description:
        "An online course about freelancing, with a different successful independent professional every week: personal productivity, IT, teamwork, pricing, negotiation, financial self-management, online communication, personal marketing and professional growth, each followed by a discussion with us. Two short assignments asked me to identify my own strengths and to sketch the basics of a business plan. The strengths one grew into Head in the clouds, plan in hand: three personality tests and an honest look at what they got right and wrong.",
      projectLink: {
        url: "/projects/head-in-the-clouds",
        label: "Read the story",
      },
    },
    {
      code: "ISKB17",
      name: "Information Ethics",
      description: "Coming soon...",
    },
    {
      code: "ISKB18",
      name: "Organization of Information",
      description: "Coming soon...",
    },
    {
      code: "ISKB20",
      name: "Bachelor Thesis Seminar: Creation of a Professional Text",
      description:
        "The second half of the bachelor thesis seminar, guiding us step by step from a topic to a finished thesis project: structure, finding and evaluating sources, citation and publishing ethics, academic style and typography. My thesis project grew out of Good Enough. I first wanted to build my own planning tool, but it turned out more useful to map what already exists: which digital support tools are available to neurodivergent adults, including people without a formal diagnosis, which needs and situations they cover, and how people can even find out about them. The plan combines a scoping review, a systematic mapping of tools, and interviews with people who create these tools or bring them to others. The result will be a clear overview organised by needs, with recommendations on how to make information about these tools easier to find.",
      projectLink: {
        url: "/projects/good-enough",
        label: "See where it started",
      },
    },
    {
      code: "ISKB21",
      name: "Reference and Information Services 2",
      description: "Coming soon...",
    },
    {
      code: "ISKB25",
      name: "Internship",
      description: "Coming soon...",
    },
  ],
};

/* No subjects yet, so it only has a card on the Study page. Once it has some, add its page in src/app.ts and scripts/prerender.js */
export const semester6: Semester = {
  id: "semester6",
  name: "6th Semester",
  note: "Coming soon...",
  credits: 0,
  color: "orange",
  subjects: [],
};
