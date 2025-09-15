const gameData = {
    rounds: [
        {
            id: 1,
            name: "Yeah Science, Rich!",
            description: "Solve 5 short tech riddles",
            symbol: "W",
            characterName: "Walter",
            questionsCount: 5,
            pointsPerQuestion: 5,
            timeLimit: 5,
            questions: [
                {
                    id: 1,
                    type: "multiple",
                    question: "I carry your files without a bag, plug me in and there is no lag.",
                    options: ["SSD", "USB Drive", "RAM", "SD Card"],
                    correct: 1
                },
                {
                    id: 2,
                    type: "multiple", 
                    question: "I fly without wings, I connect without strings, I am invisible but everywhere.",
                    options: ["Bluetooth", "Wi-Fi", "Infrared", "5G Tower"],
                    correct: 1
                },
                {
                    id: 3,
                    type: "multiple",
                    question: "I am made of pixels, I show you the world. Move your mouse, and my secrets unfold.",
                    options: ["Screen/Monitor", "Graphics Card", "Webcam", "Touchpad"],
                    correct: 0
                },
                {
                    id: 4,
                    type: "multiple",
                    question: "I give devices the power they need, without me, they won’t succeed. What am I?",
                    options: ["Power Bank", "Charger", "Battery", "Solar Panel"],
                    correct: 2
                },
                {
                    id: 5,
                    type: "multiple",
                    question: "I’m old but wise, I count with ease. From bits and bytes to math degrees. What am I?",
                    options: ["Calculator", "Computer", "Slide Rule", "Logarithm Table"],
                    correct: 1
                }
            ]
        },
        {
            id: 2,
            name: "Better Call Saul",
            description: "Convert hexadecimal / octal values into decimal to crack passwords",
            symbol: "S",
            characterName: "Saul",
            questionsCount: 4,
            pointsPerQuestion: 10,
            timeLimit: 5,
            questions: [
                {
                    id: 1,
                    type: "input",
                    question: "Convert binary 111000 to decimal:",
                    correct: "56"
                },
                {
                    id: 2,
                    type: "input",
                    question: "Convert the hexadecimal value FF to decimal:",
                    correct: "255"
                },
                {
                    id: 3,
                    type: "input",
                    question: "Convert binary 1010100 to decimal:",
                    correct: "84"
                },
                {
                    id: 4,
                    type: "input",
                    question: "Convert the hexadecimal value AA to decimal:",
                    correct: "170"
                }
            ]
        },
        {
            id: 3,
            name: "I Am the Danger",
            description: "Symbol-based math puzzle equations",
            symbol: "H",
            characterName: "Hank",
            questionsCount: 5,
            pointsPerQuestion: 15,
            timeLimit: 10,
            questions: [
                {
                    id: 1,
                    type: "input",
                    question: "λ + λ + λ = 27,  \nμ + μ + λ = 23,  \nμ + ω + ω = 14,  \n\nWhat is μμ + ω = ?",
                    explanation: "& = 8, @ = 4, # = 10\nSo: @@ * & + # = 4 * 2 * 8 + 10 = 64 + 10 = 74",
                    correct: "80.5"
                },
                {
                    id: 2,
                    type: "input",
                    question: "A + A + A = 3,  \nB + B + A = 17,  \nB + C + C = 16,  \n\nWhat is BBB / C = ?",
                    explanation: "$ = 5, % = 4, & = 7\nSo: $ + % + & = 5 + 4 + 7 = 16",
                    correct: "222"
                },
                {
                    id: 3,
                    type: "input",
                    question: "★ + ★ + ★ = 6,  \n☆ + ☆ + ★ = 16,  \n☆ + ♣ + ♣ = 17,  \n\nWhat is ★★ + ☆☆ - ♣ = ?",
                    explanation: "☆ = 7, ★ = 5, ◆ = 8.5\nSo: ☆ + ★ + ◆ = 7 + 5 + 8.5 = 20.5",
                    correct: "94"
                },
                {
                    id: 4,
                    type: "input",
                    question: "♠ + ♠ + ♠ = 21, \n♥ + ♥ + ♠ = 13, \n♥ + ♦ + ♦ = 13,  \n\nWhat is ♠ - ♥ + ♦ = ?",
                    explanation: "& = 8, @ = 4, # = 10\nSo: @@ * & + # = 4 * 2 * 8 + 10 = 64 + 10 = 74",
                    correct: "9"
                },
                {
                    id: 5,
                    type: "input",
                    question: "A + A + A = 3,  \nB + B + A = 17,  \nB + C + C = 16,  \n\nWhat is BBB / C = ?",
                    explanation: "$ = 5, % = 4, & = 7\nSo: $ + % + & = 5 + 4 + 7 = 16",
                    correct: "222"
                }
            ]
        },
        {
            id: 4,
            name: "Say My Name",
            description: "Given a small code snippet & input, predict the output",
            symbol: "J",
            characterName: "Jesse",
            questionsCount: 3,
            pointsPerQuestion: 20,
            timeLimit: 15,
            questions: [
                {
                    id: 1,
                    type: "code",
                    question: "What will be the output of this Python code?",
                    code: `x = [1, 2, 3]
x.append(4)
print(x)
`,
                    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4, 1, 2, 3]", "Error"],
                    correct: 1
                },
                {
                    id: 2,
                    type: "code",
                    question: "What will be the output of this JavaScript code?",
                    code: `x = [1, 2, 3]
print(x * 2)
`,
                    options: ["[1 ,2 ,3 ,1 ,2 ,3]", "[1, 2, 3]", "[2, 4, 6]", "Error"],
                    correct: 0
                },
                {
                    id: 3,
                    type: "code",
                    question: "What will be the output of this JavaScript code?",
                    code: `print(len("Hello World"))
`,
                    options: ["10", "11", "12", "Error"],
                    correct: 1
                }

            ]
        },
        {
            id: 5,
            name: "Heisenberg",
            description: "Direct tech GK questions (CEOs, latest innovations, big tech)",
            symbol: "He",
            characterName: "Heisenberg",
            questionsCount: 5,
            pointsPerQuestion: 5,
            timeLimit: 10,
            questions: [
                {
                    id: 1,
                    type: "multiple",
                    question: "Which of the following is an AI assistant developed by Apple?",
                    options: ["Siri", "Alexa", "Cortana", "Google Assistant"],
                    correct: 0
                },
                {
                    id: 2,
                    type: "multiple",
                    question: "Which social media platform was acquired by Microsoft in 2023?",
                    options: ["Facebook", "Twitter", "Instagram", "Snapchat"],
                    correct: 1
                },
                {
                    id: 3,
                    type: "multiple",
                    question: "Which of the following is a version control system?",
                    options: ["Git", "Docker", "Kubernetes", "Jenkins"],
                    correct: 0
                },
                {
                    id: 4,
                    type: "multiple",
                    question: "Which programming language is primarily used for web development frontend?",
                    options: ["Python", "Java", "JavaScript", "C++"],
                    correct: 2
                },
                {
                    id: 5,
                    type: "multiple",
                    question: "Which of the following is NOT an AI chatbot?",
                    options: ["ChatGPT", "Bard", "DALL·E", "Excel"],
                    correct: 3
                }
            ]
        }
    ],
    
    // Breaking Bad quotes for different scenarios
    quotes: {
        correct: [
            "Yeah Science, Rich!",
            "We're gonna make so much money!",
            "That's what I'm talking about!"
        ],
        incorrect: [
            "I am the danger!",
            "You're goddamn right it's wrong!",
            "We need to cook better!"
        ],
        roundComplete: [
            "Say my name.",
            "I am the one who knocks!",
            "Better Call Saul for the next round!"
        ]
    },
    
    // Completion messages based on score
    getCompletionMessage: (score, maxScore) => {
        const percentage = (score / maxScore) * 100;
        
        if (percentage >= 90) {
            return "You are the danger! Perfect chemistry knowledge!";
        } else if (percentage >= 80) {
            return "Yeah Science! You know your stuff, Mr. White would be proud!";
        } else if (percentage >= 70) {
            return "Not bad, but we need to cook better next time!";
        } else if (percentage >= 60) {
            return "Better Call Saul... you need some help!";
        } else {
            return "I am the one who... needs more practice!";
        }
    }
};