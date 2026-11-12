
// EXPLORE STORY BUTTON
function exploreStory() {
    const storySection = document.getElementById("story");

    if (storySection) {
        storySection.scrollIntoView({
            behavior: "smooth"
        });
    } else {
        window.location.href = "story.html";
    }
}
