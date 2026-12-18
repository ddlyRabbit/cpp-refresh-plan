window.PLAN = {
 "title": "C++ refresher with a robotics flavor",
 "lead": "Every day is a 6 to 8 hour day. Days 1 to 4 are warm-up days that rebuild the basics by hand; Days 5 to 18 are the main plan. Week 1 rebuilds modern C++ (C++17/20); week 2 applies it to robotics code (estimation, planning, control, ROS 2) and interview practice. Nine of the builds join into one showcase project, Waypoint; the rest are practice. Each day's first video is the most visual way in. Every link was checked on 14 Dec 2026 and every video on 18 Dec 2026.",
 "days": [
  {
   "n": "w1",
   "num": 1,
   "theme": "Core syntax and the compile loop",
   "week": 0,
   "label": "Day 1",
   "short": "Day 1",
   "kind": "warmup",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/\" target=\"_blank\" rel=\"noopener\">Pointers</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/lvalue-references/\" target=\"_blank\" rel=\"noopener\">Lvalue references</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/pass-by-const-lvalue-reference/\" target=\"_blank\" rel=\"noopener\">Pass by const reference</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/pointers-and-const/\" target=\"_blank\" rel=\"noopener\">Pointers and const</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-structs-members-and-member-selection/\" target=\"_blank\" rel=\"noopener\">Structs</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=SfGuIVzE_Os\" target=\"_blank\" rel=\"noopener\">How C++ works (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=3tIqpEmWMLI\" target=\"_blank\" rel=\"noopener\">How the compiler works (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=DTxHyVn0ODg\" target=\"_blank\" rel=\"noopener\">Pointers (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=IzoFn3dfsPA\" target=\"_blank\" rel=\"noopener\">References (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=4fJBrditnJU\" target=\"_blank\" rel=\"noopener\">const (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=CpHX1Du5R0Q\" target=\"_blank\" rel=\"noopener\">Functions, the full picture (Mike Shah, CppCon)</a>"
   ],
   "vk": [
    100,
    101,
    102,
    103,
    104,
    105
   ],
   "starthere": true,
   "build": "<strong>Hands-on, about 50 lines each.</strong> Compile every file with <code>g++ -std=c++20 -Wall -Wextra -g file.cpp</code>. (1) Swap two ints three ways: by value (watch it fail), by pointer, by reference. (2) <code>struct Point { double x, y; }</code> and a <code>distance(const Point&amp;, const Point&amp;)</code> function. (3) A const drill: declare <code>const int*</code>, <code>int* const</code> and <code>const int&amp;</code>, then try assignments and read each compiler error. (4) Read numbers from stdin into a <code>std::vector&lt;int&gt;</code> and print min, max and mean.",
   "depth": "A Tour of C++ ch. 1 (The Basics)",
   "refs": [
    {
     "b": "tour",
     "k": "chapter",
     "x": "1",
     "l": "Ch. 1",
     "t": "The Basics"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/two-sum/\" target=\"_blank\" rel=\"noopener\">1 Two Sum</a>",
    "<a href=\"https://leetcode.com/problems/valid-palindrome/\" target=\"_blank\" rel=\"noopener\">125 Valid Palindrome</a>",
    "<a href=\"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/\" target=\"_blank\" rel=\"noopener\">121 Best Time to Buy and Sell Stock</a>"
   ],
   "done": "You can say when to use a pointer or a reference, read any <code>const</code> placement, and compile and fix a single file without looking anything up."
  },
  {
   "n": "w2",
   "num": 2,
   "theme": "Classes and object lifetime",
   "week": 0,
   "label": "Day 2",
   "short": "Day 2",
   "kind": "warmup",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-classes/\" target=\"_blank\" rel=\"noopener\">Classes</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-constructors/\" target=\"_blank\" rel=\"noopener\">Constructors</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-destructors/\" target=\"_blank\" rel=\"noopener\">Destructors</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdstring-and-stdwstring/\" target=\"_blank\" rel=\"noopener\">std::string</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-stdvector-and-list-constructors/\" target=\"_blank\" rel=\"noopener\">std::vector</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=2BP8NhxjrO0\" target=\"_blank\" rel=\"noopener\">Classes (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=FXhALMsHwEY\" target=\"_blank\" rel=\"noopener\">Constructors (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=D8cWquReFqw\" target=\"_blank\" rel=\"noopener\">Destructors (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=iNuTwvD6ciI\" target=\"_blank\" rel=\"noopener\">Object lifetime and scope (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=BvR1Pgzzr38\" target=\"_blank\" rel=\"noopener\">Copying and copy constructors (Cherno)</a>"
   ],
   "vk": [
    100,
    101,
    102,
    103,
    104
   ],
   "starthere": true,
   "build": "<strong>Hands-on, about 50 lines each.</strong> (1) A <code>Noisy</code> class that prints in its constructor and destructor; make one in a scope, in a vector and as a function argument, and predict the print order before you run it. (2) A <code>Stack</code> class over <code>std::vector&lt;int&gt;</code> with push, pop, top and empty, data kept private. (3) A <code>Timer</code> that prints elapsed milliseconds in its destructor, your first taste of RAII. (4) Give <code>Noisy</code> a copy constructor that prints, then count the copies made by pass by value versus <code>const&amp;</code>.",
   "depth": "A Tour of C++ ch. 2 (User-Defined Types) and ch. 10.2 (Strings)",
   "refs": [
    {
     "b": "tour",
     "k": "chapter",
     "x": "2",
     "l": "Ch. 2",
     "t": "User-Defined Types"
    },
    {
     "b": "tour",
     "k": "section",
     "x": "10.2",
     "l": "§ 10.2",
     "t": "Strings"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/design-hashset/\" target=\"_blank\" rel=\"noopener\">705 Design HashSet</a>",
    "<a href=\"https://leetcode.com/problems/implement-queue-using-stacks/\" target=\"_blank\" rel=\"noopener\">232 Implement Queue using Stacks</a>",
    "<a href=\"https://leetcode.com/problems/design-parking-system/\" target=\"_blank\" rel=\"noopener\">1603 Design Parking System</a>"
   ],
   "done": "You can predict when constructors and destructors run, explain why <code>const&amp;</code> avoids copies, and you wrote a class whose destructor does the cleanup."
  },
  {
   "n": "w3",
   "num": 3,
   "theme": "The standard library by hand",
   "week": 0,
   "label": "Day 3",
   "short": "Day 3",
   "kind": "warmup",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-iterators/\" target=\"_blank\" rel=\"noopener\">Iterators</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-standard-library-algorithms/\" target=\"_blank\" rel=\"noopener\">Standard library algorithms</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-lambdas-anonymous-functions/\" target=\"_blank\" rel=\"noopener\">Lambdas</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/lambda-captures/\" target=\"_blank\" rel=\"noopener\">Lambda captures</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=PocJ5jXv8No\" target=\"_blank\" rel=\"noopener\">std::vector (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=KiB0vRi2wlc\" target=\"_blank\" rel=\"noopener\">std::map and unordered_map (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=mWgmBBz0y8c\" target=\"_blank\" rel=\"noopener\">Lambdas (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=IgNUBw3vcO4\" target=\"_blank\" rel=\"noopener\">Lambdas in depth (Josuttis, CppCon)</a>"
   ],
   "vk": [
    100,
    101,
    102,
    103
   ],
   "starthere": true,
   "build": "<strong>Hands-on, about 50 lines each.</strong> (1) Word counter: read text, count words in a <code>std::unordered_map&lt;std::string, int&gt;</code>, then print the top 10 by sorting a vector of pairs with a lambda. (2) Remove duplicates two ways: with <code>std::set</code>, then with <code>sort</code>, <code>unique</code> and <code>erase</code>. (3) Fill a <code>std::map</code> and an <code>std::unordered_map</code> with the same keys and compare the print order. (4) Use <code>find_if</code>, <code>count_if</code> and <code>transform</code> with lambdas that capture by value and by reference.",
   "depth": "A Tour of C++ ch. 12 (Containers) and ch. 13 (Algorithms)",
   "refs": [
    {
     "b": "tour",
     "k": "chapter",
     "x": "12",
     "l": "Ch. 12",
     "t": "Containers"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "13",
     "l": "Ch. 13",
     "t": "Algorithms"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/valid-anagram/\" target=\"_blank\" rel=\"noopener\">242 Valid Anagram</a>",
    "<a href=\"https://leetcode.com/problems/contains-duplicate/\" target=\"_blank\" rel=\"noopener\">217 Contains Duplicate</a>",
    "<a href=\"https://leetcode.com/problems/sort-array-by-increasing-frequency/\" target=\"_blank\" rel=\"noopener\">1636 Sort Array by Increasing Frequency</a>"
   ],
   "done": "You can pick map, unordered_map or set for a problem in one sentence, and write a sort with a custom lambda from memory."
  },
  {
   "n": "w4",
   "num": 4,
   "theme": "Memory, smart pointers, a first CMake project",
   "week": 0,
   "label": "Day 4",
   "short": "Day 4",
   "kind": "warmup",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/the-stack-and-the-heap/\" target=\"_blank\" rel=\"noopener\">The stack and the heap</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/dynamic-memory-allocation-with-new-and-delete/\" target=\"_blank\" rel=\"noopener\">new and delete</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-smart-pointers-move-semantics/\" target=\"_blank\" rel=\"noopener\">Smart pointers intro</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdunique_ptr/\" target=\"_blank\" rel=\"noopener\">std::unique_ptr</a>",
    "<a href=\"https://cmake.org/cmake/help/latest/guide/tutorial/Getting%20Started%20with%20CMake.html\" target=\"_blank\" rel=\"noopener\">CMake step 1</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=wJ1L2nSIV1s\" target=\"_blank\" rel=\"noopener\">Stack vs heap (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=NUZdUSqsCs4\" target=\"_blank\" rel=\"noopener\">The new keyword (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=UOB7-B2MfwA\" target=\"_blank\" rel=\"noopener\">Smart pointers (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=7YcbaupsY8I\" target=\"_blank\" rel=\"noopener\">CMake crash course (PunchedTape)</a>"
   ],
   "vk": [
    100,
    101,
    102,
    103
   ],
   "starthere": true,
   "build": "<strong>Hands-on, about 50 lines each.</strong> (1) Allocate an array with <code>new[]</code>, skip the <code>delete[]</code>, then catch the leak with <code>-fsanitize=address</code>. (2) Rewrite it with <code>std::unique_ptr&lt;int[]&gt;</code>, then with <code>std::vector</code>, and watch the leak go. (3) A small linked list whose <code>next</code> is a <code>std::unique_ptr&lt;Node&gt;</code>: push_front, print, reverse. (4) Put two of this week's files in one CMake project with <code>add_executable</code>, then build with <code>cmake -S . -B build &amp;&amp; cmake --build build</code>.",
   "depth": "A Tour of C++ ch. 15.2 (unique_ptr and shared_ptr)",
   "refs": [
    {
     "b": "tour",
     "k": "section",
     "x": "15.2",
     "l": "§ 15.2",
     "t": "Pointers"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/reverse-linked-list/\" target=\"_blank\" rel=\"noopener\">206 Reverse Linked List</a>",
    "<a href=\"https://leetcode.com/problems/merge-two-sorted-lists/\" target=\"_blank\" rel=\"noopener\">21 Merge Two Sorted Lists</a>",
    "<a href=\"https://leetcode.com/problems/linked-list-cycle/\" target=\"_blank\" rel=\"noopener\">141 Linked List Cycle</a>"
   ],
   "done": "You can draw where a local, a <code>new</code> object and a <code>unique_ptr</code> live, fix a leak that ASan reports, and set up a two-file CMake project from nothing. Day 5 grows this project."
  },
  {
   "n": 1,
   "num": 5,
   "theme": "Toolchain, value model, RAII",
   "week": 1,
   "label": "Day 5",
   "short": "Day 5",
   "kind": "practice",
   "topics": [
    "<a href=\"https://cmake.org/cmake/help/latest/guide/tutorial/\" target=\"_blank\" rel=\"noopener\">CMake tutorial</a>",
    "<a href=\"https://hsf-training.github.io/hsf-training-cmake-webpage/aio/index.html\" target=\"_blank\" rel=\"noopener\">More modern CMake</a>",
    "<a href=\"https://clang.llvm.org/docs/AddressSanitizer.html\" target=\"_blank\" rel=\"noopener\">AddressSanitizer</a>",
    "<a href=\"https://clang.llvm.org/docs/ThreadSanitizer.html\" target=\"_blank\" rel=\"noopener\">ThreadSanitizer</a>",
    "<a href=\"https://en.cppreference.com/cpp/language/value_category\" target=\"_blank\" rel=\"noopener\">Value categories</a>",
    "<a href=\"https://en.cppreference.com/w/cpp/language/rule_of_three.html\" target=\"_blank\" rel=\"noopener\">Rule of 3/5/0</a>",
    "<a href=\"https://en.cppreference.com/cpp/language/raii\" target=\"_blank\" rel=\"noopener\">RAII</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=fbYknr-HPYE\" target=\"_blank\" rel=\"noopener\">lvalues and rvalues (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=Rfu06XAhx90\" target=\"_blank\" rel=\"noopener\">RAII (Kostur)</a>",
    "<a href=\"https://www.youtube.com/watch?v=juAZDfsaMvY\" target=\"_blank\" rel=\"noopener\">Rule of Five (Kostur)</a>",
    "<a href=\"https://www.youtube.com/watch?v=V2_80g0eOMc\" target=\"_blank\" rel=\"noopener\">Sanitize your C++ code (Serebryany)</a>",
    "<a href=\"https://www.youtube.com/watch?v=bsXLMQ6WgIk\" target=\"_blank\" rel=\"noopener\">Effective CMake, for reference (Pfeifer)</a>"
   ],
   "vk": [
    100,
    4,
    3,
    1,
    0
   ],
   "starthere": true,
   "build": "<strong>Practice.</strong> Set up a <code>cpp-refresh</code> CMake repo with GoogleTest and ASan/UBSan and TSan presets. Write an owning <code>Buffer&lt;T&gt;</code> with all five special members and a heap-free <code>StaticVector&lt;T, N&gt;</code>. (<a href=\"https://google.github.io/googletest/primer.html\" target=\"_blank\" rel=\"noopener\">GoogleTest primer</a>)",
   "depth": "Effective Modern C++ Item 17; A Tour of C++ ch. 5–6",
   "refs": [
    {
     "b": "emc",
     "k": "item",
     "x": "17",
     "l": "Item 17",
     "t": "Understand special member function generation"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "5",
     "l": "Ch. 5",
     "t": "Classes"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "6",
     "l": "Ch. 6",
     "t": "Essential Operations"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/lru-cache/\" target=\"_blank\" rel=\"noopener\">146 LRU Cache</a>",
    "<a href=\"https://leetcode.com/problems/min-stack/\" target=\"_blank\" rel=\"noopener\">155 Min Stack</a>",
    "<a href=\"https://leetcode.com/problems/valid-parentheses/\" target=\"_blank\" rel=\"noopener\">20 Valid Parentheses</a>",
    "<a href=\"https://leetcode.com/problems/merge-intervals/\" target=\"_blank\" rel=\"noopener\">56 Merge Intervals</a>"
   ],
   "done": "You can say when each special member is generated or deleted; both classes pass tests clean under ASan."
  },
  {
   "n": 2,
   "num": 6,
   "theme": "Move semantics, smart pointers",
   "week": 1,
   "label": "Day 6",
   "short": "Day 6",
   "kind": "practice",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/rvalue-references/\" target=\"_blank\" rel=\"noopener\">Rvalue references</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdmove/\" target=\"_blank\" rel=\"noopener\">std::move</a>",
    "<a href=\"https://bajamircea.github.io/coding/cpp/2016/04/07/move-forward.html\" target=\"_blank\" rel=\"noopener\">move vs forward</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdmove_if_noexcept/\" target=\"_blank\" rel=\"noopener\">move_if_noexcept</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdunique_ptr/\" target=\"_blank\" rel=\"noopener\">unique_ptr</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdshared_ptr/\" target=\"_blank\" rel=\"noopener\">shared_ptr</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/circular-dependency-issues-with-stdshared_ptr-and-stdweak_ptr/\" target=\"_blank\" rel=\"noopener\">weak_ptr and cycles</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=ehMg6zvXuMY\" target=\"_blank\" rel=\"noopener\">Move semantics (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=St0MNEU5b0o\" target=\"_blank\" rel=\"noopener\">Move semantics part 1 (Iglberger)</a>: <a href=\"https://www.youtube.com/watch?v=St0MNEU5b0o&amp;t=1031\" target=\"_blank\" rel=\"noopener\">17:11</a> rvalue refs, <a href=\"https://www.youtube.com/watch?v=St0MNEU5b0o&amp;t=2002\" target=\"_blank\" rel=\"noopener\">33:22</a> move ctor and assignment, <a href=\"https://www.youtube.com/watch?v=St0MNEU5b0o&amp;t=2886\" target=\"_blank\" rel=\"noopener\">48:06</a> generated members",
    "<a href=\"https://www.youtube.com/watch?v=pIzaZbKUw2s\" target=\"_blank\" rel=\"noopener\">Part 2</a>: <a href=\"https://www.youtube.com/watch?v=pIzaZbKUw2s&amp;t=441\" target=\"_blank\" rel=\"noopener\">07:21</a> perfect forwarding, <a href=\"https://www.youtube.com/watch?v=pIzaZbKUw2s&amp;t=797\" target=\"_blank\" rel=\"noopener\">13:17</a> std::forward",
    "<a href=\"https://www.youtube.com/watch?v=YokY6HzLkXs\" target=\"_blank\" rel=\"noopener\">Smart pointers (Olsen)</a>",
    "<a href=\"https://www.youtube.com/watch?v=dNaQoz1jCCg\" target=\"_blank\" rel=\"noopener\">weak_ptr and cycles (Mike Shah)</a>",
    "<a href=\"https://www.youtube.com/watch?v=d7CzCSrPp60\" target=\"_blank\" rel=\"noopener\">Why move needs noexcept (C++ Insights 74)</a>"
   ],
   "vk": [
    100,
    0,
    1,
    2,
    4,
    3
   ],
   "starthere": true,
   "build": "<strong>Practice.</strong> Write your own <code>UniquePtr&lt;T&gt;</code> and a <code>SharedPtr&lt;T&gt;</code> with an atomic refcount control block (<a href=\"https://akcube.github.io/blog/smart-pointers\" target=\"_blank\" rel=\"noopener\">smart pointer walkthrough</a> · <a href=\"https://devblogs.microsoft.com/oldnewthing/20230814-00/?p=108597\" target=\"_blank\" rel=\"noopener\">shared_ptr layout</a>). Then a template <code>HashMap&lt;K, V&gt;</code> with open addressing, tombstones and rehash, a common interview question (<a href=\"https://craftinginterpreters.com/hash-tables.html\" target=\"_blank\" rel=\"noopener\">hash tables</a>).",
   "depth": "Effective Modern C++ Items 14, 18–21, 23–25, 29",
   "refs": [
    {
     "b": "emc",
     "k": "item",
     "x": "14",
     "l": "Item 14",
     "t": "Declare functions noexcept if they won't emit exceptions"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "18",
     "l": "Item 18",
     "t": "Use std::unique_ptr for exclusive-ownership resource management"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "19",
     "l": "Item 19",
     "t": "Use std::shared_ptr for shared-ownership resource management"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "20",
     "l": "Item 20",
     "t": "Use std::weak_ptr for std::shared_ptr-like pointers that can dangle"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "21",
     "l": "Item 21",
     "t": "Prefer std::make_unique and std::make_shared to direct use of new"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "23",
     "l": "Item 23",
     "t": "Understand std::move and std::forward"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "24",
     "l": "Item 24",
     "t": "Distinguish universal references from rvalue references"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "25",
     "l": "Item 25",
     "t": "Use std::move on rvalue references, std::forward on universal references"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "29",
     "l": "Item 29",
     "t": "Assume that move operations are not present, not cheap, and not used"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/design-hashmap/\" target=\"_blank\" rel=\"noopener\">706 Design HashMap</a>",
    "<a href=\"https://leetcode.com/problems/design-hashset/\" target=\"_blank\" rel=\"noopener\">705 Design HashSet</a>",
    "<a href=\"https://leetcode.com/problems/copy-list-with-random-pointer/\" target=\"_blank\" rel=\"noopener\">138 Copy List with Random Pointer</a>",
    "<a href=\"https://leetcode.com/problems/two-sum/\" target=\"_blank\" rel=\"noopener\">1 Two Sum</a>"
   ],
   "done": "You can explain moved-from state and why moves should be noexcept; hash map handles collisions, erase and rehash."
  },
  {
   "n": 3,
   "num": 7,
   "theme": "STL containers, algorithms, views",
   "week": 1,
   "label": "Day 7",
   "short": "Day 7",
   "kind": "project",
   "topics": [
    "<a href=\"https://en.cppreference.com/cpp/container\" target=\"_blank\" rel=\"noopener\">Iterator invalidation table</a>",
    "<a href=\"https://www.cppstories.com/2018/05/using-optional/\" target=\"_blank\" rel=\"noopener\">optional</a>",
    "<a href=\"https://www.cppstories.com/2018/06/variant/\" target=\"_blank\" rel=\"noopener\">variant</a>",
    "<a href=\"https://www.cppstories.com/2023/span-cpp20/\" target=\"_blank\" rel=\"noopener\">span</a>",
    "<a href=\"https://www.cppstories.com/2023/four-views-in-cpp23/\" target=\"_blank\" rel=\"noopener\">Four view types</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/introduction-to-standard-library-algorithms/\" target=\"_blank\" rel=\"noopener\">STL algorithms</a>",
    "<a href=\"https://www.modernescpp.com/index.php/c-20-the-ranges-library/\" target=\"_blank\" rel=\"noopener\">Ranges</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=26aW6aBVpk0\" target=\"_blank\" rel=\"noopener\">Iterators (Josuttis)</a>",
    "<a href=\"https://www.youtube.com/watch?v=ZMUKa2kWtTk\" target=\"_blank\" rel=\"noopener\">Standard library containers (Grimm)</a>",
    "<a href=\"https://www.youtube.com/watch?v=eJCA2fynzME\" target=\"_blank\" rel=\"noopener\">Range algorithms (Iglberger)</a>",
    "<a href=\"https://www.youtube.com/watch?v=QoaVRQvA6hI\" target=\"_blank\" rel=\"noopener\">Effective ranges and views (Garland)</a>",
    "<a href=\"https://www.youtube.com/watch?v=OJzmWqCCZaM\" target=\"_blank\" rel=\"noopener\">optional and variant (O'Dwyer)</a>",
    "<a href=\"https://www.youtube.com/watch?v=J02S50z5zEo\" target=\"_blank\" rel=\"noopener\">span (Ciura)</a>",
    "<a href=\"https://www.youtube.com/watch?v=MW9Cs4cCyTI\" target=\"_blank\" rel=\"noopener\">Iterator invalidation (Knowledge Center)</a>"
   ],
   "vk": [
    100,
    0,
    3,
    4,
    1,
    2,
    5
   ],
   "starthere": true,
   "build": "<strong>Waypoint: map.</strong> Create the <code>waypoint</code> repo (CMake, GoogleTest, sanitizer presets, GitHub Actions running tests). Add <code>map::OccupancyGrid</code> (row-major <code>std::vector&lt;uint8_t&gt;</code>, world-to-cell, <code>span</code> row access) and a lidar ray-cast that marks free and occupied cells (<a href=\"https://en.wikipedia.org/wiki/Bresenham%27s_line_algorithm\" target=\"_blank\" rel=\"noopener\">Bresenham</a> · <a href=\"https://www.eecs.yorku.ca/~amana/research/grid.pdf\" target=\"_blank\" rel=\"noopener\">fast voxel traversal</a>).",
   "depth": "A Tour of C++ ch. 12–14; Effective Modern C++ Item 42",
   "refs": [
    {
     "b": "tour",
     "k": "chapter",
     "x": "12",
     "l": "Ch. 12",
     "t": "Containers"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "13",
     "l": "Ch. 13",
     "t": "Algorithms"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "14",
     "l": "Ch. 14",
     "t": "Ranges"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "42",
     "l": "Item 42",
     "t": "Consider emplacement instead of insertion"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/number-of-islands/\" target=\"_blank\" rel=\"noopener\">200 Number of Islands</a>",
    "<a href=\"https://leetcode.com/problems/rotting-oranges/\" target=\"_blank\" rel=\"noopener\">994 Rotting Oranges</a>",
    "<a href=\"https://leetcode.com/problems/top-k-frequent-elements/\" target=\"_blank\" rel=\"noopener\">347 Top K Frequent Elements</a>",
    "<a href=\"https://leetcode.com/problems/kth-largest-element-in-an-array/\" target=\"_blank\" rel=\"noopener\">215 Kth Largest Element</a>"
   ],
   "done": "You can state iterator invalidation for vector, deque, map and unordered_map; grid and ray-cast tested on a toy map."
  },
  {
   "n": 4,
   "num": 8,
   "theme": "Templates, constexpr, concepts",
   "week": 1,
   "label": "Day 8",
   "short": "Day 8",
   "kind": "project",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/function-templates/\" target=\"_blank\" rel=\"noopener\">Function templates</a>",
    "<a href=\"https://www.modernescpp.com/index.php/from-variadic-templates-to-fold-expressions/\" target=\"_blank\" rel=\"noopener\">Variadic to fold expressions</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/constexpr-functions/\" target=\"_blank\" rel=\"noopener\">constexpr functions</a>",
    "<a href=\"https://www.cppstories.com/2018/03/ifconstexpr/\" target=\"_blank\" rel=\"noopener\">if constexpr and concepts</a>",
    "<a href=\"https://www.cppstories.com/2021/concepts-intro/\" target=\"_blank\" rel=\"noopener\">Concepts intro</a>",
    "<a href=\"https://www.fluentcpp.com/2017/05/12/curiously-recurring-template-pattern/\" target=\"_blank\" rel=\"noopener\">CRTP</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=I-hZkUa9mIs\" target=\"_blank\" rel=\"noopener\">Templates (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=VNJ4wiuxJM4\" target=\"_blank\" rel=\"noopener\">Templates part 1 (Fertig)</a>",
    "<a href=\"https://www.youtube.com/watch?v=_FoXWnrGuNU\" target=\"_blank\" rel=\"noopener\">Concepts (Fertig)</a>",
    "<a href=\"https://www.youtube.com/watch?v=C3Kiv_FTv-g\" target=\"_blank\" rel=\"noopener\">Fold expressions (C++ Insights 39)</a>",
    "<a href=\"https://www.youtube.com/watch?v=PJwd4JLYJJY\" target=\"_blank\" rel=\"noopener\">constexpr ALL the things</a>: <a href=\"https://www.youtube.com/watch?v=PJwd4JLYJJY&amp;t=183\" target=\"_blank\" rel=\"noopener\">03:03</a> how constexpr evolved",
    "<a href=\"https://www.youtube.com/watch?v=xpomlTd41hg\" target=\"_blank\" rel=\"noopener\">CRTP and non-virtual polymorphism (Merriam)</a>"
   ],
   "vk": [
    100,
    0,
    3,
    1,
    2,
    4
   ],
   "starthere": true,
   "build": "<strong>Waypoint: control.</strong> <code>control::Pid&lt;T&gt;</code> constrained by <code>std::floating_point</code>, with clamping, anti-windup, derivative on measurement and a D-term low-pass; test on a first-order plant (<a href=\"http://brettbeauregard.com/blog/2011/04/improving-the-beginners-pid-introduction/\" target=\"_blank\" rel=\"noopener\">Improving the beginner's PID</a>, follow the series). Practice extra: a compile-time <code>constexpr</code> sine table.",
   "depth": "A Tour of C++ ch. 7–8; Effective Modern C++ Item 15",
   "refs": [
    {
     "b": "tour",
     "k": "chapter",
     "x": "7",
     "l": "Ch. 7",
     "t": "Templates"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "8",
     "l": "Ch. 8",
     "t": "Concepts and Generic Programming"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "15",
     "l": "Item 15",
     "t": "Use constexpr whenever possible"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/kth-largest-element-in-a-stream/\" target=\"_blank\" rel=\"noopener\">703 Kth Largest in a Stream</a>",
    "<a href=\"https://leetcode.com/problems/find-median-from-data-stream/\" target=\"_blank\" rel=\"noopener\">295 Find Median from Data Stream</a>",
    "<a href=\"https://leetcode.com/problems/implement-queue-using-stacks/\" target=\"_blank\" rel=\"noopener\">232 Queue using Stacks</a>",
    "<a href=\"https://leetcode.com/problems/sliding-window-maximum/\" target=\"_blank\" rel=\"noopener\">239 Sliding Window Maximum</a>"
   ],
   "done": "You can explain SFINAE vs concepts in two sentences; PID tested for windup and saturation."
  },
  {
   "n": 5,
   "num": 9,
   "theme": "Concurrency, memory model",
   "week": 1,
   "label": "Day 9",
   "short": "Day 9",
   "kind": "project",
   "topics": [
    "<a href=\"https://www.modernescpp.com/index.php/prefer-locks-to-mutexes/\" target=\"_blank\" rel=\"noopener\">Locks over mutexes</a>",
    "<a href=\"https://www.modernescpp.com/index.php/condition-variables/\" target=\"_blank\" rel=\"noopener\">Condition variables</a>",
    "<a href=\"https://preshing.com/20120913/acquire-and-release-semantics/\" target=\"_blank\" rel=\"noopener\">Acquire and release</a>",
    "<a href=\"https://coffeebeforearch.github.io/2019/12/28/false-sharing-tutorial.html\" target=\"_blank\" rel=\"noopener\">False sharing</a>",
    "<a href=\"https://en.cppreference.com/cpp/thread/hardware_destructive_interference_size\" target=\"_blank\" rel=\"noopener\">interference size</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=F6Ipn7gCOsY\" target=\"_blank\" rel=\"noopener\">Concurrency basics (O'Dwyer)</a>",
    "<a href=\"https://www.youtube.com/watch?v=ZQFzMfHIxng\" target=\"_blank\" rel=\"noopener\">Atomics, basic to advanced (Pikus)</a>",
    "<a href=\"https://www.youtube.com/watch?v=BP6NxVxDQIs\" target=\"_blank\" rel=\"noopener\">Know your hardware (Doumler)</a>",
    "<a href=\"https://www.youtube.com/watch?v=XgYBJT7R1es\" target=\"_blank\" rel=\"noopener\">False sharing (Parallel C++)</a>",
    "<a href=\"https://www.youtube.com/watch?v=A8eCGOqgvH4\" target=\"_blank\" rel=\"noopener\">atomic Weapons 1</a> and <a href=\"https://www.youtube.com/watch?v=KeLBd2EJLOU\" target=\"_blank\" rel=\"noopener\">2</a> (Sutter), the deep dive on acquire and release"
   ],
   "vk": [
    0,
    100,
    2,
    3,
    1
   ],
   "starthere": true,
   "build": "<strong>Waypoint: middleware.</strong> <code>bus::SpscRing&lt;T, N&gt;</code> lock-free ring buffer for IMU samples, benchmarked against a mutex queue (<a href=\"https://rigtorp.se/ringbuffer/\" target=\"_blank\" rel=\"noopener\">ring buffer</a>), and <code>bus::Bus</code>, a typed pub/sub with a bounded queue per subscriber and clean shutdown (<a href=\"https://justsoftwaresolutions.co.uk/threading/implementing-a-thread-safe-queue-using-condition-variables.html\" target=\"_blank\" rel=\"noopener\">thread-safe queue</a>). Every later module talks through it. TSan clean.",
   "depth": "C++ Concurrency in Action ch. 3–5, skim ch. 7; Effective Modern C++ Item 40",
   "refs": [
    {
     "b": "ccia",
     "k": "chapter",
     "x": "3",
     "l": "Ch. 3",
     "t": "Sharing data between threads"
    },
    {
     "b": "ccia",
     "k": "chapter",
     "x": "4",
     "l": "Ch. 4",
     "t": "Synchronizing concurrent operations"
    },
    {
     "b": "ccia",
     "k": "chapter",
     "x": "5",
     "l": "Ch. 5",
     "t": "The C++ memory model and operations on atomic types"
    },
    {
     "b": "ccia",
     "k": "chapter",
     "x": "7",
     "l": "Ch. 7",
     "t": "Designing lock-free concurrent data structures"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "40",
     "l": "Item 40",
     "t": "Use std::atomic for concurrency, volatile for special memory"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/print-in-order/\" target=\"_blank\" rel=\"noopener\">1114 Print in Order</a>",
    "<a href=\"https://leetcode.com/problems/print-foobar-alternately/\" target=\"_blank\" rel=\"noopener\">1115 Print FooBar Alternately</a>",
    "<a href=\"https://leetcode.com/problems/design-bounded-blocking-queue/\" target=\"_blank\" rel=\"noopener\">1188 Bounded Blocking Queue</a>",
    "<a href=\"https://leetcode.com/problems/the-dining-philosophers/\" target=\"_blank\" rel=\"noopener\">1226 Dining Philosophers</a>"
   ],
   "done": "You can explain why acquire/release is enough for SPSC; benchmark numbers written down."
  },
  {
   "n": 6,
   "num": 10,
   "theme": "Real-time and embedded C++",
   "week": 1,
   "label": "Day 10",
   "short": "Day 10",
   "kind": "project",
   "topics": [
    "<a href=\"http://www.rossbencina.com/code/real-time-audio-programming-101-time-waits-for-nothing\" target=\"_blank\" rel=\"noopener\">Real-time programming 101</a>",
    "<a href=\"https://www.modernescpp.com/index.php/polymorphic-allocators-in-c17/\" target=\"_blank\" rel=\"noopener\">Polymorphic allocators</a>",
    "<a href=\"https://herbsutter.com/2012/10/16/reader-qa-volatile-again/\" target=\"_blank\" rel=\"noopener\">volatile vs atomic</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/struct-miscellany/\" target=\"_blank\" rel=\"noopener\">Struct padding</a>",
    "<a href=\"https://commandcenter.blogspot.com/2012/04/byte-order-fallacy.html\" target=\"_blank\" rel=\"noopener\">Byte order</a>",
    "<a href=\"https://www.perforce.com/blog/qac/misra-cpp-2023-intro\" target=\"_blank\" rel=\"noopener\">MISRA C++:2023</a>",
    "<a href=\"https://ece353.engr.wisc.edu/freertos/bare-metal-vs-rtos/\" target=\"_blank\" rel=\"noopener\">Bare metal vs RTOS</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=F321087yYy4\" target=\"_blank\" rel=\"noopener\">What is an RTOS, vs bare metal (DigiKey)</a>",
    "<a href=\"https://www.youtube.com/watch?v=Tof5pRedskI\" target=\"_blank\" rel=\"noopener\">Real-time programming with the standard library (Doumler)</a>",
    "<a href=\"https://www.youtube.com/watch?v=SShSV_iV1Ko\" target=\"_blank\" rel=\"noopener\">Class layout and padding (Dewhurst)</a>",
    "<a href=\"https://www.youtube.com/watch?v=Zt0q3OEeuB0\" target=\"_blank\" rel=\"noopener\">PMR allocators (C++ Weekly 248)</a>",
    "<a href=\"https://www.youtube.com/watch?v=NcaiHcBvDR4\" target=\"_blank\" rel=\"noopener\">Endianness explained (Computerphile)</a>",
    "<a href=\"https://www.youtube.com/watch?v=HFgq6EtVbDM\" target=\"_blank\" rel=\"noopener\">C++ in embedded systems (Vishnevskii)</a>",
    "<a href=\"https://www.youtube.com/watch?v=oCZ1Rn-4AQE\" target=\"_blank\" rel=\"noopener\">MISRA C++:2023 (Sommerlad)</a>",
    "volatile: atomic Weapons 2 from Day 9"
   ],
   "vk": [
    7,
    0,
    2,
    1,
    6,
    4,
    3,
    5
   ],
   "starthere": true,
   "build": "<strong>Waypoint: runtime and telemetry.</strong> <code>rt::RateLoop</code> runs a task at a fixed rate with <code>sleep_until</code> on <code>steady_clock</code> and logs jitter (min, max, p99) (<a href=\"https://en.cppreference.com/cpp/thread/sleep_until\" target=\"_blank\" rel=\"noopener\">sleep_until</a>); message pool on a <code>pmr</code> buffer so the loop never allocates. <code>telemetry::</code> packs and unpacks state messages with explicit endianness, used later for logging and replay.",
   "depth": "C++ Concurrency in Action ch. 6; A Tour of C++ ch. 4",
   "refs": [
    {
     "b": "ccia",
     "k": "chapter",
     "x": "6",
     "l": "Ch. 6",
     "t": "Designing lock-based concurrent data structures"
    },
    {
     "b": "tour",
     "k": "chapter",
     "x": "4",
     "l": "Ch. 4",
     "t": "Error Handling"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/number-of-1-bits/\" target=\"_blank\" rel=\"noopener\">191 Number of 1 Bits</a>",
    "<a href=\"https://leetcode.com/problems/reverse-bits/\" target=\"_blank\" rel=\"noopener\">190 Reverse Bits</a>",
    "<a href=\"https://leetcode.com/problems/sum-of-two-integers/\" target=\"_blank\" rel=\"noopener\">371 Sum of Two Integers</a>",
    "<a href=\"https://leetcode.com/problems/single-number/\" target=\"_blank\" rel=\"noopener\">136 Single Number</a>"
   ],
   "done": "Jitter measured and explained; 2-minute answers ready for FreeRTOS vs bare metal and for no-allocation design."
  },
  {
   "n": 7,
   "num": 11,
   "theme": "OOP, undefined behavior, code review",
   "week": 1,
   "label": "Day 11",
   "short": "Day 11",
   "kind": "practice",
   "topics": [
    "<a href=\"https://www.learncpp.com/cpp-tutorial/the-virtual-table/\" target=\"_blank\" rel=\"noopener\">The virtual table</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/virtual-destructors-virtual-assignment-and-overriding-virtualization/\" target=\"_blank\" rel=\"noopener\">Virtual destructors</a>",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/object-slicing/\" target=\"_blank\" rel=\"noopener\">Object slicing</a>",
    "<a href=\"https://en.cppreference.com/cpp/language/ub\" target=\"_blank\" rel=\"noopener\">Undefined behavior</a>",
    "<a href=\"https://blog.llvm.org/2011/05/what-every-c-programmer-should-know.html\" target=\"_blank\" rel=\"noopener\">What every C programmer should know about UB</a>",
    "<a href=\"https://quuxplusone.github.io/blog/2019/03/18/what-is-type-erasure/\" target=\"_blank\" rel=\"noopener\">Type erasure</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=oIV2KchSyGQ\" target=\"_blank\" rel=\"noopener\">Virtual functions (Cherno)</a>",
    "<a href=\"https://www.youtube.com/watch?v=jBnIMEb2GhA\" target=\"_blank\" rel=\"noopener\">Virtual dispatch (Levi)</a>",
    "<a href=\"https://www.youtube.com/watch?v=k9N8OrhrSZw\" target=\"_blank\" rel=\"noopener\">Undefined behavior (Pikus)</a>",
    "<a href=\"https://www.youtube.com/watch?v=4eeESJQk-mw\" target=\"_blank\" rel=\"noopener\">Type erasure (Iglberger)</a>",
    "<a href=\"https://www.youtube.com/watch?v=_go74QpFPAw\" target=\"_blank\" rel=\"noopener\">OOP pitfalls (Kirsh)</a>"
   ],
   "vk": [
    100,
    0,
    2,
    3,
    1
   ],
   "starthere": true,
   "build": "<strong>Practice.</strong> Code review drill: take 10 buggy snippets from your week 1 code and find every bug in 20 minutes, checked against <a href=\"https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines\" target=\"_blank\" rel=\"noopener\">C++ Core Guidelines</a> sections R, C, CP and ES. Run the same review over the Waypoint code so far. Then write a small type-erased <code>Callback</code> with small-buffer storage (<a href=\"https://www.modernescpp.com/index.php/type-erasure/\" target=\"_blank\" rel=\"noopener\">type erasure</a>).",
   "depth": "Effective Modern C++ Items 31–32; C++ Concurrency in Action ch. 11",
   "refs": [
    {
     "b": "emc",
     "k": "item",
     "x": "31",
     "l": "Item 31",
     "t": "Avoid default capture modes"
    },
    {
     "b": "emc",
     "k": "item",
     "x": "32",
     "l": "Item 32",
     "t": "Use init capture to move objects into closures"
    },
    {
     "b": "ccia",
     "k": "chapter",
     "x": "11",
     "l": "Ch. 11",
     "t": "Testing and debugging multithreaded applications"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/implement-trie-prefix-tree/\" target=\"_blank\" rel=\"noopener\">208 Implement Trie</a>",
    "<a href=\"https://leetcode.com/problems/insert-delete-getrandom-o1/\" target=\"_blank\" rel=\"noopener\">380 Insert Delete GetRandom O(1)</a>",
    "<a href=\"https://leetcode.com/problems/lfu-cache/\" target=\"_blank\" rel=\"noopener\">460 LFU Cache</a>",
    "rapid-fire bank out loud"
   ],
   "done": "Rapid-fire bank answered once; week 1 gaps written down."
  },
  {
   "n": 8,
   "num": 12,
   "theme": "Frames, rotations, quaternions",
   "week": 2,
   "label": "Day 12",
   "short": "Day 12",
   "kind": "project",
   "topics": [
    "<a href=\"https://docs.huihoo.com/eigen/3/GettingStarted.html\" target=\"_blank\" rel=\"noopener\">Eigen getting started</a> (older mirror)",
    "<a href=\"https://libeigen.gitlab.io/eigen/docs-3.4/group__TopicFixedSizeVectorizable.html\" target=\"_blank\" rel=\"noopener\">Fixed-size vectorizable types</a>",
    "<a href=\"https://motion.cs.illinois.edu/RoboticSystems/3DRotations.html\" target=\"_blank\" rel=\"noopener\">3D rotations</a>",
    "<a href=\"https://arxiv.org/abs/1711.02508v1\" target=\"_blank\" rel=\"noopener\">Quaternion kinematics for the ESKF</a>",
    "<a href=\"https://en.wikipedia.org/wiki/Local_tangent_plane_coordinates\" target=\"_blank\" rel=\"noopener\">NED and ENU</a>",
    "<a href=\"https://reps.openrobotics.org/rep-0103/\" target=\"_blank\" rel=\"noopener\">REP 103 conventions</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=zjMuIxRvygQ\" target=\"_blank\" rel=\"noopener\">Quaternions explained (3Blue1Brown)</a>",
    "<a href=\"https://www.youtube.com/watch?v=OZucG1DY_sY\" target=\"_blank\" rel=\"noopener\">Rotation matrices part 1</a> and <a href=\"https://www.youtube.com/watch?v=6KIPusOv5fA\" target=\"_blank\" rel=\"noopener\">part 2</a> (Lynch)",
    "<a href=\"https://www.youtube.com/watch?v=0rlvvYgmTvI\" target=\"_blank\" rel=\"noopener\">Orientation from IMU, NED frame (MATLAB)</a>",
    "<a href=\"https://www.youtube.com/watch?v=oxr8df96tWk\" target=\"_blank\" rel=\"noopener\">Coordinate frames and the right-hand rule in ROS 2 (Automatic Addison)</a>",
    "<a href=\"https://www.youtube.com/watch?v=99G-APJkMc0\" target=\"_blank\" rel=\"noopener\">Eigen guide (Hanson)</a>",
    "<a href=\"https://www.youtube.com/watch?v=3e9FGTQemi0\" target=\"_blank\" rel=\"noopener\">Error-state Kalman filter lecture (TengHu Cheng)</a>"
   ],
   "vk": [
    2,
    1,
    3,
    4,
    0,
    5
   ],
   "starthere": true,
   "build": "<strong>Waypoint: geometry.</strong> <code>geom::Transform</code> on Eigen (compose, inverse, apply to points) and <code>geom::integrate_gyro</code> for quaternion attitude with renormalization, tested against known rotations (<a href=\"https://docs.huihoo.com/eigen/3/group__TutorialGeometry.html\" target=\"_blank\" rel=\"noopener\">Eigen geometry tutorial</a> · <a href=\"https://libeigen.gitlab.io/eigen/docs-3.4/group__Geometry__Module.html\" target=\"_blank\" rel=\"noopener\">Eigen geometry module</a>). Be ready to explain quaternions in an EKF.",
   "depth": "Modern Robotics ch. 3 (<a href=\"https://hades.mech.northwestern.edu/index.php/Modern_Robotics\" target=\"_blank\" rel=\"noopener\">free PDF</a>); Solà paper above",
   "refs": [
    {
     "b": "mr",
     "k": "chapter",
     "x": "3",
     "l": "Ch. 3",
     "t": "Rigid-Body Motions"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/max-points-on-a-line/\" target=\"_blank\" rel=\"noopener\">149 Max Points on a Line</a>",
    "<a href=\"https://leetcode.com/problems/rectangle-area/\" target=\"_blank\" rel=\"noopener\">223 Rectangle Area</a>",
    "<a href=\"https://leetcode.com/problems/rotate-image/\" target=\"_blank\" rel=\"noopener\">48 Rotate Image</a>",
    "<a href=\"https://leetcode.com/problems/spiral-matrix/\" target=\"_blank\" rel=\"noopener\">54 Spiral Matrix</a>"
   ],
   "done": "You can explain why an error-state or multiplicative EKF handles the quaternion unit-norm constraint."
  },
  {
   "n": 9,
   "num": 13,
   "theme": "State estimation",
   "week": 2,
   "label": "Day 13",
   "short": "Day 13",
   "kind": "project",
   "topics": [
    "<a href=\"https://www.kalmanfilter.net/kalman-filter-tutorial.html\" target=\"_blank\" rel=\"noopener\">Kalman filter tutorial</a>",
    "<a href=\"https://www.kalmanfilter.net/ekf.html\" target=\"_blank\" rel=\"noopener\">Extended KF</a>",
    "<a href=\"https://nbviewer.jupyter.org/github/rlabbe/Kalman-and-Bayesian-Filters-in-Python/blob/V1.0/10-Unscented-Kalman-Filter.ipynb\" target=\"_blank\" rel=\"noopener\">UKF (Labbe ch. 10)</a>",
    "<a href=\"https://docs.duckietown.com/ente/course-intro-to-drones/ukf/theory/ukf-specifics.html\" target=\"_blank\" rel=\"noopener\">UKF (Duckietown)</a>",
    "<a href=\"https://ar5iv.labs.arxiv.org/html/2307.11758\" target=\"_blank\" rel=\"noopener\">Visual-inertial navigation intro</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=VFXf1lIZ3p8\" target=\"_blank\" rel=\"noopener\">Kalman filter algorithm (MATLAB part 4)</a>",
    "<a href=\"https://www.youtube.com/watch?v=Vefia3JMeHE\" target=\"_blank\" rel=\"noopener\">EKF and UKF (MATLAB part 5)</a>",
    "<a href=\"https://www.youtube.com/watch?v=lIdmbrRahk8\" target=\"_blank\" rel=\"noopener\">What is VIO (ModalAI)</a>: <a href=\"https://www.youtube.com/watch?v=lIdmbrRahk8&amp;t=20\" target=\"_blank\" rel=\"noopener\">00:20</a> what VIO is, <a href=\"https://www.youtube.com/watch?v=lIdmbrRahk8&amp;t=207\" target=\"_blank\" rel=\"noopener\">03:27</a> feature data, <a href=\"https://www.youtube.com/watch?v=lIdmbrRahk8&amp;t=381\" target=\"_blank\" rel=\"noopener\">06:21</a> assessing VIO",
    "<a href=\"https://www.youtube.com/watch?v=E-6paM_Iwfc\" target=\"_blank\" rel=\"noopener\">KF and EKF lecture, the deep dive (Stachniss)</a>"
   ],
   "vk": [
    0,
    1,
    3,
    2
   ],
   "starthere": true,
   "build": "<strong>Waypoint: estimation.</strong> <code>est::KalmanFilter&lt;NX, NZ&gt;</code> with fixed-size Eigen matrices and no heap, tested on a constant-velocity tracker; then <code>est::Ekf2d</code> fusing IMU from the bus with GPS, and range-bearing landmarks for when GPS drops (<a href=\"https://bstaber.github.io/cppxplorers/kf_linear.html\" target=\"_blank\" rel=\"noopener\">templated KF in C++</a>). Prepare EKF vs UKF and a GPS-denied answer.",
   "depth": "Probabilistic Robotics ch. 3 (3.2 KF, 3.3 EKF, 3.4 UKF) and 7.4 EKF localization; <a href=\"https://github.com/rlabbe/Kalman-and-Bayesian-Filters-in-Python\" target=\"_blank\" rel=\"noopener\">Labbe's free book</a> ch. 10–11",
   "refs": [
    {
     "b": "pr",
     "k": "chapter",
     "x": "3",
     "l": "Ch. 3",
     "t": "Gaussian Filters"
    },
    {
     "b": "pr",
     "k": "section",
     "x": "3.2",
     "l": "§ 3.2",
     "t": "The Kalman Filter"
    },
    {
     "b": "pr",
     "k": "section",
     "x": "3.3",
     "l": "§ 3.3",
     "t": "The Extended Kalman Filter"
    },
    {
     "b": "pr",
     "k": "section",
     "x": "3.4",
     "l": "§ 3.4",
     "t": "The Unscented Kalman Filter"
    },
    {
     "b": "pr",
     "k": "section",
     "x": "7.4",
     "l": "§ 7.4",
     "t": "EKF Localization"
    },
    {
     "b": "labbe",
     "k": "chapter",
     "x": "10",
     "l": "Ch. 10",
     "t": "Unscented Kalman Filter"
    },
    {
     "b": "labbe",
     "k": "chapter",
     "x": "11",
     "l": "Ch. 11",
     "t": "Extended Kalman Filters"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/k-closest-points-to-origin/\" target=\"_blank\" rel=\"noopener\">973 K Closest Points</a>",
    "<a href=\"https://leetcode.com/problems/task-scheduler/\" target=\"_blank\" rel=\"noopener\">621 Task Scheduler</a>",
    "<a href=\"https://leetcode.com/problems/course-schedule/\" target=\"_blank\" rel=\"noopener\">207 Course Schedule</a>",
    "<a href=\"https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/\" target=\"_blank\" rel=\"noopener\">378 Kth Smallest in Sorted Matrix</a>"
   ],
   "done": "Filter is allocation-free and tested; you can write predict and update from memory."
  },
  {
   "n": 10,
   "num": 14,
   "theme": "Planning",
   "week": 2,
   "label": "Day 14",
   "short": "Day 14",
   "kind": "project",
   "topics": [
    "<a href=\"https://www.redblobgames.com/pathfinding/a-star/introduction.html\" target=\"_blank\" rel=\"noopener\">Intro to A* (covers BFS and Dijkstra)</a>",
    "<a href=\"https://www.doc.ic.ac.uk/~nuric/posts/rl/how-does-rrt-planning-work/\" target=\"_blank\" rel=\"noopener\">How RRT works</a>",
    "<a href=\"https://nramaswamy17.github.io/posts/2025/08/rrt-star-explained\" target=\"_blank\" rel=\"noopener\">RRT*</a>",
    "<a href=\"https://www.habrador.com/tutorials/unity-dubins-paths/2-basic-dubins-paths/\" target=\"_blank\" rel=\"noopener\">Dubins paths</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=-L-WgKMFuhE\" target=\"_blank\" rel=\"noopener\">A* pathfinding, animated (Sebastian Lague)</a>",
    "<a href=\"https://www.youtube.com/watch?v=GazC3A4OQTE\" target=\"_blank\" rel=\"noopener\">Dijkstra (Computerphile)</a>",
    "<a href=\"https://www.youtube.com/watch?v=ySN5Wnu88nE\" target=\"_blank\" rel=\"noopener\">A* (Computerphile)</a>",
    "<a href=\"https://www.youtube.com/watch?v=QR3U1dgc5RE\" target=\"_blank\" rel=\"noopener\">A*, RRT and RRT* (MATLAB)</a>",
    "<a href=\"https://www.youtube.com/watch?v=jOesC0wKpTQ\" target=\"_blank\" rel=\"noopener\">Dubins paths (Lynch 13.3.3)</a>"
   ],
   "vk": [
    100,
    1,
    2,
    0,
    3
   ],
   "starthere": true,
   "build": "<strong>Waypoint: planning.</strong> <code>plan::AStar</code> on the Day 7 grid with <code>std::priority_queue</code>, 8-connected moves and an octile heuristic (<a href=\"https://www.redblobgames.com/pathfinding/a-star/implementation.html\" target=\"_blank\" rel=\"noopener\">A* in C++</a>); then <code>plan::Rrt</code> with obstacle checks. Profile both on the same map and publish the path on the bus.",
   "depth": "Planning Algorithms <a href=\"https://lavalle.pl/planning/node35.html\" target=\"_blank\" rel=\"noopener\">ch. 2.2</a> and <a href=\"https://lavalle.pl/planning/node181.html\" target=\"_blank\" rel=\"noopener\">ch. 5.5</a>; Modern Robotics ch. 10",
   "refs": [
    {
     "b": "lav",
     "k": "section",
     "x": "2.2",
     "l": "§ 2.2",
     "t": "Searching for Feasible Plans"
    },
    {
     "b": "lav",
     "k": "section",
     "x": "5.5",
     "l": "§ 5.5",
     "t": "Rapidly Exploring Dense Trees"
    },
    {
     "b": "mr",
     "k": "chapter",
     "x": "10",
     "l": "Ch. 10",
     "t": "Motion Planning"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/shortest-path-in-binary-matrix/\" target=\"_blank\" rel=\"noopener\">1091 Shortest Path in Binary Matrix</a>",
    "<a href=\"https://leetcode.com/problems/network-delay-time/\" target=\"_blank\" rel=\"noopener\">743 Network Delay Time</a>",
    "<a href=\"https://leetcode.com/problems/path-with-minimum-effort/\" target=\"_blank\" rel=\"noopener\">1631 Path With Minimum Effort</a>",
    "<a href=\"https://leetcode.com/problems/cheapest-flights-within-k-stops/\" target=\"_blank\" rel=\"noopener\">787 Cheapest Flights Within K Stops</a>"
   ],
   "done": "A* and RRT tested on one map; you can state the time and memory cost of each."
  },
  {
   "n": 11,
   "num": 15,
   "theme": "Kinematics and control (take-home rehearsal)",
   "week": 2,
   "label": "Day 15",
   "short": "Day 15",
   "kind": "project",
   "topics": [
    "<a href=\"https://vinesmsuic.github.io/robotics-purepersuit\" target=\"_blank\" rel=\"noopener\">Pure pursuit intro</a>",
    "<a href=\"https://www.mathworks.com/help/nav/ug/pure-pursuit-controller.html\" target=\"_blank\" rel=\"noopener\">Pure pursuit lookahead</a>",
    "<a href=\"https://control.ros.org/jazzy/doc/ros2_controllers/doc/mobile_robot_kinematics.html\" target=\"_blank\" rel=\"noopener\">Wheeled robot kinematics</a>",
    "<a href=\"https://docs.px4.io/main/en/flight_stack/controller_diagrams.html\" target=\"_blank\" rel=\"noopener\">PX4 cascaded controllers</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=wkfEZmsQqiA\" target=\"_blank\" rel=\"noopener\">What is PID (MATLAB part 1)</a>",
    "<a href=\"https://www.youtube.com/watch?v=zMdoLO4kRKg\" target=\"_blank\" rel=\"noopener\">Pure pursuit (MATLAB)</a>",
    "<a href=\"https://www.youtube.com/watch?v=fPHVhlRFFCk\" target=\"_blank\" rel=\"noopener\">Wheeled robot kinematics (Lynch 13.3.1)</a>",
    "<a href=\"https://www.youtube.com/watch?v=tbgV6caAVcs\" target=\"_blank\" rel=\"noopener\">Cascaded loops (MATLAB PID part 7)</a>"
   ],
   "vk": [
    2,
    0,
    1,
    3
   ],
   "starthere": true,
   "build": "<strong>Waypoint: sim and guidance</strong> (timed 3 h, like a take-home). <code>sim::Vehicle</code> fixed-timestep kinematic model that also generates noisy IMU and GPS on the bus (<a href=\"https://gafferongames.com/post/fix_your_timestep/\" target=\"_blank\" rel=\"noopener\">Fix your timestep</a>); <code>guide::PurePursuit</code> turns the A* path into a heading command for the Day 8 PID.",
   "depth": "Modern Robotics ch. 11 and 13; Probabilistic Robotics ch. 5",
   "refs": [
    {
     "b": "mr",
     "k": "chapter",
     "x": "11",
     "l": "Ch. 11",
     "t": "Robot Control"
    },
    {
     "b": "mr",
     "k": "chapter",
     "x": "13",
     "l": "Ch. 13",
     "t": "Wheeled Mobile Robots"
    },
    {
     "b": "pr",
     "k": "chapter",
     "x": "5",
     "l": "Ch. 5",
     "t": "Robot Motion"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/valid-square/\" target=\"_blank\" rel=\"noopener\">593 Valid Square</a>",
    "<a href=\"https://leetcode.com/problems/check-if-it-is-a-straight-line/\" target=\"_blank\" rel=\"noopener\">1232 Check If It Is a Straight Line</a>",
    "<a href=\"https://leetcode.com/problems/robot-bounded-in-circle/\" target=\"_blank\" rel=\"noopener\">1041 Robot Bounded in Circle</a>",
    "<a href=\"https://leetcode.com/problems/walking-robot-simulation/\" target=\"_blank\" rel=\"noopener\">874 Walking Robot Simulation</a>"
   ],
   "done": "Submitted to yourself within 3 hours and reviewed against your Day 11 bug list."
  },
  {
   "n": 12,
   "num": 16,
   "theme": "Robotics system design",
   "week": 2,
   "label": "Day 16",
   "short": "Day 16",
   "kind": "project",
   "topics": [
    "<a href=\"https://docs.ros.org/en/jazzy/Concepts/Basic/About-Nodes.html\" target=\"_blank\" rel=\"noopener\">ROS 2 nodes</a>",
    "<a href=\"https://docs.ros.org/en/iron/Concepts/Intermediate/About-Executors.html\" target=\"_blank\" rel=\"noopener\">Executors</a>",
    "<a href=\"https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html\" target=\"_blank\" rel=\"noopener\">QoS</a>",
    "<a href=\"https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Different-Middleware-Vendors.html\" target=\"_blank\" rel=\"noopener\">DDS middleware</a>",
    "<a href=\"https://docs.px4.io/main/en/concept/architecture.html\" target=\"_blank\" rel=\"noopener\">PX4 architecture</a>",
    "<a href=\"https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews\" target=\"_blank\" rel=\"noopener\">System design framework</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=mjrxf8EFSb8\" target=\"_blank\" rel=\"noopener\">What is ROS (DigiKey)</a>",
    "<a href=\"https://vimeo.com/379127762\" target=\"_blank\" rel=\"noopener\">QoS policies (ROSCon 2019)</a>",
    "<a href=\"https://vimeo.com/379127709\" target=\"_blank\" rel=\"noopener\">Executors (ROSCon 2019)</a>",
    "<a href=\"https://vimeo.com/378916125\" target=\"_blank\" rel=\"noopener\">Composable nodes (ROSCon 2019)</a>",
    "<a href=\"https://www.youtube.com/watch?v=orvng_11ngQ\" target=\"_blank\" rel=\"noopener\">PX4 module flow, sensors to motors (PX4 Summit 2020)</a>",
    "<a href=\"https://vimeo.com/649648070\" target=\"_blank\" rel=\"noopener\">ROS 2 with PX4 (Auterion)</a>",
    "<a href=\"https://vimeo.com/649649793\" target=\"_blank\" rel=\"noopener\">ROS 2 and DDS networks</a>",
    "<a href=\"https://www.youtube.com/watch?v=i7twT3x5yv8\" target=\"_blank\" rel=\"noopener\">System design interview steps (ByteByteGo)</a>"
   ],
   "vk": [
    100,
    2,
    1,
    0,
    6,
    4,
    3,
    5
   ],
   "starthere": true,
   "build": "<strong>Waypoint: integration.</strong> Run the full loop on the Day 10 runtime: sim sensors, bus, EKF, A*, pure pursuit, PID, back to sim. Inject a GPS dropout and show the EKF and landmarks holding the track. Add logging and replay with the Day 10 telemetry format (<a href=\"https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data/Recording-And-Playing-Back-Data.html\" target=\"_blank\" rel=\"noopener\">ros2 bag</a> shows the idea). Write <code>docs/design.md</code>: modules, rates, threads, failure handling, tests.",
   "depth": "C++ Concurrency in Action ch. 8",
   "refs": [
    {
     "b": "ccia",
     "k": "chapter",
     "x": "8",
     "l": "Ch. 8",
     "t": "Designing concurrent code"
    }
   ],
   "problems": [
    "<a href=\"https://leetcode.com/problems/time-based-key-value-store/\" target=\"_blank\" rel=\"noopener\">981 Time Based Key-Value Store</a>",
    "<a href=\"https://leetcode.com/problems/design-underground-system/\" target=\"_blank\" rel=\"noopener\">1396 Design Underground System</a>",
    "2 timed mediums of your choice"
   ],
   "done": "Full loop runs on the runtime with a GPS dropout and replays from a log; design doc written."
  },
  {
   "n": 13,
   "num": 17,
   "theme": "Presentation, behavioral, timed coding",
   "week": 2,
   "label": "Day 17",
   "short": "Day 17",
   "kind": "project",
   "topics": [
    "<a href=\"https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews\" target=\"_blank\" rel=\"noopener\">STAR method</a>",
    "<a href=\"https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive\" target=\"_blank\" rel=\"noopener\">Past-projects deep dive</a>",
    "<a href=\"https://functional.works-hub.com/learn/how-to-discuss-a-software-project-in-an-interview-ec9c9\" target=\"_blank\" rel=\"noopener\">Discussing a project</a>"
   ],
   "videos": [
    "<a href=\"https://career.arizona.edu/videos/star-method/\" target=\"_blank\" rel=\"noopener\">STAR method (Univ. of Arizona)</a>",
    "<a href=\"https://www.youtube.com/watch?v=Twn1q82SKpE\" target=\"_blank\" rel=\"noopener\">Explaining a technical project (mthree)</a>"
   ],
   "vk": [
    0,
    1
   ],
   "starthere": false,
   "build": "<strong>Waypoint: package it (first 1.5 h).</strong> README with the architecture diagram, build steps and results; CI badge with tests and sanitizers green; a demo plot or GIF of the GPS-dropout run with jitter and error numbers; tag v0.1 and pin the repo. <strong>Then (1 h):</strong> the 45 to 60 min past-work talk on two projects, with Waypoint as the live demo: problem, constraints, design, hard bugs, results. Rehearse with a timer; write six STAR stories in the review block.",
   "depth": "None",
   "refs": [],
   "problems": [
    "Timed set, 90 min: <a href=\"https://leetcode.com/problems/group-anagrams/\" target=\"_blank\" rel=\"noopener\">49 Group Anagrams</a>",
    "<a href=\"https://leetcode.com/problems/product-of-array-except-self/\" target=\"_blank\" rel=\"noopener\">238 Product Except Self</a>",
    "<a href=\"https://leetcode.com/problems/clone-graph/\" target=\"_blank\" rel=\"noopener\">133 Clone Graph</a>",
    "<a href=\"https://leetcode.com/problems/word-search/\" target=\"_blank\" rel=\"noopener\">79 Word Search</a>"
   ],
   "done": "Repo public with green CI, README, demo and tag; slides rehearsed; six stories written."
  },
  {
   "n": 14,
   "num": 18,
   "theme": "Mock interview day",
   "week": 2,
   "label": "Day 18",
   "short": "Day 18",
   "kind": "practice",
   "topics": [
    "<a href=\"https://pramp.com/\" target=\"_blank\" rel=\"noopener\">Pramp</a>",
    "<a href=\"https://interviewing.io/\" target=\"_blank\" rel=\"noopener\">interviewing.io</a>",
    "<a href=\"https://roadmap.sh/questions/cpp\" target=\"_blank\" rel=\"noopener\">30 C++ interview questions</a>"
   ],
   "videos": [
    "<a href=\"https://www.youtube.com/watch?v=XKu_SEDAykw\" target=\"_blank\" rel=\"noopener\">Example coding interview (Google)</a>",
    "<a href=\"https://interviewing.io/mocks/faang-cplusplus-number-of-unique-islands\" target=\"_blank\" rel=\"noopener\">C++ mock interview replay (interviewing.io)</a>"
   ],
   "vk": [
    0,
    1
   ],
   "starthere": false,
   "build": "<strong>Practice.</strong> Mock loop: 60 min coding (hash map from scratch plus one graph problem), 45 min C++ rapid-fire, 45 min system design (walk through Waypoint, then GPS-denied fallback or swarm task allocation), 45 min presentation dry run, 30 min behavioral. Spend the rest on your three weakest areas.",
   "depth": "Re-read the chapters behind your weakest areas",
   "refs": [],
   "problems": [
    "Inside the mock"
   ],
   "done": "Three weakest areas named and worked on."
  }
 ],
 "legacy_start": "2026-12-15",
 "booklist": [
  {
   "id": "emc",
   "title": "Effective Modern C++ (Meyers)",
   "unit": "item"
  },
  {
   "id": "tour",
   "title": "A Tour of C++, 3rd ed. (Stroustrup)",
   "unit": "chapter"
  },
  {
   "id": "ccia",
   "title": "C++ Concurrency in Action, 2nd ed. (Williams)",
   "unit": "chapter"
  },
  {
   "id": "pr",
   "title": "Probabilistic Robotics (Thrun, Burgard, Fox)",
   "unit": "chapter"
  },
  {
   "id": "labbe",
   "title": "Kalman and Bayesian Filters in Python (Labbe)",
   "unit": "chapter"
  },
  {
   "id": "lav",
   "title": "Planning Algorithms (LaValle)",
   "unit": "chapter"
  },
  {
   "id": "mr",
   "title": "Modern Robotics (Lynch, Park)",
   "unit": "chapter"
  }
 ],
 "showcase": {
  "intro": "Waypoint is a small GPS-denied navigation stack for a simulated vehicle, written in C++20. Nine builds become its modules, and Day 17 packages it as a public GitHub repo you can demo in the presentation round. Days 5, 6, 11 and 18 are pure practice.",
  "head": [
   "Day",
   "Waypoint module",
   "What it adds",
   "Feeds into"
  ],
  "rows": [
   [
    "7",
    "<code>map</code>",
    "Occupancy grid and lidar ray-cast",
    "A* and RRT on Day 14"
   ],
   [
    "8",
    "<code>control</code>",
    "PID with anti-windup and filtered D term",
    "Heading and speed control on Day 15"
   ],
   [
    "9",
    "<code>bus</code>",
    "Lock-free SPSC ring and typed pub/sub",
    "Every module after it"
   ],
   [
    "10",
    "<code>rt</code>, <code>telemetry</code>",
    "Fixed-rate loop with jitter stats; packed state messages",
    "Integration loop and log replay on Day 16"
   ],
   [
    "12",
    "<code>geom</code>",
    "Transforms and quaternion attitude from gyro",
    "EKF prediction on Day 13"
   ],
   [
    "13",
    "<code>est</code>",
    "Allocation-free KF and IMU-GPS EKF with landmark fallback",
    "Pose for guidance on Days 15 and 16"
   ],
   [
    "14",
    "<code>plan</code>",
    "A* and RRT on the grid",
    "Path for pure pursuit on Day 15"
   ],
   [
    "15",
    "<code>sim</code>, <code>guide</code>",
    "Vehicle model with noisy sensors; pure pursuit",
    "Closes the loop on Day 16"
   ],
   [
    "16",
    "Integration",
    "End-to-end run, GPS dropout, logging and replay, design doc",
    "Demo and README on Day 17"
   ],
   [
    "17",
    "Package",
    "README, CI, demo plot or GIF, v0.1 tag",
    "Your interview presentation and resume link"
   ]
  ]
 },
 "bank": {
  "head": [
   "#",
   "Question",
   "Read"
  ],
  "rows": [
   [
    "1",
    "What does <code>std::move</code> actually do?",
    "<a href=\"https://bajamircea.github.io/coding/cpp/2016/04/07/move-forward.html\" target=\"_blank\" rel=\"noopener\">move vs forward</a>"
   ],
   [
    "2",
    "When is a move constructor implicitly deleted?",
    "<a href=\"https://en.cppreference.com/w/cpp/language/rule_of_three.html\" target=\"_blank\" rel=\"noopener\">Rule of 3/5/0</a>"
   ],
   [
    "3",
    "Why does a polymorphic base need a virtual destructor?",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/virtual-destructors-virtual-assignment-and-overriding-virtualization/\" target=\"_blank\" rel=\"noopener\">Virtual destructors</a>"
   ],
   [
    "4",
    "unique_ptr vs shared_ptr: cost and when each fits.",
    "<a href=\"https://devblogs.microsoft.com/oldnewthing/20230814-00/?p=108597\" target=\"_blank\" rel=\"noopener\">shared_ptr layout</a>"
   ],
   [
    "5",
    "How do you break a shared_ptr cycle?",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/circular-dependency-issues-with-stdshared_ptr-and-stdweak_ptr/\" target=\"_blank\" rel=\"noopener\">weak_ptr and cycles</a>"
   ],
   [
    "6",
    "What invalidates vector and unordered_map iterators?",
    "<a href=\"https://en.cppreference.com/cpp/container\" target=\"_blank\" rel=\"noopener\">Iterator invalidation</a>"
   ],
   [
    "7",
    "Why does vector copy instead of move on reallocation sometimes?",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/stdmove_if_noexcept/\" target=\"_blank\" rel=\"noopener\">move_if_noexcept</a>"
   ],
   [
    "8",
    "What is object slicing?",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/object-slicing/\" target=\"_blank\" rel=\"noopener\">Object slicing</a>"
   ],
   [
    "9",
    "Name five kinds of undefined behavior.",
    "<a href=\"https://en.cppreference.com/cpp/language/ub\" target=\"_blank\" rel=\"noopener\">Undefined behavior</a>"
   ],
   [
    "10",
    "volatile vs std::atomic.",
    "<a href=\"https://herbsutter.com/2012/10/16/reader-qa-volatile-again/\" target=\"_blank\" rel=\"noopener\">volatile vs atomic</a>"
   ],
   [
    "11",
    "acquire/release vs seq_cst.",
    "<a href=\"https://preshing.com/20120913/acquire-and-release-semantics/\" target=\"_blank\" rel=\"noopener\">Acquire and release</a>"
   ],
   [
    "12",
    "What is false sharing and how do you avoid it?",
    "<a href=\"https://coffeebeforearch.github.io/2019/12/28/false-sharing-tutorial.html\" target=\"_blank\" rel=\"noopener\">False sharing</a>"
   ],
   [
    "13",
    "How does condition_variable handle spurious wakeups?",
    "<a href=\"https://www.modernescpp.com/index.php/condition-variables/\" target=\"_blank\" rel=\"noopener\">Condition variables</a>"
   ],
   [
    "14",
    "constexpr vs consteval vs const.",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/constexpr-functions/\" target=\"_blank\" rel=\"noopener\">constexpr functions</a>"
   ],
   [
    "15",
    "What do concepts give you over SFINAE?",
    "<a href=\"https://www.cppstories.com/2021/concepts-intro/\" target=\"_blank\" rel=\"noopener\">Concepts intro</a>"
   ],
   [
    "16",
    "How does a virtual call work under the hood?",
    "<a href=\"https://www.learncpp.com/cpp-tutorial/the-virtual-table/\" target=\"_blank\" rel=\"noopener\">The virtual table</a>"
   ],
   [
    "17",
    "Why avoid heap allocation and locks in a hard real-time loop?",
    "<a href=\"http://www.rossbencina.com/code/real-time-audio-programming-101-time-waits-for-nothing\" target=\"_blank\" rel=\"noopener\">Real-time programming 101</a>"
   ],
   [
    "18",
    "What is RAII? Give a lock example.",
    "<a href=\"https://en.cppreference.com/cpp/language/raii\" target=\"_blank\" rel=\"noopener\">RAII</a>"
   ],
   [
    "19",
    "How does std::function store a lambda, and what does it cost?",
    "<a href=\"https://quuxplusone.github.io/blog/2019/03/18/what-is-type-erasure/\" target=\"_blank\" rel=\"noopener\">Type erasure</a>"
   ],
   [
    "20",
    "Why use an error-state EKF for attitude?",
    "<a href=\"https://arxiv.org/abs/1711.02508v1\" target=\"_blank\" rel=\"noopener\">Quaternion kinematics for the ESKF</a>"
   ]
  ]
 },
 "books": {
  "head": [
   "Book",
   "Use it for"
  ],
  "rows": [
   [
    "Effective Modern C++ (Meyers)",
    "Items 14–15, 17–21, 23–25, 29, 31–32, 40, 42: moves, smart pointers, constexpr, lambdas, atomics"
   ],
   [
    "C++ Concurrency in Action, 2nd ed. (Williams)",
    "Ch. 3–8 and 11: threads, sync, memory model, data structures, testing"
   ],
   [
    "A Tour of C++, 3rd ed. (Stroustrup)",
    "Ch. 4–8, 12–14: errors, classes, templates, concepts, containers, algorithms, ranges"
   ],
   [
    "Probabilistic Robotics (Thrun, Burgard, Fox)",
    "Ch. 3 Gaussian filters, ch. 5 motion, 7.4 EKF localization"
   ],
   [
    "Kalman and Bayesian Filters in Python (Labbe)",
    "Ch. 10 UKF, ch. 11 EKF"
   ],
   [
    "Planning Algorithms (LaValle)",
    "Ch. 2.2 forward search (A*), ch. 5.5 RRTs"
   ],
   [
    "Modern Robotics (Lynch, Park)",
    "Ch. 3 rigid-body motions, ch. 10 planning, ch. 11 control, ch. 13 wheeled robots"
   ]
  ]
 },
 "notes": "Two Eigen links are an older docs mirror because the official pages didn't come up in search. The ROS 2 executors page is from an older ROS release. Problem numbers are LeetCode's."
};
