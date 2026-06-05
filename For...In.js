//Create an array with 5 placeholder items
let numbers = [1 , 2 , 3 , 4 , 5];
//Use for...in to loop through the array indexes
  for(let index in numbers){
//Convert the index string to a number and add 1 to match the count
  	let count = Number(index) + 1;
  	  console.log("count :" + count);
  }