//Problem-01: Student Introduction Generator
function studentIntroduction(student) {
    if (typeof student !== "object" || student === null || Array.isArray(student)) {
        return "Invalid";
    }
    const emptyProperty = ["name", "age", "course"];
    if (!emptyProperty.every(key => key in student )){
        return "Invalid";
    }
    const {name, age, course}= student;
    return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`
}

//Problem-02: Active User Filter
function filterActiveUsers(users) {
        if (!Array.isArray(users) || users.length === 0){
        return "Invalid";
    }
    const isValid = users.every(user =>
        typeof user === 'object' &&
        user !== null &&
        'name' in user &&
        'isActive' in user &&
        typeof user.isActive === 'boolean'
    );
    if(!isValid){
        return "Invalid";
    }
    return users.filter( user => user.isActive === true);
}

//Problem-03: Trending Hashtag Counter
function countHashtags(caption) {
    if (typeof caption !== "string" ){
        return "Invalid";
    }
    const words = caption.split(" ");
    let hashtagCount = 0;
    let longestTag = "";
    for (const word of words) {
        if (word.startsWith("#") && word.length >1) {
            hashtagCount++;
            const tag = word.slice(1);
            if (tag.length > longestTag.length){
                longestTag = tag;
            }
        }
    }
    return { hashtagCount, longestTag};
}

//Problem-04: Bonus Score Calculator
function bonusScore(scores) {
    if (!Array.isArray(scores) || 
    scores.length === 0 || 
    !scores.every(score => typeof score ===  "number")){
        return "Invalid";
    }
    return scores.map(score => score + 10).reduce((total, score) => total+score, 0);
}

//Problem-05: Debugging Challenge - AI Leaderboard Generator
/* Find and fix every bug. Do not change the function name. */
function generateLeaderboard(students) {
   if (!Array.isArray(students) || 
   students.length === 0 || 
   !students.every(student => student && 
    typeof student.name === "string" && 
    typeof student.score === "number")){
        return "Invalid"; 
    }
    const qualified = students.filter(student => {
        return student.score >= 70;
    });
    const names = qualified.map(({name}) => {
         return name.toUpperCase();
    });
    return names.slice(0, 3);
}



/** function countHashtags(caption) {
    if (typeof caption !== "string") {
        return "Invalid";
    }

    // Extracting and cleaning hashtags using method chaining
    const hashtags = caption
        .split(" ")
        .filter(word => word.startsWith("#") && word.length > 1)
        .map(word => word.slice(1));

    const hashtagCount = hashtags.length;

    // Finding the longest tag (keeps the first one if lengths are equal)
    const longestTag = hashtags.reduce(
        (longest, current) => (current.length > longest.length ? current : longest),
        ""
    );

    return { hashtagCount, longestTag };
}*/

