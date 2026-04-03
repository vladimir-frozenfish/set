import { Team, Character } from "../team";

let players = [
  new Character(1, 'Ivan', 'маг'),
  new Character(2, 'Vladimir', 'лучник'),
  new Character(3, 'Petya', 'мечник'),
]

test('add player', () => {
  let team = new Team()
  let player = players[0]
  team.add(player)

  expect(team.isNotInTeam(player)).toBe(false);
});

test('add players', () => {
  let team = new Team()
  team.addAll(players)

  expect(team.toArray()).toEqual(players);
});


test('to Array team', () => {
  let team = new Team()
  team.addAll(players)

  expect(team.toArray()).toEqual(players);
});

test('add player throw', () => {
  let team = new Team()
  let player = players[0]
  team.add(player)

  expect(() => team.add(player)).toThrow('Игрок с таким ID уже есть в команде');
});
