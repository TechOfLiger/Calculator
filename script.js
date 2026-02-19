let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

// Track bracket toggle
let openBracketNext = true; // true = next click adds '(', false = ')'

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerHTML;

        if (value == '=') {
            try {
                // Replace X with * for multiplication
                let expression = string.replace(/X/g, '*');
                string = eval(expression);
                input.value = string;
            } catch {
                input.value = "Error";
                string = "";
            }
        } 
        else if (value == 'C') {
            string = "";
            input.value = string;
            openBracketNext = true; // reset bracket toggle
        } 
        else if (value == '⌫') {
            string = string.substring(0, string.length - 1);
            input.value = string;
        } 
        else if (value == '( )') {
            // Bracket toggle
            if(openBracketNext){
                string += '(';
            } else {
                string += ')';
            }
            openBracketNext = !openBracketNext; // toggle for next click
            input.value = string;
        } 
        else {
            string += value;
            input.value = string;
        }
    });
});
