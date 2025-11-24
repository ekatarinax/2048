//main events in the game
const myStartButton = document.getElementById("startButton");

function start(){
    startGame();
    myStartButton.disabled = true;
    myStartButton.removeEventListener("click", start);
}

function loseCheck() {
    if(zeroCount == 0 && combinable()==false)
    {
        myResult.innerHTML = 'Sorry, you lost!';
        document.removeEventListener('keydown', control);
    }
}

function winCheck()
{
    for(let i =0; i<width; i++){
        for(let j=0; j<width;j++){
            if(cells[i][j].innerHTML == winner)
            {
                myResult.innerHTML = 'Congrats, you win!';
                document.removeEventListener('keydown', control);
            }
        }
    }
}

function control(e) {
    switch (e.key) {
        case 'ArrowLeft':
            {
                keyLeft();
                break;
            }
        case 'ArrowRight':
            {
                keyRight();
                break;
            }
        case 'ArrowUp':
            {
                keyUp();
                break;
            }
        case 'ArrowDown':
            {
                keyDown();
                break;
            }
    }
    winCheck();
    loseCheck();
    setAllColors();
}

myStartButton.addEventListener("click", start);
document.addEventListener("keydown", control);