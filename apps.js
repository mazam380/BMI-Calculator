
function bmiHandler() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight === "" || height === "") {
        document.getElementById("result").innerText =
            "Please enter weight and height!";
        return;
    }

    let bmi = weight / (height * height);

    document.getElementById("result").innerText =
        "Your BMI is: " + bmi.toFixed(2);

    // 🔁 Button Swap
    document.getElementById("calcBtn").style.display = "none";
    document.getElementById("clearBtn").style.display = "inline-block";
}

function clearFields() {
    // Clear Inputs
    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";
    document.getElementById("result").innerText = "";

    // 🔁 Button Swap Back
    document.getElementById("clearBtn").style.display = "none";
    document.getElementById("calcBtn").style.display = "inline-block";
}
