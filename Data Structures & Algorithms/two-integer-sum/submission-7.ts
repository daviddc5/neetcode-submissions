class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        //set new Map
        const hashMap = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            //if hashmap has the element then return index of that compleemnt and current index as that is the index of the number that summed to complement meets target
            if (hashMap.has(complement)) {
                return [hashMap.get(complement), i];
            }
            //else add that inapropiate nums[i] to hashMap
            else {
                hashMap.set(nums[i], i);
            }
        }

        return [];
    }
}
