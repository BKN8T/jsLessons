const todoArray = []

const inputValueFirst = document.querySelector(".js-input-1")


function addTodoFirst(){
 
    todoArray.push(inputValueFirst.value)
    console.log(todoArray)

    inputValueFirst.value = ""

}
//!-------------------------------------------------------------

const todoArraySecond = []

const inputValueSecond = document.querySelector(".js-input-2")
const output = document.querySelector(".js-output-2")

function addTodoSecond(){
  if (!!inputValueSecond.value){
    todoArraySecond.push(inputValueSecond.value)
    console.log(todoArraySecond)

    inputValueSecond.value = ""
    listValue()
    
  }

}

function listValue() {
  output.innerHTML =""
  for(let index = 0;index<todoArraySecond.length;index++){
    output.innerHTML += `<p>${todoArraySecond[index]} <p>`
      

  }
  
}

//!-------------------------------------------------------------
let todoArrayThird = []


const inputValueThird = document.querySelector(".js-input-3")
const dateInput = document.querySelector(".js-date-input")


function addTodoThird(){
  if(inputValueThird.value && dateInput.value){
    todoArrayThird.push({
      name: inputValueThird.value,
      date: dateInput.value
    })
    
    inputValueThird.value=""
    dateInput.value=""
    listValueThird()

  }

}


function listValueThird(){
  const output = document.querySelector(".js-output-3")
  output.innerHTML = ""
 
  for(let i =0;i<todoArrayThird.length;i++){
    html =`
      <p>${todoArrayThird[i].name}</p>
      <p>${todoArrayThird[i].date}</p>
      <button onclick="del(${i})">Delete</button>
    `
    document.querySelector(".js-output-3").innerHTML+=html

  }

  
}

listValueThird()



function del(i){
  todoArrayThird.splice(i,1)
  listValueThird()
  
}