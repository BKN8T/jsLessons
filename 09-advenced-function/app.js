let but = document.querySelector(".js-button")
const event = () => console.log(1)

but.addEventListener("click",event )
function hello(){console.log(2)}
but.addEventListener("click", hello)


console.log([1,-3,5].filter((value,index) => {
  if(value>=0){
    return value;
  }else{
    return
  }
}));

//map seçip değişmek için vardır filter sadece filtrlelemk için true yada false alır 
console.log([1,1,3].map((value,index)=>{
  return 
}));
//!map içinde return ile bir değer çağırmazsan undefined döner 