let sum = JSON.parse(localStorage.getItem("sum"))

document.querySelector(".js-output-sum").innerHTML=`${sum}`



 if(!sum){
  sum = " "
 }


function calculate(btn){
  
  if(btn.innerText=="="){
   
    sum = eval(sum)
    sum = Number(sum.toFixed(10))
    document.querySelector(".js-output-sum").innerHTML=`=${sum}`
  }else if(btn.innerText!="Clear"){
    sum = String(sum)+String(btn.innerText)
    document.querySelector(".js-output-sum").innerHTML=`${sum}`
  }else{
    sum = " "
    document.querySelector(".js-output-sum").innerHTML=`${sum}`
  }

  localStorage.setItem("sum",JSON.stringify(sum))



}

