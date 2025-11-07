const fecha = new Date();

const day = document.getElementById("Dia")
const month = document.getElementById("Mes")
const year = document.getElementById("Ano")


day.textContent = "Day: " + fecha.getDate()
month.textContent = "Month: " + (fecha.getMonth() + 1)
year.textContent = "Year: " +fecha.getFullYear()

