

let noOfTask = document.getElementById("count-task").innerHTML;
let numericValueOfTask = parseInt(noOfTask);

let score = document.getElementById("addScore").innerHTML;
let numericScore = parseInt(score);

let historyContainer = document.getElementById("demo");


// add some actions on complete button 1
document.getElementById("btn1").addEventListener("click", function () {
    alert("Board updated successfully");
    if (numericValueOfTask == 1) {
        alert("Congrats! You successfully completed all the task.");
    }

    if (numericValueOfTask > 0) {
        numericValueOfTask = numericValueOfTask - 1;
        document.getElementById("count-task").innerHTML = numericValueOfTask;
    }

    numericScore = numericScore + 1;
    document.getElementById("addScore").innerHTML = numericScore;

    let title = document.getElementById("title1").innerHTML;

    let newDiv = document.createElement('div');
    newDiv.textContent = 'you have completed the task ' + title + ' at' + Date();
    newDiv.style.backgroundColor = ' #F4F7FF';
    newDiv.style.marginBottom = '20px';
    newDiv.style.fontWeight = 'bold'
    historyContainer.appendChild(newDiv);

    document.getElementById('btn1').disabled = true;
    if (this.disabled) {
        this.style.backgroundColor = 'gray'
        this.style.opacity = '0.4';
    }

})

// add some actions on complete button 2
document.getElementById("btn2").addEventListener("click", function () {
    alert("Board updated successfully");
    if (numericValueOfTask == 1) {
        alert("Congrats! You successfully completed all the task.");
    }
    if (numericValueOfTask > 0) {
        numericValueOfTask = numericValueOfTask - 1;
        document.getElementById("count-task").innerHTML = numericValueOfTask;
    }
    numericScore = numericScore + 1;
    document.getElementById("addScore").innerHTML = numericScore;

    let title = document.getElementById("title2").innerHTML;

    let newDiv = document.createElement('div');
    newDiv.textContent = 'you have completed the task ' + title + ' at' + Date();
    newDiv.style.backgroundColor = ' #F4F7FF';
    newDiv.style.marginBottom = '20px';
    newDiv.style.fontWeight = 'bold'
    historyContainer.appendChild(newDiv);

    document.getElementById('btn2').disabled = true;
    if (this.disabled) {
        this.style.backgroundColor = 'gray'
        this.style.opacity = '0.4';
    }

})

// add some actions on complete button 3
document.getElementById("btn3").addEventListener("click", function () {
    alert("Board updated successfully");
    if (numericValueOfTask == 1) {
        alert("Congrats! You successfully completed all the task.");
    }
    if (numericValueOfTask > 0) {
        numericValueOfTask = numericValueOfTask - 1;
        document.getElementById("count-task").innerHTML = numericValueOfTask;
    }
    numericScore = numericScore + 1;
    document.getElementById("addScore").innerHTML = numericScore;

    let title = document.getElementById("title3").innerHTML;

    let newDiv = document.createElement('div');
    newDiv.textContent = 'you have completed the task ' + title + ' at' + Date();
    newDiv.style.backgroundColor = ' #F4F7FF';
    newDiv.style.marginBottom = '20px';
    newDiv.style.fontWeight = 'bold'
    historyContainer.appendChild(newDiv);

    document.getElementById('btn3').disabled = true;
    if (this.disabled) {
        this.style.backgroundColor = 'gray'
        this.style.opacity = '0.4';
    }

})

// add some actions on complete button 4
document.getElementById("btn4").addEventListener("click", function () {
    alert("Board updated successfully");
    if (numericValueOfTask == 1) {
        alert("Congrats! You successfully completed all the task.");
    }
    if (numericValueOfTask > 0) {
        numericValueOfTask = numericValueOfTask - 1;
        document.getElementById("count-task").innerHTML = numericValueOfTask;
    }
    numericScore = numericScore + 1;
    document.getElementById("addScore").innerHTML = numericScore;

    let title = document.getElementById("title4").innerHTML;

    let newDiv = document.createElement('div');
    newDiv.textContent = 'you have completed the task ' + title + ' at' + Date();
    newDiv.style.backgroundColor = ' #F4F7FF';
    newDiv.style.marginBottom = '20px';
    newDiv.style.fontWeight = 'bold'
    historyContainer.appendChild(newDiv);

    document.getElementById('btn4').disabled = true;
    if (this.disabled) {
        this.style.backgroundColor = 'gray'
        this.style.opacity = '0.4';
    }

})

// add some actions on complete button 5
document.getElementById("btn5").addEventListener("click", function () {
    alert("Board updated successfully");
    if (numericValueOfTask == 1) {
        alert("Congrats! You successfully completed all the task.");
    }
    if (numericValueOfTask > 0) {
        numericValueOfTask = numericValueOfTask - 1;
        document.getElementById("count-task").innerHTML = numericValueOfTask;
    }
    numericScore = numericScore + 1;
    document.getElementById("addScore").innerHTML = numericScore;

    let title = document.getElementById("title5").innerHTML;

    let newDiv = document.createElement('div');
    newDiv.textContent = 'you have completed the task ' + title + ' at' + Date();
    newDiv.style.backgroundColor = ' #F4F7FF';
    newDiv.style.marginBottom = '20px';
    newDiv.style.fontWeight = 'bold'
    historyContainer.appendChild(newDiv);

    document.getElementById('btn5').disabled = true;
    if (this.disabled) {
        this.style.backgroundColor = 'gray'
        this.style.opacity = '0.4';
    }

})


// add some actions on complete button 6
document.getElementById("btn6").addEventListener("click", function () {
    alert("Board updated successfully");
    if (numericValueOfTask == 1) {
        alert("Congrats! You successfully completed all the task.");
    }
    if (numericValueOfTask > 0) {
        numericValueOfTask = numericValueOfTask - 1;
        document.getElementById("count-task").innerHTML = numericValueOfTask;
    }
    numericScore = numericScore + 1;
    document.getElementById("addScore").innerHTML = numericScore;

    let title = document.getElementById("title6").innerHTML;

    let newDiv = document.createElement('div');
    newDiv.textContent = 'you have completed the task ' + title + ' at' + Date();
    newDiv.style.backgroundColor = ' #F4F7FF';
    newDiv.style.marginBottom = '20px';
    newDiv.style.fontWeight = 'bold'
    historyContainer.appendChild(newDiv);

    document.getElementById('btn6').disabled = true;
    if (this.disabled) {
        this.style.backgroundColor = 'gray'
        this.style.opacity = '0.4';
    }

})





// clear Button

document.getElementById("clearButton").addEventListener("click", function () {
    historyContainer.innerHTML = '';
})

// change the background color randomly

document.getElementById("change-bg").addEventListener("click", function () {
    let r = Math.floor(Math.random() * 256); // 0-255
    let g = Math.floor(Math.random() * 256); //0-255
    let b = Math.floor(Math.random() * 256); // 0-255

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

})

document.getElementById("discover-new").addEventListener("click", function () {
    window.location.href = "query.html";
})