
// Function Definitions
function X_click(btnEl) {
    btnEl.innerHTML = 'X'
    
}

function O_click(btnEl) {
    btnEl.innerHTML = 'O'
}

function resetBoard() {
    const buttons = document.querySelectorAll('.btn.input')
    buttons.forEach(btn => {
        btn.innerHTML = ''
    })
}

function checkWin() {
    winCond = false
    const buttonsEl = document.querySelectorAll('.btn.input')
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonals
    ]
    
    winPatterns.forEach(pattern => {
        const [a, b, c] = pattern
        let win = 0
        if (buttonsEl[a].innerHTML === buttonsEl[b].innerHTML && buttonsEl[a].innerHTML === buttonsEl[c].innerHTML && buttonsEl[a].innerHTML !== '') {
            const winnerEl = document.querySelector('.winner')
            winnerEl.innerHTML = `${buttonsEl[a].innerHTML} wins!`
            // alert(`${buttonsEl[a].innerHTML} wins!`)
            win += 1
        }
        })
    }


// Game Logic
const buttons = document.querySelectorAll('.btn.input');
let currentPlayer = 'X';

function Game() {
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.innerHTML === '') { // Controlla se la cella è vuota
                if (currentPlayer === 'X') {
                    X_click(btn);
                    currentPlayer = 'O'; // Cambia turno
                } else {
                    O_click(btn);
                    currentPlayer = 'X'; // Cambia turno
                }
                checkWin(); // Controlla se qualcuno ha vinto
            }
        });
    });
}

Game();

const resetButton = document.querySelector('.reset');
resetButton.addEventListener('click', () => {
    resetBoard();
    const winnerEl = document.querySelector('.winner');
    winnerEl.innerHTML = ''; // Reset the winner message
    currentPlayer = 'X'; // Reset to player 'X'
    
})