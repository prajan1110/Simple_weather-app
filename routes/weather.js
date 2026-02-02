// routes/weather.js
const express = require('express');
const router = express.Router(); // Initialize the router
const fetch = require('node-fetch');
require('dotenv').config();

router.get('/', (req, res) => {
  res.render('index', {
    city: null,
    des: null,
    icon: null,
    temp: null
  });
});

router.post('/', async (req, res) => {
  const city = req.body.city;
  const url_api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}`;
  console.log(`Fetching weather for city: ${city}`);

  try {
    const response = await fetch(url_api);
    const data = await response.json();
    console.log(data); // Log the data to see the response

    if (response.ok) {
      const city = data.name;
      const des = data.weather[0].description;
      const icon = data.weather[0].icon;
      const temp = data.main.temp;

      res.render('index', {
        city, des, icon, temp
      });
    } else {
      console.log('City not found');
      res.render('index', {
        city: 'city not found',
        des: null,
        icon: null,
        temp: null
      });
    }
  } catch (err) {
    console.error('Error fetching weather:', err);
    res.render('index', {
      city: 'something wrong',
      des: null,
      icon: null,
      temp: null
    });
  }
});

module.exports = router;
