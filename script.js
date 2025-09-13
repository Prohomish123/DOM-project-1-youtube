var image = document.querySelector('img')
var button = document.querySelector('button')
var h5 = document.querySelector('h5')
var flag = 0
button.addEventListener("click", function(){
    if(flag == 0){
    h5.innerHTML = "Friends"
    h5.style.color = "white"
    h5.style.backgroundColor = "green"
    button.innerHTML = "Remove Friend"
    button.style.backgroundColor = "pink"
    button.style.color = "Red"
    flag = 1
    }else{
        h5.innerHTML = "Strangers"
    h5.style.color = "Red"
    h5.style.backgroundColor = "pink"
    button.innerHTML = "Add Friend"
    button.style.backgroundColor = "Green"
    button.style.color = "White"
    flag = 0
    }
})