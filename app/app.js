const pokemonImg = document.getElementById('pokemon-img');
const playerPokemonDiv = document.getElementById('player-pokemon');
const opponentPokemonDiv = document.getElementById('opponent-pokemon');
const battleArea = document.getElementById('battle-area');

const startBtn = document.getElementById('startBtn');
startBtn.addEventListener('click', startBattle);

let currentPlayerHp = "";
let currentOpponentHp = "";

let playerLog = document.getElementById('player-log');
let opponentLog = document.getElementById('opponent-log');


async function startBattle() {
    try {
        const list = await fetch('data/pokedex.json');
        let pokemon = await list.json();

        playerPokemonDiv.innerHTML = '';
        opponentPokemonDiv.innerHTML = '';

        let playerPokemon = document.getElementById('select').value;
        let opponentPokemon = document.getElementById('opponent-select').value;

        const playerSpriteEle = document.createElement('img');
        playerSpriteEle.src = pokemon[playerPokemon].sprite;
        playerPokemonDiv.appendChild(playerSpriteEle);

        const playerNameEle = document.createElement('p');
        playerNameEle.textContent = pokemon[playerPokemon].name;
        playerPokemonDiv.appendChild(playerNameEle);
        playerNameEle.id = 'player-name';

        const playerTypeEle = document.createElement('p');
        playerTypeEle.textContent = `Type: ${pokemon[playerPokemon].type}`;
        playerPokemonDiv.appendChild(playerTypeEle);
        playerTypeEle.id = 'player-type';

        const playerHealthEle = document.createElement('p');
        playerHealthEle.textContent = `Health: ${pokemon[playerPokemon].hp}`;
        playerPokemonDiv.appendChild(playerHealthEle);
        playerHealthEle.id = 'player-health';

        const playerMovesEle = document.createElement('div');
        playerPokemonDiv.appendChild(playerMovesEle);
        const playerFirstMoveEle = document.createElement('button');
        playerFirstMoveEle.textContent = pokemon[playerPokemon].moves[0].name + '\nType: ' + pokemon[playerPokemon].moves[0].type + '\nPower: ' + pokemon[playerPokemon].moves[0].power + '\nAccuracy: ' + pokemon[playerPokemon].moves[0].accuracy;
        playerMovesEle.appendChild(playerFirstMoveEle);
        playerFirstMoveEle.id = 'player-move-1';
        const playerSecondMoveEle = document.createElement('button');
        playerSecondMoveEle.textContent = pokemon[playerPokemon].moves[1].name + '\nType: ' + pokemon[playerPokemon].moves[1].type + '\nPower: ' + pokemon[playerPokemon].moves[1].power + '\nAccuracy: ' + pokemon[playerPokemon].moves[1].accuracy;
        playerMovesEle.appendChild(playerSecondMoveEle);
        playerSecondMoveEle.id = 'player-move-2';


        const opponentSpriteEle = document.createElement('img');
        opponentSpriteEle.src = pokemon[opponentPokemon].sprite;
        opponentPokemonDiv.appendChild(opponentSpriteEle);

        const opponentNameEle = document.createElement('p');
        opponentNameEle.textContent = pokemon[opponentPokemon].name;
        opponentNameEle.id = 'opponent-name';
        opponentPokemonDiv.appendChild(opponentNameEle);

        const opponentTypeEle = document.createElement('p');
        opponentTypeEle.textContent = `Type: ${pokemon[opponentPokemon].type}`;
        opponentPokemonDiv.appendChild(opponentTypeEle);
        opponentTypeEle.id = 'opponent-type';

        const opponentHealthEle = document.createElement('p');
        opponentHealthEle.textContent = `Health: ${pokemon[opponentPokemon].hp}`;
        opponentPokemonDiv.appendChild(opponentHealthEle);
        opponentHealthEle.id = 'opponent-health';

        activateBattleButtons();

    } catch (error) {
        console.error('Error loading JSON:', error);
    }
}

function activateBattleButtons() {
    const playerMove1Btn = document.getElementById('player-move-1');
    const playerMove2Btn = document.getElementById('player-move-2');
    playerMove1Btn.addEventListener('click', playerFirstMove);
    playerMove2Btn.addEventListener('click', playerSecondMove);

    currentPlayerHp = "";
    currentOpponentHp = "";
    return currentPlayerHp, currentOpponentHp;
}

async function playerFirstMove() {
    try {
        const list = await fetch('data/pokedex.json');
        let pokemon = await list.json();

        let opponentPokemon = document.getElementById('opponent-name').textContent;
        let opponentPokemonIndex = pokemon.findIndex(p => p.name === opponentPokemon);
        let playerPokemon = document.getElementById('player-name').textContent;
        let playerPokemonIndex = pokemon.findIndex(p => p.name === playerPokemon);

        let opponentHealthText = document.getElementById('opponent-health');

        if (currentOpponentHp === "") {
            currentOpponentHp = pokemon[opponentPokemonIndex].hp;
                if (document.getElementById('player-move-1').textContent.includes('Normal')) {
                    currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power;
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    checkGameOver();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-1').textContent.includes('Fire')) {
                    if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    }   
                    checkGameOver();
                    opponentAttack();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-1').textContent.includes('Water')) {
                    if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    }
                    checkGameOver();
                    opponentAttack();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-1').textContent.includes('Grass')) {
                    if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    }
                    checkGameOver();
                    opponentAttack();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    return currentOpponentHp;
                }
        } else {
                if (document.getElementById('player-move-1').textContent.includes('Normal')) {
                    currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power;
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    checkGameOver();
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-1').textContent.includes('Fire')) {
                    if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    }   
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    checkGameOver();
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-1').textContent.includes('Water')) {
                    if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-1').textContent.includes('Grass')) {
                    if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[0].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                }
        }

        if (currentOpponentHp <= 0) {
            opponentHealthText.innerHTML = `Health: 0`;
            alert('You win!');
            return currentOpponentHp;
        }

        if (currentPlayerHp <= 0) {
            playerHealthText.innerHTML = `Health: 0`;
            alert('You lose!');
            return currentPlayerHp;
        }

    } catch (error) {
            console.error('Error loading JSON:', error);
    }
}

