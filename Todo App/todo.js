 let todoList = [];
 displayItems();
 
 function addTodo(){
    let inputText = document.querySelector('#input-placeholdedr');
    let todoItem = inputText.value;
    todoList.push(todoItem);
    inputText.value = '';
    displayItems();
 }


 function displayItems(){
    let displayElement = document.querySelector('.todo-container');
   
    let newHtml = '';
    for(let i = 0; i < todoList.length; i++){
      newHtml += `
      <div>
      <span>${todoList[i]}</span>
      <button onclick="todoList.splice(${i}, 1);
      displayItems(); ">Delete</button>
      </div>
      `;

    }
    displayElement.innerHTML = newHtml;
 }