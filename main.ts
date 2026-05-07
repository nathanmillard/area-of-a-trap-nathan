game.splash("lets calculate the area of a trapezoid")
let base_A = game.askForNumber("how long should the bottom be ")
let base_B = game.askForNumber("how long should the top be ")
let height = game.askForNumber("how tall should it be ")
let area = (base_A + base_B) / 2 * height
game.splash("the area is, with a bottom length of" + ("" + base_A) + "cm  a top length of" + ("" + base_B) + "cm  and a height of" + ("" + height) + "cm  gives us and area of " + ("" + area) + "cm^2")
