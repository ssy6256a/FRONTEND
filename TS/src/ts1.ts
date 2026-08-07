// ****** 타입 지정
// string, number, boolean, array, null, undefined

const car: string = "BMW";
let car2: string = "BMW";

// 선언된 타입과 다른 타입 대입시 오류
// car2 = 3;

let age: number = 23;
let isAdult: boolean = false;
let n: null = null;
let u: undefined = undefined;

let fruits: string[] = ["사과", "바나나", "딸기"];
// fruits.push(95); 위의 배열은 타입을 문자열로 인식하고 있는데 숫자를 넣게 되어 오류가 남 // 타입스크립트는 배열의 타입을 맞춰줘야함

let score1: number[] = [70, 86, 100];
let fruits2 = ["사과", "바나나", "딸기"]; // 타입추론 - 지가 알아서 추론하여 타입을 결정함

// 문자도 담고 숫자도 담을거야
let mixed: (string | number)[] = ["사과", "바나나", "딸기", 78];

const vegetables: ReadonlyArray<string> = ["carrot", "broccoli", "spinach"];
const vegetables2: readonly string[] = ["carrot", "broccoli", "spinach"];
const scores2: readonly number[] = [100, 95, 43];
// vegetables.push("potato") - 에러 ; 리드온리라 못 넣음
// scores2.push() - 이하동문

// ... (스프레드 연산자) - 뭉쳐있는건 펼쳐주고, 펼쳐져 있는 것은 뭉쳐줌
const newArray = [...scores2, 85];
console.log(newArray);

// 타입스크립트에서 추가된 데이터 타입
// 튜플 : 배열,인데 요소의 개수와 각 위치의 타입을 미리 정해 놓은 배열(*튜플이지만 타입만 맞추면 변경 가능) // python - tuple()
let person: [string, number] = ["Alice", 25];
console.log(person[0].toLowerCase());

person[0] = "Tiger";
person[1] = 26;
console.log(person);

function getUserInfo(): [string, number, boolean] {
  return ["Bob", 30, true];
}
// console.log(getUserInfo());

const [username, age1, isUserAdult] = getUserInfo();
console.log(username);
console.log(age1);
console.log(isUserAdult);

// 추론을 이용한 튜플 선언 / as : (~타입)~처럼
const person2 = ["Alice", 25] as const; //(상수처럼 ~= 읽기 전용)
// person2[0] = "three" 상수라는 타입을 넣어줬기 때문에 에러

// 배열선언
const array1: number[] = [];
// 튜플 선언
const tuple1: [number, string] = [25, "a"];

// any : 일반 js 랑 같은 개념(거의 자주 사용하지 않음) / 담는데 타입의 제한이 없음
// 아예 타입 검사를 하지 않음
let num;
num = 95;
num = "Nine";

let randomValue: any = 10;
randomValue = "hello";
console.log(randomValue.length);
randomValue = true;

// unknown : 무슨 타입인지 모르니까 사용 불가
// 확인 후 사용가능
let unknownValue: unknown = 10;
unknownValue = "Hello";
console.log(unknownValue);

// let strLength:number = unknownValue.length; 에러 - 타입을 아직 알 수 없어
if (typeof unknownValue === "string") {
  let strLength: number = unknownValue.length;
  console.log(strLength);
}

// void : 반환값이 없는 함수
function message(msg: string): void {
  // return msg; 에러
  console.log(msg);
}
const print1 = (): void => {
  console.log(print1);
};

// printLength() : 반환값x
// 파라메터 text 변수 => string | null
function printLength(text: string | null): void {
  if (text === null) {
    console.log("No text");
    return;
  }
  console.log(`${text.length}`);
}

const numbers = [1, 2, 3, 4, 5];
numbers.forEach((num): void => {
  console.log(num);
});

// never : 에러를 반환하거나 정ㄹ대 종료되지 않는 함수의 타입으로 사용
// x 파라메터 : string, number, boolean
function handleValue(x: string | number | boolean | object): void {
  if (typeof x === "string") {
  } else if (typeof x === "number") {
  } else if (typeof x === "boolean") {
  } else if (typeof x === "object") {
  } else {
    const unreachable: never = x;
    throw new Error("Unhandled type : " + unreachable);
  }
}
handleValue("Hello");
handleValue(42);
handleValue(true);
handleValue({ name: "John" });

// 타입스크립트는 개발자가 개발 과정에서 나올 수 있는 실수를 줄여주는 역할을 함 / 놓치고 넘어간 부분에 오류를 띄워줌

// **열거형 : 관련있는 상수들을 하나의 이름으로 묶어 놓은 타입
enum Color {
  Red = 1,
  Green,
  Blue,
}
console.log(Color.Blue); // 2 출력 - Red부터 0, 1, 2

console.log("enum");
// let favoriteColor: Color = Color.yello; 오류남 / 타입으로 묶어 놓은 객체 안에서만 받을거야
let favoriteColor: Color = Color.Green;
