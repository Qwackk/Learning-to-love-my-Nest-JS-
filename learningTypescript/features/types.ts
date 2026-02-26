const today = new Date();
today.getMonth();

const person = {
    age: 20
};

class Color {

}

const red = new Color();


//Object literal
let point: {x: number; y: number } = {
    x: 10,
    y: 20
};

// Function
const logNumber: (i: number) => void = (i: number) => {
    console.log(i);
}

// when to use annotations
// function that returns 'any'
const json = '{"x": 10, "y": 20}';
const coordinates = JSON.parse(json);
console.log(coordinates);

// 2) when we declare a variable on one line 
// and initialize it later 

let words = ['red', 'green', 'blue'];
let foundWord: boolean;

for (let i = 0; i < words.length; i++) {
    if (words[i] === 'green') {
        foundWord = true;
    }
}

// 3) variable whose type cannot be inferred 
let numbers = [-10, -1, 12];
let numberAboveZero; // false if none, number if true