export interface Course {
    id: string;
    name: string;
    description: string;
    projectSlug?: string; // Matches a slug in projects.ts, to link the code
}

export interface CourseGroup {
    title: string;
    courses: Course[];
}

export interface Thesis {
    title: string;
    status: string;
    paragraphs: string[];
}

export interface Education {
    id: string;
    slug: string; // URL-friendly slug
    title: string;
    university: string;
    startDate: string;
    endDate: string;
    description: string; // Brief intro for the detail page
    thesis?: Thesis;
    courseGroups: CourseGroup[];
}

export const educationData: Education[] = [
    {
        id: "msc-cs",
        slug: "msc-cs",
        title: "MSc Computer Science",
        university: "International University of Applied Sciences",
        startDate: "Jan 2023",
        endDate: "Present",
        description:
            "I am studying for this degree while working full-time as a software engineer. The courses are finished, and only the thesis remains.",
        thesis: {
            title: "Teaching Transformers to Read Equations",
            status: "In progress, due August 2027",
            paragraphs: [
                "I am training transformer models from scratch, fine-tuning existing ones and building test harnesses to compare them. Their job is to turn mathematical equations written in LaTeX into plain English.",
                "The goal is to understand how transformers work on the inside, and which design decisions make the biggest difference on this task. Text-to-speech often gets equations wrong, so better transcriptions could help people who learn by listening.",
            ],
        },
        courseGroups: [
            {
                title: "Projects",
                courses: [
                    {
                        id: "software-engineering-2",
                        name: "Project: Software Engineering",
                        description:
                            "I built a full-stack quiz app to learn Rust and its web tools, then deployed it to the cloud with Docker. It taught me to turn requirements into user stories, cut scope when time is short and write tests before code. I also learned how much effort it takes to build with tools you have never used before.",
                        projectSlug: "rust-quiz-app",
                    },
                    {
                        id: "computer-science-1",
                        name: "Project: Computer Science",
                        description:
                            "I built a fact checker for social media posts by fine-tuning a language model and having it search for evidence. The hardest lesson was how messy real language is: slang, spelling mistakes and words like “it” or “she” quickly lose their meaning out of context.",
                        projectSlug: "autonomous-fact-checker",
                    },
                ],
            },
            {
                title: "AI and Data",
                courses: [
                    {
                        id: "python-1",
                        name: "Programming with Python",
                        description:
                            "I wrote a program that loads several datasets, stores them in a database, runs calculations and plots the results. It took me deeper into the language, including decorators, protocols, abstract classes and automated tests, and introduced me to machine learning with scikit-learn.",
                    },
                    {
                        id: "data-science-1",
                        name: "Data Science",
                        description:
                            "How raw data becomes something useful: collecting it, cleaning it and choosing the right technique. It also covered how to tell whether a model helps the business, not just whether it scores well, and how our own biases can mislead us.",
                    },
                    {
                        id: "artificial-intelligence-1",
                        name: "Artificial Intelligence",
                        description:
                            "The history of AI, from early expert systems and the Prolog language to modern language and vision systems. It covered why past waves of excitement faded, what AI borrows from brain science, and where it is used today, such as in medicine and finance.",
                    },
                    {
                        id: "big-data-1",
                        name: "Big Data Technologies",
                        description:
                            "I presented on two ways to process large amounts of data: in scheduled batches, or continuously as it arrives. I learned to weigh speed against cost and complexity, and when each approach is the better fit.",
                    },
                    {
                        id: "machine-learning-1",
                        name: "Machine Learning",
                        description:
                            "The main families of machine learning and how to choose between them. Topics included clustering, regression, support vector machines, decision trees and genetic algorithms, along with the trade-offs of each.",
                    },
                    {
                        id: "deep-learning-1",
                        name: "Deep Learning",
                        description:
                            "How neural networks are built and trained. I presented on shortcut learning, where a model scores well in testing by picking up the wrong patterns, then fails in the real world. A key lesson: more data alone does not fix it.",
                    },
                ],
            },
            {
                title: "Maths and Theory",
                courses: [
                    {
                        id: "advanced-mathematics-1",
                        name: "Advanced Mathematics",
                        description:
                            "The maths underneath machine learning: calculus with many variables, vectors, matrices and tensors. It also covered Fourier transforms, which break a signal into simple waves, and information theory, which measures uncertainty.",
                    },
                    {
                        id: "statistics-1",
                        name: "Advanced Statistics",
                        description:
                            "I worked through problems by hand and in Python, covering probability, hypothesis testing, regression and Bayesian estimates. I learned how to choose a model for uncertain data, and how to stop it from fitting the noise.",
                    },
                    {
                        id: "algorithmics-1",
                        name: "Algorithmics",
                        description:
                            "How to design algorithms, show that they are correct and compare how well they scale. It also covered the limits of computing: problems that take too long to solve, and problems that no computer can solve at all.",
                    },
                    {
                        id: "quantum-computing-1",
                        name: "Quantum Computing",
                        description:
                            "I presented on Grover’s search algorithm and used it to solve a tiny Sudoku on a simulated quantum computer. I learned how quantum programs work, and why a speed-up that is proven on paper may still not be practical on real machines.",
                    },
                ],
            },
            {
                title: "Systems and Security",
                courses: [
                    {
                        id: "software-engineering-1",
                        name: "Software Engineering: Software Processes",
                        description:
                            "The different ways teams plan and build software, from waterfall to agile. I presented on what an ideal Scrum sprint looks like, why sprints drift from the plan and how a team can bring them back on track.",
                    },
                    {
                        id: "cyber-security-1",
                        name: "Cyber Security and Data Protection",
                        description:
                            "I compared three ways to protect personal data: encrypting it, removing identities completely, or replacing them with codes. Each one balances privacy against how useful the data still is, so the right choice depends on the job.",
                    },
                    {
                        id: "distributed-systems-1",
                        name: "Networks and Distributed Systems",
                        description:
                            "How computers talk to each other, from cables and signals up to the protocols behind the web. It also covered how many machines work together as one system, and how they keep their data in step.",
                    },
                    {
                        id: "blockchain-1",
                        name: "Blockchain",
                        description:
                            "I wrote about why blockchains struggle to grow and compared the main solutions, using the Stellar network as a case study. I learned that speed, security and decentralisation pull against each other, so every solution gives something up.",
                    },
                ],
            },
            {
                title: "Seminars",
                courses: [
                    {
                        id: "computer-science-society-1",
                        name: "Computer Science and Society",
                        description:
                            "I researched how anonymous technology affects society, looking at social media, the dark web and cryptocurrency. The same tools that protect people’s privacy can also shield those who cause harm.",
                    },
                    {
                        id: "computer-science-2",
                        name: "Current Topics in Computer Science",
                        description:
                            "I wrote about when blockchain is worth adding to an AI system. My answer: only when several parties need to share data but do not trust each other. Otherwise, an ordinary database is the better tool.",
                    },
                ],
            },
        ],
    },
    {
        id: "bsc-actuarial",
        slug: "bsc-actuarial",
        title: "BSc Actuarial Science & Economics",
        university: "The State University of New York at Albany (UAlbany)",
        startDate: "August 2011",
        endDate: "21 December 2013",
        description:
            "Foundation in actuarial science and economics with strong mathematical background. This degree provided the analytical thinking and problem-solving skills that naturally led to a career in software engineering.",
        courseGroups: [
            {
                title: "Courses",
                courses: [
                    {
                        id: "actuarial-math",
                        name: "Actuarial Mathematics",
                        description: "Core actuarial concepts including life contingencies and risk modeling.",
                    },
                    {
                        id: "economics",
                        name: "Microeconomics & Macroeconomics",
                        description: "Economic principles and their real-world applications.",
                    },
                    {
                        id: "probability",
                        name: "Probability & Statistics",
                        description: "Statistical methods and probability theory for risk analysis.",
                    },
                    {
                        id: "finance",
                        name: "Financial Mathematics",
                        description: "Mathematical models for financial derivatives and portfolio management.",
                    },
                    {
                        id: "computer-basics",
                        name: "Computational Methods",
                        description:
                            "Introduction to computing and programming for solving mathematical problems.",
                    },
                ],
            },
        ],
    },
];

export function getEducationBySlug(slug: string): Education | undefined {
    return educationData.find((edu) => edu.slug === slug);
}

export function getAllEducationSlugs(): string[] {
    return educationData.map((edu) => edu.slug);
}

export function countCourses(education: Education): number {
    return education.courseGroups.reduce((total, group) => total + group.courses.length, 0);
}
