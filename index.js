const dino = document.querySelector('.dino')
const cactus = document.querySelector('.cactus')

let cactusArray = []
let cloudsArray = []
let score = 0
let highScore = 0

let xDino = 50
let yDino = 300
let floor = window.innerHeight * (62 / 100)
let gravity = 2
let velocity = 0
let lastCactiCreated = Date.now()
let cactiSpawnSpeed = 2500
let cactiSpeed = 10
let dinoWidth = 100
let dinoHeight = 100
let cactiWidth = 40
let cactusSpawnRate = 500
let gameOver = false
let lastCloudCreated = Date.now()
let cloudSpawnspeed = 1000
let cloudSpeed = 10

if(localStorage.dinoScore){
    highScore = JSON.parse(localStorage.dinoScore)
}

const draw = () => {
    document.querySelector('.cactus').innerHTML = ``
    document.querySelector('.clouds').innerHTML = ``
    dino.style.left = xDino + 'px'
    dino.style.top = yDino + 'px'
    for (let i = 0; i < cactusArray.length; i++) {
        let cacti = document.createElement('div')
        cactus.appendChild(cacti)
        cacti.style.left = cactusArray[i].x + 'px'
        cacti.style.top = cactusArray[i].y + 'px'
    }

    for(let i = 0; i < cloudsArray.length; i++){
        let cloud = document.createElement('div')
        document.querySelector('.clouds').appendChild(cloud)
        cloud.style.left = cloudsArray[i].x + 'px'
        cloud.style.top = cloudsArray[i].y + 'px'
        cloud.style.width = cloudsArray[i].width + 'px'
        cloud.style.height = cloudsArray[i].height + 'px'
    }

    document.querySelector('.score').innerHTML = `Score: ${score}`
    document.querySelector('.scoreGameOver').innerHTML = `Score: ${score}`

}

const createCacti = () => {
    if (Date.now() - lastCactiCreated > cactiSpawnSpeed) {
        cactusArray.push({ x: window.innerWidth, y: floor + 30, width: 40, height: 70 })
        lastCactiCreated = Date.now()
    }
}

const createCloud = () => {
    if(Date.now() - lastCloudCreated > cloudSpawnspeed){
        let cloudSize = Math.random() * (300 - 100) + 100
        cloudsArray.push({ x: window.innerWidth, y: 250, width: cloudSize, height: cloudSize / 2})
        lastCloudCreated = Date.now()
    }
}

const update = () => {
    velocity = velocity + gravity
    yDino = yDino + velocity

    if (yDino > floor) {
        yDino = floor
    }

    for (let i = 0; i < cactusArray.length; i++) {
        cactusArray[i].x = cactusArray[i].x - cactiSpeed
        if ((cactusArray[i].x <= -cactiWidth) && !gameOver) {
            score = score + 1
            cactiSpeed = cactiSpeed + 0.25
            if (cactusSpawnRate > 300) {
                cactiSpawnSpeed = cactiSpawnSpeed - cactusSpawnRate
                cactusSpawnRate = cactusSpawnRate - 70
            }
            console.log(cactiSpeed)
        }
    }

    for(let i = 0; i < cloudsArray.length; i++){
        cloudsArray[i].x = cloudsArray[i].x - (cloudsArray[i].width / 100)
    }
    // console.log(cactiSpeed)
    cactusArray = cactusArray.filter((Cacti) => Cacti.x > -cactiWidth)
}

const collisionDetection = () => {
    for (let i = 0; i < cactusArray.length; i++) {
        if ((xDino + dinoWidth > cactusArray[i].x) && (yDino + dinoHeight > cactusArray[i].y) && (xDino < cactusArray[i].x + cactiWidth)) {
            gameOver = true
            console.log('gameOver')
        }
    }
}

const gameOverScreen = () => {
    if (gameOver) {
        if (score > highScore) {
            document.querySelector('.gameOver').showModal()
            highScore = score
            document.querySelector('.congrats').style.display = 'block'
            localStorage.dinoScore = JSON.stringify(highScore)
        } else {
            document.querySelector('.gameOver').showModal()
        }
        score = 0
        cactusSpawnRate = 500
        cactiSpawnSpeed = 2500
        cactiSpeed = 10
        gameOver = true
    }
    document.querySelector('.highScoreGameOver').innerHTML = `High Score: ${highScore}`
    document.querySelector('.highScore').innerHTML = `High Score: ${highScore}`
}

const logic = () => {
    draw()
    update()
    createCacti()
    createCloud()
    collisionDetection()
    gameOverScreen()
    if (!gameOver) {
        requestAnimationFrame(logic)
    }
}

requestAnimationFrame(logic)

document.addEventListener('keydown', event => {
    if (yDino == floor) {
        if (event.key == 'ArrowUp' || event.key == ' ') {
            velocity = -30
        }
    }
})

document.querySelector('.restart').addEventListener('click', event => {
    cactusArray = []
    gameOver = false
    document.querySelector('.gameOver').close()
    requestAnimationFrame(logic)

})