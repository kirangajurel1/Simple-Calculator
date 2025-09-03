const faDeleteLeft = document.querySelector(".fa-delete-left");
let string = ""
let button = document.querySelectorAll(".button");
Array.from(button).forEach((button) => {
    button.addEventListener("click",(e) => {
        if(e.target.innerHTML === "="){
            try {
            string = string.replace(/x/g, "*"); //this is string method which replace x(/x/) "g" means global which search all over string and replace x to *.
            string = eval(string); // Evaluate the string as a mathematical expression
            document.querySelector("input").value = string;
            } catch (error){
                document.querySelector("input").value = "error";
                string = "";
            }
        } else if (e.target.innerHTML === "AC"){
            string = "";
            document.querySelector("input").value = string;
        } else if (e.target.classList.contains("fa-delete-left")) {
            string = string.slice(0, -1); // Remove the last character from the string
            document.querySelector("input").value = string;
        } else {
            string = string + e.target.innerHTML;
            document.querySelector("input").value = string;
        }
    })
})

