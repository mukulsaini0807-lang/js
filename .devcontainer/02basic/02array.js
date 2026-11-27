const marvel=["thor","ironman"]
const dc=["batman","superman"]

//marvel.push(dc)
//console.log(marvel);
//console.log(marvel+dc);

//const allheros=[...marvel, ...dc]
//console.log(allheros);

const anotherarray=[1,2,[3,4,5,[6]],[[8]]]
const realanotherarray=anotherarray.flat(Infinity)
console.log(realanotherarray);