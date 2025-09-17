const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const TILE_SIZE = 16;
const ROWS = 31;
const COLS = 28;

canvas.width = COLS * TILE_SIZE;
canvas.height = ROWS * TILE_SIZE;

const map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 3, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 3, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
    [1, 3, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 3, 1],
    [1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

// 0: dot, 1: wall, 2: ghost house, 3: power pellet

const pacman = {
    x: 13,
    y: 23,
    direction: 'right',
    nextDirection: 'right',
    speed: 2,
    radius: TILE_SIZE / 2 - 2,
    mouthOpen: 0.2,
    mouthOpening: true,
    isMoving: false,
    targetX: 13,
    targetY: 23,
};

function drawWall(x, y) {
    ctx.fillStyle = 'blue';
    ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
}

function drawDot(x, y) {
    ctx.fillStyle = 'white';
    ctx.fillRect(x * TILE_SIZE + TILE_SIZE / 2 - 1, y * TILE_SIZE + TILE_SIZE / 2 - 1, 2, 2);
}

function drawPowerPellet(x, y) {
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x * TILE_SIZE + TILE_SIZE / 2, y * TILE_SIZE + TILE_SIZE / 2, TILE_SIZE / 4, 0, Math.PI * 2);
    ctx.fill();
}

function drawMap() {
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y] && map[y][x] === 1) {
                drawWall(x, y);
            } else if (map[y] && map[y][x] === 0) {
                drawDot(x, y);
            } else if (map[y] && map[y][x] === 3) {
                drawPowerPellet(x, y);
            }
        }
    }
}

const ghosts = [
    { x: 13, y: 11, color: 'red', direction: 'up' },
    { x: 14, y: 11, color: 'pink', direction: 'up' },
    { x: 12, y: 11, color: 'cyan', direction: 'up' },
    { x: 15, y: 11, color: 'orange', direction: 'up' }
];

function drawGhosts() {
    ghosts.forEach(ghost => {
        ctx.fillStyle = ghost.color;
        ctx.beginPath();
        ctx.arc(ghost.x * TILE_SIZE + TILE_SIZE / 2, ghost.y * TILE_SIZE + TILE_SIZE / 2, pacman.radius, Math.PI, 0);
        ctx.lineTo(ghost.x * TILE_SIZE + TILE_SIZE, ghost.y * TILE_SIZE + TILE_SIZE);
        ctx.lineTo(ghost.x * TILE_SIZE, ghost.y * TILE_SIZE + TILE_SIZE);
        ctx.fill();
    });
}

function moveGhosts() {
    ghostMoveCounter++;

    if (ghostMoveCounter < 10 / ghostSpeed) {
        return;
    }

    ghostMoveCounter = 0;

    ghosts.forEach(ghost => {
        let newX = ghost.x;
        let newY = ghost.y;
        const directions = ['up', 'down', 'left', 'right'];
        const randomDirection = directions[Math.floor(Math.random() * directions.length)];

        switch (randomDirection) {
            case 'up':
                newY--;
                break;
            case 'down':
                newY++;
                break;
            case 'left':
                newX--;
                break;
            case 'right':
                newX++;
                break;
        }

        if (!isWall(newX, newY)) {
            ghost.x = newX;
            ghost.y = newY;
            ghost.direction = randomDirection;
        } else {
            // If the ghost hits a wall, try a different direction
            const newDirection = directions[Math.floor(Math.random() * directions.length)];
            switch (newDirection) {
                case 'up':
                    newY--;
                    break;
                case 'down':
                    newY++;
                    break;
                case 'left':
                    newX--;
                    break;
                case 'right':
                    newX++;
                    break;
            }
            if (!isWall(newX, newY)) {
                ghost.x = newX;
                ghost.y = newY;
                ghost.direction = newDirection;
            }
        }
    });
}

function drawPacman() {
    ctx.fillStyle = 'yellow';
    ctx.beginPath();
    
    let startAngle, endAngle;
    switch (pacman.direction) {
        case 'right':
            startAngle = pacman.mouthOpen * Math.PI;
            endAngle = (2 - pacman.mouthOpen) * Math.PI;
            break;
        case 'left':
            startAngle = (1 + pacman.mouthOpen) * Math.PI;
            endAngle = (1 - pacman.mouthOpen) * Math.PI;
            break;
        case 'up':
            startAngle = (1.5 + pacman.mouthOpen) * Math.PI;
            endAngle = (1.5 - pacman.mouthOpen) * Math.PI;
            break;
        case 'down':
            startAngle = (0.5 + pacman.mouthOpen) * Math.PI;
            endAngle = (0.5 - pacman.mouthOpen) * Math.PI;
            break;
    }

    ctx.arc(pacman.x * TILE_SIZE + TILE_SIZE / 2, pacman.y * TILE_SIZE + TILE_SIZE / 2, pacman.radius, startAngle, endAngle);
    ctx.lineTo(pacman.x * TILE_SIZE + TILE_SIZE / 2, pacman.y * TILE_SIZE + TILE_SIZE / 2);
    ctx.fill();
}

