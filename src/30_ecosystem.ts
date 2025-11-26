import * as timers from "node:timers/promises";
import * as fsSync from "node:fs"; // *not* using "node:fs/promises", as it has no createReadStream
import * as events from "node:events";

export async function exampleUsage() {
	// Example of using timers.setTimeout with AsyncIterator.
	{
		const signal = AbortSignal.timeout(5010);
		try {
			for await (const _ of timers.setInterval(1000, void 0, { signal })) {
				console.log("Interval tick: ", new Date().toISOString());
			}
		} catch (error) {
			if (!signal.aborted) throw error;
		}
	}

	// Example of using fsSync.createReadStream with AsyncIterator.
	// This works for any ReadableStream, including file streams, network streams, etc.
	{
		const readableStream = fsSync.createReadStream("/dev/random", { end: 160, highWaterMark: 32 });
		for await (const chunk of readableStream.setEncoding("hex")) {
			console.log("Random data:", chunk);
		}
	}

	// Example of using EventEmitter with AsyncIterator.
	{
		const emitter = new events.EventEmitter<{
			message: [body: string];
			done: [];
		}>();

		Promise.all([
			timers.setTimeout(100).then(() => emitter.emit("message", "Hello")),
			timers.setTimeout(200).then(() => emitter.emit("message", "World")),
			timers.setTimeout(300).then(() => emitter.emit("done")),
		]).catch(console.error);

		for await (const [body] of events.EventEmitter.on(emitter, "message", { close: ["done"] })) {
			console.log("Received message:", body);
		}
	}
}

if (import.meta.main) await exampleUsage();
