export type ManuscriptPage = {
  title: string;
  kicker: string;
  prose: string;
  topics: string[];
  links?: { label: string; href: string }[];
};
export type Volume = {
  numeral: string; slug: string; latin: string; title: string; spine: string;
  leather: string; edge: string; gold: string; height: number; symbol: string;
  pages: readonly ManuscriptPage[];
};
const exhibit = (slug: string, label: string) => ({ label, href: `#exhibit-${slug}` });

export const volumes: readonly Volume[] = [
  { numeral:"I",slug:"languages",latin:"Codex Linguarum",title:"The Book of Programming Languages",spine:"Languages",leather:"#59252b",edge:"#351218",gold:"#d7b679",height:96,symbol:"{ }",pages:[
    {kicker:"Applied languages",title:"Programming languages",prose:"I use Python for machine learning, Java for desktop applications and TypeScript for full-stack work.",topics:["Python — machine learning and research applications","Java — desktop application development","JavaScript & TypeScript — full-stack application development","SQL — relational data and queries"],links:[exhibit("cardiolens-ai","CardioLens AI"),exhibit("coding-contest-system","Coding Contest Management System")]},
    {kicker:"Foundations & practice",title:"C and C++",prose:"I use C and C++ in coursework and practise data structures and algorithms in C++.",topics:["C — procedural programming and systems coursework","C++ — algorithms, STL and competitive programming","Object-oriented programming","Debugging and algorithm analysis"],links:[exhibit("resume-ats-parser","Resume ATS Parser")]},
    {kicker:"In application",title:"Languages in my projects",prose:"Python powers the clinical research workflows; Java and JDBC support document extraction; TypeScript structures the contest application.",topics:["Python data processing","Java Swing and Apache Tika","TypeScript with React and Node.js","SQL constraints and stored logic"],links:[exhibit("resume-ats-parser","Resume ATS Parser")]},
    {kicker:"Ongoing study",title:"Current study",prose:"My current focus is algorithm practice and writing maintainable backend code.",topics:["Clean interfaces","Data structures","Testing and maintainability","Language-specific performance tradeoffs"]},
  ]},
  {numeral:"II",slug:"backend",latin:"Architectura Systematum",title:"The Book of Backend Engineering",spine:"Backend",leather:"#242321",edge:"#10100f",gold:"#c7a66c",height:100,symbol:"⌘",pages:[
    {kicker:"Applied systems",title:"Backend frameworks",prose:"My backend projects use Express and FastAPI for API development.",topics:["Node.js and Express.js","FastAPI","RESTful APIs","Request validation and application logic"],links:[exhibit("coding-contest-system","Coding Contest Management System"),exhibit("cardiolens-ai","CardioLens AI")]},
    {kicker:"Practical implementation",title:"API and database integration",prose:"The contest system connects a React–TypeScript frontend to Express endpoints and relational MySQL storage. CardioLens exposes research assessments through FastAPI.",topics:["Database integration","Server-side application development","Structured request and response contracts","Relational data integrity"]},
    {kicker:"Design foundations",title:"System design",prose:"I am studying how to separate responsibilities in backend systems.",topics:["Backend architecture","System design fundamentals","Separation of concerns","Data validation and error handling"]},
    {kicker:"Ongoing exploration",title:"Backend topics in study",prose:"I am exploring Flask, caching and distributed service patterns.",topics:["Flask","Caching concepts","Service design","Scalable backend fundamentals"]},
  ]},
  {numeral:"III",slug:"intelligence",latin:"Intelligentia Artificialis",title:"The Book of Artificial Intelligence",spine:"Intelligence",leather:"#173e32",edge:"#0a261f",gold:"#d8b875",height:97,symbol:"◎",pages:[
    {kicker:"Research & modelling",title:"Machine learning",prose:"Explore healthcare AI through structured data, classification and reproducible model evaluation.",topics:["Machine learning and classification","Logistic regression","Predictive modelling","Data preprocessing","Model evaluation"],links:[exhibit("cardiolens-ai","CardioLens AI"),{label:"Chamber of Research",href:"#research-chamber"}]},
    {kicker:"Tools & methods",title:"Python ML tools",prose:"Python-based research tools are used to prepare data, develop classifiers and examine results in an interactive application.",topics:["Scikit-learn","Pandas","NumPy","Streamlit","Matplotlib — evaluation visualization study"]},
    {kicker:"Retrieval & agents",title:"RAG and agents",prose:"The sepsis assistant explores retrieval-augmented generation alongside separate clinical scoring frameworks.",topics:["Retrieval-augmented generation (RAG)","Intelligent agents","Clinical information retrieval","Research interface design"],links:[exhibit("sepsis-early-warning","Sepsis Early Warning")]},
    {kicker:"Ongoing research",title:"Model evaluation",prose:"Study discrimination, calibration, explainability and limitations rather than treating one test result as clinical validation.",topics:["Comparative evaluation","Probability calibration","Feature contribution analysis","External validation as future work"]},
  ]},
  {numeral:"IV",slug:"databases",latin:"Scientia Datorum",title:"The Book of Databases",spine:"Databases",leather:"#22354b",edge:"#111e31",gold:"#d1c49f",height:93,symbol:"▤",pages:[
    {kicker:"Relational foundations",title:"Relational databases",prose:"My database coursework and contest system focus on relational schema design in MySQL.",topics:["MySQL","SQL queries and joins","Relational database design","Database normalization","Constraints and foreign keys"],links:[exhibit("coding-contest-system","Coding Contest Management System")]},
    {kicker:"Applied database engineering",title:"Contest database schema",prose:"The contest system models users, contests, problems, participation and submissions as related entities.",topics:["User, Contest, Problem","Contest_Problem, Participation, Submission","Triggers","Views","Stored functions"]},
    {kicker:"Persistence",title:"Storage technologies",prose:"Alongside relational work, continue exploring document stores and other persistence approaches.",topics:["MongoDB","SQLite","Supabase","Database integration"],links:[exhibit("resume-ats-parser","Resume ATS Parser")]},
    {kicker:"Ongoing study",title:"Database design topics",prose:"Develop a deeper understanding of data integrity, transaction boundaries and query design.",topics:["Schema evolution","Query planning concepts","Indexing fundamentals","Transactions and consistency"]},
  ]},
  {numeral:"V",slug:"algorithms",latin:"Ars Algorithmica",title:"The Book of Algorithms",spine:"Algorithms",leather:"#75502f",edge:"#402615",gold:"#e1c28a",height:100,symbol:"∑",pages:[
    {kicker:"Problem solving",title:"Data structures",prose:"Practice data structures and algorithms through competitive programming and academic problem solving.",topics:["Arrays and hashing","Linked lists","Trees and graphs","Searching and sorting","Algorithmic complexity"]},
    {kicker:"Algorithmic patterns",title:"Problem-solving patterns",prose:"These are patterns I practise in algorithm problems.",topics:["Greedy algorithms","Sliding window","Two pointers","Backtracking","Graph search"],links:[exhibit("treasure-pathfinding","Treasure Hunt Pathfinding")]},
    {kicker:"Competitive practice",title:"Competitive programming",prose:"I practise competitive programming on LeetCode and Codeforces.",topics:["Competitive programming","Timed problem solving","Data structure selection","Complexity analysis"],links:[{label:"LeetCode · sayanbasu2006",href:"https://leetcode.com/u/sayanbasu2006/"},{label:"Codeforces · Uncle_Jack07",href:"https://codeforces.com/profile/Uncle_Jack07"}]},
    {kicker:"Applied study",title:"Search algorithms",prose:"The pathfinding visualizer demonstrates Uniform Cost Search and Greedy Best-First Search through an interactive scenario.",topics:["Uniform Cost Search","Greedy Best-First Search","Search-space exploration","Visualization"],links:[exhibit("treasure-pathfinding","Treasure Hunt Pathfinding")]},
  ]},
  {numeral:"VI",slug:"foundations",latin:"Fundamenta Computationis",title:"The Foundations of Computer Science",spine:"Foundations",leather:"#d2b78d",edge:"#9a7650",gold:"#50351e",height:94,symbol:"◇",pages:[
    {kicker:"Academic foundations",title:"Core coursework",prose:"Computer Science and Engineering coursework establishes a foundation from hardware through software.",topics:["Operating systems","Computer architecture","Object-oriented programming","Theory of computation","Database management systems"]},
    {kicker:"Networks in practice",title:"Computer networking",prose:"Aeronet is a simulated multi-department campus network with segmented traffic and routed communication.",topics:["Computer networks","VLAN segmentation","IEEE 802.1Q trunking","Router-on-a-stick and inter-VLAN routing","Static and default routing"],links:[exhibit("aeronet","Aeronet")]},
    {kicker:"Systems thinking",title:"System design topics",prose:"I am studying system design and distributed systems fundamentals.",topics:["Distributed systems fundamentals — ongoing study","System design","Resource management","Software engineering fundamentals"]},
    {kicker:"Scholarly record",title:"Engineering education",prose:"Undergraduate in Computer Science and Engineering — Core at SRM Institute of Science and Technology.",topics:["Backend engineering","AI and machine learning","Data structures and algorithms","Computer networks","Research-driven development"]},
  ]},
  {numeral:"VII",slug:"instruments",latin:"Instrumenta Artificis",title:"The Engineer’s Instruments",spine:"Instruments",leather:"#333331",edge:"#171717",gold:"#d2ae6d",height:91,symbol:"⚙",pages:[
    {kicker:"Working tools",title:"Development tools",prose:"My usual development workflow uses Git, GitHub and an editor with command-line tools.",topics:["Git and GitHub","VS Code","Development and debugging tools","Command-line workflows"],links:[{label:"GitHub · sayanbasu2006",href:"https://github.com/sayanbasu2006"}]},
    {kicker:"Simulation & research",title:"Simulation and research tools",prose:"Cisco Packet Tracer is used for network simulation; Python-based tooling supports research applications.",topics:["Cisco Packet Tracer","Python development environment","Jupyter — notebook workflows under exploration","Package and dependency management"],links:[exhibit("aeronet","Aeronet")]},
    {kicker:"Practical engineering",title:"Engineering practice",prose:"I use version control and debugging tools to test changes.",topics:["Version control","Reproducible development","Debugging","Application testing"]},
    {kicker:"Ongoing craft",title:"Current study",prose:"I am improving my documentation, testing and development workflows.",topics:["Documentation","Developer workflows","Testing practices","Maintainable architecture"]},
  ]},
];
export const romanPage = (page: number) => ["I","II","III","IV","V","VI","VII","VIII","IX","X"][page] ?? String(page + 1);
