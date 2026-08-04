input.onButtonPressed(Button.A, function () {
    radio.sendString("G'day!")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
radio.setGroup(42)
