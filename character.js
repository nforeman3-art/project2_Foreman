// CHARACTER REVEAL BUTTON
let revealed = false;

function revealCharacter() {

    const description = document.getElementById(
        "character-description"
    );

    if (!revealed) {

        description.innerHTML =
        "As time passes, the character becomes increasingly " +
        "convinced that someone is following them. Every shadow " +
        "seems suspicious, every sound feels intentional, and " +
        "their own mind becomes a place they can no longer trust. " +
        "But what if the truth is worse than their imagination?";

        revealed = true;

    } else {

        description.innerHTML =
        "A person struggling with fear, uncertainty, " +
        "and the feeling that something is always nearby.";

        revealed = false;
    }
}
