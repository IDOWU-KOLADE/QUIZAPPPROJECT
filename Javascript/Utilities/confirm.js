export function confirmQuizStart (quiz, ids,settings2,quiz_screen, categoryName, timerNo,) {
    quiz.addEventListener('click', ()=> {
     const confirm1 = confirm(`Are you sure you want to start this quiz? \nCategory: ${ids.card}\nQuestions: ${ids.btn1}\nTime: ${ids.btn2} minutes`)
     if(confirm1) {
        settings2.classList.add('disappear');
        quiz_screen.classList.remove('disappear');
        categoryName.innerHTML = ids.card;
         timerNo.innerHTML= ids.btn2;
     } else {
        return;
     }
})
}