let calculator = {
  num1: 10,
  num2: 20,

  add() {
    console.log(`${this.num1} + ${this.num2} = ${this.num1 + this.num2}`);
    // this를 이용해서 두 수의 합을 출력해 보세요.
  },
};

calculator.add();
