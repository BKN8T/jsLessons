onload = function(){
  let saved = this.localStorage.getItem("sub")
  let but = this.document.querySelector(".js-subButton")

  if(saved==="Subscribed"){
    but.innerHTML="Subscribed"
    but.classList.add("Subscribed")
  }else{
    but.innerHTML="Subscribe"
    but.classList.remove("Subscribed")
  }

}



function subButton(){
        let but = document.querySelector('.js-subButton')
        if(but.innerHTML==="Subscribe"){
          but.innerHTML="Subscribed"
          but.classList.add("Subscribed")
          localStorage.setItem("sub","Subscribed")
        }else{
          but.innerHTML="Subscribe"
          but.classList.remove("Subscribed")
          localStorage.setItem("sub","Subscribe")
        }
      }

      
      function calcInput(){
        
        const calcInput = document.querySelector('.js-costinput')
        console.log(calcInput.value)
        if(Number(calcInput.value)>=45){
          document.querySelector(".calcSum").innerHTML=`Total price:${calcInput.value}$`

        }else if (Number(calcInput.value)<45&&Number(calcInput.value)>0){
          let sum = Number(calcInput.value)+10
          document.querySelector(".calcSum").innerHTML=`Total Price: ${sum}$<br>+10$ Shipping`
        }else{
          document.querySelector(".calcSum").innerHTML=`Incorrect operation!!`
        }
      }
      
      
     
