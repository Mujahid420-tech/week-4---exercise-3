let globalCount = 12;

function showLocalScope() {
    let localCount = 10;
    console.log(" localCount: ", localCount);
    console.log(" globalCount: ", globalCount);    
}

function changeCounts() {
    globalCount += 5;

    let localCount = 20;
    localCount += 5;

    console.log(" Inside modifyVariables -> new globalCount: ", globalCount);
    console.log(" Inside modifyVariables -> localCount: ", localCount);
}

function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.introduce = function() {
        return "Hi, my name is " + this.name + ". I'm " + this.age + " and I study " + this.course + ".";
    };
}

let student1 = new Student("Imtiyaaz", 19, "Web Development");
let student2 = new Student("Natheefah", 18, "Computer Science");
let student3 = new Student("Qaasim", 19, "Data Analytics");
let student4 = new Student("Aiden", 21, "Cybersecurity");
let student5 = new Student("Storm", 20, "Robotics Engineer");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());
console.log(student4.introduce());
console.log(student5.introduce());

const school = {
    name: " The IT Academy ",
    location: {
        street: " 124 Carrington Avenue, Athlone ",
        city: " Cape Town ",
        country: " South Africa "
    },
    subjects: [" Html ", " CSS ", " JavaScript ", " Python "],
    principle: {
        fullName: " Amorai Hottie ",
        yearsExperience: 10
        }
    };    

console.log(" School: ", school.name);
console.log(" Subjects: ", school.subjects);
console.log(" Principle: ", school.principle.fullName);

showLocalScope();
changeCounts();