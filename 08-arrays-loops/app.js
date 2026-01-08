let todoArray = []
let input = document.querySelector(".js-input-first")
let output = document.querySelector(".output-div")
let date = document.querySelector(".js-date")
let dateArray = []

function render(){

  let html = ""
  
  for(let i=0;i<todoArray.length;i++){
    html+= `
      <div class="css-div-grid todo-row">
        <div>${todoArray[i]}</div>
        <div>${dateArray[i]}</div>
        <button class="css-del" onclick="del(${i})">Del</button>
      </div>
    `      
    
  }

  output.innerHTML= html


}


function firstButton(){
  if(!date.value){
    alert("Tarih kısmı boş bırakılamaz")
   
  }else{
    todoArray.push(input.value)
  
    dateArray.push(date.value)
    render()
  }

}

function del(index){
  todoArray.splice(index,1)
  console.log(todoArray)
  if(todoArray.length==0){
    html = ""
    render()
  }
  render()
}
