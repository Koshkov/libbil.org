
/* Universal Functions */
////////////////////////////////////////////////////////////////////////////////////

/** 
 * Returns a random integer between given min/max values
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function genRandomInt(min,max){
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

/**
 * Return a random year between 1500-2027
 * Used for synthetic publishing data
 * @returns {number}
 */
function genRandomYear() {
    return genRandomInt(1500,2027);
}

/**
 * Determines if character is a vowel
 * @param {string} c 
 * @returns {boolean}
 */
function isVowel(c){
    return "aeiouAEIOUY".indexOf(c) == -1;
}
/**
 * Determines if character is a consonant 
 * @param {string} c
 * @returns {boolean}
 */
function isConso(c){
    return !isVowel(c);
}

/* Cutter Number Functions */
////////////////////////////////////////////////////////////////////////////////////

/**
 * Function generates a random, valid Cutter author number
 * @returns {string}
 */
function genRandomCutter(){
    const initialLetters ="BCDFGHJKLMNPRTVWXZQAEIOUYS";
    var index = Math.floor(Math.random() * initialLetters.length)
    return initialLetters.charAt(index) + genRandomInt(2+(index > 17),10) + genRandomInt(3,10);
}
/**
 * Returns the Cutter expansion after initial vowel
 * @param {string} c
 * @returns {number} 
 */
function cutterAfterVowel(c){
}

/**
 * Returns Cutter after initial consonent and returns 2 if not in list
 * @returns {number} 
 */
function cutterAfterConso(c){
    return 3 + "AEIORUY".indexOf(c);
}

// Returns 2 if not in list
/**
 * Returns Cutter number after initial Qu
 */
function cutterAfterQu(c){
    return 3 + "AEIORTY".indexOf(c);
}

/**
 * Returns generic Cutter expansion for given char
 * @param {string} c
 * @returns {number}
 */
function cutterExpansion(c){
    // Branchless encoding of the Cutter expansion table
    //0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25
    //A B C D E F G H I J K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z
    // 3 4 5 6 7 8 9
    c = c.charCodeAt(0) - 65;
    return 3 + (c > 3) + (c > 7) + (c > 11) + (c > 14) + (c > 18) + (c > 21);
}

/**
 * Genrates a Cutter number given a last name and expansion
 * @param {string} last_name
 * @param {number} expand
 * @returns {string}
 */
function getCutter(last_name, expand){
    let cutter = "";
    last_name = last_name.toUpperCase();
    cutter += last_name.charAt(0);
    //cutter += isVowel(cutter)
    cutter += cutterAfterConso(last_name.charAt(1));
    let i = 0;
    while(i < last_name.length && i < expand){
        cutter += cutterExpansion(last_name.charAt(i+2));
        i++;
    }
    console.log(cutter);
    return cutter;
    //Q,S
}

/** 
 * Generates a random valid LCC number from the T class.
 * @returns {string}
 */
function genRandomLCC(){
    const short_list = [
        ["TC",[203,380]],
        ["TC",[401,506]],
        ["TD",[511,780]]
    ];
    let lcc = "";
    var index = Math.floor(Math.random() * short_list.length);
    var range = short_list[index][1];
    lcc += short_list[index][0];
    lcc += " " + genRandomInt(range[0],range[1]) + " ";
    lcc += genRandomCutter() + " " + genRandomYear();
    return lcc;
}