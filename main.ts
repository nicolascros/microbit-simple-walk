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
let zig = 0
let speed = 0
speed = 100
zig = 125
DeskBit.Run(DIR.runForward, speed)
basic.pause(1000)
for (let index = 0; index < 4; index++) {
    zigzag()
}
DeskBit.Stop()
basic.forever(function () {
	
})
