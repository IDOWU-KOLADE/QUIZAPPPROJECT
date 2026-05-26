            //  MODULES
import { switchScreen , clickedcard, able_option, confirm_able} from "./Utilities/display.js"
import { confirmQuizStart } from "./Utilities/confirm.js";
import { userAnswers } from "./Storage/questions & answers.js";
import { allQuestions } from "./Storage/questions & answers.js";
            //  VARIABLES
const start = document.querySelector('.begin');
const welcome = document.querySelector('.welcome')
const category = document.querySelector('.category')
const settings1 = document.querySelector('.settings1')
const settings2 = document.querySelector('.settings2')
const quiz_screen = document.querySelector('.quiz-screen')
const return1 = document.querySelector('.return1')
const next1 = document.querySelector('.next1')
const next2= document.querySelector('.next2')
const quiz = document.querySelector('.quiz')
const return2 = document.querySelector('.return2')
const return3 = document.querySelector('.return3')
const cards= document.querySelectorAll('.card')
const buttons1 = document.querySelectorAll('.qbtn');
const buttons2 = document.querySelectorAll('.qbtn2');
const options = document.querySelectorAll('.answer-btn');
const questiondiv = document.querySelector('.question-text')
const answer1 = document.querySelector('.answer-btn1');
const answer2 = document.querySelector('.answer-btn2');
const answer3 = document.querySelector('.answer-btn3');
const answer4 = document.querySelector('.answer-btn4');
const categoryName = document.querySelector('.quiz-category');
const timerNo = document.querySelector('.timer-number');
const nextBtn = document.querySelector('.next-question-btn')
const backBtn = document.querySelector('.skip-btn')
const questionProgress = document.querySelector('.quiz-progress')
const questionInfo = document.querySelector('.question-label')
const answersGrid = document.querySelector('.answers-grid')
const submitBtn = document.querySelector('.submit-btn') 
const timerFill = document.querySelector('.timer-fill')
const reviewBtn = document.querySelector('.review-btn');
const retakeBtn = document.querySelector('.retake-btn');
const resultsScreen = document.querySelector('.results-screen');
const newQuizBtn = document.querySelector('.new-quiz-btn');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose = document.getElementById('sidebarClose');
const navHome = document.getElementById('navHome');
const navLeaderboard = document.getElementById('navLeaderboard');
const leaderboardScreen = document.querySelector('.leaderboard-screen');


export const ids = {card: '', btn1: '', btn2: ''}


                            // JAVASCRIPT

                  // Responsible from switching from one page to another.
switchScreen(start,welcome,category)
switchScreen(return1,category,welcome)
switchScreen(next1,category,settings1)
switchScreen(return2,settings1,category)
switchScreen(next2,settings1,settings2)
switchScreen(return3,settings2,settings1);
            //    Responsible for checking if the user is ready for the quiz or not and changing screen to quiz screen
confirmQuizStart(quiz,ids,settings2,quiz_screen,categoryName,timerNo);










// Control cards active and passive state
clickedcard(cards,'card', 'cardId', ids);
// Monitors how next button for the category section acts when cards are active or passive
able_option(cards, next1);
// reconfirms on clciking each of the card to effect necessary chnages on the next button
confirm_able(cards, next1);
next1.disabled = true;
next2.disabled = true;

clickedcard(buttons1, 'btn1', 'questionId', ids);
able_option(buttons1, next2);
confirm_able(buttons1,next2)

clickedcard(buttons2, 'btn2', 'timeId', ids);
able_option(buttons2,quiz);
confirm_able(buttons2,quiz);



// QUIZ JS


// ===================== SIDEBAR & LEADERBOARD =====================

// All main screens — used to hide/show properly
const allScreens = [welcome, category, settings1, settings2, quiz_screen, resultsScreen, leaderboardScreen];
console.log('screens:', allScreens); 
function openSidebar() {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
}
function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
 // New way - destructuring swap ✅
[array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    }
    return array;
}

let selectedQuestions = [];
let Questions= [];
let Options= [];
let RightOption = [];
let currentIndex = 0;


