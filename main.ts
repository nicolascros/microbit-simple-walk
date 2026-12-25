input.onButtonPressed(Button.A, function () {
    clignotant = 0
    flash = 1
    startflash()
})
function startflash () {
    flash = 1
    strip.clear()
    while (flash == 1) {
        for (let index2 = 0; index2 <= 4; index2++) {
            strip.setPixelColor(index2, neopixel.colors(NeoPixelColors.Blue))
        }
        strip.show()
        basic.pause(200)
        strip.clear()
        strip.show()
        basic.pause(200)
    }
}
function Control_Car () {
    DeskBit.Run(DIR.runForward, speed)
    DeskBit.Run(DIR.leftRotation, speed)
    DeskBit.Run(DIR.rightRotation, speed)
    DeskBit.Run2(L_R.left, F_B.forward, 50)
    DeskBit.Run2(L_R.right, F_B.forward, 100)
    DeskBit.Run2(L_R.left, F_B.forward, 100)
    DeskBit.Run2(L_R.right, F_B.forward, 50)
    DeskBit.Stop()
    DeskBit.Run2(L_R.left, F_B.forward, 0)
    DeskBit.Run2(L_R.right, F_B.forward, 50)
    DeskBit.Run2(L_R.left, F_B.forward, 50)
    DeskBit.Run2(L_R.right, F_B.forward, 0)
    DeskBit.Run(DIR.leftRotation, 100)
}
input.onButtonPressed(Button.AB, function () {
    clignotant = 0
    flash = 0
    strip.clear()
    strip.show()
})
input.onButtonPressed(Button.B, function () {
    clignotant = 1
    flash = 0
    startclignotant()
})
function zigzag () {
    DeskBit.Run(DIR.runForward, speed)
    basic.pause(zig)
    DeskBit.Run(DIR.leftRotation, speed / 4)
    basic.pause(zig * 8)
    DeskBit.Run(DIR.runForward, speed)
    basic.pause(zig * 32)
    DeskBit.Run(DIR.rightRotation, speed / 4)
    basic.pause(zig * 8)
    DeskBit.Run(DIR.runForward, speed)
    basic.pause(zig * 32)
    DeskBit.Stop()
}
function startclignotant () {
    clignotant = 1
    strip.clear()
    while (clignotant == 1) {
        strip.clear()
        strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(200)
        strip.clear()
        strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Orange))
        strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(200)
        strip.clear()
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Orange))
        strip.setPixelColor(4, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(200)
    }
}
let flash = 0
let clignotant = 0
let zig = 0
let speed = 0
let strip: neopixel.Strip = null
strip = neopixel.create(DigitalPin.P0, 5, NeoPixelMode.RGB)
strip.clear()
strip.show()
speed = 100
zig = 125
DeskBit.Run(DIR.runForward, speed)
basic.pause(1000)
for (let index = 0; index < 4; index++) {
    zigzag()
}
DeskBit.Stop()
basic.forever(function () {
    if (true) {
    	
    } else {
    	
    }
})
basic.forever(function () {
	
})
