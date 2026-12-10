console.log('mäng algas');

const playername = "Patrik";

console.log(playername);

let playerX = 2;
let playerY = 0;

console.log(playername + " on asukohal x=" + playerX + " y=" + playerY);

const map = [
    "###########",
    "#..T#.....#",
    "#...#.....#",
    "#......T..#",
    "#...#.....#",
    "#.........#",
    "###########",
];


const cell = document.createElement("div");
cell.className = "cell";
const board = document.getElementById("board");
board.appendChild(cell);
board.style.gridTemplateColumns = "repeat(${map[0].length}, 1fr)";




console.log("Esimene aare " + map[1][3]);
for (let y = 0; y < map.length; y++) {
    console.log(map[y]);
    let row = map[y];

    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        console.log("x = " + x + " y = " + y + " tile = " + tile);

        if (tile === "#") {
            cell.classList.add("wall");
        }

        if (tile === "T") {
            cell.textContent = "💰";
        }

        if (x === playerX && y === playerY) {
            cell.textContent = "🤑";
        }
}
}
