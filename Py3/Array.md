### [1.==两数之和 E==](https://leetcode-cn.com/problems/two-sum/)

```javascript
//brute force O(n^2) - O(1)
var twoSum = function (nums, target) {
	if (!Array.isArray(nums) || nums.length < 2) {
		throw new TypeError(`invalid parameter, nums=${nums}`)
	}
	if (
		typeof target !== 'number' ||
		Number.isNaN(target) ||
		!Number.isFinite(target)
	) {
		throw new TypeError(`invalid parameter, target=${target}`)
	}
	for (let i = 0, len = nums.length; i < len - 1; i++) {
		for (let j = i + 1; j < len; j++) {
			if (nums[i] + nums[j] === target) return [i, j]
		}
	}
}

//两次哈希 O(n) - O(n)
//obj or map
var twoSum = function (nums, target) {
	const len = nums.length
	let hash = {}
	for (let i = 0; i < len; i++) hash[target - nums[i]] = i
	for (let j = 0; j < len; j++) {
		//exclude hash[nums[j]] is falsy and same item
		if (hash[nums[j]] !== undefined && hash[nums[j]] !== j)
			return [j, hash[nums[j]]]
	}
}
```


