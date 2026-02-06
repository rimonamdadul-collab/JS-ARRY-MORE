const friends = ['elon', 'mark', 'bill']
// console.log(friends)
for (let i = 0; i < friends.length; i++){
//  console.log(friends[i])
}
// const numbers = [121, 3245, 6354, 65, 8478];
// for (let n = 0; n < numbers.length; i++){
//         console.log(numbers[n])
// }

let i =0;
while ( i < friends.length){
    console.log(friends[i]);
    i++;
}
const numbers = [121, 3245, 6354, 65, 8478];
let n = 0;
while (n < numbers.length){
    console.log(numbers[n]);
    n++;
}
for (friend of friends){
    console.log(friend)
}