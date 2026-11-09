function defaultParameter (name="User", message="How are you?") {
    return `Hello! ${name}. ${message} `;
}
console.log(defaultParameter("Rayhan", "What's up!"));
console.log(defaultParameter("Rayhan"));
console.log(defaultParameter());