let n1 = document.querySelector('#n1');
let n2 = document.querySelector('#n2');
let n3 = document.querySelector('#n3');
let n4 = document.querySelector('#n4');

let defaultVal = "";

const incorrectKeyframes = [
    {transform: 'translate3d(-10px, 0, 0)'},
    {transform: 'translate3d(10px, 0, 0)'},
    {transform: 'translate3d(0, 0, 0)'}
];

const animationDuration = 400;

function checkGameCode() {
    n1Val = n1.value;
    n2Val = n2.value;
    n3Val = n3.value;
    n4Val = n4.value;

    finalCode = String(n1Val) + String(n2Val) + String(n3Val) + String(n4Val);

    if (finalCode != "1234") {
        n1.animate(
            incorrectKeyframes,
            { duration: animationDuration,
            iterations: 1,}
        );
        n2.animate(
            incorrectKeyframes,
            { duration: animationDuration,
            iterations: 1,}
        );
        n3.animate(
            incorrectKeyframes,
            { duration: animationDuration,
            iterations: 1,}
        );
        n4.animate(
            incorrectKeyframes,
            { duration: animationDuration,
            iterations: 1,}
        );
        n1.value = defaultVal;
        n2.value = defaultVal;
        n3.value = defaultVal;
        n4.value = defaultVal;
        n1.focus();
    }
}