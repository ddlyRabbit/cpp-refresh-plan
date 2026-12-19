# 21-day integration draft — not ready to merge
- 21 days, 55 concept rows (one shared completion key each), 15 existing first-party Read articles, 58 unique original external exercise IDs, 48 unique original Depth anchors. The Read alternatives use existing resources and a small number of reference links; link or segment equivalence is not verified in this change.
- 55 curated Watch candidates from the final selection shortlist; ten focused quality-closure items, not missing links. No new videos were produced or claimed. Every candidate requires outcome/segment and availability verification; do not publish as complete until review.
- The approved Page included a practical integrated robotics capstone. This branch preserves original published book anchors and conceptual readings where within scope, but does not author or revise the original practical navigation/sensing/control/integration tasks. Those outcomes are **not** claimed equivalent: old Day 7 mapping → generic grid utility on new Day 10; old Day 8/15 control and simulation → conceptual survey on new Day 11; old Day 12 geometry → generic graphics study Day 9; old Day 13 estimation → conceptual Days 15/16; old Day 14 planning → abstract graph practice Day 17 and conceptual Day 18; old Day 16 integration → neutral interface example Day 19. Review these changes before merge; old exercise history and notes remain retained. The original course history remains in repository history.
- Existing old progress keys stay intact. For modern checks, exact alias mappings copy only when modern keys were absent; explicit false survives. Prior notes are displayed separately in Earlier course notes, not overwritten. No global progress reset, no PDF or calendar migration. Older clients missing the new schema marker cannot delete modern check keys merely by omission; notes and unrelated existing check deletions keep ordinary merge semantics. This is conservative and does not turn broad/incomplete old lessons into completed outcomes.
- Home header and authentication unchanged. Separate blog text link opens public site. Worker homepage deployment and Android external navigation require live verification later.
- Read article renderer uses inert template parsing, allowlisted elements/attributes, dedicated sandboxed srcdoc+restrictive CSP, explicit external references. Native bridge is separate; this branch must not advertise hosted app reading as verified until stacked with its tested bridge.
- Concept review bank remains existing; domain-specific operational guidance is not extended here.

## Curated row ledger

