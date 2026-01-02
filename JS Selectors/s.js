let bhup_boxes = document.getElementsByClassName("box")

console.log(bhup_boxes)

bhup_boxes[4].style.backgroundColor = "red"

let green_box = document.getElementById("green")
green_box.style.backgroundColor = "green"

document.querySelector(".box").style.backgroundColor="pink"

let boxes = document.querySelectorAll(".box")

boxes.forEach((i) => {
    i.style.backgroundColor="red"
});