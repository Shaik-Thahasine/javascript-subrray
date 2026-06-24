function subarraySum(nums, k) {
  let res = [];
  let map = new Map([[0, [-1]]]); 
  let sum = 0;
  

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];

    if (map.has(sum - k)) {
      for (let start of map.get(sum - k)) {
        res.push(nums.slice(start + 1, i + 1));
      }
    }

    map.set(sum, map.get(sum) || []);
    map.get(sum).push(i);
  }

  return res;
}


console.log(subarraySum([1, 2, 3, 0, 3], 3)); 


