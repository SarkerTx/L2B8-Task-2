//Problem 1 Solution:

function multiplyValue(value: number, multiplier: number = 2): number {
  return value * multiplier;
}

// console.log(multiplyValue(20));
// console.log(multiplyValue(30, 5));
// console.log(multiplyValue(9, 0));

//Problem 2 Solution:
function processInput(input: string | number | boolean): string | number {
  if (typeof input === "string") {
    return input.trim().toLowerCase();
  }

  if (typeof input === "number") {
    return input * 10;
  }

  if (input === true) {
    return "Active";
  }

  return "Inactive";
}

// console.log(processInput("IMTIAZ"));
// console.log(processInput(50));
// console.log(processInput(true));
// console.log(processInput(false));

//problem 3 Solution:

function formatCoordinate(coord: readonly [number, number, string]): string {
  let lat = coord[0];
  let lng = coord[1];
  let name = coord[2];

  let result = "Location: " + name + " (" + lat + ", " + lng + ")";
  return result;
}

let place1: readonly [number, number, string] = [24.89, 91.87, "Sylhet"];
let place2: readonly [number, number, string] = [21.42, 92.0, "Coxs Bazar"];

let output1 = formatCoordinate(place1);
let output2 = formatCoordinate(place2);

console.log(output1);
console.log(output2);
