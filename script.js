let btInp = document.getElementById(`btInp`)
let btH2 = document.getElementById(`btH2`)
btInp.onkeyup =function(){
    btH2.textContent =btoa(btInp.value)
}
let atInp = document.getElementById(`atInp`)
let atH2 = document.getElementById(`atH2`)
atInp.onkeyup = function(){
    atH2.textContent = atob(atInp.value)
}

