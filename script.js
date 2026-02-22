function anagram(input1, input2) {
  let check1 = input1.split("").sort().join("");
  let check2 = input2.split("").sort().join("");
  if (check1 === check2) {
    return true;
  } else {
    return false;
  }
}

console.log("cat", "act", anagram("cat", "act"));

// function anagram(input1, input2) {
//   return input1.split("").sort().join("") === input2.split("").sort().join("");
// }

// console.log("act", "cat", anagram("cat", "act"));
