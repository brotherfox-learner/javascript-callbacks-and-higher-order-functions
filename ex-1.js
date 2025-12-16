// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  // Start coding here
  return previousSalary + 5000
}

function forEach(array, operation) {
  // Start coding here
  for(let i = 0; i< array.length ; i++){
    array[i] = operation(array[i])
  }
  return array
}

// Using `forEach` function here

let newEmployeeSalaries = forEach(employeeSalaries, addSalary5000)

console.log(newEmployeeSalaries); // [25005, 45000, 37000, 19500, 349000]

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?
// addSalary5000 เป็น Callback Function เนื่องจากมันเขียนไว้และถูกเรียกใช้โดย Function อื่น
2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function?
// ฟังก์ชัน forEach เป็น HoF เนื่องจากมีการรับ Callback function เป็น Argument และเรียกมันขึ้นมา

====================================
*/
