game.splash("lets calculate the area of a trapezoid")
base_A = game.ask_for_number("how long should the bottom be ")
base_B = game.ask_for_number("how long should the top be ")
height = game.ask_for_number("how tall should it be ")
area = (base_A + base_B) / 2 * height
game.splash("the area is, with a bottom length of" + str(base_A) + "cm  a top length of" + str(base_B) + "cm  and a height of" + str(height) + "cm  gives us and area of " + str(area) + "cm^2")