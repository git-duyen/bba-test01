// Bài 1
function createCharacters() {
    const characters = [
        { name: "Mario", level: 1, health: 300 },
        { name: "Angle", level: 2, health: 600 },
        { name: "Mus", level: 3, health: 1800 },
        { name: "Rose", level: 4, health: 1000 },
    ];

    const charactersPowerUp = characters.map((newArray) =>
    ({
        name: newArray.name.toUpperCase(),
        level: newArray.level * 2,
        health: newArray.health * 3
    }));
    const possibleWinners = characters.filter(strongHealth => strongHealth.health > 1000);
   return { charactersPowerUp, possibleWinners };

}   
const { charactersPowerUp, possibleWinners } = createCharacters();
console.log(charactersPowerUp);
console.log(possibleWinners);

//Bài 2

function printLeaderboard(players) {
    const medals = ["🥇", "🥈", "🥉"];
    players.sort((a, b) => b.score - a.score);
    for (let i = 0; i < players.length; i++) {
        if (i < 3) {
            console.log(`${medals[i]} ${i + 1}.${players[i].name} - ${players[i].score.toLocaleString()} pts`);
        } else
            console.log(`${i + 1}.${players[i].name} - ${players[i].score.toLocaleString()} pts`);
    }
}
const players = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Peach", score: 850 },
    { name: "Yoshi", score: 800 },
    { name: "Phong", score: 500 },
];
printLeaderboard(players);


