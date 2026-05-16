//Takes temperature input from the user and displays different weather messages based on the temperature.
let weather = Number(prompt("Enter the weather"))
if (weather <= 20)
    alert(`It's freezing 🥶`)
else if(weather <= 30)
    alert(`Pleasant weather 🌤️`)
else
    alert(`It's scorching hot 🔥`)