Supersedes the earlier planning Page's 63 draft concept rows: merged duplicates and Build-only entries following the user's [curated shortlist](https://chatgpt.com/space/page_1f940c7c9c8c8191940820797a3ff5b3). The initial draft's 22 missing candidates reflected obsolete list structure. This ledger preserves actual source links, available timing labels and remaining closure status; it does not claim full playback.

| Day | Row | Outcome | First-party slug | Watch evidence labels | Status |
|---|---:|---|---|---|---|
| 1 | 1 | Compilation and linking |  | Cherno: How C++ works / Compiler / Linker | Published chapter/publisher or transcript evidence; timing only as stated |
| 1 | 2 | CMake/CTest |  | Matthew Early CTest 03:00–41:27 / CMake setup | Published chapter/publisher or transcript evidence; timing only as stated |
| 1 | 3 | GDB and ASan | 01-debugging-and-sanitizers | Shah GDB Masterclass / Pitfalls of Pointers | Curated concept candidate; final playback and alignment review pending |
| 2 | 1 | Class design and initialization | 02-class-invariants | Iglberger class design, context lecture / Cherno initializer lists | Class-invariant worked example partial |
| 2 | 2 | RAII and Rule of Zero |  | O'Dwyer resource management | Published chapter/publisher or transcript evidence; timing only as stated |
| 3 | 1 | Copy/move and value categories |  | Iglberger Part 1 | Curated concept candidate; final playback and alignment review pending |
| 3 | 2 | Special members and guarantees |  | Iglberger Exceptions 22:20–57:24 / Fertig copy/move/noexcept | Published chapter/publisher or transcript evidence; timing only as stated |
| 4 | 1 | Lifetime and allocation |  | Cherno storage walkthrough | Curated concept candidate; final playback and alignment review pending |
| 4 | 2 | Unique/shared/weak ownership |  | Olsen smart pointers / Shah weak pointers | Curated concept candidate; final playback and alignment review pending |
| 5 | 1 | Containers and complexity | 05-container-selection | Grimm containers 00:00–37:37 + 45:31–58:41 | Curated concept candidate; final playback and alignment review pending |
| 5 | 2 | Iterators and algorithms |  | Josuttis iterators 00:00–25:42 + 33:46–47:52 | Curated concept candidate; final playback and alignment review pending |
| 5 | 3 | Lambdas and captured state |  | Josuttis lambdas, language-evolution context | Capture lifetime demonstration partial |
| 6 | 1 | Function/class templates and deduction |  | Fertig Templates Part 1, 1:04:45 verified on player | Published chapter/publisher or transcript evidence; timing only as stated |
| 6 | 2 | Forwarding | 06-perfect-forwarding | Iglberger Part 2 / Shah working forwarding example | Curated concept candidate; final playback and alignment review pending |
| 6 | 3 | Folds and compile-time branch |  | Shah packs/folds / Shah if constexpr | Curated concept candidate; final playback and alignment review pending |
| 7 | 1 | Concepts and constant evaluation |  | Fertig qualifiers 25:15–57:38 / Fertig concepts | Curated concept candidate; final playback and alignment review pending |
| 7 | 2 | Bounded containers | 07-bounded-storage | Stone fixed capacity 00:00–16:00 and 18:51–24:35 | Published chapter/publisher or transcript evidence; timing only as stated |
| 7 | 3 | Hash tables |  | Open-addressing example 36:56 actual player / CppCon Robin Hood story | Hash-table removal/rehashing coverage partial |
| 8 | 1 | Views and lifetimes |  | Lopez/Okade 00:00–54:32 | Curated concept candidate; final playback and alignment review pending |
| 8 | 2 | Algebraic data types |  | O'Dwyer, 1:10:15 full | Curated concept candidate; final playback and alignment review pending |
| 8 | 3 | C++20 ranges |  | Iglberger 00:00–51:43, before Q&A | Curated concept candidate; final playback and alignment review pending |
| 9 | 1 | Rotation intuition |  | 3Blue1Brown visual primer / 3D rotations | Published chapter/publisher or transcript evidence; timing only as stated |
| 9 | 2 | Transforms and rotation matrices |  | SO(3) Part 1, 2:54 / Part 2, 4:14 / SE(3), 6:22 | Published chapter/publisher or transcript evidence; timing only as stated |
| 10 | 1 | Occupancy and coordinates | 10-grid-traversal | same-author mapping, 10:01 | Curated concept candidate; final playback and alignment review pending |
| 10 | 2 | Line/voxel traversal |  | Amanatides/Woo visualization | Restricted EPFL lecture excluded; replacement needs review |
| 11 | 1 | Kinematics |  | same lecture, official 5:00 | Published chapter/publisher or transcript evidence; timing only as stated |
| 11 | 2 | Fixed step intuition |  | Romeo illustrated overview | Fixed-step worked context partial |
| 11 | 3 | PID in practice |  | official staged series | Published chapter/publisher or transcript evidence; timing only as stated |
| 12 | 1 | Threading, locks and CV | 12-condition-variables | O'Dwyer 1:04:28 | Complete concurrent shutdown scenario partial |
| 12 | 2 | Cancellation and join | 12-cooperative-cancellation | Josuttis 1:02:51 | Complete concurrent shutdown scenario partial |
| 12 | 3 | Diagnose races | 12-thread-sanitizer | Greg Law, 10:48 | Curated concept candidate; final playback and alignment review pending |
| 13 | 1 | Memory model |  | Pikus atomics 00:00–1:00:05 | Curated concept candidate; final playback and alignment review pending |
| 13 | 2 | SPSC workable baseline |  | Frasch 00:00–50:50, before Q&A | Curated concept candidate; final playback and alignment review pending |
| 13 | 3 | False sharing |  | Doumler 43:48–48:08 | Curated concept candidate; final playback and alignment review pending |
| 14 | 1 | Timing principles | 14-runtime-timing | Doumler context lecture | Runtime timing worked example partial |
| 14 | 2 | PMR |  | Turner 00:00–18:00 | Published chapter/publisher or transcript evidence; timing only as stated |
| 14 | 3 | Byte-order concept | 14-portable-binary-layout | Computerphile endianness | Portable binary-format worked context partial |
| 14 | 4 | RTOS context | 14-memory-resources-and-rtos | Shawn Hymel — Introduction to RTOS Part 11: Priority Inversion (DigiKey) | Published chapter/publisher or transcript evidence; timing only as stated |
| 15 | 1 | Model and uncertainty |  | Part 3 full 6:42 | Curated concept candidate; final playback and alignment review pending |
| 15 | 2 | Predict/update and gain |  | Part 4 full 8:36, transcript | Published chapter/publisher or transcript evidence; timing only as stated |
| 16 | 1 | EKF and UKF compare | 16-nonlinear-estimation-intuition | Part 5 full 7:21, transcript | Published chapter/publisher or transcript evidence; timing only as stated |
| 16 | 2 | VIO architecture and limitations |  | ICRA workshop 39:10–1:43:08 | Curated concept candidate; final playback and alignment review pending |
| 17 | 1 | BFS, Dijkstra and A* |  | Computerphile Dijkstra / Lague visual A* | Curated concept candidate; final playback and alignment review pending |
| 18 | 1 | RRT/RRT* |  | MathWorks context and examples, 17:54 | Published chapter/publisher or transcript evidence; timing only as stated |
| 18 | 2 | Nonholonomic paths |  | Author's embedded video + transcript | Published chapter/publisher or transcript evidence; timing only as stated |
| 18 | 3 | Pure pursuit |  | vehicle tracking example | Curated concept candidate; final playback and alignment review pending |
| 19 | 1 | Nodes and topics |  | 11:39–21:29 nodes / 1:03:35–1:14:05 topics | Curated concept candidate; final playback and alignment review pending |
| 19 | 2 | Executors, QoS and DDS | 19-middleware-concepts | The Construct multithreaded executors and callback groups / RTI ROS 2 + DDS interoperability / ROSCon 2024 Executors | Version-matched middleware explanation partial |
| 19 | 3 | Record/replay |  | 00:00–10:07 transcript-supported | Published chapter/publisher or transcript evidence; timing only as stated |
| 20 | 1 | Polymorphism and slicing |  | 13:20–21:05, worked chapter topics | Curated concept candidate; final playback and alignment review pending |
| 20 | 2 | UB and evidence |  | Pikus context and demonstrations, transcript 00:00–32:28 | Published chapter/publisher or transcript evidence; timing only as stated |
| 20 | 3 | Type erasure |  | same-author talk, 00:00–45:33 to conclusion | Published chapter/publisher or transcript evidence; timing only as stated |
| 20 | 4 | Shared ownership internals |  | O'Dwyer 17:49–47:11 | Published chapter/publisher or transcript evidence; timing only as stated |
| 21 | 1 | ADR and trade-offs |  | Van Dongen full 15:26 | Published chapter/publisher or transcript evidence; timing only as stated |
| 21 | 2 | Meaningful measurement | 21-benchmarking | Carruth | Published chapter/publisher or transcript evidence; timing only as stated |
