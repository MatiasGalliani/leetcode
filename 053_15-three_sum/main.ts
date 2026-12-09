function threeSum(nums: number[]): number[][] {
    let answer = [];
    nums.sort((a, b) => a - b);

    for (let i: number = 0; i < nums.length; i++) {
        let j: number = i + 1;
        let k: number = nums.length - 1;

        if (i > 0 && nums[i] === nums[i - 1]) continue;

        while (j < k && i !== k && i !== j) {
            let pointerSum: number = nums[j] + nums[k];

            if (j > i + 1 && nums[j] === nums[j - 1]) {
                j++;
                continue;
            }

            if (nums[k] === nums[k + 1]) {
                k--;
                continue;
            }

            if (pointerSum + nums[i] === 0) {
                let arr: number[] = [nums[i], nums[j], nums[k]];
                answer.push(arr);
                j++;
                k--;
            } else if (pointerSum + nums[i] > 0) {
                k--;
            } else {
                j++;
            }
        }
    }

    return answer;
}
