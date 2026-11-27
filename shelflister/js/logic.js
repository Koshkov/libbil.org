
//import "../js/library.mjs"; 

function initLCC(){
    for(let i = 0; i < 5; i++){
        lcc.push(genRandomLCC());
    }
}

function solve(){
    lcc = lcc.sort();
    write();
}

function check(){
    var x =JSON.stringify(lcc);
    var y = JSON.stringify(lcc.sort());
    if(x != y) {
        document.body.style.background = "red";
    } else {
        document.body.style.background = "lightgreen";
    }
}

/**
 * @param {number} k
 */
function up(k){
    if((k != lcc.length -1)){
        let tmp = lcc[k];
        lcc[k] = lcc[k+1];
        lcc[k+1] = tmp;
        write();
    }
}

/**
 * @param {number} j
 */
function down(j){
    if((j != 0)){
        let tmp = lcc[j];
        lcc[j] = lcc[j-1];
        lcc[j-1] = tmp;
        write();
    }
}

// Updates the state of the shelf
function write(){
    var shelf = document.getElementById("shelf_list");
    let text = "";
    for(let i = 0; i < lcc.length; i++){
        //text += "<shelf-item>"+lcc[i]+"</self-item>";
        let code = lcc[i].split(" ");
        text+="<div><div class='spine'>"+i+"<div class='label'>";
        for(let j = 0; j < code.length; j++){
            text += code[j] + "<br/>";
        }
        text +="</div></div>";
        text += "<div class='controller'><button onclick=down("+i+")>&lt;</button><button onclick=up("+i+")>&gt;</button></div></div>";
    }
    shelf.innerHTML = text;
}

let lcc = [];
initLCC(); // Initialize the game
write();   // Draw the initial shelf to the screen