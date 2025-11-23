interface IMath {
    (operand1: number, operand2: number): number;
}

function mathOperation(x: number, y: number, operation: IMath): number {

    let result = operation(x, y);
    return result;
}

console.log(mathOperation(3, 5, (a, b) => a + b));
console.log(mathOperation(3, 5, (a, b) => a - b));
console.log(mathOperation(3, 5, (a, b) => a * b));
console.log(mathOperation(3, 5, (a, b) => a / b));

interface IStringArray {
    [index: number]: string;
}

function show(languages: IStringArray): void {
    for (var index in languages) {
        console.log(languages[index]);
    }
}

let languages = ["C++", "C#", "Java"];
show(languages);
let numbers = [1, 2, 3];
//show(numbers); // Ошибка компиляции: несоответствие типов

interface IDictionary {
    [index: string]: string;
}

function draw(colors: IDictionary): void {
    for (var index in colors) {
        console.log(index + ":" +colors[index]);
    }
}

let colors: IDictionary = {};
colors["red"] = "#ff0000";
colors["green"] = "#00ff00";
colors["blue"] = "#0000ff";
draw(colors);