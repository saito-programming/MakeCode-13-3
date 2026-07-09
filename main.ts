function 実際の角度 (角度: number) {
    return 角度 * 2 / 3
}
let 今何度 = 0
pins.servoWritePin(AnalogPin.P0, 実際の角度(今何度))
basic.forever(function () {
    pins.servoWritePin(AnalogPin.P0, 実際の角度(今何度))
    今何度 += 30
    if (今何度 > 270) {
        今何度 = 0
    }
    basic.pause(1000)
})