async function playerSecondMove() {
    try {
        const list = await fetch('data/pokedex.json');
        let pokemon = await list.json();

        let opponentPokemon = document.getElementById('opponent-name').textContent;
        let opponentPokemonIndex = pokemon.findIndex(p => p.name === opponentPokemon);
        let playerPokemon = document.getElementById('player-name').textContent;
        let playerPokemonIndex = pokemon.findIndex(p => p.name === playerPokemon);

        opponentHealthText = document.getElementById('opponent-health');

        if (currentOpponentHp === "") {
            currentOpponentHp = pokemon[opponentPokemonIndex].hp;
                if (document.getElementById('player-move-2').textContent.includes('Normal')) {
                    currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power;
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-2').textContent.includes('Fire')) {
                    if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    }   
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-2').textContent.includes('Water')) {
                    if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-2').textContent.includes('Grass')) {
                    if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                }
        } else {
                if (document.getElementById('player-move-2').textContent.includes('Normal')) {
                    currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power;
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-2').textContent.includes('Fire')) {
                    if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-2').textContent.includes('Water')) {
                    if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                } else if (document.getElementById('player-move-2').textContent.includes('Grass')) {
                    if (document.getElementById('opponent-type').textContent.includes('Water')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power * 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Fire')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    } else if (document.getElementById('opponent-type').textContent.includes('Grass')) {
                        currentOpponentHp -= pokemon[playerPokemonIndex].moves[1].power / 2;
                    }
                    checkGameOver();
                    opponentHealthText.innerHTML = `Health: ${currentOpponentHp}`;
                    opponentAttack();
                    return currentOpponentHp;
                }
        }
        
        if (currentOpponentHp <= 0) {
            opponentHealthText.innerHTML = `Health: 0`;
            alert('You win!');
            return currentOpponentHp;
        }

        if (currentPlayerHp <= 0) {
            playerHealthText.innerHTML = `Health: 0`;
            alert('You lose!');
            return currentPlayerHp;
        }

    } catch (error) {
            console.error('Error loading JSON:', error);
         }
}

function opponentAttackRandomizer () {
    const randomNumber = Math.floor(Math.random() * 2);
    return randomNumber;
}

async function opponentAttack() {
    try {
        const list = await fetch('data/pokedex.json');
        let pokemon = await list.json();

        const randomNumber = opponentAttackRandomizer();

        let opponentPokemon = document.getElementById('opponent-name').textContent;
        let opponentPokemonIndex = pokemon.findIndex(p => p.name === opponentPokemon);
        let playerPokemon = document.getElementById('player-name').textContent;
        let playerPokemonIndex = pokemon.findIndex(p => p.name === playerPokemon);

        playerHealthText = document.getElementById('player-health');
        playerTypeText = document.getElementById('player-type');

        if (currentPlayerHp === "") {
            currentPlayerHp = pokemon[playerPokemonIndex].hp;

            if (playerTypeText.textContent.includes('Grass') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Fire') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power * 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Grass') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Water') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Grass') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Grass') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Fire') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Water') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power * 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Fire') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Grass') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Fire') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Fire') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Water') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Grass') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power * 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Water') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Fire') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Water') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Water') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            }
        } else {
            if (playerTypeText.textContent.includes('Grass') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Fire') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power * 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Grass') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Water') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Grass') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Grass') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Fire') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Water') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power * 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Fire') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Grass') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Fire') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Fire') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Water') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Grass') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power * 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Water') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Fire') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else if (playerTypeText.textContent.includes('Water') && pokemon[opponentPokemonIndex].moves[randomNumber].type === 'Water') {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power / 2;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            } else {
                currentPlayerHp -= pokemon[opponentPokemonIndex].moves[randomNumber].power;
                playerHealthText.innerHTML = `Health: ${currentPlayerHp}`;
                return currentPlayerHp;
            }
        }

    } catch (error) {
            console.error('Error loading JSON:', error);
         }
}

function checkGameOver() {
    if (currentPlayerHp <= 0) {
        alert('You lose!');
        return true;
        const playerMove1Btn = document.getElementById('player-move-1');
        const playerMove2Btn = document.getElementById('player-move-2');
        playerMove1Btn.removeEventListener('click', playerFirstMove);
        playerMove2Btn.removeEventListener('click', playerSecondMove);
    }
    if (currentOpponentHp <= 0) {
        alert('You win!');
        return true;
        const playerMove1Btn = document.getElementById('player-move-1');
        const playerMove2Btn = document.getElementById('player-move-2');
        playerMove1Btn.removeEventListener('click', playerFirstMove);
        playerMove2Btn.removeEventListener('click', playerSecondMove);
    }
    return false;
}