quiz.addEventListener('click', () => {
     document.querySelector('.logo-link').style.pointerEvents = 'none';
        document.querySelector('.hamburger-btn').style.pointerEvents = 'none';
     // Clear arrays before repopulating
    Questions = [];
    Options = [];
    RightOption = [];
    selectedQuestions = []; 
    const rawQuestions = allQuestions[ids.card];
    selectedQuestions = shuffleArray([...rawQuestions]).slice(0, Number(ids.btn1));

    selectedQuestions.forEach((questionItem)=> {
   Questions.push(questionItem.question);
  Options.push(questionItem.answers)
  RightOption.push(questionItem.correct);
})
loadQuestion(0);
updatevalues();
 startTimer();
});
let timerInterval;

let timerExpired = false;
function startTimer() {
    const totalSeconds = Number(ids.btn2) * 60;
    let secondsLeft = totalSeconds;
    const circumference = 264;

    timerInterval = setInterval(() => {
        secondsLeft--;

        const minutesLeft = Math.ceil(secondsLeft / 60);
        timerNo.innerHTML = minutesLeft;

        const progress = secondsLeft / totalSeconds;
        timerFill.style.strokeDashoffset = circumference * (1 - progress);

        if (secondsLeft <= 60) {
            timerFill.classList.add('urgent');
        }

        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            timerExpired = true; // mark timer as expired
            submitBtn.click();
        }

    }, 1000);
}

function loadQuestion (index) {
const shuffledOptions = shuffleArray([...Options[index]]);

answersGrid.innerHTML = `
    <button class="answer-btn answer-btn1" data-answer-id='${shuffledOptions[0]}'>${shuffledOptions[0]}</button>
    <button class="answer-btn answer-btn2" data-answer-id='${shuffledOptions[1]}'>${shuffledOptions[1]}</button>
    <button class="answer-btn answer-btn3" data-answer-id='${shuffledOptions[2]}'>${shuffledOptions[2]}</button>
    <button class="answer-btn answer-btn4" data-answer-id='${shuffledOptions[3]}'>${shuffledOptions[3]}</button>
`

    questiondiv.innerHTML = Questions[index];


        const freshOptions = document.querySelectorAll('.answer-btn');
        // This checks if the button has been selected before by the users and adds actice class if so
        freshOptions.forEach((btn) => {
    if (btn.dataset.answerId === userAnswers[currentIndex]) {
        btn.classList.add('active');
    }
});
        
        freshOptions.forEach((btn) => {
    btn.addEventListener('click', () => {

            if (btn.classList.contains('active')) {
                btn.classList.remove('active');
                userAnswers[currentIndex]='';
            } else {
                freshOptions.forEach((button)=> {
                button.classList.remove('active')
                })
                btn.classList.add('active');
                userAnswers[currentIndex]= btn.dataset.answerId;
            }
    });
})
}


function showReview() {
    const freshOptions = document.querySelectorAll('.answer-btn');

    // disable all buttons
    freshOptions.forEach((btn) => {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';

        const thisAnswer = btn.dataset.answerId;
        const userPick = userAnswers[currentIndex];
        const correctAnswer = RightOption[currentIndex];

        if (thisAnswer === correctAnswer) {
            btn.classList.add('correct');
        } else if (thisAnswer === userPick && userPick !== correctAnswer) {
            btn.classList.add('wrong');
        }
    });
}

let isReviewing = false;

reviewBtn.addEventListener('click', () => {
    isReviewing = true;
    resultsScreen.classList.add('disappear');
    quiz_screen.classList.remove('disappear');
    currentIndex = 0;
    loadQuestion(0);
    updatevalues();
    showReview();

      // change submit button to "Back to Results"
    submitBtn.innerHTML = 'Back to Results <i class="fa-solid fa-arrow-right"></i>';
});

