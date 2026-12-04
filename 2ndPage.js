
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

    if (choice === "Take the Cigarette") {

        storyText.textContent =
            "along with the cigarettes. They weren’t yours, they belonged to heath. You had always told him smoking wasn’t good but he claimed they were a good stress reliever. As you stepped outside the cold air hit your face. It made you shiver. You walked down the quiet street. Pulling out a lighter you lit the cigarette. Once you inhaled the smoke a violent cough came out of your throat. It had burned so badly, tears started pouring out your eyes, you missed him so much. His voice, his touch, everything about him. You didn’t know how long you could go a day without him. Maybe this walk wasn’t the best idea. You drop the cigarette and smush it under your heel. You walked back the way you came, wiping away the tears. Ending 1: Hurts just to leave";
            '<button onclick="location.href=\'2ndPage.html\'"> Play Again</button> ';


    }

    else if (choice === "Leave Them") {

        storyText.textContent =
            "You turn and open the door. The walk should be enough. You walk down the quiet street, you pass by houses with lights on and off. The street lights illuminate your path, after some time you are met with the edge of the forest. You pass tree after tree. As you walked you thought of the stories people told about this forest. But most of them are truly just myths. You had been in that forest many times and nothing ever happened. Stepping on those leaves filled you with great joy as you passed many trees. The wind at this point had calmed down. You walked until you were a bit too deep into the forest. As you walked you thought about turning around. You had ventured out this way before but that was in the daylight, not in the pitch black. Eventually you stopped. Then that's when you heard it, the rustling of leaves even after you stopped. Moving. Your heart was beating out of your chest. You hope you were mistaken on what you heard. Maybe it was just an animal, you were in a forest after all. You turned around, in the darkness with only the moon illuminating the space between the trees. You see a figure of a man. The man was still at the sight of you seeing him. You turned on the flashlight on your phone, pointing it straight at the man. That’s when your heart truly sank. The man in front of you was the Westbrood Killer. The man that killed over 14 people in the past few months. He had stalked, hunted and killed them. The pattern, small vulnerable women. And you happened to be one. Ending 3: You should probably run";

    }

    else if (choice === "Stay Home") {

        storyText.textContent =
            "After some more thought you realized it was too late at night to be taking a walk and decided to just stay home. Who knows what horrors are outside. Ending 2: Safe and Sound";

    }

}

// CLEAR THE CHOICE LOG
function clearLog() {

    choiceNumber = 0;

    document.getElementById("choice-log").innerHTML =
        "<li>No choices made yet...</li>";

}

