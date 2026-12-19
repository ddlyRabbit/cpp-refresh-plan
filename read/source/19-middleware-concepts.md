# Middleware: letting applications talk without tangled dependencies

Imagine a desktop programme that prepares thumbnails for a photo collection. One part of the application finds pictures; another creates thumbnails; a third updates a progress window. At first, method calls and shared objects feel sufficient. Then the thumbnail generator moves into a separate process. The progress window may close and reopen independently. A new search index also wants to know when an image has been processed. Suddenly, a direct function call between components is no longer a complete design.

Middleware gives independently running components a vocabulary for exchanging information. Its purpose is not to magically remove complexity, but to put communication concerns at a defined boundary so the rest of the code can focus on its own work.

## Know the patterns before the APIs

In a request/reply pattern, one component requests work or information and expects a response. The caller may ask a thumbnail process for a particular result. A request typically needs an identity so the response can be associated with it. A timeout means the response did not arrive within the allotted time; it doesn't necessarily mean the work never occurred.

In a publish/subscribe pattern, one component publishes a message to a topic and interested subscribers independently receive it. The thumbnail process can publish "thumbnail ready" and both the user interface and the search index can subscribe without the publisher knowing the details of either component.

```text
Request/reply:
[UI] -- request ----> [thumbnail service]
[UI] <-- response --- [thumbnail service]

Publish/subscribe:
                         +--> [progress window]
[thumbnail process] --> topic
                         +--> [search index]
```

A topic name is a logical routing convention, not a direct function call. A message is data, usually with a documented format. Depending on the middleware, communication may pass through a broker, or peers may discover each other without one. A broker simplifies some routing and connection management; it also introduces another service with its own availability, access and operating requirements.

A node is a logical participant. A process is an operating-system execution boundary. One process can host multiple logical participants, or a logical system may be partitioned among processes. Changing that partition changes failure isolation and communication costs, even when the application interfaces stay the same.

## Delivery is a contract, not a feeling

A source may publish a thousand updates in the time a slow subscriber can process a hundred. Queueing all of them can make the program gradually run out of memory; discarding them can leave a subscriber missing important information. Before choosing a queue strategy, identify what the information means.

A progress display can often accept the latest value without rendering every intermediate change. Losing a request to save a user's edits is different. The application may need a confirmation that the operation was committed, not merely that a message arrived.

Middleware may distinguish at-most-once delivery, where an individual transfer can be missed, and at-least-once delivery, where an individual transfer can occur more than once. Certain protocols also define stronger delivery behavior within the transport's documented scope. Be precise about that scope. A communication guarantee does not necessarily cover effects performed by application code after receipt. The recipient may fail partway through processing a message, or a producer may publish two different messages for the same logical operation.

An idempotent operation has the same intended effect when repeated. For example, storing the same thumbnail-cache entry under the same key can often be made idempotent. Appending a second entry each time the message arrives generally is not. Think about what duplicate notification processing would mean before relying on message-delivery guarantees.

## Queues and work at different speeds

```text
Producer --> [ message | message | message ] --> Consumer
                       finite queue
```

A finite queue forces an explicit decision when it fills. The producer can wait, the system can refuse more entries, or an application-specific policy can replace or discard entries. Each choice changes the experience when one component is slower than another.

A callback is the function invoked when an event is available for processing. An executor is the mechanism responsible for scheduling and running such callbacks. If a callback does long blocking work, other callbacks sharing its execution context can be delayed. If callbacks can occur concurrently, shared mutable state must be synchronized. These are C++ design problems, regardless of the middleware package that exposes the callbacks.

Think of discovery, delivery, and execution as three separate questions. Discovery concerns how participants become aware of one another; delivery concerns what messages are transferred and under which conditions; execution concerns when a recipient's own application code actually handles the data. Improving one doesn't automatically improve the others.

## Version the message and test the application behavior

A simple desktop message might describe an image identifier, the finished thumbnail path, and a format version. Document the meaning of absent fields, allowed identifier forms, and how older consumers handle additions. Rather than transmit a native C++ structure in memory, choose an explicit representation supported by both sides.

Design small thought experiments. What should the progress window display if it opens after the producer has already completed? What happens when the search index receives an update twice? What happens if a subscriber shuts down mid-operation, or a user cancels a long thumbnail job? The correct behavior belongs to the application contract. Middleware supplies tools for expressing it, but it cannot infer the intended user experience.

## Retrieve before you reread

1. Why can a progress display often tolerate missing intermediate messages, while saving edits needs a stronger application-level acknowledgement?
2. A process sends a request and times out waiting for a response. Does that establish that the requested operation never happened?

## Check your answers

1. The display usually needs the latest information. Saving edits is an operation with a persistent effect; the application must distinguish confirmed completion from uncertainty.
2. No. The request may have arrived and the operation may have succeeded, while the reply was delayed or lost. The timeout only describes the caller's observation.

## References

- [ØMQ: Sockets and Patterns, from the ZeroMQ guide](https://zguide.zeromq.org/docs/chapter2/)
- [OASIS MQTT version 5.0 standard: message-delivery quality-of-service semantics](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
