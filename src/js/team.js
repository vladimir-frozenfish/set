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