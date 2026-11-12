
// KEEP TRACK OF THE NUMBER OF CHOICES
let choiceNumber = 0;

// MAKE A CHOICE
function makeChoice(choice) {

    choiceNumber++;

    // GET THE LOG BOX
    const log = document.getElementById("choice-log");

    // REMOVE THE DEFAULT MESSAGE
    if (choiceNumber === 1) {
        log.innerHTML = "";
    }

    // CREATE A NEW LOG ENTRY
    const newChoice = document.createElement("li");

    newChoice.textContent =
        "Choice " + choiceNumber + ": " + choice;

    // ADD CHOICE TO THE LOG
    log.appendChild(newChoice);

    // CHANGE STORY TEXT
    const storyText = document.getElementById("story-text");

    if (choice === "Throw something") {

        storyText.textContent =
            "WIP";

    }

    else if (choice === "Run") {

        storyText.textContent =
            "WIP";

    }

    else if (choice === "Stay where you are") {

        storyText.textContent =
            "You decided to stay still, fear kept you stuck as you made eye contact with him. He was still himself before he started running to you with that crazed look in his eyes";

    }

}

// CLEAR THE CHOICE LOG
function clearLog() {

    choiceNumber = 0;

    document.getElementById("choice-log").innerHTML =
        "<li>No choices made yet...</li>";

}