function update() {
    // Pac-Man mouth animation
    if (pacman.mouthOpening) {
        pacman.mouthOpen += 0.05;
        if (pacman.mouthOpen >= 0.4) {
            pacman.mouthOpening = false;
        }
    } else {
        pacman.mouthOpen -= 0.05;
        if (pacman.mouthOpen <= 0) {
            pacman.mouthOpening = true;
        }
    }

    // Pac-Man movement
    if (!pacman.isMoving) {
        let nextX = pacman.x;
        let nextY = pacman.y;

        switch (pacman.nextDirection) {
            case 'right':
                nextX++;
                break;
            case 'left':
                nextX--;
                break;
            case 'up':
                nextY--;
                break;
            case 'down':
                nextY++;
                break;
        }

        if (!isWall(nextX, nextY)) {
            pacman.direction = pacman.nextDirection;
            pacman.targetX = nextX;
            pacman.targetY = nextY;
            pacman.isMoving = true;
        } else {
            // Try to continue in the current direction
            nextX = pacman.x;
            nextY = pacman.y;
            switch (pacman.direction) {
                case 'right':
                    nextX++;
                    break;
                case 'left':
                    nextX--;
                    break;
                case 'up':
                    nextY--;
                    break;
                case 'down':
                    nextY++;
                    break;
            }
            if (!isWall(nextX, nextY)) {
                pacman.targetX = nextX;
                pacman.targetY = nextY;
                pacman.isMoving = true;
            }
        }
    }

    if (pacman.isMoving) {
        const speed = pacman.speed / TILE_SIZE;
        if (pacman.targetX > pacman.x) {
            pacman.x += speed;
            if (pacman.x >= pacman.targetX) {
                pacman.x = pacman.targetX;
                pacman.isMoving = false;
            }
        } else if (pacman.targetX < pacman.x) {
            pacman.x -= speed;
            if (pacman.x <= pacman.targetX) {
                pacman.x = pacman.targetX;
                pacman.isMoving = false;
            }
        } else if (pacman.targetY > pacman.y) {
            pacman.y += speed;
            if (pacman.y >= pacman.targetY) {
                pacman.y = pacman.targetY;
                pacman.isMoving = false;
            }
        } else if (pacman.targetY < pacman.y) {
            pacman.y -= speed;
            if (pacman.y <= pacman.targetY) {
                pacman.y = pacman.targetY;
                pacman.isMoving = false;
            }
        }
    }

    // Handle the tunnel
    if (pacman.x <= -1) {
        pacman.x = COLS - 1;
        pacman.targetX = pacman.x;
    } else if (pacman.x >= COLS) {
        pacman.x = 0;
        pacman.targetX = pacman.x;
    }

    // Check for dot/pellet collision
    const gridX = Math.round(pacman.x);
    const gridY = Math.round(pacman.y);

    if (map[gridY] && map[gridY][gridX] === 0) {
        map[gridY][gridX] = -1; // -1 represents an empty space
        score += 10;
    } else if (map[gridY] && map[gridY][gridX] === 3) {
        map[gridY][gridX] = -1;
        score += 50;
        // Activate power-up mode here
    }

    moveGhosts();

    // Check for collision with ghosts
    for (const ghost of ghosts) {
        const distance = Math.sqrt(Math.pow(pacman.x - ghost.x, 2) + Math.pow(pacman.y - ghost.y, 2));
        if (distance < pacman.radius / TILE_SIZE + pacman.radius / TILE_SIZE) {
            resetGame();
        }
    }

    checkWinCondition();
}

function isWall(x, y) {
    return map[y] && map[y][x] === 1;
}

function checkWinCondition() {
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y] && map[y][x] === 0) {
                return;
            }
        }
    }

    // If we get here, all dots have been eaten
    alert("You Win!");
    resetGame();
}

function resetGame() {
    pacman.x = 13;
    pacman.y = 23;
    pacman.direction = 'right';

    ghosts[0].x = 13;
    ghosts[0].y = 11;
    ghosts[1].x = 14;
    ghosts[1].y = 11;
    ghosts[2].x = 12;
    ghosts[2].y = 11;
    ghosts[3].x = 15;
    ghosts[3].y = 11;

    score = 0;

    // Restore the map
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y] && map[y][x] === -1) {
                map[y][x] = 0;
            }
        }
    }
}

function handleInput(e) {
    switch (e.key) {
        case 'ArrowRight':
            pacman.nextDirection = 'right';
            break;
        case 'ArrowLeft':
            pacman.nextDirection = 'left';
            break;
        case 'ArrowUp':
            pacman.nextDirection = 'up';
            break;
        case 'ArrowDown':
            pacman.nextDirection = 'down';
            break;
    }
}

document.addEventListener('keydown', handleInput);

let score = 0;
let ghostSpeed = 1;
let ghostMoveCounter = 0;

function drawScore() {
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 10, 20);
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMap();
    drawPacman();
    drawGhosts();
    drawScore();
    update();
    requestAnimationFrame(gameLoop);
}

// Start the game loop
requestAnimationFrame(gameLoop);
