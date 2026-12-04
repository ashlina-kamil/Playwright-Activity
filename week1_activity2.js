// Palindrome of a number:

let realNumber = 121;
let number = realNumber;
let reversedNumber = 0;

if (realNumber < 0) {
    console.log("Not a palindrome");
}
else {
    while (number > 0) {
        let remainder = number % 10;

        reversedNumber = (reversedNumber * 10) + remainder;

        number = Math.floor(number / 10);
    }

    if (realNumber === reversedNumber) {
        console.log("Palindrome");
    }
    else {
        console.log("Not a palindrome");
    }
}
