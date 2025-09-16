
let arrCountry = [];

async function weather(Country) {
  try {
    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=4b4a7208a5824876a44201057251309&q=${Country}&days=3`);
    let data = await response.json();
    arrCountry = [data];
    display();
  } catch (x) {
    console.log("Error:", x);
  }
}

// دالة تعرض البيانات
function display() {
  if (arrCountry.length === 0) return;

  let data = arrCountry[0]; // مدينة واحدة بس
  let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  let months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function getDay(x) {
    let dateStr = data.forecast.forecastday[x].date;
    let dateObj = new Date(dateStr);
    return days[dateObj.getDay()];
  }

  function getMonth(x) {
    let dateStr = data.forecast.forecastday[x].date;
    let dateObj = new Date(dateStr);
    return dateObj.getDate() + " " + months[dateObj.getMonth()];
  }

  let cartoona = `
    <div class="col-md-4">
      <div class="contact1 mt-5">
        <div class="c1 w-100 d-flex justify-content-between">
          <p class="ms-2 mt-2">${getDay(0)}</p>
          <p class="me-2 mt-2">${getMonth(0)}</p>
        </div>
        <div class="c2 p-3"> 
          <p class="fw-bold">${data.location.name}</p>
          <h1 class="text-white fw-bold c22">${data.current.temp_c}<sup>o</sup>C</h1>
          <img src="https:${data.current.condition.icon}">     
          <p class="c222 mb-0">${data.current.condition.text}</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="contact2 mt-5">
        <div class="c1 w-100 d-flex justify-content-center mb-5">
          <p class="ms-2 mt-2">${getDay(1)}</p>
        </div>
        <div class="c2 p-3"> 
          <img src="https:${data.forecast.forecastday[1].day.condition.icon}" class="d-block m-auto mb-4">     
          <h1 class="text-white fs-4 fw-bold text-center">${data.forecast.forecastday[1].day.maxtemp_c}<sup>o</sup>C</h1>
          <p class="c22 fs-6 text-center fw-bold mb-4">${data.forecast.forecastday[1].day.mintemp_c}<sup>o</sup></p>
          <p class="c222 mb-0 text-center">${data.forecast.forecastday[1].day.condition.text}</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="contact3 mt-5">
        <div class="c1 w-100 d-flex justify-content-center mb-5">
          <p class="ms-2 mt-2">${getDay(2)}</p>
        </div>
        <div class="c2 p-3"> 
          <img src="https:${data.forecast.forecastday[2].day.condition.icon}" class="d-block m-auto mb-4">     
          <h1 class="text-white fs-4 text-center fw-bold">${data.forecast.forecastday[2].day.maxtemp_c}<sup>o</sup>C</h1>
          <p class="c22 fs-6 text-center mb-4 fw-bold">${data.forecast.forecastday[2].day.mintemp_c}<sup>o</sup></p>
          <p class="c222 mb-0 text-center">${data.forecast.forecastday[2].day.condition.text}</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById("ro").innerHTML = cartoona;
}

// البحث
let input = document.getElementById("in");
function search() {
  if (input.value.trim() !== "") {
    weather(input.value.trim());
  }
}

// أول ما الصفحة تفتح → يعرض القاهرة
weather("Cairo");