// 조건문
// if, if else, if~else if~else
// 참으로 인식하는 경우 : 0 제외 숫자 참 , '문자', [], {}
// 거짓으로 인식하는 경우 : 0, '', null, undefined , NaN

let date = new Date();
console.log(date); // 2026-08-04T02:43:25.036Z (ISO 8601 형식의 날짜/시간   ?)

//날짜에서 시간만 가져오기
let hour = date.getHours();
if (hour < 12) {
  console.log("오전");
} else {
  console.log("오후");
}

// 사용자한테 숫자를 입력받아서 양수인지 음수인지 구분

const x = 10;

if (x % 4) {
  if (x % 2) {
    console.log("홀수입니다.");
  } else {
    console.log("짝수입니다.");
  }
} else {
  console.log("4의 배수 입니다.");
}

const a = 1;
const b = 2;

if (a < b) {
  console.log("a가 b보다 작다");
} else if (a > b) console.log("a가 b보다 크다");
else {
  console.log("a와 b가 같다");
}

// switch (파이썬x)
// if ~ else if ~ else 대체용(같은 용도)
// switch (값) {
//     case 1: // 값이 1과 같다면 .. 값 == 1

//         break;

//     default:
//         break;
// }

const firePower = 1;

switch (firePower) {
  case 1:
    console.log("레어");
    break;
  case 2:
    console.log("미디움");

    break;
  case 3:
    console.log("웰던");

    break;

  default:
    console.log("오류");
  //break;
}

const yootThrow = "도";

switch (yootThrow) {
  case "도":
    console.log("1칸 전진");
    break;
  case "개":
    console.log("2칸 전진");

    break;
  case "걸":
    console.log("3칸 전진");

    break;
  case "윷":
    console.log("4칸 전진");

    break;
  case "모":
    console.log("5칸 전진");
    break;
  case "뒷도":
    console.log("뒤로 1칸 전진");

    break;

  default:
    console.log("무효");
}

// 월~목 : 6시 퇴근
// 금: 12시 퇴근
// 토,일 : 휴무
dayOfWeek = "화";

switch (dayOfWeek) {
  case "월":
  case "화":
  case "수":
  case "목":
    console.log("6시 퇴근");
    break;

  case "금":
    console.log("12시 퇴근");
    break;
  case "토":
  case "일":
    console.log("휴무");
    break;

  default:
    console.log("잘못된 요일입니다.");
}
