const message = document.querySelector<HTMLDivElement>('.message')!;

const Left1BTT = document.querySelector<HTMLButtonElement>('.left1');
const Left2BTT = document.querySelector<HTMLButtonElement>('.left2');
const Left3BTT = document.querySelector<HTMLButtonElement>('.left3');

const Right1BTT = document.querySelector<HTMLButtonElement>('.right1');
const Right2BTT = document.querySelector<HTMLButtonElement>('.right2');
const Right3BTT = document.querySelector<HTMLButtonElement>('.right3');

const Mid1BTT = document.querySelector<HTMLButtonElement>('.mid1');
const Mid2BTT = document.querySelector<HTMLButtonElement>('.mid2');
const Mid3BTT = document.querySelector<HTMLButtonElement>('.mid3');

const array: HTMLButtonElement[]= [];
array.push(Left1BTT!);
array.push(Left2BTT!);
array.push(Left3BTT!);
array.push(Mid1BTT!);
array.push(Mid2BTT!);
array.push(Mid3BTT!);
array.push(Right1BTT!);
array.push(Right2BTT!);
array.push(Right3BTT!);

//after this, I will use the order I pushed each button in to check positions

let computer: boolean = true;

const Player1BTT = document.querySelector<HTMLButtonElement>('.player1')!;
const Player2BTT = document.querySelector<HTMLButtonElement>('.player2')!;


function ModeToggle(option: number){
    if(option == 0){
        computer = true;

        Player1BTT.innerText = "";
        Player2BTT.innerText = "";
    }
    else if(option == 1){
        computer = false;

        Player1BTT.innerText = "Player 1";
        Player2BTT.innerText = "Player 2";
    }
}


let player1_active = true;
let player2_active = false;

function PlayerToggle(selection: number): void{
    console.log("toggle active", selection);
    if(selection==1){
        console.log("player 1");
        player1_active = true;
        player2_active = false;
    }
    else if(selection == 2){
        console.log("player 2");
        player2_active = true;
        player1_active = false;
    }
}

let gamewon = false;
let x_won = false;
let o_won = false;

let x_counter: number = 0;
let o_counter = 0;
let d_counter = 0;

const StatsDP = document.querySelector<HTMLDivElement>('.stats')!;

function UpdateStats(): void{
    StatsDP.innerText = ("X-Wins: " +  x_counter + " O-Wins: " + o_counter + " Draws: " + d_counter);
}

//gameupdate checks the board for winning combinations and sets a message depending on the gamemode

function GameUpdate():void {
    if(array[0].innerText=="X" && array[1].innerText=="X"&&array[2].innerText=="X"
        || array[3].innerText=="X" && array[4].innerText=="X"&&array[5].innerText=="X"
        || array[6].innerText=="X" && array[7].innerText=="X"&&array[8].innerText=="X")
    {
        gamewon = true;
        x_won = true;
        x_counter++;
    }
    else if(array[0].innerText=="X" && array[3].innerText=="X"&&array[6].innerText=="X"
        || array[1].innerText=="X" && array[4].innerText=="X"&&array[7].innerText=="X"
        || array[2].innerText=="X" && array[5].innerText=="X"&&array[8].innerText=="X")
    {
        gamewon = true;
        x_won = true;
        x_counter++;
    }
    else if(array[0].innerText=="X" && array[4].innerText=="X"&&array[8].innerText=="X"
        || array[2].innerText=="X" && array[4].innerText=="X"&&array[6].innerText=="X")
    {
        gamewon = true;
        x_won = true;
        x_counter++;
    }
    else if(array[0].innerText=="O" && array[1].innerText=="O"&&array[2].innerText=="O"
        || array[3].innerText=="O" && array[4].innerText=="O"&&array[5].innerText=="O"
        || array[6].innerText=="O" && array[7].innerText=="O"&&array[8].innerText=="O")
    {
        gamewon = true;
        o_won = true;
        o_counter++;
    }
    else if(array[0].innerText=="O" && array[3].innerText=="O"&&array[6].innerText=="O"
        || array[1].innerText=="O" && array[4].innerText=="O"&&array[7].innerText=="O"
        || array[2].innerText=="O" && array[5].innerText=="O"&&array[8].innerText=="O")
    {
        gamewon = true;
        o_won = true;
        o_counter++;
    }
    else if(array[0].innerText=="O" && array[4].innerText=="O"&&array[8].innerText=="O"
        || array[2].innerText=="O" && array[4].innerText=="O"&&array[6].innerText=="O")
    {
        gamewon = true;
        o_won = true;
        o_counter++;
    }
    else if(array.every(slot => slot.innerText !== "")){
        message.innerText = "Draw!";   
        gamewon = true;
        d_counter++;
    }

    //array[0].innerText!="" && array[1].innerText!=""&&array[2].innerText!=""
       // && array[3].innerText!="" && array[4].innerText!=""&&array[5].innerText!=""
        //&& array[6].innerText!="" && array[7].innerText!=""&&array[8].innerText!=""
    //const Draw = array.every(slot => slot.innerText !== "");

    if(gamewon){
        if(!computer){
            //if(!player1_active)
            if(x_won){
                message.innerText = "X has won the game!"; 
            }
            else{
                message.innerText = "O has won the game!"; 
            }
        }
        else{
            if(o_won){
                message.innerText = "O has won the game!"; 
            }
            else if(x_won){
                message.innerText = "X has won the game!"; 
            }
            else{
                message.innerText = "Draw!"; 
            }
        }
    }
    UpdateStats();
}

