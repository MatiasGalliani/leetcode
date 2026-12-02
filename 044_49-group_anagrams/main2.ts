function groupAnagrams(strs: string[]): string[][] {
  let eleMap = new Map<string, string[]>();
  let answer: string[][] = [];

  for (const element of strs) {
    const sortedElement = element.split("").sort().join("");
    let arr: string[] = eleMap.get(sortedElement) ?? [];
    arr.push(element);
    eleMap.set(sortedElement, arr);
  }

  for (const element of eleMap.values()) {
    answer.push(element);
  }

  return answer;
}

console.log(groupAnagrams(["act", "pots", "tops", "cat", "stop", "hat"]));
