//Exercise #2: At Least Five Function
const studentScoresRoom1 = [90, 40, 67, 80, 100, 15, 86, 12, 99, 67];
const studentScoresRoom2 = [78, 98, 23, 15, 40, 12, 40, 67, 80, 100];
const studentScoresRoom3 = [67, 80, 100, 15, 12, 40, 67, 80, 100, 67];

function checkGradeOver70(score) {
  // Start coding here
  if (score > 70) {
    return true;
  } else {
    return false;
  }
}

function atLeastFive(array, operation) {
  // Start coding here
  let counter = 0;
  for(const item of array){
    operation(item) && counter ++
  }
  if(counter >= 5){
    return true
  } else {
    return false
  }
}

// Using `atLeastFive` function here
let scoreRoom1Result = atLeastFive(studentScoresRoom1,checkGradeOver70);
let scoreRoom2Result = atLeastFive(studentScoresRoom2,checkGradeOver70);
let scoreRoom3Result = atLeastFive(studentScoresRoom2,checkGradeOver70);

console.log(scoreRoom1Result); //true
console.log(scoreRoom2Result); //false
console.log(scoreRoom3Result); //false

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
 - checkGradeOver70 เป็น Callback function เนื่องจากมันถูก Execute ผ่าน Function อื่น
2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
 - atLeastFive เป็น Higher Order Fucntion function เนื่องจากมีการรับ Callback function เป็น Argument และเรียกมันขึ้นมา

====================================
*/
