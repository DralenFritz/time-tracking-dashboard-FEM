const dailyButton = document.getElementById("daily-button");
const weeklyButton = document.getElementById("weekly-button");
const monthlyButton = document.getElementById("monthly-button");


fetch("./data.json")
  .then((response) => {
    if (!response.ok) return console.log("Oops! Something went wrong.");

    return response.json();
  })
  .then((data) => {
    dataArray = data;
    populateDOM();
  });


function populateDOM() {

  weeklyButton.className = 'active';

  let currentTime = document.querySelectorAll('.time h1');
  let previousTime = document.querySelectorAll('.time h3');

  let index = 0;
  currentTime.forEach((header) => {
    header.textContent = `${dataArray[index].timeframes.weekly.current}hrs`;

    index += 1;
  });

  index = 0;

  previousTime.forEach((header) => {
    header.textContent = `Last Week - ${dataArray[index].timeframes.weekly.previous}hrs`;

    index += 1;
  });

  dailyButton.addEventListener("click", handleDailyButton);
  weeklyButton.addEventListener("click", handleWeeklyButton);
  monthlyButton.addEventListener("click", handleMonthlyButton);

  function handleDailyButton() {
    dailyButton.className = 'active';
    weeklyButton.className = 'inactive';
    monthlyButton.className = 'inactive';

    let currentTime = document.querySelectorAll('.time h1');
    let previousTime = document.querySelectorAll('.time h3');

    let index = 0;
    currentTime.forEach((header) => {
      header.textContent = `${dataArray[index].timeframes.daily.current}hrs`;

      index += 1;
    });

    index = 0;

    previousTime.forEach((header) => {
      header.textContent = `Last Week - ${dataArray[index].timeframes.daily.previous}hrs`;

      index += 1;
    });

  }

    function handleWeeklyButton() {
      dailyButton.className = 'inactive';
      weeklyButton.className = 'active';
      monthlyButton.className = 'inactive';


      let currentTime = document.querySelectorAll('.time h1');
      let previousTime = document.querySelectorAll('.time h3');

      let index = 0;
      currentTime.forEach((header) => {
        header.textContent = `${dataArray[index].timeframes.weekly.current}hrs`;

        index += 1;
      });

      index = 0;

      previousTime.forEach((header) => {
        header.textContent = `Last Week - ${dataArray[index].timeframes.weekly.previous}hrs`;

        index += 1;
      });
    }

    function handleMonthlyButton() {
      dailyButton.className = 'inactive';
      weeklyButton.className = 'inactive';
      monthlyButton.className = 'active';

      let currentTime = document.querySelectorAll('.time h1');
      let previousTime = document.querySelectorAll('.time h3');

      let index = 0;
      currentTime.forEach((header) => {
        header.textContent = `${dataArray[index].timeframes.monthly.current}hrs`;

        index += 1;
      });

      index = 0;

      previousTime.forEach((header) => {
        header.textContent = `Last Week - ${dataArray[index].timeframes.monthly.previous}hrs`;

        index += 1;
      });
    }

}
