function validPalindrome(s: string): boolean {
  let compareArr: string[] = [];

  for (let i: number = 0; i < s.length; i++) {
    const element = s[i];

    if (element !== " " && element !== "?") {
      element.toLowerCase();
      console.log(`El elemento a pushear es ${element}`);
      compareArr.push(element);
    }
  }

  let i: number = 0;
  let k: number = compareArr.length - 1;

  while (i < k) {
    if (compareArr[i] !== compareArr[k]) {
      console.log(
        `The false element is ${compareArr[i]} with ${compareArr[k]}`,
      );
      return false;
    }

    i++;
    k--;
  }

  return true;
}

console.log(validPalindrome("Was it a car or a cat I saw?"));
