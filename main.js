// Gradebook App

// Step 1: Create an array of 5 intern objects
const interns = [
    { name: "Esther",
    scores: [78, 85, 90, 88, 92] },

    { name: "David",
    scores: [65, 70, 75, 68, 72] },

    { name: "Amaka",
    scores: [90, 94, 88, 92, 96] },

    { name: "John",
    scores: [55, 60, 58, 62, 59] },

    { name: "Peace",
    scores: [80, 83, 79, 85, 82] }
];

// Function to calculate average score
function calculateAverage(taskScores) {
    let sum = 0;
    for (let i = 0; i < taskScores.length; i++) {
        sum += taskScores[i];  // This line was missing!
    }
    let average = sum / taskScores.length;
    return average;
}

interns.forEach(function(intern) {  // Changed 'subject' to 'intern'
    let averageScore = calculateAverage(intern.scores);  // Changed 'taskScores' to 'scores'
    console.log(intern.name, averageScore);
});