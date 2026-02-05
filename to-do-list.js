const tituloLista = document.querySelector(".primeira-classe");
tituloLista.style.backgroundColor = "lightcyan";
//tituloPrincipal.style.fontWeight = "bold";
//tituloPrincipal.style.fontSize = "42px";
//tituloPrincipal.style.padding = "8px"

const body = document.querySelector("body");
//body.appendChild(novoParagrafo);

const forms = document.querySelector("form");
forms.addEventListener("submit", function(event) {
    event.preventDefault()
});


function createTask() {
    const newItenList = document.createElement("li");
    const input = document.getElementById("myInput");
    const inputValue = input.value
    const textSpan = document.createElement("span");
        textSpan.innerText = inputValue;
        newItenList.appendChild(textSpan);


    if (inputValue === "") {
        return;
    }

    const task = document.getElementById("myUL");
    task.appendChild(newItenList);

    input.value = "";

    const deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";

        deleteButton.addEventListener("click", function() {
            newItenList.remove();
        });

        newItenList.appendChild(deleteButton);

    const doneButton = document.createElement("button");
        doneButton.innerText = "Done";

       doneButton.addEventListener("click", function() {
         if (!newItenList.classList.contains("completed")) {
            newItenList.classList.add("completed");
            
        }   setTimeout(function() {
                taskDone(newItenList);
            }, 600);     
    });

        newItenList.appendChild(doneButton);
          
}
        function taskDone (item) {
            const completedTask = document.getElementById("ul-completed");

            item.classList.remove("completed");

            const buttons = item.querySelectorAll("button");
            buttons.forEach(button => button.remove());

            
            completedTask.appendChild(item); 

}

//criar o css e dar o exemplo do que quero


