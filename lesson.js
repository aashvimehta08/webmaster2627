
const moduleLessons = {
    1: [
        {
            type: "article",
            title: "WHAT IS ARTIFICIAL INTELLIGENCE?",
            author: "BY BRAINGAINZ TEAM",
            imageText: "Diagram showing Narrow AI vs General AI",
            body: `Artificial Intelligence (AI) refers to computer systems designed to perform tasks that normally require human intelligence. These tasks include recognizing speech, identifying patterns in images, translating languages, and making decisions based on data.

Unlike traditional computer programs that follow strict step-by-step rules written by a programmer, modern AI systems learn from examples. When you feed an AI thousands of photos of cats and dogs, it gradually learns the patterns that distinguish one from the other without anyone explicitly programming what whiskers or floppy ears look like.

Today, almost all AI we interact with is "Narrow AI"—meaning it is trained to excel at one specific task, like recommending videos, filtering spam emails, or generating text. Understanding how these tools learn helps us use them effectively and spot their limitations.`
        },
        {
            type: "quiz",
            title: "MINI QUIZ [1.1-1.2]",
            questions: [
                {
                    q: "How does modern AI learn?",
                    options: ["By following rigid human-written rules only", "By finding patterns in large amounts of data", "By reading minds", "It already knows everything automatically"],
                    answer: 1
                },
                {
                    q: "What type of AI powers recommendation algorithms and voice assistants today?",
                    options: ["General AI", "Superintelligent AI", "Narrow AI", "Mechanical AI"],
                    answer: 2
                },
                {
                    q: "Which of these is an example of pattern recognition in AI?",
                    options: ["A calculator adding 2 + 2", "An email filter detecting spam messages", "A light switch turning on a lamp", "Saving a file to a folder"],
                    answer: 1
                }
            ]
        },
        {
            type: "article",
            title: "HOW MACHINE LEARNING WORKS",
            author: "BY BRAINGAINZ TEAM",
            imageText: "Training Data → Model → Prediction flowchart",
            body: `Machine Learning is the core engine behind most modern AI tools. It works in three main stages: Data Collection, Training, and Testing.

First, developers gather a large dataset. If the goal is to predict weather, the dataset might include decades of temperature, humidity, and wind speed records. Second, during training, the algorithm makes guesses on the data and adjusts its internal math whenever it gets an answer wrong.

Finally, the model is tested on brand-new data it has never seen before to make sure it actually learned the underlying patterns rather than just memorizing the training examples.`
        },
        {
            type: "quiz",
            title: "MODULE 1 QUIZ [1.1-1.4]",
            questions: [
                {
                    q: "What are the three main stages of Machine Learning?",
                    options: ["Coding, Printing, Deleting", "Data Collection, Training, Testing", "Guessing, Hoping, Launching", "Input, Output, Restart"],
                    answer: 1
                },
                {
                    q: "Why do developers test an AI model on unseen data?",
                    options: ["To verify it learned patterns rather than memorizing answers", "To delete old files", "To make the computer run hotter", "Because training data is illegal to use twice"],
                    answer: 0
                }
            ]
        }
    ],

    2: [
        {
            type: "article",
            title: "INTRODUCTION TO AI PROMPTING",
            author: "BY BRAINGAINZ TEAM",
            imageText: "Example of a vague prompt compared to a detailed prompt",
            body: `AI tools respond to instructions called prompts. A prompt is the text, question, or command a user provides to guide an AI system toward a desired result.

The quality of a prompt can significantly influence the quality of an AI-generated response. For example, asking an AI to "write about biology" provides very little direction. In contrast, asking it to "explain how DNA replication works to a high school biology student in three paragraphs" gives the AI a clearer task and audience.

Effective prompts are specific, direct, and provide enough context for the AI to understand what the user needs. Including relevant background information, explaining the intended audience, and describing the desired format can all improve the response.

Prompting is an iterative process. If the first response is not quite right, users can refine their instructions, add details, or clarify what they want.`
        },
        {
            type: "quiz",
            title: "MINI QUIZ [2.1-2.2]",
            questions: [
                {
                    q: "What is a prompt in an AI system?",
                    options: ["A computer's hardware", "An instruction or input provided to an AI", "A type of computer virus", "The AI's final response"],
                    answer: 1
                },
                {
                    q: "Which prompt is most likely to produce a useful response?",
                    options: ["Tell me something", "Explain science", "Explain photosynthesis to a middle school student in three steps", "Write whatever you want"],
                    answer: 2
                },
                {
                    q: "What should you do if an AI response does not meet your needs?",
                    options: ["Immediately stop using the tool", "Refine your prompt with additional details", "Assume the response is always correct", "Delete the entire conversation"],
                    answer: 1
                }
            ]
        },
        {
            type: "article",
            title: "ADVANCED PROMPTING TECHNIQUES",
            author: "BY BRAINGAINZ TEAM",
            imageText: "Prompt structure diagram showing role, context, task, and format",
            body: `Once you understand basic prompting, you can use more advanced techniques to guide AI responses. One approach is role prompting, where you ask an AI to respond from a particular perspective. For example, asking it to "act as a science tutor" can help establish the tone and level of explanation you need.

Another technique is providing examples. This is sometimes called few-shot prompting. By showing an AI examples of the type of response you want, you give it a clearer pattern to follow.

Breaking complicated tasks into smaller steps can also improve results. Instead of asking an AI to complete a large research assignment all at once, you can ask it to brainstorm topics, organize an outline, and then explain individual concepts.

You can also specify constraints, such as word limits, formatting requirements, or the intended reading level. Combining these techniques helps make AI interactions more efficient and relevant.`
        },
        {
            type: "quiz",
            title: "MODULE 2 QUIZ [2.1-2.4]",
            questions: [
                {
                    q: "What is role prompting?",
                    options: ["Giving an AI a specific perspective or role to adopt", "Changing the AI's programming language", "Deleting previous prompts", "Asking multiple unrelated questions"],
                    answer: 0
                },
                {
                    q: "What does few-shot prompting involve?",
                    options: ["Limiting an AI to a few words", "Providing examples to demonstrate the desired response", "Using AI only a few times", "Removing context from a prompt"],
                    answer: 1
                },
                {
                    q: "Why might you break a complicated task into smaller steps?",
                    options: ["To make the AI forget previous instructions", "To avoid providing context", "To make the task easier to organize and complete", "To prevent the AI from generating responses"],
                    answer: 2
                },
                {
                    q: "Which is an example of adding a constraint to a prompt?",
                    options: ["Explain this", "Write a 150-word explanation using simple language", "Tell me anything", "Generate a random answer"],
                    answer: 1
                }
            ]
        }
    ],

    3: [
        {
            type: "article",
            title: "UNDERSTANDING AI BIAS",
            author: "BY BRAINGAINZ TEAM",
            imageText: "Illustration showing how biased training data can affect AI predictions",
            body: `AI systems learn patterns from the data used to train them. However, when that data contains biases or does not adequately represent different groups of people, an AI system may produce unfair or inaccurate results.

AI bias occurs when an algorithm consistently produces outcomes that disadvantage certain individuals or groups. For example, a hiring algorithm trained primarily on resumes from one demographic group may favor similar applicants while unfairly overlooking equally qualified candidates from other backgrounds.

Bias can enter AI systems in several ways. Training datasets may contain historical inequalities, developers may unintentionally introduce assumptions, or the data collected may exclude certain populations.

Addressing AI bias requires diverse and representative datasets, careful testing, and ongoing evaluation. Human oversight is also important because developers and users must recognize when an AI system produces unfair outcomes.`
        },
        {
            type: "quiz",
            title: "MINI QUIZ [3.1-3.2]",
            questions: [
                {
                    q: "What is AI bias?",
                    options: ["An AI system running slowly", "Systematic unfairness in AI-generated outcomes", "An AI system refusing to answer questions", "A computer hardware malfunction"],
                    answer: 1
                },
                {
                    q: "How can biased training data affect an AI system?",
                    options: ["It can cause unfair or inaccurate predictions", "It always improves accuracy", "It eliminates human error", "It prevents the system from learning"],
                    answer: 0
                },
                {
                    q: "Which approach can help reduce AI bias?",
                    options: ["Using less training data regardless of quality", "Ignoring unexpected outcomes", "Using diverse datasets and evaluating results", "Removing all human oversight"],
                    answer: 2
                }
            ]
        },
        {
            type: "article",
            title: "AI PRIVACY AND SAFETY",
            author: "BY BRAINGAINZ TEAM",
            imageText: "Illustration of personal data protected by a digital shield",
            body: `AI tools can process large amounts of information, including personal and sensitive data. Understanding how this information is collected, stored, and used is essential for protecting individual privacy.

When interacting with AI systems, users should avoid sharing sensitive information such as passwords, financial account details, private medical records, or identifying personal information unless they are using an appropriately protected and authorized system.

Another important concern is data security. Information entered into an AI platform may be stored or processed according to that platform's privacy policies. Users should understand the tool's data practices before submitting confidential information.

AI safety also involves recognizing the limitations of generated content. AI systems can produce inaccurate information, sometimes presenting incorrect claims with confidence. This is particularly important when dealing with medical, legal, financial, or other high-stakes topics.

Responsible AI use means protecting personal information, verifying important claims with reliable sources, and involving qualified people when decisions have significant consequences.`
        },
        {
            type: "quiz",
            title: "MODULE 3 QUIZ [3.1-3.4]",
            questions: [
                {
                    q: "Which situation is an example of AI bias?",
                    options: ["An AI system producing unfair hiring recommendations due to biased training data", "An AI system loading slowly", "An AI system generating a summary", "An AI system translating a sentence"],
                    answer: 0
                },
                {
                    q: "What information should generally NOT be entered into an untrusted AI tool?",
                    options: ["A general question about history", "A request for a recipe", "Your password and private financial information", "A question about mathematics"],
                    answer: 2
                },
                {
                    q: "Why should users verify AI-generated information?",
                    options: ["AI systems cannot process questions", "AI systems can generate inaccurate information", "AI responses are always outdated", "Verification makes AI run faster"],
                    answer: 1
                },
                {
                    q: "Which is an example of responsible AI use?",
                    options: ["Trusting every AI-generated medical recommendation", "Sharing confidential information with any AI tool", "Using AI as the only source for important decisions", "Checking important claims against reliable sources"],
                    answer: 3
                }
            ]
        }
    ]
};


