const input = document.getElementById("calculator-input");
const buttons = document.querySelectorAll("#button-container button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", function () {
        const value = this.textContent;

        if (value === "C") {
            expression = "";
            input.value = "";
        }
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            input.value = expression;
        }
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
                input.value = expression;
            } catch {
                input.value = "Error";
                expression = "";
            }
        }
        else {
            expression += value;
            input.value = expression;
        }
    });
});

/* Theme toggle code goes here */
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});