newQuizBtn.addEventListener('click', () => {
    // hide results, show category
    resultsScreen.classList.add('disappear');
    category.classList.remove('disappear');

    // reset everything
    currentIndex = 0;
    userAnswers.length = 0;
    timerExpired = false;
    isReviewing = false;
    Questions = [];
    Options = [];
    RightOption = [];
    selectedQuestions = [];

    // reset timer visuals
    clearInterval(timerInterval);
    timerFill.style.strokeDashoffset = 0;
    timerFill.classList.remove('urgent');

    // reset submit button
    submitBtn.innerHTML = 'Submit <i class="fa-solid fa-flag-checkered"></i>';

    // re-enable logo
    document.querySelector('.logo-link').style.pointerEvents = 'auto';

    // deselect the previously active card
    cards.forEach(card => card.classList.remove('active'));
    next1.disabled = true;
});

retakeBtn.addEventListener('click', () => {
    // switch screens
    resultsScreen.classList.add('disappear');
    quiz_screen.classList.remove('disappear');

    // reset index and answers
    currentIndex = 0;
    userAnswers.length = 0;
    timerExpired = false;
    isReviewing = false;

    // reset timer
    clearInterval(timerInterval);
    timerFill.style.strokeDashoffset = 0;
    timerFill.classList.remove('urgent');
    timerNo.innerHTML = ids.btn2;

    // reset progress bar
    document.querySelector('.progress-bar-fill').style.width = '10%';

    // reset submit button text just in case
    submitBtn.innerHTML = 'Submit <i class="fa-solid fa-flag-checkered"></i>';

    // load from question 1 and restart timer
    loadQuestion(0);
    updatevalues();
    startTimer();
});


nextBtn.addEventListener('click', ()=> {
    if (currentIndex < Questions.length - 1) {
        currentIndex++;
        loadQuestion(currentIndex);
        updatevalues();
        if (isReviewing) showReview();
    }
})

backBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion(currentIndex);
        updatevalues();
        if (isReviewing) showReview();
    }
});

function launchConfetti() {
    const colors = ['#2563eb', '#0ea5e9', '#facc15', '#7c3aed', '#22c55e', '#ef4444'];
    const container = document.querySelector('.results-screen');

    for (let i = 0; i < 120; i++) {
        const piece = document.createElement('div');
        piece.style.cssText = `
            position: fixed;
            width: ${Math.random() * 8 + 6}px;
            height: ${Math.random() * 8 + 6}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -10px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
            opacity: 1;
            pointer-events: none;
            z-index: 9999;
            animation: confettiFall ${Math.random() * 2 + 2}s ease-in ${Math.random() * 1.5}s forwards;
        `;
        document.body.appendChild(piece);

  
        piece.addEventListener('animationend', () => piece.remove());
    }
}

function updatevalues () {
      const answered = userAnswers.filter(answer => answer !== '' && answer !== undefined && answer !== null).length;
questionProgress.innerHTML = `Question ${currentIndex+1} of ${ids.btn1} · ${answered} answered`;
        questionInfo.innerHTML= `Question ${currentIndex+1}`;


        const progressBar = document.querySelector('.progress-bar-fill');
    const percentage = ((currentIndex + 1) / Questions.length) * 100;
    progressBar.style.width = `${percentage}%`;

     if (currentIndex === 0) {
        backBtn.style.visibility = 'hidden';
    } else {
        backBtn.style.visibility = 'visible';
    }

    // hide next button on last question
    if (currentIndex === Questions.length - 1) {
        nextBtn.style.visibility = 'hidden';
    } else {
        nextBtn.style.visibility = 'visible';
    }
}


