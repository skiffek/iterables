// When the generator function is called, no code inside the function
// body is executed. Instead, a generator object is returned.
// The code inside the function body is executed only when
// the generator's `next()` method is called.
export function* generateStuff() {
	console.log("starting");

	yield "Hello, ";
	yield "world!";

	console.log("done");
}

export function exampleUsage() {
	const generator = generateStuff();
	console.log("has it started yet?");

	console.log(generator.next().value); // logs "starting", then "Hello, "
	console.log(generator.next().value); // "world!"

	console.log(generator.next().done); // logs "done", then true
}

if (import.meta.main) exampleUsage();
