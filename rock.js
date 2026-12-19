user=document.querySelector(".user");
bot=document.querySelector(".bot");
msg=document.querySelector(".msg");
image=document.querySelectorAll(".choice");
let userRank=0;
let botRank=0; 
const botgenaration=()=>{
const option=["rock","paper","scissor"];
const gen=Math.floor(Math.random()*3);
return option[gen];}

const playgame=(userchoice)=>{
    const botchoice=botgenaration();
    if(userchoice===botchoice){
        msg.innerText="game draw. both chose "+userchoice;
    }else if(userchoice==="rock"&&botchoice==="scissor"||
        userchoice==="paper"&&botchoice==="rock"
        ||userchoice==="scissor"&&botchoice==="paper"){
        userRank++;
        user.innerText=userRank;
        msg.innerText="you win. your "+userchoice+" beats bot's "+botchoice;
    }else{
        botRank++;
        msg.innerText="bot's "+botchoice+" beats user "+userchoice;
        bot.innerText=botRank;
    };
};
image.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.id;
        playgame(userchoice);
    });
});

