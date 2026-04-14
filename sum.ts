
// let a = 2;
// let b = 3;
// let sum = a+b;

// function greet(name1 , hour) {
//     if (hour <12)
//     {
//         return "good morning" + name1 ;

//     }
//     else if(hour <17)
//     {
//         return "good afternoon" + name1 ;

//     }
//     else
//     {
//         return "good evening" + name1 ;

//     }

        
// }




// const students = [
//   { id: 1, name: "apple", marks: 72, subject: "Math" },
//   { id: 2, name: "kivi", marks: 60, subject: "Science" },
//   { id: 3, name: "berry", marks: 85, subject: "English" },
//   { id: 4, name: "kova", marks: 50, subject: "Math" },
  
// ];

// const topStudents = students.filter(student => student.marks > 65);
// console.log(topStudents);

// const loadData = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Data loaded successfully");
//   }, 2000);
// });

// // Usage
// loadData.then((message) => console.log(message));

// 1. Interface
// interface Student {
//   id: number;
//   name: string;
//   marks: number;
//   subject?: string; // optional
// }

// // 2. Union Type
// type Grade = 'A' | 'B' | 'C' | 'D' | 'F';

// // 3. Function to calculate grade
// function calculateGrade(marks: number): Grade {
//   if (marks >= 90) return 'A';
//   if (marks >= 75) return 'B';
//   if (marks >= 60) return 'C';
//   if (marks >= 50) return 'D';
//   return 'F';
// }

// // Example usage
// const student1: Student = {
//   id: 1,
//   name: "Krishna",
//   marks: 82
// };

// const grade = calculateGrade(student1.marks);
// console.log(`${student1.name} got grade ${grade}`);
// class Student {
//   name: string;
//   age: number;
//   marks: number;

//   // Constructor
//   constructor(name: string, age: number, marks: number) {
//     this.name = name;
//     this.age = age;
//     this.marks = marks;
//   }

//   // Method
//   getStudentInfo(): string {
//     return `Name: ${this.name}, Age: ${this.age}, Marks: ${this.marks}`;
//   }
// }

// // Creating instances
// const student1 = new Student("Krishna", 22, 85);
// const student2 = new Student("Arjun", 21, 78);
// const student3 = new Student("Ravi", 23, 92);

// // Calling method
// console.log(student1.getStudentInfo());
// console.log(student2.getStudentInfo());
// console.log(student3.getStudentInfo());


