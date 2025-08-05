document.addEventListener('DOMContentLoaded', function() {
    // Simulate fetching AQI data
    const aqiData = {
        aqi: 150,
        pm25: 35,
        pm10: 75,
        no2: 25,
        o3: 50,
    };

    const aqiValue = document.getElementById('aqi-value');
    const aqiStatus = document.getElementById('aqi-status');
    const pm25 = document.getElementById('pm25');
    const pm10 = document.getElementById('pm10');
    const no2 = document.getElementById('no2');
    const o3 = document.getElementById('o3');

    // Set values
    aqiValue.textContent = aqiData.aqi;
    pm25.textContent = aqiData.pm25;
    pm10.textContent = aqiData.pm10;
    no2.textContent = aqiData.no2;
    o3.textContent = aqiData.o3;

    // Set status based on AQI value
    if (aqiData.aqi <= 50) {
        aqiStatus.textContent = 'Status: Good';
    } else if (aqiData.aqi <= 100) {
        aqiStatus.textContent = 'Status: Moderate';
    } else if (aqiData.aqi <= 150) {
        aqiStatus.textContent = 'Status: Unhealthy for Sensitive Groups';
    } else {
        aqiStatus.textContent = 'Status: Unhealthy';
    }

    // Search button functionality
    document.getElementById('search-button').addEventListener('click', function() {
        const searchLocation = document.getElementById('search-bar').value;
        alert(`Searching for air quality data in ${searchLocation}`);
        // You can add functionality to fetch data based on the location here
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const fadeInElements = document.querySelectorAll('.fade-in');

    function checkVisibility() {
        const triggerBottom = window.innerHeight / 5 * 4; // Adjust trigger point
        fadeInElements.forEach(element => {
            const box = element.getBoundingClientRect();
            if (box.top < triggerBottom) {
                element.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkVisibility);
    checkVisibility(); // Initial check
});
