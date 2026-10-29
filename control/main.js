
let health = 6;
let damage = 1;
let roomNumber = 1;
let gameOver = false;

// Each room has a position on the floor map.
// Rooms next to each other are connected.

const rooms = {
  start:    { x: 3, y: 2, type: "start" },
  a:        { x: 3, y: 1, type: "normal" },
  b:        { x: 4, y: 1, type: "normal" },
  c:        { x: 4, y: 0, type: "normal" },
  d:        { x: 2, y: 2, type: "normal" },
  e:        { x: 2, y: 3, type: "normal" },
  f:        { x: 1, y: 3, type: "normal" },
  treasure: { x: 0, y: 3, type: "treasure" },
  g:        { x: 1, y: 4, type: "normal" },
  shop:     { x: 1, y: 5, type: "shop" },
  h:        { x: 4, y: 2, type: "normal" },
  i:        { x: 5, y: 2, type: "normal" },
  j:        { x: 6, y: 2, type: "normal" },
  k:        { x: 6, y: 3, type: "normal" },
  l:        { x: 6, y: 4, type: "normal" },
  m:        { x: 7, y: 4, type: "normal" },
  n:        { x: 6, y: 5, type: "normal" },
  o:        { x: 6, y: 6, type: "normal" },
  boss:     { x: 6, y: 7, type: "boss" }
};

let currentRoom = "start";
let visited = new Set(["start"]);

const directions = {
  top:    { x: 0, y: -1 },
  bottom: { x: 0, y: 1 },
  left:   { x: -1, y: 0 },
  right:  { x: 1, y: 0 }
};

function findRoom(x, y) {
  return Object.keys(rooms).find(id =>
    rooms[id].x === x && rooms[id].y === y
  );
}

function updateStats() {
  document.getElementById("health").textContent =
    "♥ " + health;

  document.getElementById("damage").textContent =
    "DAMAGE " + damage;

  document.getElementById("room").textContent =
    "ROOM " + roomNumber;
}

function updateDoors() {
  const current = rooms[currentRoom];

  for (let direction in directions) {
    const offset = directions[direction];

    const nextId = findRoom(
      current.x + offset.x,
      current.y + offset.y
    );

    const door = document.getElementById(direction);

    if (!nextId || gameOver) {
      door.classList.add("hidden");
      continue;
    }

    door.classList.remove("hidden");

    const type = rooms[nextId].type;
    const img = door.querySelector("img");

    if (type === "treasure") {
      img.src = "treasure-door.png";
    } else if (type === "boss") {
      img.src = "boss-door.png";
    } else {
      img.src = "normal-door.png";
    }
  }
}


function enterDoor(direction) {
    if (gameOver) return;

    const current = rooms[currentRoom];
    const offset = directions[direction];

    const nextId = findRoom(
        current.x + offset.x,
        current.y + offset.y
    );

    if (!nextId) return;

    currentRoom = nextId;
    roomNumber++;

    const message = document.getElementById("message");
    const isaac = document.getElementById("isaac");
    const type = rooms[nextId].type;

    // Reset image whenever entering a room
    isaac.src = "isaac.webp";
    isaac.className = "";

    // TREASURE ROOM
    if (type === "treasure") {

        isaac.src = "item.png";
        isaac.classList.add("item");

        if (!visited.has(nextId)) {
            damage += 2;
            message.textContent =
                "you found an item! damage +2";
        } else {
            message.textContent =
                "you already collected this item.";
        }

    }

    // BOSS ROOM
    else if (type === "boss") {

        isaac.src = "boss.webp";
        isaac.classList.add("boss");

        if (!visited.has(nextId)) {
            if (damage >= 3) {
                message.textContent =
                    "you defeated the boss!";
            } else {
                health = 0;
                message.textContent =
                    "the boss killed you.";
            }

            gameOver = true;
        }

    }

    // NORMAL ROOM
    else if (type === "normal") {

        if (!visited.has(nextId)) {
            const damageTaken =
                Math.random() < 0.5 ? 1 : 0;

            health -= damageTaken;

            message.textContent = damageTaken
                ? "you lost 1 heart."
                : "you cleared the room.";
        } else {
            message.textContent =
                "you have already been here.";
        }

    }

    // SHOP ROOM
    else if (type === "shop") {

        if (!visited.has(nextId)) {
            health = Math.min(6, health + 2);
            message.textContent =
                "you found a heart! health restored.";
        } else {
            message.textContent =
                "the shop is empty.";
        }

    }

    else {
        message.textContent = "choose a door";
    }

    visited.add(nextId);

    if (health <= 0) {
        health = 0;
        gameOver = true;
        message.textContent = "you died.";
    }

    updateStats();
    updateDoors();
}