submitBtn.addEventListener('click', () => {

    if (isReviewing) {
        quiz_screen.classList.add('disappear');
        resultsScreen.classList.remove('disappear');
        isReviewing = false;
        submitBtn.innerHTML = 'Submit <i class="fa-solid fa-flag-checkered"></i>';
        document.querySelector('.logo-link').style.pointerEvents = 'auto';
        return;
    }

    if (!timerExpired) {
        const unanswered = Questions.length - userAnswers.filter(answer => answer !== '' && answer !== undefined && answer !== null).length;
        
        const message = unanswered > 0 
            ? `You have ${unanswered} unanswered question(s). Are you sure you want to submit?`
            : 'Are you sure you want to submit?';

        const confirmed = confirm(message);
        if (!confirmed) return;
    }

    // calculate score and show results
    let score = 0;
    RightOption.forEach((currentAnswer, Index) => {
        if (userAnswers[Index] === currentAnswer) {
            score++;
        }
    });

    clearInterval(timerInterval);
    quiz_screen.classList.add('disappear');
    resultsScreen.classList.remove('disappear');
    document.querySelector('.logo-link').style.pointerEvents = 'auto';
    document.querySelector('.hamburger-btn').style.pointerEvents = 'auto'; 
   
    const total = Questions.length;
    const percentage = Math.round((score / total) * 100);
    document.querySelector('.score-fraction').innerHTML = `${score}/${total}`;
    document.querySelector('.results-percentage').innerHTML = `${percentage}%`;
document.querySelector('.results-title').innerHTML = `${ids.card} — Quiz Completed!`;  
const storageKey = `highscore_${ids.card}_${ids.btn1}`;
const previousBest = localStorage.getItem(storageKey);
if (!previousBest || score > Number(previousBest)) {
    localStorage.setItem(storageKey, score);
}
const bestScore = Math.max(score, Number(previousBest) || 0);
document.querySelector('.results-highscore').innerHTML = `Best: ${bestScore}/${total}`;
    let feedback;
    if (percentage >= 80) { feedback = 'Excellent! 🎉';launchConfetti(); }
    else if (percentage >= 50) { feedback = 'Good effort! 👍'; }
    else { feedback = 'Keep trying! 💪'; }
    document.querySelector('.results-feedback').innerHTML = feedback;
});


hamburgerBtn.addEventListener('click', openSidebar);
sidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

// HOME button
navHome.addEventListener('click', () => {
    closeSidebar();

allScreens.forEach(s => { if (s) s.classList.add('disappear'); }); 
    welcome.classList.remove('disappear');
    navHome.classList.add('active-link');
    navLeaderboard.classList.remove('active-link');

    // reset everything cleanly
    clearInterval(timerInterval);
    currentIndex = 0;
    userAnswers.length = 0;
    timerExpired = false;
    isReviewing = false;
    Questions = [];
    Options = [];
    RightOption = [];
    selectedQuestions = [];
    timerFill.style.strokeDashoffset = 0;
    timerFill.classList.remove('urgent');
    submitBtn.innerHTML = 'Submit <i class="fa-solid fa-flag-checkered"></i>';
    document.querySelector('.logo-link').style.pointerEvents = 'auto';
    document.querySelector('.hamburger-btn').style.pointerEvents = 'auto'; 
    cards.forEach(card => card.classList.remove('active'));
    next1.disabled = true;
});

// LEADERBOARD button
navLeaderboard.addEventListener('click', () => {
    closeSidebar();
    allScreens.forEach(s => { if (s) s.classList.add('disappear'); }); 
    leaderboardScreen.classList.remove('disappear');
    navLeaderboard.classList.add('active-link');
    navHome.classList.remove('active-link');
    loadLeaderboard();
});

function loadLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    const empty = document.getElementById('leaderboardEmpty');
    tbody.innerHTML = '';

  
    const entries = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('highscore_')) {
const withoutPrefix = key.replace('highscore_', '');
const lastUnderscoreIndex = withoutPrefix.lastIndexOf('_');
const questionCount = withoutPrefix.slice(lastUnderscoreIndex + 1);
const categoryName = withoutPrefix.slice(0, lastUnderscoreIndex);
            const bestScore = Number(localStorage.getItem(key));
            const pct = Math.round((bestScore / Number(questionCount)) * 100);
            entries.push({ categoryName, questionCount, bestScore, pct });
        }
    }

    if (entries.length === 0) {
        empty.classList.add('visible');
        return;
    }

    empty.classList.remove('visible');

    // sort by percentage descending
    entries.sort((a, b) => b.pct - a.pct);

    entries.forEach(entry => {
        const pctClass = entry.pct >= 80 ? 'pct-high' : entry.pct >= 50 ? 'pct-mid' : 'pct-low';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.categoryName}</td>
            <td>${entry.questionCount} questions</td>
            <td class="score-cell">${entry.bestScore}/${entry.questionCount}</td>
            <td class="pct-cell ${pctClass}">${entry.pct}%</td>
        `;
        tbody.appendChild(row);
    });
}