const Generator = (min: number, max: number): number => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

//computerturn simply chooses a random spot and checks for availability
function ComputerTurn():void{
    let valid: boolean = false;
    let choice: number = Generator(0,8);

    while(valid == false){
        if(array[choice].innerText=="X" || array[choice].innerText=="O" )
        {
            choice = Generator(0,8);
        }
        else{
            valid = true;
        }
    }

    //await delay(1000);
    array[choice].innerText = "O";
}

function ComputerTurn2(): void{
    console.log("turn 2");
    for(let i = 0; i < array.length; i++){
        console.log(i);
        if(i==0 || i==3 || i==6){
            if(array[i].innerText=="X" && array[i+1].innerText=="X" && array[i+2].innerText==""){
                array[i+2].innerText="O";
                console.log("breaking");
                return;
            }
        }
        else if(i == 2 || i == 5 || i == 8){
            if(array[i].innerText=="X" && array[i-1].innerText=="X" && array[i-2].innerText==""){
                array[i-2].innerText="O";
                console.log("breaking");
                return;
            }
        }
        else if(i==0 || i==1 || i ==2){
            if(array[i].innerText=="X" && array[i+3].innerText=="X" && array[i+6].innerText==""){
                array[i+6].innerText="O";
                console.log("breaking");
                return;
            }
        }
        else if(i==6 || i==7 || i ==8){
            if(array[i].innerText=="X" && array[i-3].innerText=="X" && array[i-6].innerText==""){
                array[i-6].innerText="O";
                console.log("breaking");
                return;
            }
        }
        else if(i==0){
            if(array[i].innerText=="X" && array[4].innerText=="X" && array[8].innerText==""){
                array[8].innerText="O";
                console.log("breaking");
                return;
            }
        }
        else if(i==8){
            if(array[8].innerText=="X" && array[4].innerText=="X" && array[0].innerText==""){
                array[0].innerText="O";
                console.log("breaking");
                return;
            }
        }
    }

    console.log("skipped");

    let valid: boolean = false;
    let choice: number = Generator(0,8);

    while(valid == false){
        if(array[choice].innerText=="X" || array[choice].innerText=="O" )
        {
            choice = Generator(0,8);
        }
        else{
            valid = true;
        }
    }

    array[choice].innerText = "O";
}

function Block(a: number, b: number, t: number): boolean {
    if (array[a].innerText === "X" && array[b].innerText === "X" && array[t].innerText === "") {
        array[t].innerText = "O";
        return true;
    }
    return false;
}

//computerturn2 and 3 are improved versions for harder difficulty
//computerturn2 had some logic issues (can't check for same value in same if chain)
//so I made a cleaner version that seems to work much better by using a separate block checker function

function ComputerTurn3(): void {
    
    for (let i = 0; i < 3; i++) {
       
        let row = i * 3;
        if (Block(row, row + 1, row + 2)) return;
        if (Block(row, row + 2, row + 1)) return;
        if (Block(row + 1, row + 2, row)) return;

        if (Block(i, i + 3, i + 6)) return;
        if (Block(i, i + 6, i + 3)) return;
        if (Block(i + 3, i + 6, i)) return;
    }

    if (Block(0, 4, 8)) return;
    if (Block(0, 8, 4)) return;
    if (Block(4, 8, 0)) return;
    if (Block(2, 4, 6)) return;
    if (Block(2, 6, 4)) return;
    if (Block(4, 6, 2)) return;

    ComputerTurn();
}

let difficulty = true;
const diffBTT = document.querySelector<HTMLButtonElement>('.diff')!;

function Diff():void{
    if(difficulty){
        difficulty =false;
        diffBTT.innerText="Somewhat harder";
    }
    else{
        difficulty=true;
        diffBTT.innerText="Easy";
    }
}


//eaach button calls the action button with an unique number that corresponds to its array position
//then it checks for gamemode and calls GameUpdate after changes
function Action(button: number):void {
    if (array[button].innerText != "" || gamewon) {
        return;
    }

    if(computer == true){
        array[button].innerText = "X";
        GameUpdate()
        if(!gamewon){
            if(difficulty){
                ComputerTurn();
            }
            else{
                ComputerTurn3();
            }
            GameUpdate()
        }
        return;
    };

    if(player1_active){
        array[button].innerText = "X";

        player1_active = false;
        player2_active = true;
    }

    else if(player2_active){
        array[button].innerText = "O";

        player1_active = true;
        player2_active = false;
    }
    
    GameUpdate()
}

function Reset(): void {

    array.forEach(button => {
        button.innerText = "";
    });

    gamewon = false;
    x_won = false;
    o_won = false;
    
    message.innerText = "";
    player1_active = true;
    player2_active = false;

    console.log("Game Reset");
}

