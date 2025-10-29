
const insertBtn = document.querySelector(".input-box_btn");
const inputField =  document.querySelector(".input-box_input");

const todos = [];

insertBtn.addEventListener("click", () => {
    const inputvalue =  inputField.ariaValueMax;

    todos.push (inputvalue);

    console.log(todos);

});