let bfrbtn = document.querySelector(".before");
let listItem = document.querySelector("li");
let aftrbtn = document.querySelector(".after");
let input = document.querySelector("#input");
let tskBtn = document.querySelector("#box1");
let tskContainer = document.querySelector(".Task-Container");


tskBtn.onclick = () => {
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.innerText = input.value;
    let chkBtn = document.createElement("button");
    let delBtn = document.createElement("button");
    delBtn.innerText = "⨯";
    chkBtn.setAttribute("class","before");
    chkBtn.addEventListener("click",() => {
        span.classList.toggle("check");
        if(span.getAttribute("class") == "check"){
              chkBtn.innerText = "✓";
        }else{
            chkBtn.innerText = "";
        }
        
    });
    delBtn.setAttribute("class","after");
    delBtn.addEventListener("click",() => {
        li.remove();
    });
    li.appendChild(chkBtn);
    li.appendChild(span);
    li.appendChild(delBtn);
    tskContainer.appendChild(li);
    input.value = "";
}



