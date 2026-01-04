function toggleMode(){
    let div = document.querySelector("div")
    let input = document.querySelector("input")
    let btns = document.querySelectorAll("button")
    let checked = document.querySelector(".checkbox").checked;
    switch (checked){
        case true:
            div.id = "calc-body-dark";
            input.id = "text-box-dark";
            
            btns.forEach(el => {
                el.classList.add("btn-dark");
            });
            break;

        case false:
            div.id = "calc-body";
            input.id = "text-box";
            btns.forEach(el => {
                el.classList.remove("btn-dark");
                el.classList.add("btn");
            });
            break;
    }
}

let str = "";
let btn = document.querySelectorAll(".btn");
let input = document.querySelector('input');
Array.from(btn).forEach((button)=>{
    button.addEventListener('click', (e)=>{
        if(e.target.innerHTML=='='){
            str = eval(str);
            input.value=str;
        }
        else if(e.target.innerHTML=='AC'){
            str = "";
            input.value=str;
        }
        else if(e.target.innerHTML=='×'){
            str += "*";
            input.value=str;
        }
        else if(e.target.innerHTML=='÷'){
            str += "/";
            input.value=str;
        }
        else if(e.target.innerHTML=='–'){
            str += "-";
            input.value=str;
        }
        else if(e.target.innerHTML=='•'){
            str += ".";
            input.value=str;
        }
        else if (e.target.innerHTML == '±') {
            if (str.startsWith('-')) {
                str = str.slice(1);
            } else {
                str = '-' + str;
            }
            input.value=str;
        }
        else{
        console.log(e.target);
        str =str+e.target.innerHTML;
        input.value = str;
        }
    })
})