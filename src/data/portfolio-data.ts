export type ProjectSourceType =
  | "Public repo"
  | "Public repo + report"
  | "Private repo"
  | "Report"
  | "Resume only";

export interface ProjectRecord {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  sourceType: ProjectSourceType;
  whatIBuilt: string;
  scope: string;
  proof: string;
  collaboration?: string;
  githubUrl?: string;
  reportUrl?: string;
  demoUrl?: string;
  liveUrl?: string;
  technicalNotes?: string[];
}

export interface ResearchRecord {
  title: string;
  kind: string;
  collaboration: string;
  description: string;
  tags: string[];
  source: string;
  link: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "github" | "report" | "demo" | "live";
}

export const siteMeta = {
  name: "Namana Kanchan",
  location: "Tempe, USA",
  email: "nnolas76@asu.edu",
  linkedinUrl: "https://www.linkedin.com/in/namana-kanchan/",
  githubUrl: "https://github.com/Namana-97",
  resumeUrl: "/resume/namana-kanchan-resume.pdf",
  title: "Namana Kanchan | Software Engineer",
  description:
    "Portfolio of Namana Kanchan, centered on backend software engineering, systems-heavy project work, retrieval/search pipelines, and collaborative research.",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Read", href: "#notes" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Backend Software Engineer | Distributed Systems | Retrieval/Search",
  title:
    "Graduate software engineer drawn to hard systems problems, focused on backend and distributed systems with project work in retrieval/search and applied ML/NLP.",
  intro:
    "I spent three years at Altisource designing, developing, and deploying internal business applications, workflow automations, dashboards, and process integrations using Microsoft Power Platform. The backend and systems work I care most about still shows up most clearly in the projects here, especially the ones built around queues, worker coordination, graph ingestion, retrieval pipelines, and application state.",
  note: "If you're hiring for a backend role, start with RideShare, GraphAnalytics, and Persona Lens.",
  evidenceStrip: [
    {
      label: "At work",
      text: "Altisource from 2021 to 2024, building Power Apps applications, Power Automate workflows, dashboards, Jira and SharePoint process support, documentation, and stakeholder-facing improvements inside Agile teams.",
    },
    {
      label: "In systems projects",
      text: "RideShare and GraphAnalytics are where queues, worker roles, leader election, ingestion, and streaming are most visible.",
    },
    {
      label: "In retrieval work",
      text: "Persona Lens and the dementia capstone are where data staging, chunking, embeddings, indexing, and query flow show up most clearly.",
    },
    {
      label: "Right now",
      text: "M.S. Computer Software Engineering at Arizona State University, graduated May 2026. Looking for backend software engineering roles with systems depth.",
    },
  ],
  ctas: [
    { label: "Resume", href: siteMeta.resumeUrl },
    { label: "GitHub", href: "https://github.com/Namana-97" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/namana-kanchan/" },
    { label: "Contact", href: "mailto:nnolas76@asu.edu" },
  ],
};

export const about = {
  heading: "At work, business applications and automation. In projects, backend systems.",
  paragraphs: [
    "My full-time experience includes designing and deploying internal business applications, workflow automations, dashboards, and reporting flows. That work covers Power Apps, Power Automate, Power BI, SharePoint, Jira-centered process support, documentation, and stakeholder-driven delivery across Agile teams.",
    "I keep the backend and distributed-systems case separate rather than overstating it, but the throughline is the same: taking messy business or technical processes and turning them into software with clear workflows, data flow, and usable interfaces.",
  ],
  columns: [
    {
      title: "At work",
      items: [
        "Power Apps application design and deployment",
        "Power Automate workflow and approval automation",
        "Power BI reporting, dashboards, and process visibility",
        "SharePoint, Jira, and stakeholder-driven solution delivery",
      ],
    },
    {
      title: "In project work",
      items: [
        "Queue-based services and worker coordination",
        "Retrieval, indexing, and search pipelines",
        "Graph ingestion and streaming data flows",
        "Application backends with auth, state, and API boundaries",
      ],
    },
  ],
};

export const experience = [
  {
    company: "Altisource",
    role: "Software Engineer",
    period: "Sept 2021 to Aug 2024",
    summary:
      "Designed, developed, deployed, and supported internal business applications, workflow automations, dashboards, and process integrations using Microsoft Power Platform inside Agile teams.",
    bullets: [
      "Designed and delivered 12 internal applications using Microsoft Power Apps and related Power Platform services to improve team workflows, reduce manual effort, and support day-to-day operations.",
      "Built workflow automations and approval processes with Power Automate, including process support tied to SharePoint, Jira, and other internal data sources.",
      "Created user-focused interfaces and reporting views with Power Apps and Power BI, balancing usability, process requirements, and operational visibility for business stakeholders.",
      "Worked directly with stakeholders to gather requirements, translate loosely defined business processes into working solutions, and provide documentation, support, troubleshooting, and iterative enhancements after deployment.",
      "Contributed within Agile teams while also mentoring smaller groups during feature implementation, workflow design, and delivery standardization.",
    ],
  },
  {
    company: "EOX Vantage",
    role: "Intern",
    period: "Jan 2021 to June 2021",
    summary: "Internship work focused on workflow automation, data extraction, and process improvement.",
    bullets: [
      "Automated business workflows using UiPath Studio.",
      "Improved data accuracy with OCR-assisted extraction and Talend-based processing.",
      "Contributed to backend process improvement and supporting documentation.",
    ],
  },
];

export const featuredProjects: ProjectRecord[] = [
  {
    slug: "persona-lens",
    title: "Persona Lens",
    summary:
      "Search backend over GitHub profile data, built around scraping, chunking, embeddings, and FAISS retrieval.",
    tags: ["Python", "Flask", "FAISS", "SentenceTransformers", "HTML", "TypeScript"],
    sourceType: "Public repo + report",
    whatIBuilt:
      "I built the path from raw GitHub profile data to search results: scrape profile data, turn it into searchable chunks, embed it, index it in FAISS, and expose query workflows through Flask APIs and scripts.",
    scope:
      "The main problem here was not the UI. It was deciding what to extract, how to chunk it, and how to keep retrieval behavior easy to inspect when results looked wrong.",
    proof: "Public repo and final report. You can follow the pipeline from scrape scripts to FAISS index to query code.",
    githubUrl: "https://github.com/Mayank-glitch-cpu/Persona-Lens",
    reportUrl: "/reports/persona-lens-final-report.pdf",
    technicalNotes: [
      "The repo keeps scraping, chunking, indexing, and querying separate enough to debug when retrieval quality drops.",
      "When results look bad, the problem is usually upstream in extraction or chunking, not in FAISS itself.",
      "The backend and scripts are the important part here. The frontend is only there to exercise the retrieval path.",
    ],
  },
  {
    slug: "rideshare-application",
    title: "RideShare Application",
    summary:
      "Distributed ride-share backend that pushes reads, writes, and replica sync through RabbitMQ instead of treating the database like the system boundary.",
    tags: ["Python", "Flask", "RabbitMQ", "ZooKeeper", "Docker"],
    sourceType: "Public repo",
    whatIBuilt:
      "I worked on the queue-driven backend and implemented ZooKeeper-based slave leader election, with worker recovery and synchronization built into the service flow.",
    scope:
      "The interesting part was coordinating workers and replicas after failures, not writing CRUD endpoints.",
    proof: "Public repo with worker services, queue topology, crash APIs, and contribution breakdown.",
    collaboration: "Team course project",
    githubUrl: "https://github.com/Namana-97/RideShare-Application",
    technicalNotes: [
      "Once reads and writes are pushed into queues, the design forces you to think about ordering, sync, and recovery.",
      "Leader election only matters because the workers have to recover and keep the replica flow moving.",
      "This is one of the few projects here where distributed coordination is the main problem, not just a feature around the edges.",
    ],
  },
  {
    slug: "graph-analytics",
    title: "GraphAnalytics",
    summary:
      "Graph pipeline on NYC taxi data that starts with Neo4j modeling and then moves into Kafka and Kubernetes-based streaming ingestion.",
    tags: ["Python", "Neo4j", "Kafka", "Kubernetes", "Docker"],
    sourceType: "Public repo",
    whatIBuilt:
      "I built the graph ingestion and query layer first, then extended it with Kafka and Kubernetes so streamed trip data could flow into Neo4j through Kafka Connect.",
    scope:
      "The real work was modeling the graph cleanly, then changing the system from static loading to continuous ingestion without losing track of the data path.",
    proof: "Public repo with Neo4j setup, Kafka pipeline, Kubernetes deployment, and graph query flow.",
    githubUrl: "https://github.com/Namana-97/GraphAnalytics",
    technicalNotes: [
      "The second phase is where the project gets more interesting, because streaming forces the graph model to behave like part of a pipeline instead of a static dataset.",
      "Most of the value is in the ingestion path and how the pieces connect, not in any presentation layer.",
      "Kafka Connect, Neo4j, and Kubernetes are all visible in the repo, so the pipeline is easy to inspect.",
    ],
  },
  {
    slug: "ai-task-manager",
    title: "Ai-Task-Manager",
    summary:
      "Task management backend layered into an existing RAG and chat monorepo, with auth, RBAC, audit logging, and task workflows.",
    tags: ["TypeScript", "NestJS", "Angular", "TypeORM", "RBAC"],
    sourceType: "Public repo",
    whatIBuilt:
      "Built secure task flows with JWT login, RBAC, task CRUD, audit logging, and a NestJS plus Angular structure while keeping the AI endpoints in place.",
    scope:
      "The challenge is sharing one monorepo and one repository layer across task APIs, auth, and retained AI functionality without turning the codebase into two disconnected apps.",
    proof: "Public Nx monorepo with NestJS and Angular applications plus the retained AI layer.",
    githubUrl: "https://github.com/Namana-97/Ai-Task-Manager",
    technicalNotes: [
      "The more interesting decision is coexistence: the task system is added without discarding the existing AI endpoints.",
      "Auth, permissions, and audit logs make it a better application-engineering artifact than a pure demo.",
      "It shows state handling and backend boundaries more than distributed-systems depth.",
    ],
  },
];

export const additionalPublicProjects: ProjectRecord[] = [
  {
    slug: "skillforge",
    title: "SkillForge",
    summary:
      "Developer profile application with skill graphs, GitHub proof links, vouches, and match suggestions.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "GitHub API"],
    sourceType: "Public repo",
    whatIBuilt:
      "Built an application with auth, skill CRUD, GitHub proof verification, vouching, and matching inside a Next.js codebase that also mounts a legacy UI.",
    scope:
      "The project spans API routes, data models, proof verification, vouches, matching, and the UI wrapper around older frontend pages.",
    proof: "Public repo.",
    githubUrl: "https://github.com/Namana-97/Skill-Tree-Social-Network",
  },
  {
    slug: "menowell",
    title: "MenoWell",
    summary:
      "Android and Python application for menopause tracking, chat, and trend analysis.",
    tags: ["Python", "Kotlin", "Jetpack Compose", "PostgreSQL", "distilbert"],
    sourceType: "Public repo",
    whatIBuilt:
      "Built a Kotlin client and Python backend with daily check-ins, charts, weekly summaries, and sentiment-analysis flows over recent entries.",
    scope:
      "The project combines an app layer, backend APIs, and an analysis pipeline in the same codebase.",
    proof: "Public repo.",
    githubUrl: "https://github.com/Namana-97/MenoWell",
  },
  {
    slug: "4d-inr-brain-mri",
    title: "4D INR Brain MRI",
    summary:
      "Research code for modeling longitudinal brain MRI with 4D implicit neural representations.",
    tags: ["Jupyter Notebook", "Implicit Neural Representation", "OASIS-2"],
    sourceType: "Public repo",
    whatIBuilt:
      "Built preprocessing, INR variants, interpolation baselines, and PSNR or SSIM evaluation around longitudinal MRI modeling.",
    scope:
      "The work focuses on model structure and evaluation rather than application features.",
    proof: "Public repo.",
    githubUrl: "https://github.com/Namana-97/4D_INR_Brain_MRI",
  },
];

export const privateProjects: ProjectRecord[] = [
  {
    slug: "scrumboard-simulator",
    title: "ScrumBoard Simulator",
    summary:
      "Java Swing simulator for Agile sprint workflows.",
    tags: ["Java 21", "Swing", "FlatLaf", "Gradle", "JSON"],
    sourceType: "Private repo",
    whatIBuilt:
      "Built a Java Swing simulator for sprint planning and Agile workflow tracking.",
    scope:
      "Private coursework project centered on sprint workflow simulation and state handling.",
    proof: "Private repo link provided.",
    collaboration: "Academic project",
    githubUrl: "https://github.com/SER-515/group-18",
  },
  {
    slug: "image-retrieval",
    title: "Image Retrieval System Using Image Captioning",
    summary:
      "Image retrieval project based on caption generation with a ResNet152-LSTM model.",
    tags: ["Python", "ResNet152", "LSTM", "MS-COCO"],
    sourceType: "Report",
    whatIBuilt:
      "Built a captioning-based retrieval setup around a ResNet152-LSTM encoder-decoder model trained on MS-COCO.",
    scope:
      "Focused on caption generation and image retrieval rather than application features.",
    proof: "Project report.",
    collaboration: "Team project",
    reportUrl:
      "https://github.com/Namana-97/Image-Retrieval-Using-Image-Captioning/blob/main/IEEE_ImageRetrieval.pdf",
  },
];

export const implementationNotes = [
  {
    title: "Where to start for backend roles",
    body:
      "If you're reading this for backend roles, start with RideShare and GraphAnalytics. They show queues, worker roles, leader election, graph ingestion, and streaming more directly than anything else here.",
    projects: ["RideShare Application", "GraphAnalytics"],
  },
  {
    title: "How to read the retrieval work",
    body:
      "Persona Lens and the dementia capstone make the most sense when you read them as retrieval pipelines, not AI demos. The important parts are data staging, chunking, embeddings, indexing, and query flow.",
    projects: ["Persona Lens", "Mobile Application for Dementia Patients"],
  },
  {
    title: "What comes from work vs projects",
    body:
      "My full-time work is hands-on application engineering: Power Apps, Power Automate, Power BI, workflow automation, reporting, and business-process integrations. The featured projects above are where queues, distributed coordination, and retrieval pipelines are most visible.",
    projects: ["Altisource", "RideShare Application", "GraphAnalytics"],
  },
];

export const toolkit = [
  {
    title: "Languages",
    detail: "Python, Java, JavaScript, TypeScript, C, HTML, CSS",
  },
  {
    title: "Backend and data",
    detail: "RESTful APIs, Flask, NestJS, PostgreSQL, MySQL, MongoDB, Cassandra, Neo4j, SQL and NoSQL, indexing, query design, distributed storage, DBaaS",
  },
  {
    title: "Distributed and platform",
    detail: "RabbitMQ, Kafka, ZooKeeper, Docker, Kubernetes, queue-based workflows, worker coordination, streaming ingestion",
  },
  {
    title: "Retrieval and applied ML",
    detail: "FAISS, pgvector, SentenceTransformers, Pandas, NumPy, Scikit-learn, TensorFlow, Keras, PyTorch, CNNs, RNNs, data visualization, statistical analysis",
  },
  {
    title: "Power Platform and enterprise automation",
    detail: "Microsoft Power Platform, Power Apps, Power Automate, Power BI, Power Fx, SharePoint Online, Jira workflow support, Confluence, Microsoft Azure, SQL, APIs, data modeling, UiPath Studio, Talend, OCR technology",
  },
];

export const education = [
  {
    degree: "M.S. Computer Software Engineering",
    school: "Arizona State University",
    date: "May 2026",
    note: "CGPA: 4 / 4",
  },
  {
    degree: "B.Tech. Computer Science and Engineering",
    school: "PES University",
    date: "November 2021",
    note: "",
  },
];

export const researchProjects: ResearchRecord[] = [
  {
    title: "Mobile Application for Dementia Patients",
    kind: "Capstone project",
    collaboration: "Collaborative project · private repo under NDA",
    description:
      "Collaborative M.S. capstone project combining an Android client, a Flask backend, admin PDF ingestion for the RAG flow, AI-assisted cognitive assessments, and distinct patient, caretaker, family, and admin workflows.",
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "Flask",
      "PostgreSQL 17",
      "pgvector",
      "Vapi AI",
      "Gemini",
      "AssemblyAI",
      "PubMedBERT",
    ],
    source: "Public artifact: final report. Codebase remains private under NDA.",
    link: "/reports/mobile-application-for-dementia-patients-final-report.pdf",
  },
  {
    title: "Otter Programming Language Development",
    kind: "Programming languages project",
    collaboration: "Collaborative course project",
    description:
      "Collaborative Java interpreter project for a custom language with parsing, variables, loops, functions, conditionals, try/catch handling, and print support.",
    tags: ["Java", "ANTLR", "JUnit"],
    source: "Public artifact: course project report.",
    link: "/reports/otter-programming-language-report.pdf",
  },
  {
    title: "Impact of LLM Usage on Skills, Trust and Behaviour Among Graduate Students Across STEM Disciplines",
    kind: "Qualitative study",
    collaboration: "Collaborative study",
    description:
      "Interview- and focus-group-based study across four STEM domains. The draft report discusses efficiency, trust, verification, procrastination, creativity, and domain-specific use.",
    tags: ["Interviews", "Focus groups", "Thematic analysis"],
    source: "Public artifact: draft research report.",
    link: "/reports/impact-of-llm-usage-on-skills-trust-and-behaviour.pdf",
  },
];

export const contactLinks = [
  { label: "Email", href: "mailto:nnolas76@asu.edu" },
  { label: "GitHub", href: "https://github.com/Namana-97" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/namana-kanchan/" },
  { label: "Resume", href: siteMeta.resumeUrl },
];

export function getProjectLinks(project: ProjectRecord): ProjectLink[] {
  const links: ProjectLink[] = [];

  if (project.githubUrl) {
    links.push({
      label: project.sourceType === "Private repo" ? "Private Repo" : "GitHub Repo",
      url: project.githubUrl,
      kind: "github",
    });
  }

  if (project.reportUrl) {
    links.push({ label: "Project Report", url: project.reportUrl, kind: "report" });
  }

  if (project.demoUrl) {
    links.push({ label: "Demo", url: project.demoUrl, kind: "demo" });
  }

  if (project.liveUrl) {
    links.push({ label: "Live Site", url: project.liveUrl, kind: "live" });
  }

  return links;
}