// MODULE AND LESSON SETUP

const params = new URLSearchParams(window.location.search);

const moduleNumber = Number(params.get("mod")) ||
    (document.body.classList.contains("orange-theme") ? 2 :
    document.body.classList.contains("blue-theme") ? 3 : 1);

const lessons = moduleLessons[moduleNumber] || moduleLessons[1];

let currentLessonIndex = 0;
let currentQuestionIndex = 0;
let selectedOption = null;
let score = 0;


// PROGRESS STORAGE

// Progress is stored in the Supabase database via js/progress-bridge.js
// (window.BrainGainzProgress), so it follows the student to any device.

function getProgress() {
    return window.BrainGainzProgress ? window.BrainGainzProgress.getAll() : {};
}

// quiz (optional): { score, total } for quiz results.
function saveProgress(lessonIndex, status, quiz) {
    if (window.BrainGainzProgress) {
        window.BrainGainzProgress.setStatus(moduleNumber, lessonIndex, status, quiz);
    }

    updateSidebarStatus(lessonIndex, status);
}

// If the database save fails, put the sidebar back to the saved value.
window.addEventListener("progress-save-failed", (event) => {
    const { mod, les, previous } = event.detail;

    if (mod === moduleNumber) {
        updateSidebarStatus(les, previous || "NOT STARTED");
        const button = document.getElementById("completeReadingBtn");

        if (button && les === currentLessonIndex) {
            const isComplete = previous === "COMPLETE";
            button.textContent = isComplete ? "✓ Completed" : "Mark as Complete";
            button.classList.toggle("completed", isComplete);
        }
    }
});

