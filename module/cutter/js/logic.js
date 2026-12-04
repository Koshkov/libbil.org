
let names = [
    "Anderson","Adams","Andretti",
    "Bard","Bartley",
    "Carl","Cantor","Christoph", "Cutter",
    "Drake","Doe","Dewey",
    "Elias",
    "Farnsworth","Frank","Finley",
    "Gale",
    "Hilger","Holmes",
    "Jacobsen","Jerome","Jones","James",
    "Maude","Morris",
    "Lewis","Laurent","Lawrence",
    "Quincey","Quinten",
    "Richards","Roberts","Rowley",
    "Smith","Scorcese",
    "Tolkin",
    "Volterra","Victor",
    "Washington","Watson","Westley","Woolfe",
    "Yves",
    "Zimmerman"
];

let name = "";
let cutter = "" ;
var s = false;

function initName(){
    name = names[genRandomInt(0,names.length)];
    cutter = getCutter(name,1);
}

function write(){
    document.getElementById("cutter_name").innerHTML = (s) ?
        "<p>"+name+" "+cutter+"</p>" :
        "<p>"+name+" <input placeholder='A00' maxlength=3 type='text'  id='cutter' required></p>";
}

function solve(){
    s = true;
    write();
}

function check(){}

initName();
write();