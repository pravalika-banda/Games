let maincontainer=document.getElementById("main-container");
let rockBtn=document.getElementById("rockBtn");
let paperBtn=document.getElementById("paperBtn");
let sizerBtn=document.getElementById("scissorsBtn");
let userclickedspan=document.getElementById("userclicked");
let computerclickedspan=document.getElementById("computerclicked")
let resultspan=document.getElementById("result");

let userclicked="";
let Array_options=["rock","paper","scissor"];
let computerchoice=function(){
    let randomindex=Math.floor(Math.random()*3);
    return Array_options[randomindex];
}

let decidewinner=function(userclicked,computerchoice){
    if (userclicked===computerchoice){
        return "tie";
      }
      else if (userclicked==="rock" && computerchoice==="scissor"){
        return "you win";
      }
      else if(userclicked==="scissor" && computerchoice==="paper"){
        return "you win";
     }
     else if (userclicked==="paper" && computerchoice==="rock"){
        return "you win";
     }
     else{
        return "you lose";
     }
}

rockBtn.addEventListener("click",function(){
      userclicked="rock";
      userclickedspan.innerText=userclicked;
      const compchoice=computerchoice();
      console.log(compchoice);

      computerclickedspan.innerText=compchoice;
      const output=decidewinner(userclicked,compchoice);

      resultspan.innerText=output;
})
paperBtn.addEventListener("click",function(){
        userclicked="paper";
        userclickedspan.innerText=userclicked;
        const compchoice=computerchoice();

        computerclickedspan.innerText=compchoice;
        const output=decidewinner(userclicked,compchoice);

        resultspan.innerText=output;
})
scissorsBtn.addEventListener("click",function(){
        userclicked="scissor";
        userclickedspan.innerText=userclicked;
        const compchoice=computerchoice();

        computerclickedspan.innerText=compchoice;
        const output=decidewinner(userclicked,compchoice);

        resultspan.innerText=output;
        
})