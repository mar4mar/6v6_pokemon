console.log(pokemonList);

let columns = 2;
let rows = 6;
let boxWidth = 150;
let boxHeight =75; 
let padding = 75;
let fs = false;
let font, name1, name2;
let boxes = []; //store box objects

function preload(){
  //pokemonList.js in HTML
  font = loadFont('Pokemon Hollow.ttf');
}

function setup() {
  createCanvas(3 * (boxWidth + padding), rows * (boxHeight + padding)-200);
  
  textAlign(CENTER,CENTER); //idk if i need this
  
  //create boxes
  for (let col = 0; col < columns; col++){
    for (let row = 0; row < rows; row++){
      let x = col * (boxWidth +padding) +padding;
      let y = row * (boxHeight +padding/2) +padding/2;
      boxes.push(new Box(x,y,boxWidth,boxHeight));
    }
  }
  
  name1 = prompt("Please enter the first name:");
  name2 = prompt("Please enter the second name:");
  
}

function draw() {
  background(220);
  
  //display all boxes
  for (let b of boxes){
    b.display();
   
  }
  textFont(font);
  textSize(20);
  text(name1, 140, 20);
  text(name2, 370, 20);
  text("vs", 260,75);
  text("vs", 260,185);
  text("vs", 260,300);
  text("vs", 260, 410);
  text("vs", 260,525);
  text("vs", 260, 635);
  text("Controls:", 575, 75);
  text("f = fullscreen", 575, 100);
  text("p = to console", 575, 125);
  text("c = copy text", 575, 150);
  //end draw
  
}

function mousePressed(){
  for (let b of boxes){
    if (b.contains(mouseX,mouseY)){
      b.pickPokemon();
      b.createShowdown(); //prints only on click!!!
    }
  }
}

//Box Class
class Box {
  constructor(x,y,w,h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.pokemon = null; //holds the name of picked pokemon
    // this.img = null //could be a pic
  }
  
  contains(px, py){ //b.contains(mouseX, mouseY) to see if within square
    return px > this.x && px < this.x + this.w && py > this.y && py < this.y + this.h;
  }
  pickPokemon(){
    this.pokemon = random(pokemonList);
    //image shenanigans optional; see: pokemon random 6v6
  }
  
  display() { 
  fill(200);
  stroke(0);
  rect(this.x, this.y, this.w, this.h);
  textFont(font);
  textSize(20);
    
    if (this.pokemon){
      fill(0);
      text(this.pokemon, this.x + this.w/2, this.y + this.h/2);
    }
  
  }
  
  createShowdown() {
    print(this.pokemon);
    print(' ');
  }
  
}

function keyPressed() {
  if (key == 'f') fullscreen(!fs);
  if (key == 'p') printShowdown();
  if (key == 'c') showPokemonList();
}

function printShowdown() {
  let picked = boxes.filter(b => b.pokemon).map(b => b.pokemon); // get only boxes with Pokémon
  
  // assuming two columns, 6 rows (pairs)
  for (let i = 0; i < picked.length; i += 2) {
    let p1 = picked[i];
    let p2 = picked[i + 1] || "???"; // in case odd number
    console.log(`${p1} vs ${p2}`);
  }
}

function showPokemonList() {
  let leftColumn = [];
  let rightColumn = [];

  for (let i = 0; i < boxes.length; i++) {
    let b = boxes[i];
    if (!b.pokemon) continue; // skip empty boxes

    // Even index column logic
    let colIndex = i % columns; // 0 = left, 1 = right
    if (colIndex == 0) {
      leftColumn.push(b.pokemon);
    } else {
      rightColumn.push(b.pokemon);
    }
  }

  let message = "Left Column:\n" + leftColumn.join("\n") + "\n\nRight Column:\n" + rightColumn.join("\n");

  prompt("Here is your Pokémon list (copy-paste it):", message);
}