// 1부터 10까지 출력

// 1번
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2번
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// 3번
let total = 0;
for (let i = 1; i <= 100; i++) {
  total += i;
}
console.log(total);

// 4번
for (let i = 1; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}

// 5번
for (let i = 1; i <= 10; i++) {
  if (i === 3) {
    continue;
  }
  if (i === 8) {
    break;
  }
}

// 복습문제
//  1) 0 1 2
//  1) 5 4 3
//  1) 1 3

function name(params) {
  if (condition) {
  } else {
  }
}
