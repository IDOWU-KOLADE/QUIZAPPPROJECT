
export function switchScreen (btn, currentPage, pageRequired) {
    btn.addEventListener('click', ()=> {
    currentPage.classList.add('disappear')
    pageRequired.classList.remove('disappear')
})
}
    //   Responsible for displaying the change when each stuff is clicked
export function clickedcard(cards, idvalue, idtobeused, ids) {
    cards.forEach((card)=> {
    card.addEventListener('click', ()=> {
        const id = card.dataset[`${idtobeused}`];
        ids[`${idvalue}`]= id;
        if(card.classList.contains('active')) {
            card.classList.remove('active')
        } else {
                    cards.forEach((card)=> {
                    card.classList.remove('active')
            })
              card.classList.add('active') 
        }
        console.log(ids)
    })
    
})

   }
// Responsible for contolling the active states in relation with disabling the next btn
export function able_option (item, victim) {
let anyactive = false;

item.forEach((card)=> {
    if (card.classList.contains('active')) {
        anyactive= true;
    }

 
})
   if (anyactive === true) {
        victim.disabled= false;
        victim.classList.remove('disabled')
   }else {
        victim.disabled= true;
        victim.classList.add('disabled')
    }
}
// This does what able_option does while even clicking the items themselves
export function confirm_able (item,victim) {
    item.forEach((card)=> {
    card.addEventListener('click', ()=> {
    able_option(item,victim);
    })
})
}


