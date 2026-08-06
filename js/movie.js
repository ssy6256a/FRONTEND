async function load() {
  // 사용자가 선택한 날짜를 입력 받아서 해당 날짜의 1-10위를 조회한 후 출력
  const response = await fetch(
    "http://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=a0b4d1d33d8ea035cbc75724bdd8ec73&targetDt=20260805",
  );
  //   const data = await response.json();
  const input = document.getElementById("date");
  const today = new Date();
  today.setDate(today.getDate() - 1);

  input.max = today.toISOString().split("T")[0];

  //   console.log(data);
  //10개 가져오기
  const dailyBoxOfficeList = data.boxOfficeResult.dailyBoxOfficeList;
  console.log(dailyBoxOfficeList);

  const btn = document.querySelector("#search");

  btn.addEventListener("click", async () => {
    const date = document.querySelector("#date").value;

    const response = await fetch(
      `http://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=a0b4d1d33d8ea035cbc75724bdd8ec73&targetDt=${date}`,
    );
    const ranking = await response.json();

    console.log(ranking);
    let result = `<ul>`;
    result += `<li>rank : ${ranking.rank}</li>`;
    result += `<li>movieNm : ${ranking.movieNm}</li>`;
    result += `<li>openDt : ${ranking.openDt}</li>`;
    result += `<li>audiAcc : ${ranking.audiAcc}</li>`;
    result += `</ul>`;
    document.querySelector("div").innerHTML = result;
  });
}
load();

// const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//   const data = await response.json();
//   console.log(data);
// }
