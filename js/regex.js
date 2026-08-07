// 정규식

let string = "Javascript jQuery Ajax";
const regExp1 = new RegExp("Ajax");

// 정규식 생성
// const regExp1 = new RegExp("Ajax")
const regExp1 = /Ajax/;

// regExp 메소드
console.log(regExp1.exec(string));
console.log(regExp1.test(string));

// String 메소드 : split, replace
console.log(string.match(regExp1));
console.log(string.search(regExp1));
