let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function() {
    let li = document.createElement("li");
    li.innerText= inp.value;

    let dltBtn = document.createElement("button");
    dltBtn.innerText="Delete";
    dltBtn.classList.add("delete");
    li.appendChild(dltBtn);
    ul.appendChild(li);
    inp.value="";
});

ul.addEventListener("click", function(event) {
    if (event.target.nodeName == "BUTTON"){
        let liItem = event.target.parentElement;
        liItem.remove();
        console.log("deleted")
    }
});