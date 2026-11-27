
// State management
// It makes more sense to save this as a JSON list.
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
/*
class State {
    constructor(name){
        this.name = name;
        this.name = names[genRandomInt(0,names.length)];
    }

    function write(){}

    function check(){}

    function solve(){
        getCutter(name,1);
    }
}*/

let name = "";

function initName(){
    name = names[genRandomInt(0,names.length)];
}

function write(){
    var cutter = document.getElementById("cutter_name");
    cutter.innerHTML = "<p>"+name+" <input placeholder='A00' maxlength=3 type='text'  id='cutter' required></p>";
}

function solve(){
    getCutter(name,1);
}

function check(){}

initName();
write();