// 2개 혹은 ctrl + / : 한 줄 주석
/* : 여러 줄 주석*/
console.log("Hello");

// var, let(변수), const(상수)

// let 변수 = 값;
// const 변수 = 값;

var calue1 = 4;
let darkModeOn = true;
const PI = 3.1415926535;

value1 = 5;
darkModeOn = false;
//PI = 4.14; // TypeError: Assignment to constant variable.

// var, let 의 차이
var value1 = "안녕하세요";
// var은 지정한 변수 외에 재선언할 수 있음/ 값 변경 가능
// let darkModeOn = "반갑습니다."; // SyntaxError: Identifier 'darkModeOn' has already been declared
// let은 지정한 변수 외에 다른 변수를 재선언할 수 없음 ... 개발자 측면에서는 훨씬 안전함

darkModeOn = "안녕하세요";

console.log(value2);
// var value2 = 45;
let value2 = 46;