function updateSidebarStatus(lessonIndex, status) {
    const sidebarStatus = document.getElementById(`status-${lessonIndex}`);

    if (sidebarStatus) {
        sidebarStatus.textContent = status;
    }
}

function loadProgress() {
    const progress = getProgress();

    for (let i = 0; i < 4; i++) {
        const status = progress[`${moduleNumber}-${i}`];

        // Lessons with no saved progress show NOT STARTED.
        updateSidebarStatus(i, status || "NOT STARTED");
    }
}


// LOAD LESSON


function loadLesson(index) {
    if (index < 0 || index >= lessons.length) return;

    currentLessonIndex = index;
    const lesson = lessons[index];

    // Remember the last lesson opened (for "Continue Learning").
    if (window.BrainGainzProgress) {
        window.BrainGainzProgress.openLesson(moduleNumber, index);
    }

    document.querySelectorAll(".nav-card").forEach((card, i) => {
        card.classList.toggle("active", i === index);
    });

    document.getElementById("contentTitle").textContent = lesson.title;

    if (lesson.type === "article") {
        document.getElementById("authorName").style.display = "inline";
        document.getElementById("authorName").textContent = lesson.author;

        document.getElementById("articleView").style.display = "flex";
        document.getElementById("quizView").style.display = "none";

        const articleBody = document.getElementById("articleBody");

        // Preserve the original article content.
        articleBody.textContent = lesson.body;

        // Add a completion toggle to reading lessons 0 and 2.
        if (index === 0 || index === 2) {
            const completeButton = document.createElement("button");
            completeButton.id = "completeReadingBtn";

            function updateButton() {
                const savedStatus = getProgress()[`${moduleNumber}-${index}`];

                const isComplete =
                    savedStatus === "COMPLETE" ||
                    savedStatus === true;

                completeButton.textContent = isComplete
                    ? "✓ Completed"
                    : "Mark as Complete";

                completeButton.classList.toggle("completed", isComplete);
            }

            completeButton.addEventListener("click", () => {
                const savedStatus = getProgress()[`${moduleNumber}-${index}`];

                const isComplete =
                    savedStatus === "COMPLETE" ||
                    savedStatus === true;

                if (isComplete) {
                    saveProgress(index, "NOT STARTED");
                } else {
                    saveProgress(index, "COMPLETE");
                }

                updateButton();
            });

            updateButton();
            articleBody.appendChild(completeButton);
        }

        document.querySelector("#articleImageBox span").textContent =
            lesson.imageText;

        document.getElementById("submitQuizBtn").style.display = "none";
        document.getElementById("articleScrollArea").scrollTop = 0;

    } else {
        document.getElementById("authorName").style.display = "none";

        document.getElementById("articleView").style.display = "none";
        document.getElementById("quizView").style.display = "flex";
        document.getElementById("submitQuizBtn").style.display = "inline-block";

        currentQuestionIndex = 0;
        score = 0;

        renderQuestion();
    }
}



