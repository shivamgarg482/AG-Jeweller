function test(str) {
  const strArray = str?.replace(/\s+/g, " ").trim();
  let value = "";
  for (let i = strArray.length - 1; i >= 0; i--) {
    if (strArray[i] !== "G") {
      value += strArray[i];
    } else if (strArray[i] === "G") {
      break;
    }
  }
  return ;
}
console.log(test("CODE PPS-22138 G8.443"));
