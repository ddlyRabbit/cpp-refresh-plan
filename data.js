window.PLAN = {
 "title": "C++ refresher with a robotics flavor",
 "lead": "Every day is a 6 to 8 hour day. Days 1 to 4 are warm-up days that rebuild the basics by hand; Days 5 to 18 are the main plan. Week 1 rebuilds modern C++ (C++17/20); Week 2 applies it to robotics code (estimation, planning, control, ROS 2) and engineering review. Nine of the builds join into one showcase project, Waypoint; the rest are practice. Each day's first video is the most visual way in.",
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
   "build": "<span class=\"lead\"><strong>Hands-on, about 50 lines each.</strong> Compile every file with <code>g++ -std=c++20 -Wall -Wextra -g file.cpp</code>.</span><ul class=\"bl\"><li>Swap two ints three ways: by value (watch it fail), by pointer, by reference.</li><li><code>struct Point { double x, y; }</code> and a <code>distance(const Point&amp;, const Point&amp;)</code> function.</li><li>A const drill: declare <code>const int*</code>, <code>int* const</code> and <code>const int&amp;</code>, then try assignments and read each compiler error.</li><li>Read numbers from stdin into a <code>std::vector&lt;int&gt;</code> and print min, max and mean.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can say when to use a pointer or a reference.</li><li>You can read any <code>const</code> placement.</li><li>You can compile and fix a single file without looking anything up.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Hands-on, about 50 lines each.</strong></span><ul class=\"bl\"><li>A <code>Noisy</code> class that prints in its constructor and destructor; make one in a scope, in a vector and as a function argument, and predict the print order before you run it.</li><li>A <code>Stack</code> class over <code>std::vector&lt;int&gt;</code> with push, pop, top and empty, data kept private.</li><li>A <code>Timer</code> that prints elapsed milliseconds in its destructor, your first taste of RAII.</li><li>Give <code>Noisy</code> a copy constructor that prints, then count the copies made by pass by value versus <code>const&amp;</code>.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can predict when constructors and destructors run.</li><li>You can explain why <code>const&amp;</code> avoids copies.</li><li>You wrote a class whose destructor does the cleanup.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Hands-on, about 50 lines each.</strong></span><ul class=\"bl\"><li>Word counter: read text, count words in a <code>std::unordered_map&lt;std::string, int&gt;</code>, then print the top 10 by sorting a vector of pairs with a lambda.</li><li>Remove duplicates two ways: with <code>std::set</code>, then with <code>sort</code>, <code>unique</code> and <code>erase</code>.</li><li>Fill a <code>std::map</code> and an <code>std::unordered_map</code> with the same keys and compare the print order.</li><li>Use <code>find_if</code>, <code>count_if</code> and <code>transform</code> with lambdas that capture by value and by reference.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can pick map, unordered_map or set for a problem in one sentence.</li><li>You can write a sort with a custom lambda from memory.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Hands-on, about 50 lines each.</strong></span><ul class=\"bl\"><li>Allocate an array with <code>new[]</code>, skip the <code>delete[]</code>, then catch the leak with <code>-fsanitize=address</code>.</li><li>Rewrite it with <code>std::unique_ptr&lt;int[]&gt;</code>, then with <code>std::vector</code>, and watch the leak go.</li><li>A small linked list whose <code>next</code> is a <code>std::unique_ptr&lt;Node&gt;</code>: push_front, print, reverse.</li><li>Put two of this week's files in one CMake project with <code>add_executable</code>, then build with <code>cmake -S . -B build &amp;&amp; cmake --build build</code>.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can draw where a local, a <code>new</code> object and a <code>unique_ptr</code> live.</li><li>You can fix a leak that ASan reports.</li><li>You can set up a two-file CMake project from nothing. Day 5 grows this project.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Practice.</strong></span><ul class=\"bl\"><li>Set up a <code>cpp-refresh</code> CMake repo with GoogleTest and ASan/UBSan and TSan presets.</li><li>Write an owning <code>Buffer&lt;T&gt;</code> with all five special members and a heap-free <code>StaticVector&lt;T, N&gt;</code>. (<a href=\"https://google.github.io/googletest/primer.html\" target=\"_blank\" rel=\"noopener\">GoogleTest primer</a>)</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can say when each special member is generated or deleted.</li><li>Both classes pass tests clean under ASan.</li></ul>"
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
    "<a href=\"https://bajamircea.github.io/coding/cpp/2016/04/07/move-forward.html\" target=\"_blank\" rel=\"noopener\">std::move vs std::forward</a>",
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
   "build": "<span class=\"lead\"><strong>Practice.</strong></span><ul class=\"bl\"><li>Write your own <code>UniquePtr&lt;T&gt;</code> and a <code>SharedPtr&lt;T&gt;</code> with an atomic refcount control block (<a href=\"https://akcube.github.io/blog/smart-pointers\" target=\"_blank\" rel=\"noopener\">smart pointer walkthrough</a> · <a href=\"https://devblogs.microsoft.com/oldnewthing/20230814-00/?p=108597\" target=\"_blank\" rel=\"noopener\">shared_ptr layout</a>).</li><li>Then a template <code>HashMap&lt;K, V&gt;</code> with open addressing, tombstones and rehash (<a href=\"https://craftinginterpreters.com/hash-tables.html\" target=\"_blank\" rel=\"noopener\">hash tables</a>).</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can explain moved-from state and why moves should be noexcept.</li><li>Your hash map handles collisions, erase and rehash.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Waypoint: Map.</strong></span><ul class=\"bl\"><li>Create the <code>waypoint</code> repo (CMake, GoogleTest, sanitizer presets, GitHub Actions running tests).</li><li>Add <code>map::OccupancyGrid</code> (row-major <code>std::vector&lt;uint8_t&gt;</code>, world-to-cell, <code>span</code> row access) and a lidar ray-cast that marks free and occupied cells (<a href=\"https://en.wikipedia.org/wiki/Bresenham%27s_line_algorithm\" target=\"_blank\" rel=\"noopener\">Bresenham</a> · <a href=\"https://www.eecs.yorku.ca/~amana/research/grid.pdf\" target=\"_blank\" rel=\"noopener\">fast voxel traversal</a>).</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can state iterator invalidation for vector, deque, map and unordered_map.</li><li>Grid and ray-cast are tested on a toy map.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Waypoint: Control.</strong></span><ul class=\"bl\"><li><code>control::Pid&lt;T&gt;</code> constrained by <code>std::floating_point</code>, with clamping, anti-windup, derivative on measurement and a D-term low-pass; test on a first-order plant (<a href=\"http://brettbeauregard.com/blog/2011/04/improving-the-beginners-pid-introduction/\" target=\"_blank\" rel=\"noopener\">Improving the beginner's PID</a>, follow the series).</li><li>Practice extra: a compile-time <code>constexpr</code> sine table.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can explain SFINAE vs concepts in two sentences.</li><li>PID is tested for windup and saturation.</li></ul>"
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
    "<a href=\"https://en.cppreference.com/cpp/thread/hardware_destructive_interference_size\" target=\"_blank\" rel=\"noopener\">Interference size</a>"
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
   "build": "<span class=\"lead\"><strong>Waypoint: Middleware.</strong></span><ul class=\"bl\"><li><code>bus::SpscRing&lt;T, N&gt;</code> lock-free ring buffer for IMU samples, benchmarked against a mutex queue (<a href=\"https://rigtorp.se/ringbuffer/\" target=\"_blank\" rel=\"noopener\">ring buffer</a>), and <code>bus::Bus</code>, a typed pub/sub with a bounded queue per subscriber and clean shutdown (<a href=\"https://justsoftwaresolutions.co.uk/threading/implementing-a-thread-safe-queue-using-condition-variables.html\" target=\"_blank\" rel=\"noopener\">thread-safe queue</a>).</li><li>Every later module talks through it.</li><li>TSan clean.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can explain why acquire/release is enough for SPSC.</li><li>Benchmark numbers are written down.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Waypoint: Runtime and telemetry.</strong></span><ul class=\"bl\"><li><code>rt::RateLoop</code> runs a task at a fixed rate with <code>sleep_until</code> on <code>steady_clock</code> and logs jitter (min, max, p99) (<a href=\"https://en.cppreference.com/cpp/thread/sleep_until\" target=\"_blank\" rel=\"noopener\">sleep_until</a>); message pool on a <code>pmr</code> buffer so the loop never allocates.</li><li><code>telemetry::</code> packs and unpacks state messages with explicit endianness, used later for logging and replay.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>Jitter is measured and explained.</li><li>A written comparison identifies when an RTOS or bare-metal loop is appropriate and what assumptions each choice makes.</li><li>The rationale and trade-offs for avoiding dynamic allocation are recorded.</li></ul>",
   "slots": {
    "done": [
     "eng-v1-0"
    ]
   }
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
   "build": "<span class=\"lead\"><strong>Practice.</strong></span><ul class=\"bl\"><li>Code review lab: take 10 buggy snippets from your Week 1 code. Record each defect, evidence and correction, checked against <a href=\"https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines\" target=\"_blank\" rel=\"noopener\">C++ Core Guidelines</a> sections R, C, CP and ES.</li><li>Run the same review over the Waypoint code so far.</li><li>Then write a small type-erased <code>Callback</code> with small-buffer storage (<a href=\"https://www.modernescpp.com/index.php/type-erasure/\" target=\"_blank\" rel=\"noopener\">type erasure</a>).</li></ul>",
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
    "Concept review: explain each answer before revealing it"
   ],
   "done": "<ul class=\"bl\"><li>Concept review completed; incorrect answers annotated.</li><li>Week 1 gaps written down.</li></ul>",
   "slots": {
    "problems": [
     0,
     1,
     2,
     "eng-v1-0"
    ],
    "done": [
     "eng-v1-0"
    ],
    "build": [
     "eng-v1-0"
    ]
   }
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
   "build": "<span class=\"lead\"><strong>Waypoint: Geometry.</strong></span><ul class=\"bl\"><li><code>geom::Transform</code> on Eigen (compose, inverse, apply to points) and <code>geom::integrate_gyro</code> for quaternion attitude with renormalization, tested against known rotations (<a href=\"https://docs.huihoo.com/eigen/3/group__TutorialGeometry.html\" target=\"_blank\" rel=\"noopener\">Eigen geometry tutorial</a> · <a href=\"https://libeigen.gitlab.io/eigen/docs-3.4/group__Geometry__Module.html\" target=\"_blank\" rel=\"noopener\">Eigen geometry module</a>).</li><li>Be ready to explain quaternions in an EKF.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>You can explain why an error-state or multiplicative EKF handles the quaternion unit-norm constraint.</li></ul>"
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
   "build": "<span class=\"lead\"><strong>Waypoint: Estimation.</strong></span><ul class=\"bl\"><li><code>est::KalmanFilter&lt;NX, NZ&gt;</code> with fixed-size Eigen matrices and no heap, tested on a constant-velocity tracker; then <code>est::Ekf2d</code> fusing IMU from the bus with GPS, and range-bearing landmarks for when GPS drops (<a href=\"https://bstaber.github.io/cppxplorers/kf_linear.html\" target=\"_blank\" rel=\"noopener\">templated KF in C++</a>).</li><li>Write a learning note comparing the assumptions and computational trade-offs of EKF and UKF; record unresolved questions and limitations.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>The filter is allocation-free and tested.</li><li>You can write predict and update from memory.</li></ul>",
   "slots": {
    "build": [
     "eng-v1-0"
    ]
   }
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
   "build": "<span class=\"lead\"><strong>Waypoint: Planning.</strong></span><ul class=\"bl\"><li><code>plan::AStar</code> on the Day 7 grid with <code>std::priority_queue</code>, 8-connected moves and an octile heuristic (<a href=\"https://www.redblobgames.com/pathfinding/a-star/implementation.html\" target=\"_blank\" rel=\"noopener\">A* in C++</a>); then <code>plan::Rrt</code> with obstacle checks.</li><li>Profile both on the same map and publish the path on the bus.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>A* and RRT are tested on one map.</li><li>You can state the time and memory cost of each.</li></ul>"
  },
  {
   "n": 11,
   "num": 15,
   "theme": "Kinematics and control: simulation lab",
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
   "build": "<span class=\"lead\"><strong>Waypoint: Sim and guidance</strong>.</span><ul class=\"bl\"><li><code>sim::Vehicle</code> fixed-timestep kinematic model that also generates noisy IMU and GPS on the bus (<a href=\"https://gafferongames.com/post/fix_your_timestep/\" target=\"_blank\" rel=\"noopener\">Fix your timestep</a>); <code>guide::PurePursuit</code> turns the A* path into a heading command for the Day 8 PID.</li></ul><ul class=\"bl\"><li>Use repeatable initial conditions and record expected versus observed results. Test stationary, straight-line, and curved motion in the simulation. Document assumptions and discrepancies in a short test report.</li></ul>",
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
   "done": "<ul class=\"bl\"><li>The simulation produces repeatable results from the same initial conditions.</li><li>Stationary, straight-line and curved-motion cases have recorded expected and observed results.</li><li>Unexpected behavior and remaining limitations are documented.</li></ul>",
   "slots": {
    "build": [
     "eng-v1-0"
    ],
    "done": [
     "eng-v1-0"
    ]
   }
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
    "<a href=\"https://design.ros2.org/articles/node_lifecycle.html\" target=\"_blank\" rel=\"noopener\">ROS 2 managed node lifecycle</a>"
   ],
   "videos": [
    "<strong>Start here:</strong> <a href=\"https://www.youtube.com/watch?v=mjrxf8EFSb8\" target=\"_blank\" rel=\"noopener\">What is ROS (DigiKey)</a>",
    "<a href=\"https://vimeo.com/379127762\" target=\"_blank\" rel=\"noopener\">QoS policies (ROSCon 2019)</a>",
    "<a href=\"https://vimeo.com/379127709\" target=\"_blank\" rel=\"noopener\">Executors (ROSCon 2019)</a>",
    "<a href=\"https://vimeo.com/378916125\" target=\"_blank\" rel=\"noopener\">Composable nodes (ROSCon 2019)</a>",
    "<a href=\"https://www.youtube.com/watch?v=orvng_11ngQ\" target=\"_blank\" rel=\"noopener\">PX4 module flow, sensors to motors (PX4 Summit 2020)</a>",
    "<a href=\"https://vimeo.com/649648070\" target=\"_blank\" rel=\"noopener\">ROS 2 with PX4 (Auterion)</a>",
    "<a href=\"https://vimeo.com/649649793\" target=\"_blank\" rel=\"noopener\">ROS 2 and DDS networks</a>"
   ],
   "vk": [
    100,
    2,
    1,
    0,
    6,
    4,
    3
   ],
   "starthere": true,
   "build": "<span class=\"lead\"><strong>Waypoint: Integration.</strong></span><ul class=\"bl\"><li>Run the full loop on the Day 10 runtime: sim sensors, bus, EKF, A*, pure pursuit, PID, back to sim.</li><li>Inject a GPS dropout and show the EKF and landmarks holding the track.</li><li>Add logging and replay with the Day 10 telemetry format (<a href=\"https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data/Recording-And-Playing-Back-Data.html\" target=\"_blank\" rel=\"noopener\">ros2 bag</a> shows the idea).</li><li>Write <code>docs/design.md</code>: modules, rates, threads, failure handling, tests. Include component lifecycle and interface contracts (inputs, outputs, units and error propagation).</li></ul>",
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
    "Trace a message from producer to consumer in your architecture diagram; identify ownership, queueing and error boundaries."
   ],
   "done": "<ul class=\"bl\"><li>The full loop runs on the runtime with a GPS dropout.</li><li>It replays from a log.</li><li>The design doc includes component boundaries, interface contracts, lifecycle assumptions and evidence from the tests.</li></ul>",
   "slots": {
    "topics": [
     0,
     1,
     2,
     3,
     4,
     "eng-v1-0"
    ],
    "build": [
     "eng-v1-0"
    ],
    "problems": [
     0,
     1,
     "eng-v1-0"
    ],
    "done": [
     "eng-v1-0"
    ]
   }
  },
  {
   "n": 13,
   "num": 17,
   "theme": "Engineering documentation and reproducible release",
   "week": 2,
   "label": "Day 17",
   "short": "Day 17",
   "kind": "project",
   "topics": [
    "<a href=\"https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes\" target=\"_blank\" rel=\"noopener\">Writing a useful README (GitHub Docs)</a>",
    "<a href=\"https://adr.github.io/\" target=\"_blank\" rel=\"noopener\">Architecture decision records</a>",
    "<a href=\"https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases\" target=\"_blank\" rel=\"noopener\">Versioning and release notes</a>",
    "<a href=\"https://cmake.org/cmake/help/latest/manual/ctest.1.html\" target=\"_blank\" rel=\"noopener\">CTest: running and reporting tests</a>"
   ],
   "videos": [
    "<a href=\"https://www.youtube.com/watch?v=eC9-iRN2b04\" target=\"_blank\" rel=\"noopener\">Modern CMake patterns for modular design (CppCon)</a>",
    "<a href=\"https://www.youtube.com/watch?v=NDfTwOvWIao\" target=\"_blank\" rel=\"noopener\">Simple CMake strategies (CppCon)</a>"
   ],
   "vk": [
    100,
    101
   ],
   "starthere": false,
   "build": "<span class=\"lead\"><strong>Waypoint: Document, verify and package.</strong></span><ul class=\"bl\"><li>Write a README explaining the project, prerequisites, clean build and test steps and how to reproduce the recorded simulation run. Create an architecture diagram linking components and interfaces.</li><li>Run the documented commands from a clean checkout; record toolchain versions and test output. Add a small results table or plot with measured error and loop timing, units, configuration and limitations. Distinguish observations from claims.</li><li>Write two architecture decision records: context, alternatives, decision, consequences. Add an engineering journal describing a bug or misconception, the evidence that changed your understanding and the next experiment. Tag the verified revision v0.1 and write release notes including known limitations.</li></ul>",
   "depth": "None",
   "refs": [],
   "problems": [
    "<a href=\"https://leetcode.com/problems/group-anagrams/\" target=\"_blank\" rel=\"noopener\">49 Group Anagrams</a>",
    "<a href=\"https://leetcode.com/problems/product-of-array-except-self/\" target=\"_blank\" rel=\"noopener\">238 Product Except Self</a>",
    "<a href=\"https://leetcode.com/problems/clone-graph/\" target=\"_blank\" rel=\"noopener\">133 Clone Graph</a>",
    "<a href=\"https://leetcode.com/problems/word-search/\" target=\"_blank\" rel=\"noopener\">79 Word Search</a>"
   ],
   "done": "<ul class=\"bl\"><li>Clean-checkout build and tests are reproducible using only the README.</li><li>Architecture diagram and two decision records explain choices and trade-offs.</li><li>Measured results and limitations are recorded; the tagged revision matches the evidence.</li><li>Engineering journal identifies one changed understanding and a concrete next step.</li></ul>",
   "slots": {
    "topics": [
     "eng-v1-0",
     "eng-v1-1",
     "eng-v1-2",
     "eng-v1-3"
    ],
    "build": [
     "eng-v1-0"
    ],
    "done": [
     "eng-v1-0"
    ]
   }
  },
  {
   "n": 14,
   "num": 18,
   "theme": "Technical mastery lab and learning review",
   "week": 2,
   "label": "Day 18",
   "short": "Day 18",
   "kind": "practice",
   "topics": [
    "<a href=\"https://clang.llvm.org/docs/AddressSanitizer.html\" target=\"_blank\" rel=\"noopener\">AddressSanitizer: finding memory errors</a>",
    "<a href=\"https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html\" target=\"_blank\" rel=\"noopener\">UndefinedBehaviorSanitizer</a>",
    "<a href=\"https://cmake.org/cmake/help/latest/manual/ctest.1.html\" target=\"_blank\" rel=\"noopener\">CTest: running and reproducing failures</a>"
   ],
   "videos": [
    "<a href=\"https://www.youtube.com/watch?v=V2_80g0eOMc\" target=\"_blank\" rel=\"noopener\">Sanitize your C++ code (CppCon)</a>",
    "<a href=\"https://www.youtube.com/watch?v=f5jwucvUWZU\" target=\"_blank\" rel=\"noopener\">Back to basics: code analysis (CppCon)</a>"
   ],
   "vk": [
    100,
    101
   ],
   "starthere": false,
   "build": "<span class=\"lead\"><strong>Mastery lab.</strong></span><ul class=\"bl\"><li>Choose a small standalone C++ container or graph utility from the earlier exercises. Reimplement its core routine and write tests for empty input, boundary cases and invalid input where relevant.</li><li>Reproduce a memory or lifetime bug in a small isolated C++ example. Use compiler warnings and sanitizers to diagnose it, explain the root cause, fix it and add a regression test.</li><li>Review the Waypoint design document against the actual implementation. Record one discrepancy, one limitation and one justified improvement without claiming results you have not measured.</li><li>Identify three learning gaps; revisit the relevant chapters and explain each concept in your own words with a small worked example. Leave a prioritized learning plan.</li></ul>",
   "depth": "Re-read the chapters behind your weakest areas",
   "refs": [],
   "problems": [
    "Implement a hash map or graph traversal from scratch; explain its invariants and complexity.",
    "Write a unit test that fails before a bug fix and passes afterward.",
    "Compare two earlier solutions for clarity, resource usage and edge cases; record the trade-off."
   ],
   "done": "<ul class=\"bl\"><li>Standalone exercise and edge-case tests run successfully.</li><li>Bug report includes reproduction, diagnostic evidence, root cause, fix and regression test.</li><li>Design review records discrepancies and limitations.</li><li>Three learning gaps have worked examples and a concrete revision plan.</li></ul>",
   "slots": {
    "topics": [
     "eng-v1-0",
     "eng-v1-1",
     "eng-v1-2"
    ],
    "build": [
     "eng-v1-0"
    ],
    "problems": [
     "eng-v1-0",
     "eng-v1-1",
     "eng-v1-2"
    ],
    "done": [
     "eng-v1-0"
    ]
   }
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
  "intro": "Waypoint is a small GPS-denied navigation stack for a simulated vehicle, written in C++20. Nine builds become its modules, and Day 17 packages it with reproducible build instructions, test evidence and release notes. Days 5, 6, 11 and 18 are pure practice.",
  "visual": "<svg class=\"wp-fig\" viewBox=\"0 0 980 460\" role=\"img\" aria-labelledby=\"wp-t wp-d\" xmlns=\"http://www.w3.org/2000/svg\"><title id=\"wp-t\">Waypoint demo run, illustration</title><desc id=\"wp-d\">A top-down map with obstacles, the A* path, the vehicle track and the filter estimate through a GPS dropout, next to a plot of position error over time and a histogram of control-loop jitter.</desc><rect class=\"wp-bg\" x=\"0.5\" y=\"0.5\" width=\"979\" height=\"459\" rx=\"16\"/><text class=\"wp-h\" x=\"24\" y=\"34\">Map: plan, track and estimate</text><rect class=\"wp-free\" x=\"24\" y=\"56\" width=\"520\" height=\"340\" rx=\"4\"/><line class=\"wp-gl\" x1=\"24\" y1=\"56\" x2=\"24\" y2=\"396\"/><line class=\"wp-gl\" x1=\"44\" y1=\"56\" x2=\"44\" y2=\"396\"/><line class=\"wp-gl\" x1=\"64\" y1=\"56\" x2=\"64\" y2=\"396\"/><line class=\"wp-gl\" x1=\"84\" y1=\"56\" x2=\"84\" y2=\"396\"/><line class=\"wp-gl\" x1=\"104\" y1=\"56\" x2=\"104\" y2=\"396\"/><line class=\"wp-gl\" x1=\"124\" y1=\"56\" x2=\"124\" y2=\"396\"/><line class=\"wp-gl\" x1=\"144\" y1=\"56\" x2=\"144\" y2=\"396\"/><line class=\"wp-gl\" x1=\"164\" y1=\"56\" x2=\"164\" y2=\"396\"/><line class=\"wp-gl\" x1=\"184\" y1=\"56\" x2=\"184\" y2=\"396\"/><line class=\"wp-gl\" x1=\"204\" y1=\"56\" x2=\"204\" y2=\"396\"/><line class=\"wp-gl\" x1=\"224\" y1=\"56\" x2=\"224\" y2=\"396\"/><line class=\"wp-gl\" x1=\"244\" y1=\"56\" x2=\"244\" y2=\"396\"/><line class=\"wp-gl\" x1=\"264\" y1=\"56\" x2=\"264\" y2=\"396\"/><line class=\"wp-gl\" x1=\"284\" y1=\"56\" x2=\"284\" y2=\"396\"/><line class=\"wp-gl\" x1=\"304\" y1=\"56\" x2=\"304\" y2=\"396\"/><line class=\"wp-gl\" x1=\"324\" y1=\"56\" x2=\"324\" y2=\"396\"/><line class=\"wp-gl\" x1=\"344\" y1=\"56\" x2=\"344\" y2=\"396\"/><line class=\"wp-gl\" x1=\"364\" y1=\"56\" x2=\"364\" y2=\"396\"/><line class=\"wp-gl\" x1=\"384\" y1=\"56\" x2=\"384\" y2=\"396\"/><line class=\"wp-gl\" x1=\"404\" y1=\"56\" x2=\"404\" y2=\"396\"/><line class=\"wp-gl\" x1=\"424\" y1=\"56\" x2=\"424\" y2=\"396\"/><line class=\"wp-gl\" x1=\"444\" y1=\"56\" x2=\"444\" y2=\"396\"/><line class=\"wp-gl\" x1=\"464\" y1=\"56\" x2=\"464\" y2=\"396\"/><line class=\"wp-gl\" x1=\"484\" y1=\"56\" x2=\"484\" y2=\"396\"/><line class=\"wp-gl\" x1=\"504\" y1=\"56\" x2=\"504\" y2=\"396\"/><line class=\"wp-gl\" x1=\"524\" y1=\"56\" x2=\"524\" y2=\"396\"/><line class=\"wp-gl\" x1=\"544\" y1=\"56\" x2=\"544\" y2=\"396\"/><line class=\"wp-gl\" x1=\"24\" y1=\"56\" x2=\"544\" y2=\"56\"/><line class=\"wp-gl\" x1=\"24\" y1=\"76\" x2=\"544\" y2=\"76\"/><line class=\"wp-gl\" x1=\"24\" y1=\"96\" x2=\"544\" y2=\"96\"/><line class=\"wp-gl\" x1=\"24\" y1=\"116\" x2=\"544\" y2=\"116\"/><line class=\"wp-gl\" x1=\"24\" y1=\"136\" x2=\"544\" y2=\"136\"/><line class=\"wp-gl\" x1=\"24\" y1=\"156\" x2=\"544\" y2=\"156\"/><line class=\"wp-gl\" x1=\"24\" y1=\"176\" x2=\"544\" y2=\"176\"/><line class=\"wp-gl\" x1=\"24\" y1=\"196\" x2=\"544\" y2=\"196\"/><line class=\"wp-gl\" x1=\"24\" y1=\"216\" x2=\"544\" y2=\"216\"/><line class=\"wp-gl\" x1=\"24\" y1=\"236\" x2=\"544\" y2=\"236\"/><line class=\"wp-gl\" x1=\"24\" y1=\"256\" x2=\"544\" y2=\"256\"/><line class=\"wp-gl\" x1=\"24\" y1=\"276\" x2=\"544\" y2=\"276\"/><line class=\"wp-gl\" x1=\"24\" y1=\"296\" x2=\"544\" y2=\"296\"/><line class=\"wp-gl\" x1=\"24\" y1=\"316\" x2=\"544\" y2=\"316\"/><line class=\"wp-gl\" x1=\"24\" y1=\"336\" x2=\"544\" y2=\"336\"/><line class=\"wp-gl\" x1=\"24\" y1=\"356\" x2=\"544\" y2=\"356\"/><line class=\"wp-gl\" x1=\"24\" y1=\"376\" x2=\"544\" y2=\"376\"/><line class=\"wp-gl\" x1=\"24\" y1=\"396\" x2=\"544\" y2=\"396\"/><rect class=\"wp-drop\" x=\"234.0\" y=\"56\" width=\"140.0\" height=\"340\"/><text class=\"wp-droplab\" x=\"304.0\" y=\"388\" text-anchor=\"middle\">GPS dropout</text><rect class=\"wp-occ\" x=\"184\" y=\"136\" width=\"40\" height=\"200\" rx=\"2\"/><rect class=\"wp-occ\" x=\"304\" y=\"56\" width=\"40\" height=\"180\" rx=\"2\"/><rect class=\"wp-occ\" x=\"304\" y=\"296\" width=\"40\" height=\"100\" rx=\"2\"/><rect class=\"wp-occ\" x=\"404\" y=\"176\" width=\"100\" height=\"40\" rx=\"2\"/><rect class=\"wp-occ\" x=\"84\" y=\"96\" width=\"60\" height=\"40\" rx=\"2\"/><rect class=\"wp-occ\" x=\"244\" y=\"336\" width=\"40\" height=\"40\" rx=\"2\"/><rect class=\"wp-occ\" x=\"424\" y=\"276\" width=\"40\" height=\"40\" rx=\"2\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"284.5\" y2=\"191.6\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"304.3\" y2=\"197.7\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"329.2\" y2=\"189.9\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"337.8\" y2=\"215.8\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"361.9\" y2=\"221.7\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"367.5\" y2=\"243.4\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"362.9\" y2=\"264.8\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"375.3\" y2=\"285.8\"/><line class=\"wp-ray\" x1=\"291.4\" y1=\"271.0\" x2=\"355.9\" y2=\"301.1\"/><polyline class=\"wp-plan\" points=\"54.0,366.0 174.0,366.0 214.0,366.0 234.0,326.0 274.0,286.0 294.0,266.0 354.0,266.0 394.0,226.0 494.0,226.0 514.0,206.0 514.0,106.0\"/><polyline class=\"wp-true\" points=\"54.0,366.0 59.2,366.0 64.4,366.0 69.5,366.0 74.7,366.0 79.9,366.0 85.1,366.0 90.3,366.0 95.5,366.0 100.6,366.0 105.8,366.0 111.0,366.0 116.2,366.0 121.4,366.0 126.6,366.0 131.7,366.0 136.9,366.0 142.1,366.0 147.3,366.0 152.5,366.0 157.7,366.0 162.8,366.0 168.0,366.0 173.2,366.0 178.4,366.0 183.6,366.0 188.8,366.0 193.9,366.0 199.1,365.7 204.2,364.5 208.9,362.6 213.3,359.8 217.1,356.3 220.3,352.2 223.1,347.8 225.4,343.2 228.0,338.7 230.7,334.3 233.6,330.0 236.6,325.8 239.8,321.7 243.1,317.7 246.5,313.8 250.1,310.0 253.7,306.3 257.4,302.6 261.0,299.0 264.7,295.3 268.3,291.7 272.0,288.0 275.7,284.3 279.3,280.7 283.0,277.0 286.9,273.6 291.4,271.0 296.2,269.2 301.3,267.9 306.4,267.1 311.5,266.5 316.7,266.2 321.9,266.0 327.1,266.0 332.2,265.6 337.4,264.9 342.4,263.9 347.4,262.5 352.3,260.7 357.0,258.5 361.5,256.0 365.8,253.1 369.8,249.9 373.6,246.4 377.4,242.8 381.6,239.7 386.1,237.1 390.7,234.8 395.5,232.9 400.4,231.3 405.4,229.9 410.5,228.9 415.6,227.9 420.7,227.3 425.9,226.7 431.1,226.4 436.2,226.1 441.4,226.0 446.6,226.0 451.8,226.0 457.0,225.8 462.1,225.6 467.3,225.3 472.5,225.0 477.6,224.4 482.8,223.7 487.9,222.8 492.9,221.6 497.8,219.9 502.4,217.5 505.9,213.7 508.2,209.1 509.8,204.2 511.0,199.1 511.8,194.0 512.5,188.9 513.0,183.7 513.4,178.6 513.7,173.4 513.8,168.2 514.0,163.0 514.0,157.8 514.0,152.6 514.0,147.5 514.0,142.3 514.0,137.1 514.0,131.9 514.0,126.7 514.0,121.5 514.0,116.4 514.0,111.2 514.0,106.0\"/><polyline class=\"wp-est\" points=\"53.8,366.1 55.3,366.2 58.2,366.3 60.9,366.2 63.3,365.9 65.8,366.0 68.4,366.6 71.1,366.6 74.0,366.0 76.3,366.1 77.8,366.7 80.5,366.8 84.3,366.5 87.2,366.3 89.2,366.3 91.6,366.3 94.4,366.3 97.1,366.2 99.6,365.8 101.9,365.6 104.0,365.6 106.4,365.8 109.1,366.3 112.0,366.4 114.9,366.2 117.7,366.3 120.3,366.7 122.7,366.7 125.0,366.4 127.4,366.1 129.9,365.8 132.5,366.0 135.2,366.7 137.9,366.7 140.6,365.9 143.1,365.6 145.5,365.6 148.3,365.6 151.5,365.4 154.2,365.9 156.2,367.1 158.8,367.3 161.8,366.7 164.5,366.2 166.9,365.8 169.3,365.7 171.8,365.9 174.3,365.8 176.7,365.3 179.0,365.2 181.3,365.4 184.0,365.8 186.9,366.5 189.6,366.5 192.1,365.9 194.5,365.7 196.8,365.9 199.7,365.5 203.1,364.7 205.8,363.8 207.8,362.9 209.9,361.5 212.0,359.8 214.3,358.3 216.9,356.9 218.7,355.4 219.7,353.7 220.9,351.5 222.3,349.0 223.5,346.6 224.6,344.4 225.8,342.2 227.3,339.9 228.8,337.6 230.1,335.2 231.4,333.1 232.9,331.4 234.6,329.2 236.7,326.4 238.3,324.1 239.3,322.2 241.4,319.9 244.5,316.9 246.7,314.5 248.1,312.8 249.3,311.3 250.2,310.1 252.8,307.6 257.0,303.9 259.4,302.0 260.1,302.0 261.3,301.3 263.0,299.6 264.0,297.5 264.2,295.0 266.1,292.7 269.7,290.8 271.8,289.1 272.6,287.7 272.9,285.0 272.6,280.9 274.8,277.8 279.5,275.5 282.2,273.5 282.9,271.7 287.2,271.4 294.9,272.6 298.5,270.0 297.9,263.3 298.8,260.5 301.2,261.5 302.9,263.0 304.1,264.8 306.1,265.0 308.9,263.5 312.5,263.1 316.8,263.9 320.1,264.8 322.4,265.6 324.4,265.2 326.1,263.6 328.4,263.1 331.5,263.9 333.9,264.0 335.7,263.3 339.0,261.7 343.8,259.0 347.0,259.0 348.5,261.8 349.4,263.0 349.9,262.6 353.3,262.6 359.7,262.8 363.8,261.0 365.6,257.0 366.0,254.5 365.1,253.4 366.9,252.7 371.5,252.3 373.8,252.6 374.0,253.7 375.3,251.7 377.8,246.4 378.8,243.5 378.3,242.9 379.1,242.0 381.1,240.9 383.2,239.6 385.6,238.0 388.1,236.6 390.6,235.3 392.7,234.1 394.5,233.0 396.6,232.2 399.0,231.8 401.5,231.0 404.2,229.8 406.8,228.9 409.3,228.5 411.9,228.5 414.5,228.8 417.3,228.5 420.4,227.6 423.0,226.8 425.2,226.0 427.4,225.7 429.8,225.9 432.2,226.0 434.5,226.0 437.1,226.0 440.1,226.0 442.8,226.1 445.3,226.3 447.7,226.0 450.1,225.0 452.3,225.0 454.5,225.8 457.6,226.1 461.6,225.7 464.5,225.6 466.2,225.6 468.4,225.6 471.2,225.4 473.9,225.3 476.5,225.2 479.3,224.7 482.2,223.6 484.5,223.0 486.2,223.0 488.5,222.6 491.5,221.7 494.0,220.7 496.1,219.4 498.5,218.2 501.2,217.1 503.3,215.8 504.8,214.4 506.2,212.5 507.6,209.9 508.8,207.1 509.8,204.1 510.3,201.9 510.4,200.3 511.1,198.0 512.2,195.2 512.7,192.6 512.7,190.3 512.9,188.1 513.5,185.9 513.7,183.1 513.6,179.9 513.7,176.6 514.2,173.5 514.2,170.8 513.8,168.8 513.6,166.5 513.6,164.1 514.2,161.7 515.1,159.2 515.1,156.5 514.1,153.5 513.8,150.8 514.3,148.4 514.6,145.8 514.7,142.9 514.6,140.5 514.3,138.5 514.1,136.2 513.9,133.6 513.8,130.9 513.7,128.0 513.6,125.3 513.7,122.9 513.9,120.3 514.3,117.5 514.2,114.9 513.5,112.6 513.6,110.0 514.2,107.1 514.5,105.6\"/><ellipse class=\"wp-cov\" cx=\"86.2\" cy=\"366.3\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 86.2 366.3)\"/><ellipse class=\"wp-cov\" cx=\"146.6\" cy=\"365.7\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 146.6 365.7)\"/><ellipse class=\"wp-cov\" cx=\"208.8\" cy=\"362.4\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 208.8 362.4)\"/><ellipse class=\"wp-cov\" cx=\"248.8\" cy=\"311.9\" rx=\"8.3\" ry=\"5.7\" transform=\"rotate(-25 248.8 311.9)\"/><ellipse class=\"wp-cov\" cx=\"297.6\" cy=\"260.0\" rx=\"16.6\" ry=\"10.9\" transform=\"rotate(-25 297.6 260.0)\"/><ellipse class=\"wp-cov\" cx=\"362.9\" cy=\"263.0\" rx=\"17.1\" ry=\"11.2\" transform=\"rotate(-25 362.9 263.0)\"/><ellipse class=\"wp-cov\" cx=\"405.5\" cy=\"229.1\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 405.5 229.1)\"/><ellipse class=\"wp-cov\" cx=\"467.0\" cy=\"225.6\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 467.0 225.6)\"/><ellipse class=\"wp-cov\" cx=\"512.7\" cy=\"193.7\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 512.7 193.7)\"/><ellipse class=\"wp-cov\" cx=\"513.9\" cy=\"132.3\" rx=\"5.9\" ry=\"4.2\" transform=\"rotate(-25 513.9 132.3)\"/><circle class=\"wp-gps\" cx=\"59.1\" cy=\"363.1\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"79.1\" cy=\"364.8\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"121.5\" cy=\"366.6\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"147.5\" cy=\"366.4\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"179.3\" cy=\"363.1\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"201.0\" cy=\"363.9\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"223.8\" cy=\"337.1\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"371.1\" cy=\"242.1\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"405.9\" cy=\"227.6\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"432.7\" cy=\"224.7\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"465.9\" cy=\"233.8\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"491.4\" cy=\"219.6\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"512.5\" cy=\"183.0\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"507.5\" cy=\"165.4\" r=\"2.4\"/><circle class=\"wp-gps\" cx=\"508.0\" cy=\"131.7\" r=\"2.4\"/><path class=\"wp-lm\" d=\"M254.0 240.0 l6 10 h-12 z\"/><path class=\"wp-lm\" d=\"M294.0 320.0 l6 10 h-12 z\"/><path class=\"wp-lm\" d=\"M374.0 300.0 l6 10 h-12 z\"/><path class=\"wp-lm\" d=\"M354.0 180.0 l6 10 h-12 z\"/><circle class=\"wp-start\" cx=\"54.0\" cy=\"366.0\" r=\"7\"/><text class=\"wp-pin\" x=\"54.0\" y=\"370.0\" text-anchor=\"middle\">S</text><circle class=\"wp-goal\" cx=\"514.0\" cy=\"106.0\" r=\"7\"/><text class=\"wp-pin\" x=\"514.0\" y=\"110.0\" text-anchor=\"middle\">G</text><g transform=\"translate(291.4 271.0) rotate(-26.4)\"><path class=\"wp-veh\" d=\"M10 0 L-7 -6 L-4 0 L-7 6 Z\"/></g><line class=\"wp-plan\" x1=\"24\" y1=\"418\" x2=\"42\" y2=\"418\"/><text class=\"wp-lab\" x=\"48\" y=\"422\">A* plan</text><line class=\"wp-true\" x1=\"119\" y1=\"418\" x2=\"137\" y2=\"418\"/><text class=\"wp-lab\" x=\"143\" y=\"422\">True track</text><line class=\"wp-est\" x1=\"235\" y1=\"418\" x2=\"253\" y2=\"418\"/><text class=\"wp-lab\" x=\"259\" y=\"422\">EKF estimate</text><circle class=\"wp-gps\" cx=\"373\" cy=\"418\" r=\"3\"/><text class=\"wp-lab\" x=\"389\" y=\"422\">GPS fix</text><path class=\"wp-lm\" d=\"M468 412 l6 10 h-12 z\"/><text class=\"wp-lab\" x=\"484\" y=\"422\">Landmark</text><text class=\"wp-h\" x=\"600\" y=\"34\">Position error over the run</text><rect class=\"wp-panel\" x=\"600\" y=\"56\" width=\"352\" height=\"170\" rx=\"6\"/><text class=\"wp-ax\" x=\"606\" y=\"70\">metres</text><rect class=\"wp-drop\" x=\"731.7\" y=\"56\" width=\"88.5\" height=\"170\"/><text class=\"wp-droplab\" x=\"776.0\" y=\"72\" text-anchor=\"middle\">GPS dropout</text><line class=\"wp-gl\" x1=\"610\" y1=\"181.2\" x2=\"942\" y2=\"181.2\"/><text class=\"wp-ax\" x=\"940\" y=\"178.2\" text-anchor=\"end\">0.5</text><line class=\"wp-gl\" x1=\"610\" y1=\"154.4\" x2=\"942\" y2=\"154.4\"/><text class=\"wp-ax\" x=\"940\" y=\"151.4\" text-anchor=\"end\">1.0</text><line class=\"wp-gl\" x1=\"610\" y1=\"127.6\" x2=\"942\" y2=\"127.6\"/><text class=\"wp-ax\" x=\"940\" y=\"124.6\" text-anchor=\"end\">1.5</text><line class=\"wp-gl\" x1=\"610\" y1=\"100.8\" x2=\"942\" y2=\"100.8\"/><text class=\"wp-ax\" x=\"940\" y=\"97.8\" text-anchor=\"end\">2.0</text><polyline class=\"wp-dr\" points=\"610.0,197.3 612.8,195.6 615.5,195.4 618.3,197.7 621.1,194.5 623.8,196.9 626.6,193.8 629.4,193.9 632.1,198.1 634.9,194.9 637.7,193.5 640.4,196.6 643.2,197.5 646.0,197.3 648.7,197.4 651.5,198.0 654.3,198.3 657.0,197.3 659.8,196.1 662.6,194.2 665.3,197.1 668.1,197.4 670.9,197.5 673.6,194.5 676.4,194.9 679.2,194.0 681.9,196.5 684.7,198.0 687.5,195.8 690.2,197.6 693.0,190.3 695.8,197.7 698.5,197.6 701.3,197.0 704.1,195.4 706.8,197.0 709.6,197.4 712.4,196.9 715.1,196.6 717.9,194.5 720.7,195.0 723.4,197.9 726.2,197.9 729.0,198.2 731.7,196.5 734.5,196.1 737.3,190.4 740.0,191.7 742.8,190.4 745.6,187.4 748.3,183.0 751.1,177.8 753.9,178.8 756.6,172.6 759.4,172.0 762.2,165.1 764.9,164.5 767.7,158.3 770.5,157.7 773.2,153.7 776.0,148.5 778.8,144.7 781.5,140.6 784.3,136.2 787.1,134.3 789.8,129.7 792.6,125.2 795.4,120.1 798.1,116.4 800.9,111.7 803.7,106.3 806.4,99.5 809.2,97.6 812.0,88.4 814.7,86.0 817.5,82.3 820.3,79.1 823.0,109.8 825.8,137.6 828.6,152.5 831.3,167.0 834.1,174.0 836.9,178.7 839.6,185.1 842.4,188.1 845.2,192.0 847.9,193.4 850.7,194.6 853.5,195.4 856.2,196.7 859.0,195.2 861.8,197.0 864.5,196.8 867.3,195.0 870.1,193.5 872.8,197.1 875.6,196.3 878.4,198.1 881.1,196.0 883.9,196.8 886.7,197.9 889.4,196.3 892.2,197.6 895.0,191.4 897.7,196.6 900.5,196.4 903.3,197.8 906.0,196.1 908.8,197.9 911.6,198.3 914.3,198.3 917.1,196.1 919.9,196.3 922.6,196.6 925.4,198.3 928.2,198.1 930.9,198.3 933.7,198.2 936.5,197.2 939.2,197.7 942.0,197.9\"/><polyline class=\"wp-estline\" points=\"610.0,197.3 612.8,195.6 615.5,195.4 618.3,197.7 621.1,194.5 623.8,196.9 626.6,193.8 629.4,193.9 632.1,198.1 634.9,194.9 637.7,193.5 640.4,196.6 643.2,197.5 646.0,197.3 648.7,197.4 651.5,198.0 654.3,198.3 657.0,197.3 659.8,196.1 662.6,194.2 665.3,197.1 668.1,197.4 670.9,197.5 673.6,194.5 676.4,194.9 679.2,194.0 681.9,196.5 684.7,198.0 687.5,195.8 690.2,197.6 693.0,190.3 695.8,197.7 698.5,197.6 701.3,197.0 704.1,195.4 706.8,197.0 709.6,197.4 712.4,196.9 715.1,196.6 717.9,194.5 720.7,195.0 723.4,197.9 726.2,197.9 729.0,198.2 731.7,193.9 734.5,194.5 737.3,187.7 740.0,188.8 742.8,187.1 745.6,183.5 748.3,180.1 751.1,175.7 753.9,179.3 756.6,175.1 759.4,177.6 762.2,173.5 764.9,177.1 767.7,174.0 770.5,178.0 773.2,178.9 776.0,177.6 778.8,178.6 781.5,181.7 784.3,182.0 787.1,187.1 789.8,189.3 792.6,190.0 795.4,189.8 798.1,193.8 800.9,195.5 803.7,196.1 806.4,193.7 809.2,196.3 812.0,191.4 814.7,192.0 817.5,194.5 820.3,195.1 823.0,182.7 825.8,189.9 828.6,190.0 831.3,193.8 834.1,193.2 836.9,192.5 839.6,195.0 842.4,195.2 845.2,197.0 847.9,197.0 850.7,197.2 853.5,197.3 856.2,198.0 859.0,196.1 861.8,197.7 864.5,197.3 867.3,195.4 870.1,193.8 872.8,197.3 875.6,196.4 878.4,198.2 881.1,196.1 883.9,196.8 886.7,198.0 889.4,196.4 892.2,197.6 895.0,191.4 897.7,196.6 900.5,196.4 903.3,197.8 906.0,196.1 908.8,197.9 911.6,198.3 914.3,198.3 917.1,196.1 919.9,196.3 922.6,196.6 925.4,198.3 928.2,198.1 930.9,198.3 933.7,198.2 936.5,197.2 939.2,197.7 942.0,197.9\"/><text class=\"wp-ax\" x=\"610\" y=\"222\">0 s</text><text class=\"wp-ax\" x=\"942\" y=\"222\" text-anchor=\"end\">60 s</text><line class=\"wp-estline\" x1=\"600\" y1=\"244\" x2=\"618\" y2=\"244\"/><text class=\"wp-lab\" x=\"624\" y=\"248\">EKF with landmarks</text><line class=\"wp-dr\" x1=\"770\" y1=\"244\" x2=\"788\" y2=\"244\"/><text class=\"wp-lab\" x=\"794\" y=\"248\">IMU only</text><text class=\"wp-h\" x=\"600\" y=\"294\">Control loop jitter, 200 Hz</text><rect class=\"wp-panel\" x=\"600\" y=\"316\" width=\"352\" height=\"96\" rx=\"6\"/><text class=\"wp-ax\" x=\"606\" y=\"330\">count</text><rect class=\"wp-bar\" x=\"611.0\" y=\"397.0\" width=\"11.3\" height=\"1.0\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"624.3\" y=\"396.0\" width=\"11.3\" height=\"2.0\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"637.6\" y=\"394.4\" width=\"11.3\" height=\"3.6\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"650.8\" y=\"391.6\" width=\"11.3\" height=\"6.4\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"664.1\" y=\"387.6\" width=\"11.3\" height=\"10.4\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"677.4\" y=\"381.9\" width=\"11.3\" height=\"16.1\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"690.7\" y=\"374.9\" width=\"11.3\" height=\"23.1\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"704.0\" y=\"366.2\" width=\"11.3\" height=\"31.8\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"717.2\" y=\"356.5\" width=\"11.3\" height=\"41.5\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"730.5\" y=\"349.4\" width=\"11.3\" height=\"48.6\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"743.8\" y=\"342.3\" width=\"11.3\" height=\"55.7\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"757.1\" y=\"333.9\" width=\"11.3\" height=\"64.1\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"770.4\" y=\"336.5\" width=\"11.3\" height=\"61.5\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"783.6\" y=\"335.3\" width=\"11.3\" height=\"62.7\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"796.9\" y=\"340.8\" width=\"11.3\" height=\"57.2\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"810.2\" y=\"350.8\" width=\"11.3\" height=\"47.2\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"823.5\" y=\"356.6\" width=\"11.3\" height=\"41.4\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"836.8\" y=\"365.8\" width=\"11.3\" height=\"32.2\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"850.0\" y=\"374.9\" width=\"11.3\" height=\"23.1\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"863.3\" y=\"381.9\" width=\"11.3\" height=\"16.1\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"876.6\" y=\"387.4\" width=\"11.3\" height=\"10.6\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"889.9\" y=\"391.8\" width=\"11.3\" height=\"6.2\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"903.2\" y=\"394.3\" width=\"11.3\" height=\"3.7\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"916.4\" y=\"395.0\" width=\"11.3\" height=\"3.0\" rx=\"1.5\"/><rect class=\"wp-bar\" x=\"929.7\" y=\"395.0\" width=\"11.3\" height=\"3.0\" rx=\"1.5\"/><line class=\"wp-p99\" x1=\"895.5\" y1=\"324\" x2=\"895.5\" y2=\"398\"/><text class=\"wp-ax\" x=\"891.5\" y=\"334\" text-anchor=\"end\">p99 38 µs</text><text class=\"wp-ax\" x=\"610\" y=\"410\">-50 µs</text><text class=\"wp-ax\" x=\"942\" y=\"410\" text-anchor=\"end\">+50 µs</text><text class=\"wp-stat\" x=\"600\" y=\"442\">0 heap allocations in the loop · tests and sanitizers green</text></svg>",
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
    "Reproducible release, measured results and design rationale"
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
    "<a href=\"https://bajamircea.github.io/coding/cpp/2016/04/07/move-forward.html\" target=\"_blank\" rel=\"noopener\">std::move vs std::forward</a>"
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
 "answers": {
  "1": "Nothing moves. <code>std::move</code> is a cast to an rvalue reference (<code>static_cast&lt;T&amp;&amp;&gt;</code>). It lets overload resolution pick the move constructor or move assignment, and that is what transfers the resources.",
  "2": "It isn't declared at all if you declare a copy constructor, copy assignment, move assignment or destructor, so copies get used instead. A defaulted one is defined as deleted when a member or base can't be moved or destroyed.",
  "3": "Deleting a derived object through a base pointer without it is undefined behavior: usually only the base destructor runs and the derived part leaks. A virtual destructor dispatches to the most-derived destructor first.",
  "4": "<code>unique_ptr</code>: one owner, the size of a raw pointer, move-only, no overhead; the default. <code>shared_ptr</code>: shared ownership, two pointers wide plus a control block, and every copy is an atomic increment. Use it only when lifetime is really shared.",
  "5": "Make one side a <code>weak_ptr</code>, usually the back-pointer (child to parent, observer to subject). Call <code>lock()</code> to get a <code>shared_ptr</code> when you need it, and check it isn't empty.",
  "6": "vector: a reallocation invalidates everything; insert or erase without reallocation invalidates from that point on. unordered_map: a rehash invalidates iterators but not references to elements; erase invalidates only the erased element.",
  "7": "When the element's move constructor isn't <code>noexcept</code> and a copy exists. Copying keeps the strong exception guarantee if something throws midway (<code>std::move_if_noexcept</code>). Mark your moves <code>noexcept</code>.",
  "8": "Copying a derived object into a base object by value keeps only the base part, so the derived members and overrides are lost. Pass polymorphic objects by reference or pointer.",
  "9": "Signed integer overflow, out-of-bounds access, dereferencing null or dangling pointers, a data race, use after free or double delete, reading an uninitialized variable, and breaking strict aliasing.",
  "10": "<code>volatile</code> only says every access must really happen (for memory-mapped registers); it gives no atomicity and no ordering between threads. <code>std::atomic</code> gives indivisible operations with memory ordering, so it is the one for sharing data between threads.",
  "11": "Release on a store and acquire on the load that reads it make everything written before the store visible after the load: pairwise ordering. <code>seq_cst</code> also gives one total order of all seq_cst operations across threads, which can cost a full fence.",
  "12": "Two threads write different variables that sit on the same cache line, so the line bounces between cores. Pad or align hot per-thread data to separate lines, for example <code>alignas(64)</code> or <code>std::hardware_destructive_interference_size</code>.",
  "13": "It doesn't; a thread can wake without a notify. Always wait in a loop on a condition, or use <code>cv.wait(lock, pred)</code>, which loops for you.",
  "14": "<code>const</code>: can't change after initialization, which may happen at run time. <code>constexpr</code>: can be evaluated at compile time (a constexpr variable must be). <code>consteval</code>: the function must run at compile time.",
  "15": "Named, readable requirements right in the template signature, clear errors at the call site, and overloading by which constraint is more specific (subsumption), with no <code>enable_if</code> tricks.",
  "16": "Each polymorphic class has a vtable of function pointers and each object holds a pointer to it. A call loads that pointer, reads the slot and calls indirectly, so it usually can't be inlined.",
  "17": "Both can take unbounded time: the allocator may lock or touch new pages, and a lock can block behind a lower-priority thread (priority inversion). Preallocate, and pass data with lock-free queues.",
  "18": "Tie a resource to an object's lifetime: acquire in the constructor, release in the destructor, so cleanup runs on every path, exceptions included. <code>std::lock_guard&lt;std::mutex&gt; g(m);</code> unlocks when <code>g</code> goes out of scope.",
  "19": "It type-erases the lambda: small ones sit in an internal buffer, larger ones go on the heap, and calls go through an indirect pointer. The costs are a possible allocation, no inlining and a copyable callable; use a template parameter in hot code.",
  "20": "A quaternion has four numbers but three degrees of freedom and must stay unit length. The error-state filter estimates a small 3-vector rotation error, which stays near zero and nearly linear with a 3x3 covariance, then folds it into the quaternion and resets."
 },
 "leadList": [
  "Every day is a 6 to 8 hour day.",
  "Days 1 to 4 are warm-up days that rebuild the basics by hand; Days 5 to 18 are the main plan.",
  "Week 1 rebuilds modern C++ (C++17/20); Week 2 applies it to robotics code (estimation, planning, control, ROS 2) and engineering review.",
  "Nine of the builds join into one showcase project, Waypoint; the rest are practice.",
  "Each day's first video is the most visual way in."
 ],
 "leadGroups": [
  {
   "title": "Schedule",
   "items": [
    "Every day is a 6 to 8 hour day.",
    "Days 1 to 4 are warm-up days that rebuild the basics by hand; Days 5 to 18 are the main plan.",
    "Week 1 rebuilds modern C++ (C++17/20); Week 2 applies it to robotics code (estimation, planning, control, ROS 2) and engineering review."
   ],
   "chips": []
  },
  {
   "title": "Showcase project",
   "items": [
    "Nine of the builds join into Waypoint, a small GPS-denied navigation stack for a simulated vehicle in C++20; the rest are practice."
   ],
   "chips": [
    "Occupancy grid and lidar ray casting",
    "PID control",
    "Lock-free ring buffer and pub/sub",
    "Fixed-rate loop and telemetry",
    "Transforms and quaternions",
    "Kalman filter and EKF",
    "A* and RRT planning",
    "Vehicle sim and pure pursuit",
    "Integration, logging and replay"
   ]
  },
  {
   "title": "Resources",
   "items": [
    "<strong>Read:</strong> short tutorials and reference pages for each topic.",
    "<strong>Watch:</strong> video explainers; each day's first video is the most visual way in.",
    "<strong>Depth:</strong> book chapters for more detail; add your own copy on the Books page to open them at the right page.",
    "<strong>Problems:</strong> coding exercises that use the day's ideas."
   ],
   "chips": []
  }
 ],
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
