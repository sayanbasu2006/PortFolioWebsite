export type Project = {
  slug: string;
  numeral: string;
  name: string;
  plaque: string;
  domain: string;
  motto: string;
  overview: string;
  problem: string;
  art: string;
  artAlt: string;
  features: string[];
  technologies: string[];
  architecture: { label: string; detail: string }[];
  implementation: string[];
  results: string;
  repository?: string;
  metrics?: { label: string; value: string; fraction: number; note: string }[];
  research?: string;
  disclaimer?: string;
};

export const projects: Project[] = [
  {
    slug: "cardiolens-ai", numeral: "I", name: "CardioLens AI", plaque: "CardioLens AI", domain: "Artificial intelligence · Healthcare research",
    motto: "Intelligence in the service of life.",
    overview: "A machine learning-powered cardiovascular risk assessment platform developed to support healthcare research through predictive analytics and clinical data processing.",
    problem: "Explore how structured clinical measurements can be transformed into reproducible cardiovascular risk estimates and interpretable research outputs.",
    art: "/assets/gallery/cardiolens.webp", artAlt: "White marble anatomical heart sculpture with antique gold vessels on a museum pedestal",
    features: ["Individual cardiovascular assessments", "Batch assessment processing", "Clinical data uploads", "Measurement history and trends", "Feature contribution analysis", "Model evaluation", "PDF report generation"],
    technologies: ["Python", "Scikit-learn", "FastAPI", "Next.js", "Pandas", "NumPy"],
    architecture: [{label:"Clinical inputs",detail:"Individual and batch assessment data"}, {label:"FastAPI",detail:"Validation and model inference"}, {label:"ML pipeline",detail:"Preprocessing and trained classifier"}, {label:"Research interface",detail:"Risk estimate, contributions and evaluation"}],
    implementation: ["A Next.js research interface supports structured assessments, file uploads and measurement history.", "The Python backend processes clinical features with a trained Scikit-learn classifier and exposes assessments through FastAPI.", "Held-out model evaluation, feature contribution analysis and PDF reporting make the research workflow interpretable and reproducible."],
    results: "The held-out test set contained 61 records. The model achieved 80.3% accuracy and a ROC-AUC of 0.895. These are research evaluation metrics, not evidence of clinical validation.",
    metrics: [
      {label:"Held-out accuracy",value:"80.3%",fraction:.803,note:"Test classification accuracy"},
      {label:"ROC-AUC",value:"0.895",fraction:.895,note:"Area under the ROC curve"},
    ],
    research: "Selected for research work focused on heart disease prediction at the Indian Council of Medical Research (ICMR).",
    disclaimer: "Research-use only. CardioLens AI is not a clinical diagnostic tool, and its estimates should not be used to make clinical decisions.",
  },
  {
    slug: "sepsis-early-warning", numeral: "II", name: "Sepsis Early Warning RAG Assistant", plaque: "Sepsis Early Warning", domain: "AI · Clinical research",
    motto: "Knowledge before crisis.",
    overview: "A healthcare research assistant exploring early sepsis risk assessment using clinical scoring frameworks and retrieval-augmented generation.",
    problem: "Make established scoring frameworks and retrieved research context easier to explore within one research interface.",
    art: "/assets/gallery/sepsis.webp", artAlt: "Antique brass medical instruments alongside bound scientific manuscripts in a warm museum display",
    features: ["NEWS2 scoring", "qSOFA scoring", "SIRS scoring", "Retrieval-augmented generation", "Interactive research interface"],
    technologies: ["Python", "Streamlit", "RAG"],
    architecture: [{label:"Research inputs",detail:"Clinical observations and questions"}, {label:"Scoring frameworks",detail:"NEWS2, qSOFA and SIRS"}, {label:"Retrieval",detail:"Relevant reference context"}, {label:"Streamlit interface",detail:"Research-oriented assistant output"}],
    implementation: ["Integrates NEWS2, qSOFA and SIRS as distinct scoring frameworks.", "Explores retrieval-augmented generation to provide research context alongside scoring.", "Presents the workflow in an interactive Python and Streamlit interface."],
    results: "The project demonstrates the integration of scoring frameworks and retrieval-augmented generation. No clinical validation results have been supplied.",
    disclaimer: "Research-use only; not an emergency triage system or clinical diagnostic tool.",
  },
  {
    slug: "coding-contest-system", numeral: "III", name: "Online Coding Contest Management System", plaque: "The Contest System", domain: "Full-stack · Database engineering",
    motto: "Order within complexity.",
    overview: "A full-stack platform designed to manage programming contests, problems, participants and submissions.",
    problem: "Organize the relationships and operations of coding competitions within a consistent relational database and a maintainable application.",
    art: "/assets/gallery/contest.webp", artAlt: "Intricate antique bronze clockwork gears and mechanical engineering instruments displayed on stone",
    features: ["RESTful backend APIs", "Relational database architecture", "Database normalization", "Database constraints and triggers", "Views and stored functions", "Contest and submission management"],
    technologies: ["Node.js", "Express.js", "TypeScript", "React", "MySQL"],
    architecture: [{label:"React interface",detail:"Contest, problem and participation views"}, {label:"Express REST API",detail:"TypeScript backend operations"}, {label:"MySQL",detail:"Relational entities, constraints and stored logic"}],
    implementation: ["The React and TypeScript frontend communicates with Node.js and Express RESTful endpoints.", "The relational schema includes User, Contest, Problem, Contest_Problem, Participation, Submission and Admin entities.", "Normalization, foreign keys, views, triggers and stored functions support structured contest operations."],
    results: "The implementation demonstrates full-stack contest management and relational database design; no performance benchmarks are claimed.",
    repository: "https://github.com/sayanbasu2006/OnlineCodingContestManagementSystem",
  },
  {
    slug: "aeronet", numeral: "IV", name: "Aeronet", plaque: "Aeronet", domain: "Networking · Infrastructure",
    motto: "The architecture of connection.",
    overview: "A network infrastructure simulation demonstrating network segmentation, routing and communication between multiple VLANs.",
    problem: "Separate traffic into logical departments while enabling controlled communication through routing and a shared network infrastructure.",
    art: "/assets/gallery/aeronet.webp", artAlt: "Golden armillary sphere and astronomical navigation rings on a dark marble museum pedestal",
    features: ["Six VLANs: Admin, Student, IoT, Server, Management and Guest", "IEEE 802.1Q trunking", "Router-on-a-stick", "Inter-VLAN routing", "Static and default routing", "NAT overload"],
    technologies: ["Cisco Packet Tracer", "TCP/IP", "IEEE 802.1Q", "Routing protocols"],
    architecture: [{label:"Six VLANs",detail:"Logical department segmentation"}, {label:"802.1Q trunk",detail:"Tagged traffic to the router"}, {label:"Router-on-a-stick",detail:"Inter-VLAN and routed communication"}],
    implementation: ["Six VLANs represent the Admin, Student, IoT, Server, Management and Guest segments.", "An IEEE 802.1Q trunk and router-on-a-stick design support inter-VLAN communication.", "Static routing, a default route and NAT overload are part of the simulated infrastructure."],
    results: "Connectivity was verified through ping tests in the Packet Tracer simulation. Exact addressing and configurations are not reproduced without the original project documentation.",
  },
  {
    slug: "resume-ats-parser", numeral: "V", name: "Resume ATS Parser", plaque: "The Archive", domain: "Java · Document processing",
    motto: "Meaning within the manuscript.",
    overview: "A Java-based application for extracting and processing information from resumes.",
    problem: "Convert resume documents into extractable information that can be processed in a desktop application.",
    art: "/assets/gallery/archive.webp", artAlt: "Antique manuscripts, leather folios and archival instruments in a curated display",
    features: ["Resume document parsing", "Text extraction with Apache Tika", "Java desktop interface", "Database connectivity through JDBC"],
    technologies: ["Java", "Swing", "Apache Tika", "JDBC"],
    architecture: [{label:"Resume documents",detail:"Input files"}, {label:"Apache Tika",detail:"Document text extraction"}, {label:"Java / Swing",detail:"Processing and desktop interface"}, {label:"JDBC",detail:"Database connectivity"}],
    implementation: ["Apache Tika handles document text extraction.", "A Java Swing desktop interface supports the application workflow.", "JDBC provides the database connectivity layer."],
    results: "A document-processing project using Java desktop and database technologies. No parsing accuracy or performance figures have been supplied.",
  },
  {
    slug: "treasure-pathfinding", numeral: "VI", name: "Treasure Hunt Pathfinding Visualizer", plaque: "The Pathfinder", domain: "Algorithms · Visualization",
    motto: "The art of finding a way.",
    overview: "An interactive application demonstrating Uniform Cost Search and Greedy Best-First Search algorithms.",
    problem: "Make differences in how search algorithms explore and prioritize routes easier to understand through visual demonstrations.",
    art: "/assets/gallery/pathfinder.webp", artAlt: "Antique cartographic explorer map and brass compass on a stone display table",
    features: ["Uniform Cost Search", "Greedy Best-First Search", "Interactive pathfinding visualization", "Comparison of search strategies"],
    technologies: ["Uniform Cost Search", "Greedy Best-First Search", "Algorithm visualization"],
    architecture: [{label:"Search space",detail:"Pathfinding problem"}, {label:"Search strategy",detail:"UCS or Greedy Best-First"}, {label:"Visualization",detail:"Exploration and route demonstration"}],
    implementation: ["Uniform Cost Search prioritizes accumulated path cost.", "Greedy Best-First Search prioritizes estimated proximity to the goal.", "The visualizer illustrates the different exploration strategies within a treasure-hunt scenario."],
    results: "The application demonstrates two search strategies visually. No comparative performance measurements have been supplied.",
  },
];

export const getProject = (slug: string) => projects.find(project => project.slug === slug);
