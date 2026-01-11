let input =document.querySelector("input");
let add = document.querySelector("#add");
let ul = document.querySelector(".tasks");

let task = document.querySelector(".task")

add.addEventListener("click", function(){
    let item = document.createElement("li")
    item.innerText = input.value;   
    let del_btn = document.createElement("button");
    del_btn.innerText = "Delete";
    del_btn.classList.add("delete");
    item.appendChild(del_btn);
    ul.appendChild(item);
    input.value = ""
});

ul.addEventListener("click", function(event){
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
    }
});