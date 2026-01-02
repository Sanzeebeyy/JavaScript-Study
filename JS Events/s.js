let button = document.getElementById("btn")


button.addEventListener("click",()=>{
    document.querySelector(".box").innerText = "The content is changed"
})

let gaali = document.createElement("span")

gaali.innerHTML = "Hey you fucky fucker"

button.addEventListener("dblclick",()=>{
    document.querySelector(".container").after(gaali)
})

button.addEventListener("contextmenu",()=>{
    alert("Tu gareeb teri maa ki chu")
})