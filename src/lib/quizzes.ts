export interface Quiz {
    topic: string;
    question: string;
}

export const quizzes: Quiz[] = [
    {
        topic: "React Hooks",
        question: "What is the primary purpose of the `useEffect` hook in React?",
    },
    {
        topic: "Signal Processing",
        question: "Why is a stable signal important for data analysis?",
    },
    {
        topic: "Neuroscience",
        question: "What's the difference between an Alpha and a Beta brainwave?",
    },
    {
        topic: "JavaScript",
        question: "What is a 'Promise' in JavaScript and why is it useful?",
    },
    {
        topic: "CSS",
        question: "What is the difference between `display: none;` and `visibility: hidden;`?",
    },
    {
        topic: "Fun Fact: Biology",
        question: "What is the only mammal capable of true flight?",
    },
    {
        topic: "Fun Fact: Space",
        question: "What is the largest volcano in our solar system, and where is it located?",
    },
    {
        topic: "Fun Fact: History",
        question: "Which ancient civilization used popcorn for decoration and ceremonies?",
    },
];
