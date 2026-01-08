let emotUser = ""
let score =  JSON.parse(localStorage.getItem('score'))

if(!score){
  score= {
    wins:0,
    losses:0,
    ties:0
  }
}
function resetScore(){
  score.wins=0;score.losses=0;score.ties=0;
  localStorage.removeItem('score');
  document.querySelector(".text-score").innerHTML=`${"Wins: "+score.wins+" Losses: "+score.losses+" Ties: "+score.ties}`
}
let isAutoPlaying = false
let intervalID ;
function autoplay(){

  const auto =document.querySelector(".js-autoplay")
  
  
  if(!isAutoPlaying){
  intervalID = setInterval(function(){
    const usrIn = pickComputerMove();
    game(usrIn)

  },1000)
    isAutoPlaying=true
    auto.textContent="Stop"
  }else{
    clearInterval(intervalID)
    isAutoPlaying=false
    auto.textContent="Auto Play"
  }


}


function pickComputerMove(){
    let move = " ";
    
    while(true){
      let rnumber = Math.floor(Math.random()*3)
      
      if(rnumber==0){
        move = "Rock"
        
        return move;
      }
      if(rnumber==1){
      move = "Paper"
      return move;
      }
      if(rnumber==2){
      move="Scissors"
      return move;
      }
    }
  }









function game(userInput){
  let userEmoji = ""

  if(userInput=="Rock"){
    userEmoji = "✊"
  }
  if(userInput=="Scissors"){
    userEmoji ="✌️"
  }
  if(userInput=="Paper"){
    userEmoji = "✋"
  }

  

  function _score(){
    
    
    document.querySelector(".text-score").innerHTML=`You picked ${userEmoji} Computer picked ${cmptrEmoji}\n${"<br>"+"Wins: "+score.wins+" Losses: "+score.losses+" Ties: "+score.ties}`;
    localStorage.setItem('score',JSON.stringify(score))

}


  let cmptrMove= pickComputerMove()
  let cmptrEmoji =""

  if(cmptrMove=="Rock"){
    cmptrEmoji = "✊"
  }
  if(cmptrMove=="Scissors"){
    cmptrEmoji ="✌️"
  }
  if(cmptrMove=="Paper"){
    cmptrEmoji = "✋"
  }











    if(userInput=="Rock"){
    
    if (cmptrMove=="Rock"){
      score.ties+=1;
      _score()
    }
    if(cmptrMove=="Paper"){
      score.losses+=1
      _score()

    }
    if(cmptrMove=="Scissors"){
      score.wins+=1
      _score()
    }

    }
    if(userInput=="Paper"){
    if (cmptrMove=="Rock"){
      score.wins+=1;
      _score()
    }
    if(cmptrMove=="Paper"){
      score.ties+=1
      _score()

    }
    if(cmptrMove=="Scissors"){
      score.losses+=1
      _score()
    }

    }
    if(userInput=="Scissors"){
    if (cmptrMove=="Rock"){
      score.losses+=1;
      _score()
    }
    if(cmptrMove=="Paper"){
      score.wins+=1
      _score()

    }
    if(cmptrMove=="Scissors"){
      score.ties+=1
      _score()
    }
    }
  
}





