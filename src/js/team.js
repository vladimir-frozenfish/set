export class Character {
  constructor(id, name, specialization) {
    this.id = id
    this.name = name
    this.specialization = specialization
  }
}

export class Team {
  constructor() {
    this.members = new Set();
  }
  
  isNotInTeam(player) {
    for (let teamPlayer of this.members) {
      if (player.id === teamPlayer.id) return false
    }
    return true
  }

  add(player) {
    if (this.isNotInTeam(player)) this.members.add(player)
    else throw new Error('Игрок с таким ID уже есть в команде')
  }

  addAll(players) {
    for (let player of players) this.add(player)
  }

  toArray() {
    return [...this.members]
  }
}


// let team = new Team()
// team.add(new Character(1, 'Ivan', 'маг'))
// team.add(new Character(2, 'Vladimir', 'лучник'))
// team.add(new Character(3, 'Vladimir', 'лучник'))
// team.add(new Character(5, 'Vladimir', 'лучник'))

// console.log(team.members)

// let playersList = [
//   new Character(6, 'Kolya', 'лучник'),
//   new Character(8, 'Vasya', 'мечник'),
//   new Character(10, 'Petya', 'маг'),
// ]

// team.addAll(playersList)
// console.log(team.members)
// console.log(team.toArray())