//functions that contain logic behind moving and summing numbers on the board

let score = 0;
let winner = 2048;
const myScore = document.getElementById("score");
const myResult = document.getElementById("gameProgress");

function flipVert(){
    for (let i = 0; i < width; i++) {
        for (let j = 0; j < width/2; j++) {
            tmp = cells[i][j].innerHTML;
            cells[i][j].innerHTML = cells[i][width-j-1].innerHTML;
            cells[i][width-j-1].innerHTML = tmp;
        }
    }
}

function transpose(){
    for (let i = 0; i < width; i++) {
        for (let j = i; j < width; j++) {
            tmp = cells[i][j].innerHTML;
            cells[i][j].innerHTML = cells[j][i].innerHTML;
            cells[j][i].innerHTML = tmp;
        }
    }
}

function moveLeft() {

    for (let i = 0; i < width; i++) {
        
        //let missing = 0;
        let row = [];
        let zeros = [];

        for (let j = 0; j < width; j++) {
            
            let num = cells[i][j].innerHTML;
            
            if(num==0){
                //missing++;
                zeros.push(0);
            }
            else{
                row.push(num);
            }
        }

        let newRow = row.concat(zeros);

        for (let j = 0; j < width; j++) {
            cells[i][j].innerHTML = newRow[j];
        }
    }
}

function combineLeft(){
    for(let i =0; i<width; i++){
        for(let j=0; j+1<width;j++){
            curr = cells[i][j].innerHTML;
            rightNext = cells[i][j+1].innerHTML;
            if(curr!=0 && curr==rightNext){
                cells[i][j].innerHTML = curr*2;
                cells[i][j+1].innerHTML = 0;
                score +=curr*2;
                myScore.innerHTML = score;

                zeroCount++;
            }
        }
    }
}

function keyLeft(){
    moveLeft();
    combineLeft();
    moveLeft();

    generateNum();
}
function keyUp(){
    transpose();
    keyLeft();
    transpose();
}
function keyRight(){
    flipVert();
    keyLeft();
    flipVert();
}
function keyDown(){
    transpose();
    keyRight();
    transpose();
}

//functions that determine if the conditions for loss or victory have been met

function combinableToLeft(){
    for(let i =0; i<width; i++){
        for(let j=0; j+1<width;j++){
            curr = cells[i][j].innerHTML;
            rightNext = cells[i][j+1].innerHTML;
            if(curr==rightNext){
                return true;
            }
        }
    }

    return false;;
}

function combinable(){
    //levo:
    if(combinableToLeft()) {return true;}
    
    //gore:
    transpose();
    if(combinableToLeft()) {
        transpose(); 
        return true;
    }
    transpose(); 
    
    //dole je transpose + flipvert
    transpose(); 
    flipVert();
    if(combinableToLeft()) {
        flipVert();
        transpose();  
        return true;
    }
    flipVert();
    transpose();  
    
    //desno: 
    flipVert(); 
    if(combinableToLeft()) {
        flipVert(); 
        return true;
    }
    flipVert(); 
    
    return false;
}