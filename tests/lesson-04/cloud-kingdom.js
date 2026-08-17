let playerName = "Mario";
let currentLive = 3;
const coins = {
    "level 1": 25,
    "level 2": 30,
    "level 3": 45
}
let tongCoins = 0;
for (let key in coins) {
    tongCoins += coins[key];
}
console.log(`tong coins cua 3 level là: ${tongCoins}`);
console.log(`giá trị trung bình của tong coins là: ${tongCoins / 3}`);
console.log(`so dư khi tong coins chia cho 3 là: ${tongCoins % 3}`);