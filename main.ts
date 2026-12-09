function maxArea(heights: number[]): number {
    let i: number = 0;
    let k: number = heights.length - 1;
    let biggest: number = 0;

    while (i < k) {
        let base: number = k - i;
        let height: number = Math.min(heights[i], heights[k]);
        let area: number = base * height;

        if (area > biggest || biggest === 0) {
            biggest = area;
        }

        if (heights[i] > heights[k]) {
            k--;
        } else {
            i++;
        }
    }

    return biggest;
}
