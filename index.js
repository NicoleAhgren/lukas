import { Game, Obstacle, Coin, SceneManager, Menu, score } from './node_modules/learn2dgame-js/dist/learn2dgame-js.js'

const menu = new Menu()

document.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'm') {
    menu.create({
      title: 'Pause',
      buttons: [
        { text: 'Resume', onClick: () => menu.close() },
        { text: 'Reset Score', onClick: () => score.reset() }
      ]
    })
  }
})
const scenes = new SceneManager()

function level1() {  
  new Obstacle({ positionX:-5, positionY:780, width: 1500, height: 100, color: 'purple' })
  new Obstacle({ positionX: 100, positionY: 600, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 400, positionY: 500, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 700, positionY: 400, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 1000, positionY: 300, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 1300, positionY: 500, width: 80, height: 50, color: 'red' })
  new Coin({ positionX: 1330, positionY: 450 })
  new Coin({ positionX: 870, positionY: 250 })
  
}

function level2() {
  new Obstacle({ positionX:-5, positionY:780, width: 1500, height: 100, color: 'purple' })
  new Obstacle({ positionX: 250, positionY: 600, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 450, positionY: 500, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 250, positionY: 400, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 450, positionY: 300, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 975, positionY: 400, width: 80, height: 50, color: 'purple' })
  new Obstacle({ positionX: 1300, positionY: 250, width: 80, height: 50, color: 'red' })
  new Coin({ positionX: 200, positionY: 50 })
  new Coin({ positionX: 1200, positionY: 50 })
}

function level3() {
  new Obstacle({ positionX:-5, positionY:780, width: 1500, height: 100})
  new Obstacle({ positionX: 100, positionY: 647, width: 60, height: 130})
  new Obstacle({ id: 'deadly', positionX: 168, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 218, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 268, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ positionX: 320, positionY: 528, width: 60, height: 250})
  new Obstacle({ id: 'deadly', positionX: 387, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 438, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 490, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ positionX: 543, positionY: 398, width: 60, height: 380})
  new Obstacle({ id: 'deadly', positionX: 610, positionY: 730, width: 870, height: 49, deadly: true })
  new Obstacle({ id: 'disappear', positionX: 900, positionY: 650, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ id: 'disappear', positionX: 1050, positionY: 550, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ id: 'disappear', positionX: 1200, positionY: 450, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ id: 'disappear', positionX: 1350, positionY: 350, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ positionX: 1200, positionY: 200, width: 80, height: 30})
  new Obstacle({ id: 'move-x', positionX: 1100, positionY: 100, width: 150, height: 30, velocityX: 2 })

  new Coin({ positionX: 1230, positionY: 150 })
  new Coin({ positionX: 150, positionY: 50 })
}

function level4() {
  new Obstacle({ positionX:-5, positionY:780, width: 1500, height: 100})
  new Obstacle({ positionX: 100, positionY: 647, width: 60, height: 130})
  new Obstacle({ id: 'deadly', positionX: 168, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 218, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 268, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ positionX: 320, positionY: 528, width: 60, height: 250})
  new Obstacle({ id: 'deadly', positionX: 387, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 438, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ id: 'deadly', positionX: 490, positionY: 730, width: 50, height: 49, deadly: true })
  new Obstacle({ positionX: 543, positionY: 398, width: 60, height: 380})
  new Obstacle({ id: 'deadly', positionX: 610, positionY: 730, width: 870, height: 49, deadly: true })
  new Obstacle({ id: 'disappear', positionX: 900, positionY: 650, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ id: 'disappear', positionX: 1050, positionY: 550, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ id: 'disappear', positionX: 1200, positionY: 450, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ id: 'disappear', positionX: 1350, positionY: 350, width: 40, height: 20, color: 'orange', disappearOnLand: true })
  new Obstacle({ positionX: 1200, positionY: 200, width: 80, height: 30})
  new Obstacle({ id: 'move-x', positionX: 1100, positionY: 100, width: 150, height: 30, velocityX: 2 })

  new Coin({ positionX: 1230, positionY: 150 })
  new Coin({ positionX: 150, positionY: 50 })
}

// function level1() {
//   new Obstacle({ id: 'static', positionX: 100, positionY: 600, width: 80, height: 50, color: 'purple' })
//   new Obstacle({ id: 'move-x', positionX: 300, positionY: 500, width: 80, height: 50, color: 'blue', velocityX: 3 })
//   new Obstacle({ id: 'move-y', positionX: 600, positionY: 400, width: 80, height: 50, color: 'green', velocityY: 2 })
//   new Obstacle({ id: 'disappear', positionX: 900, positionY: 300, width: 100, height: 20, color: 'orange', disappearOnLand: true })
//   new Obstacle({ id: 'deadly', positionX: 1200, positionY: 200, width: 100, height: 20, color: 'red', deadly: true })
//   new Coin({ id: 'coin1', positionX: 500, positionY: 250 })
//   new Coin({ id: 'coin2', positionX: 1300, positionY: 100 })
// }
scenes.add(level1, 20)
scenes.add(level2, 20)
scenes.add(level3, 20)
scenes.add(level4, 20)
scenes.set(0)

new Game('platform', {
  movementSpeed: 5,
  jumpStrengthValue: 15,
  color: 'green'
})