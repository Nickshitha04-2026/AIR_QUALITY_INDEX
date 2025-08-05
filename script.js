window.addEventListener("load", function() {
  // Hide the loader and display the main content when the page loads
  console.log("page loaded");
  document.getElementById("loader").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
});




document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  let city = document.getElementById("search").value.toLowerCase();
  if (city) {
    // Here you can fetch AQI data for the entered city
    document.getElementById(
      "aqi-data"
    ).innerHTML = `<p>Showing AQI for ${city}</p>`;
    let api_key = "73c6307f0fc53864dd9bb11beed0d7bf";

    let api_endpoint = `https://api.waqi.info/feed/${city}/?token=b41b6684c790e4fbc98d3225ccb0dc0e4b3bcdf3`;

    let data_req = fetch(api_endpoint);

    data_req.then((data) => {
      data.json().then((data) => {
        if (data) {
          data = data.data;

          console.log(data.aqi);
          console.log(data.iaqi);
          let pm2 = document.getElementById("mii6")
          pm2.innerText="PM 2.5:"+data.iaqi.pm25.v;
          let h = document.getElementById("mii")
          h.innerText="H :"+data.iaqi.h.v;
          let p = document.getElementById("mii2")
          p.innerText="P :"+data.iaqi.p.v;
          let t = document.getElementById("mii3")
          t.innerText="T :"+data.iaqi.t.v;
          let w = document.getElementById("mii4")
          w.innerText="W :"+data.iaqi.t.v;
          let wg = document.getElementById("mii5")
          wg.innerText="WG :"+data.iaqi.t.v;
          
        }
      });
    });
  }
});

document.addEventListener("DOMContentLoaded", function() {
  setTimeout(showSlider, 2000); // Show slider after 2 seconds
});

function showSlider() {
  document.getElementById("suggestionSlider").style.right = "20px";
}

function closeSlider() {
  document.getElementById("suggestionSlider").style.right = "-300px";
}


