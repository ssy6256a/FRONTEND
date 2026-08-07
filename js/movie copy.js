const dateInput = document.querySelector("#date");
// date 날짜 항상 어제 날짜까지만 가능하도록
const today = () => {
  // 오늘 날짜
  const date = new Date();
  // 어제날짜
  date.setDate(date.getDate() - 1);
  console.log(date.toISOString());
  return date.toISOString().split("T")[0]; // 2026-08-06T01:46:41.902Z
};
// document.querySelector("#date").max = today();
dateInput.max = today();

async function load(date) {
  // 사용자가 선택한 날짜를 입력 받아서 해당 날짜의 1-10위를 조회한 후 출력
  const url =
    "http://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=a0b4d1d33d8ea035cbc75724bdd8ec73&targetDt=";

  const resquestUrl = url + date;

  try {
    const response = await fetch(resquestUrl);
    const data = await response.json();
    console.log(data);
    // 10개 가져오기
    const dailyBoxOfficeList = data.boxOfficeResult.dailyBoxOfficeList;
    console.log(dailyBoxOfficeList);

    let result = "";
    dailyBoxOfficeList.forEach((item) => {
      result += `<tr>`;
      result += `<tr>${item.rank}</td>`;
      result += `<tr>${item.rankInten}</td>`;
      result += `<tr><a href ='${item.movieCd}'> ${item.movieNm}</a></td>`;
      result += `<tr>${item.openDt}</td>`;
      result += `<tr>${item.audiCnt}</td>`;
      result += `<tr>${item.audiAcc}</td>`;
      result += `<tr>${item.salesAcc}</td>`;
      result += `</tr>`;
    });

    const table = document.querySelector("table");
    const tbody = table.querySelector("tbody");
    tbody.innerHTML = result;
    table.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}

// 사용자가 날짜를 변경하면 선택된 날짜를 가져와서/ 데이터 요청하기
dateInput.addEventListener("change", (e) => {
  const selDate = e.target.value;
  console.log(selDate);
  // selDate : 2026-08-05 => 20260805
  // selDate.replace("-","").replace("-","")
  load(selDate.split("-").join(""));
});

// 사용자가 영화명 클릭 시 영화상세 정보를 가져와서 화면에 보여주기
// 1) movieCd 가져오기 : href
// 2) a 태그 기능 중지 : e.preventDefault()
// 3) https://www.kobis.or.kr/kobisopenapi/webservice/rest/movie/searchMovieInfo.json?key=a0b4d1d33d8ea035cbc75724bdd8ec73&movieCd=

const movieDetail = async (movieCd) => {
  const url =
    "https://www.kobis.or.kr/kobisopenapi/webservice/rest/movie/searchMovieInfo.json?key=a0b4d1d33d8ea035cbc75724bdd8ec73&movieCd=";
  const requestUrl = url + movieCd;

  try {
    const response = await fetch(resquestUrl);
    const data = await response.json();
    console.log(data);

    const info = data.movieInfoResult.movieInfo;

    // 화면에 보여주기
    let result = `<ul>`;
    result += `<li>영화명 : ${info.movieNm}</li>`;
    result += `<li>영문 영화명 : ${info.movieNmEn}</li>`;
    result += `<li>상영시간 : ${info.showTm}</li>`;
    // 장르
    let genres = "";
    info.genres.forEach((genre) => {
      genres += `${genre.genreNm}`;
    });
    result += `<li>장르 : ${genres}</li>`;
    // 감독
    let directors = "";
    info.directors.forEach((director) => {
      directors += `${director.peopleNm}`;
    });
    result += `<li>감독 : ${directors}</li>`;
    // 출연 배우
    let actors = "";
    info.actors.forEach((actor) => {
      actors += `${actor.peopleNm}`;
    });
    result += `<li>출연배우 : ${actors}</li>`;
    result += `<li>영화등급 : ${info.audits[0].watchFradeNm}</li>`;
    result += `</ul>`;

    document.querySelector("detail").innerHTML = result;
  } catch (error) {}
};

document.querySelector("tbody").addEventListener("click", (e) => {
  e.preventDefault();

  const aTag = e.target;
  // href 속성
  console.log(aTag.href);
  const movieCd = aTag.getAttribute("href");
  movieDetail(movieCd);
  // const url2 =
  //   "https://www.kobis.or.kr/kobisopenapi/webservice/rest/movie/searchMovieInfo.json?key=a0b4d1d33d8ea035cbc75724bdd8ec73&movieCd=";
  // const requestCd = url2 + movieCd;
});
