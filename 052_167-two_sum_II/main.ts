function twoSum(numbers: number[], target: number): number[] {
    let i: number = 0;
    let j: number = numbers.length - 1;

    while (i < j) {
        if (numbers[i] + numbers[j] > target) {
            j--;
        } else if (numbers[i] + numbers[j] < target) {
            i++;
        } else {
            return [i + 1, j + 1];
        }
    }
}