// RENDER QUIZ QUESTIONS

function renderQuestion() {
    const lesson = lessons[currentLessonIndex];
    const qObj = lesson.questions[currentQuestionIndex];

    selectedOption = null;

    document.getElementById("questionHeader").textContent =
        `Question ${currentQuestionIndex + 1}:`;

    document.getElementById("questionText").textContent = qObj.q;

    document.getElementById("questionProgress").textContent =
        `q. ${currentQuestionIndex + 1}/${lesson.questions.length}`;

    const container = document.getElementById("optionsContainer");

    container.innerHTML = "";

    qObj.options.forEach((optText, idx) => {
        const row = document.createElement("div");

        row.className = "quiz-option";
        row.onclick = () => selectOption(idx, row);

        // Accessibility: reachable with Tab, picked with Enter/Space (see js/a11y.js),
        // and announced to screen readers as a radio option.
        row.tabIndex = 0;
        row.dataset.a11y = "1";
        row.setAttribute("role", "radio");
        row.setAttribute("aria-checked", "false");

        const circle = document.createElement("div");
        circle.className = "radio-circle";

        const text = document.createElement("span");
        text.textContent = optText;

        row.appendChild(circle);
        row.appendChild(text);

        container.appendChild(row);
    });
}


// SELECT ANSWER

function selectOption(idx, element) {
    selectedOption = idx;

    document.querySelectorAll(".quiz-option").forEach(opt => {
        opt.classList.remove("selected");
        opt.setAttribute("aria-checked", "false");
    });

    element.classList.add("selected");
    element.setAttribute("aria-checked", "true");
}


// SUBMIT ANSWER

function submitAnswer() {
    if (selectedOption === null) {
        alert("Pick an option first!");
        return;
    }

    const lesson = lessons[currentLessonIndex];
    const qObj = lesson.questions[currentQuestionIndex];

    if (selectedOption === qObj.answer) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < lesson.questions.length) {
        renderQuestion();

    } else {
        const percent = Math.round(
            (score / lesson.questions.length) * 100
        );

        const result =
            `${score}/${lesson.questions.length} (${percent}%) - COMPLETE`;

        saveProgress(currentLessonIndex, result, {
            score: score,
            total: lesson.questions.length
        });

        document.getElementById("questionHeader").textContent =
            "Quiz Complete!";

        document.getElementById("questionText").textContent =
            `You scored ${score} out of ${lesson.questions.length} (${percent}%).`;

        document.getElementById("optionsContainer").innerHTML = "";

        document.getElementById("questionProgress").textContent = "Done!";

        document.getElementById("submitQuizBtn").style.display = "none";
    }
}


// INITIALIZE PAGE

window.addEventListener("DOMContentLoaded", async () => {
    // Wait for the student's saved progress to load from the database.
    if (window.BrainGainzProgress) {
        await window.BrainGainzProgress.ready;
    }

    loadProgress();

    const startingLesson = Number(params.get("les")) || 0;

    document.getElementById("submitQuizBtn").style.display = "inline-block";

    loadLesson(startingLesson);
});
