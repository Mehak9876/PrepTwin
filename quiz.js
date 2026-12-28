(()=>{
// each question: question | right | wrong | wrong | reason
const CH={
"C":`char *s="hi"; s[0]='H'; is|undefined behaviour|valid and gives Hi|always a compile error|String literals must not be modified.
Inside void f(int a[]), sizeof(a) is the size of|a pointer|the whole array|one int|The array decays to a pointer.
#define SQ(x) x*x, then SQ(2+3) is|11|25|10|It expands to 2+3*2+3.
int a[]={1,2,3}; int *p=a; int x=*p++; Then x and *p are|1 and 2|2 and 2|2 and 3|The old pointer is read, then it moves.
volatile tells the compiler the value|may change unexpectedly|is constant|is shared safely by threads|It must be read again each time.
struct {char a; int b; char c;} typical size with a 4-byte int|12|6|9|Padding keeps members aligned.
Returning the address of a local variable gives|a dangling pointer|a safe copy|a heap pointer|The local dies on return.
int (*f)(int); declares|a pointer to a function|a function returning a pointer|an array of ints|The brackets bind * to f.
A static function at file level is|visible only in that file|never inlined|stored on the heap|It has internal linkage.
i = i++ + ++i; is|undefined behaviour|always 2i+2|a compile error|i is modified twice without sequencing.`,
"Java":`Integer a=128, b=128; with default settings a==b is|false|true|a compile error|Only small values are cached by default.
"ja"+"va" == "java" is|true|false|a runtime error|Constants are joined at compile time.
try{return 1;} finally{return 2;} returns|2|1|both|finally overrides the return.
If you override equals you should also override|hashCode|toString only|clone|Equal objects need equal hashes.
volatile guarantees|visibility but not atomicity|atomic increments|a lock|count++ can still race.
Java passes an object reference|by value|by reference|by copying the object|The reference itself is copied.
A very crowded HashMap bucket can turn into a|red-black tree|second HashMap|stack|It speeds up lookups.
Removing from an ArrayList inside for-each may throw|ConcurrentModificationException|StackOverflowError|IOException|Use an Iterator or removeIf.
A child's static method with the parent's signature|hides it|overrides it|overloads it|Static calls use the declared type.
obj.wait() must be called|while synchronized on obj|in a static block|after notify|Otherwise it throws an exception.`,
"Python":`f=[lambda: i for i in range(3)]; f[0]() gives|2|0|an error|i is looked up when called.
a=[[0]]*3; a[0][0]=1; a is|[[1],[1],[1]]|[[1],[0],[0]]|[[1]]|All three are the same list.
t=([1],); t[0].append(2) will|work|raise TypeError|copy the tuple|The list inside is still mutable.
A shallow copy|shares nested objects|copies every level|shares the outer list|Use deepcopy for all levels.
Method resolution order uses|C3 linearisation|alphabetical order|random choice|See the __mro__ attribute.
0.1+0.2==0.3 is|False|True|an error|Binary floats are approximate.
A dictionary key must be|hashable|a string|sortable|A list cannot be a key.
@dec above def f means|f = dec(f)|dec = f(dec)|f runs immediately|The name is rebound.
x=[1]; y=x; x+=[2]; y is|[1,2]|[1]|[2]|+= changes the same list.
To speed up CPU-bound work in standard CPython use|multiprocessing|more threads|longer names|Each process has its own GIL.`,
"JavaScript":`for(var i=0;i<3;i++) setTimeout(()=>console.log(i)) prints|3 3 3|0 1 2|2 2 2|One var is shared by all callbacks.
log 1; setTimeout logs 2; Promise.then logs 3; log 4. Order?|1 4 3 2|1 2 3 4|1 4 2 3|Sync, then microtasks, then timers.
0.1+0.2===0.3 is|false|true|undefined|Floats are approximate.
An arrow function takes this from|the surrounding scope|the object calling it|always window|It has no this of its own.
[] == false is|true|false|an error|Both convert to 0.
Reading a let variable before its declaration|throws ReferenceError|gives undefined|gives null|This is the temporal dead zone.
[10,1,5].sort() gives|[1,10,5]|[1,5,10]|[10,5,1]|It compares as strings by default.
["1","2","3"].map(parseInt) gives|[1,NaN,NaN]|[1,2,3]|[NaN,NaN,NaN]|The index is passed as the radix.
A debounced function runs|after the calls stop|on every call|only once ever|The timer restarts each call.
The prototype chain is used for|property lookup|garbage collection|type checking at compile time|Missing properties are searched upward.`,
"C++":`int x=5; int y=x++ + 1; What are y and x?|6 6|7 6|6 5|x++ gives the old value, then adds one.
sizeof('a') in C++ is|1|4|2|A character literal is a char.
for(unsigned i=3;i>=0;i--) will|loop forever|run 4 times|not compile|An unsigned value is never negative.
Deleting a child through a base pointer with no virtual destructor is|undefined behaviour|always safe|a compile error|Make the base destructor virtual.
const int* p means|the int cannot be changed through p|p cannot move|neither can change|const applies to the pointed value.
A static local variable|keeps its value between calls|resets every call|is shared by all files|It lives until the program ends.
vector push_back is, amortised,|O(1)|O(n)|O(log n)|Resizing is rare.
Correct way to free new int[10]|delete[] p|delete p|free(p)|Match new[] with delete[].
Object slicing happens when|a child is copied into a base object|a pointer is cast to void|an array is resized|The child's extra members are lost.
Signed int overflow is|undefined behaviour|guaranteed to wrap|a runtime exception|The standard defines no result.`,
"Arrays and strings":`Best time for maximum subarray sum?|O(n)|O(n log n)|O(n²)|Kadane's algorithm.
All numbers appear twice except one. Find it with O(1) space using|XOR|a hash set|sorting a copy|Equal values cancel out.
One number from 0..n is missing. O(1) space method?|compare sums|boolean array|hash map|Expected sum minus actual sum.
Longest substring without repeating characters uses|a sliding window|binary search|a heap|Each index moves forward only.
Sort 0s, 1s and 2s in one pass with|Dutch national flag|merge sort|heap sort|Three pointers are enough.
Majority element (over n/2) in O(1) space?|Boyer-Moore voting|hash map count|binary search|Different pairs cancel.
Trapping rain water in O(1) space uses|two pointers|a prefix array|recursion|Move the side with the smaller maximum.
Count subarrays with sum k, negatives allowed|prefix sums with a hash map|sliding window|binary search|The window breaks with negatives.
Rotate an array by k in place using|three reversals|a second array|bubble shifts|O(n) time and O(1) space.
Best time for the median of two sorted arrays|O(log(min(m,n)))|O(m+n)|O(1)|Binary search the partition.`,
"Linked lists":`Extra space to reverse a list iteratively?|O(1)|O(n)|O(log n)|Three pointers suffice.
Find the middle in one pass with|slow and fast pointers|a stack|recursion twice|Fast moves two steps.
After Floyd's pointers meet, find the cycle start by|moving one to head, both one step|reversing the list|doubling the fast speed|They meet at the start.
Remove the nth node from the end in one pass with|two pointers n apart|counting twice|sorting|The lead pointer marks the end.
An O(1) LRU cache uses|hash map and doubly linked list|array and queue|binary search tree|Fast lookup and fast reordering.
Merging two sorted lists takes|O(m+n)|O(mn)|O(log n)|Each node is visited once.
Most suitable sort for a linked list|merge sort|quicksort|heap sort|It needs no random access.
Delete a non-tail node given only that node|copy next value and skip next|walk from head|impossible|The node takes its neighbour's place.
Intersection of two lists in O(1) space|two pointers that switch heads|hash set|nested recursion|Both travel equal distance.
Merge k sorted lists of N total nodes with a heap|O(N log k)|O(Nk)|O(N)|The heap holds k nodes.`,
"Stacks and queues":`getMin in O(1) for a stack needs|a stack of minimums|sorting on each push|a queue|Each level remembers its minimum.
Queue from two stacks: dequeue cost, amortised|O(1)|O(n)|O(log n)|Each item moves once.
Next greater element in O(n) uses a|monotonic stack|heap|deque of sums|Each item is pushed once.
Sliding window maximum in O(n) uses a|deque|stack|hash set|It keeps useful candidates.
Value of postfix 2 3 4 * +|14|20|24|3*4 then add 2.
Push 1,2,3 in order. Which pop order is impossible?|3 1 2|2 1 3|1 3 2|2 sits above 1.
Largest rectangle in a histogram in O(n) uses a|stack|queue|heap|It finds nearest smaller bars.
Median of a number stream uses|two heaps|one stack|a linked list|A max half and a min half.
Circular queue of size n with one slot kept empty holds|n-1|n|n+1|The gap separates full from empty.
Very deep recursion causes|stack overflow|heap corruption always|deadlock|Each call adds a frame.`,
"Trees and graphs":`Height of a balanced BST is|O(log n)|O(n)|O(1)|Both sides stay similar.
Which pair rebuilds a unique binary tree (distinct values)?|inorder and preorder|preorder and postorder|level order and postorder count|Inorder splits left and right.
Max nodes in a binary tree of height h (root is 0)|2^(h+1)-1|2^h|2h+1|Every level is full.
Topological sort exists only for a|directed acyclic graph|connected undirected graph|complete graph|A cycle has no valid order.
Shortest paths with negative edges|Bellman-Ford|Dijkstra|BFS|It relaxes edges repeatedly.
Fast cycle check while adding undirected edges|union-find|heap|trie|Same set means a cycle.
In a BST the lowest common ancestor is the first node|between the two values|with one child|smaller than both|The paths split there.
Shortest path in an unweighted graph|BFS|DFS|Prim|BFS goes level by level.
Kruskal's running time|O(E log E)|O(V)|O(V³)|Sorting edges dominates.
Trie lookup of a word of length L|O(L)|O(n)|O(log n)|One step per letter.`,
"OOP":`C++ compilers usually implement virtual calls with|a vtable|a switch statement|templates|A table of function pointers.
The diamond problem is solved by|virtual inheritance|function overloading|friend classes|Only one shared base remains.
Liskov substitution says|a child must work wherever the parent is expected|classes need one method|fields must be public|Behaviour must not break.
Can a C++ constructor be virtual?|No|Yes|Only if static|The object type is not ready yet.
The Singleton pattern ensures|one instance|one method|no inheritance|Access goes through one point.
Composition models|a has-a relation|an is-a relation|overloading|A car has an engine.
A virtual call inside a base constructor runs|the base version|the child version|neither|The child is not built yet.
Open/closed principle|open to extension, closed to modification|all members public|files closed after use|Add code rather than edit it.
A risk of shallow copying owned memory|double free|slower compile|stack overflow|Two objects share one pointer.
The Factory pattern|creates objects without naming the exact class to the caller|deletes unused objects|limits a class to one object|It separates creation from use.`,
"DBMS and SQL":`Second highest salary?|SELECT MAX(sal) FROM e WHERE sal<(SELECT MAX(sal) FROM e)|SELECT sal FROM e LIMIT 2|SELECT MIN(MAX(sal)) FROM e|It excludes the top value.
COUNT(column) ignores|NULL values|zeros|duplicates|COUNT(*) counts every row.
NULL = NULL evaluates to|unknown|true|false|Use IS NULL.
The I in ACID stands for|Isolation|Integrity|Indexing|Transactions do not disturb each other.
3NF removes|transitive dependencies|all indexes|foreign keys|Non-key columns depend only on keys.
The most common database index structure|B+ tree|linked list|stack|It suits disks and ranges.
Unlike TRUNCATE, DELETE can|use a WHERE clause|drop the table|add columns|It removes chosen rows.
A dirty read is reading|uncommitted data|deleted files|an index|The writer may roll back.
In a LEFT JOIN, unmatched right columns are|NULL|zero|removed with the row|Left rows are all kept.
An index on (a,b) helps least when filtering on|b only|a only|a and b|The leading column is missing.`,
"Operating systems":`Number of necessary conditions for deadlock|4|2|3|Coffman conditions.
A key difference of a mutex from a semaphore|the owner must release it|it counts many permits|it needs no kernel ever|A mutex has ownership.
Thrashing means|constant page swapping|fast caching|disk formatting|Little useful work is done.
Belady's anomaly can occur with|FIFO|LRU|Optimal|More frames can give more faults.
Lowest average waiting time, all jobs arrive together|Shortest job first|First come first served|Round robin|Short jobs finish early.
fork(); fork(); gives how many processes in total?|4|2|3|Each fork doubles them.
A race condition means|the result depends on timing|two CPUs are equal|a process is too fast|Access is not synchronised.
The TLB caches|address translations|disk files|CPU registers|It speeds up paging.
Thread switches in one process are cheaper because|the address space stays the same|no registers are saved|the OS is never involved|Memory mappings are unchanged.
Starvation is commonly fixed by|aging|paging|forking|Waiting raises priority.`};

// Level 1 questions; the 10 in CH are split into levels 2 and 3
const EASY={
"C++":`Which prints output in C++?|cout|cin|printline|cin reads input.
Which type stores true or false?|bool|char|float|It holds one of two values.
Every C++ program starts running at|main()|start()|the first function written|main is the entry point.
A single line comment begins with|//|#|<!--|The compiler ignores it.
10%3 gives|1|3|0|% is the remainder.`,
"Arrays and strings":`Index of the first element?|0|1|-1|Arrays start at 0.
Elements of an array are stored|next to each other|at random places|in a tree|This allows direct access.
Reading a[i] takes|O(1)|O(n)|O(log n)|The address is computed directly.
Joining two strings in C++ uses|+|&|*|std::string supports +.
int a[5]={1,2}; a[4] is|0|2|garbage|Remaining elements are zeroed.`,
"OOP":`An object is|an instance of a class|a header file|a loop|The class is its blueprint.
Members of a C++ class are by default|private|public|protected|In a struct they are public.
A function inside a class is called a|method|macro|module|Also called a member function.
Which keeps data and functions together?|encapsulation|iteration|compilation|They form one unit.
The child of a class is called a|derived class|base class|friend|It inherits from the base.`,
"C":`Which function prints in C?|printf|cout|echo|It is declared in stdio.h.
Format specifier for an int?|%d|%s|%c|%s is for strings.
Which header declares printf?|stdio.h|math.h|string.h|It is the standard input and output header.
Each C statement usually ends with|;|:|.|The semicolon terminates it.
Which reads input?|scanf|printf|strlen|It needs the address of the variable.`,
"Java":`Entry point method of a Java program?|main|start|init|public static void main.
Java source files end with|.java|.class|.jar|.class files hold bytecode.
Which keyword creates an object?|new|make|create|It allocates the object.
Which is a primitive type?|int|String|Scanner|String is a class.
Which prints a line?|System.out.println|printf.line|console.log|println adds a new line.`,
"Python":`Which prints in Python?|print()|echo()|printf only|print is built in.
A comment starts with|#|//|--|The rest of the line is ignored.
Blocks are marked by|indentation|braces|semicolons|Spacing is part of the syntax.
Keyword that defines a function?|def|func|function|def name():
len("code") is|4|3|5|It counts the characters.`,
"JavaScript":`Which declares a constant?|const|var|fixed|const cannot be reassigned.
Which prints to the console?|console.log|print.console|echo|Useful for debugging.
JavaScript in a web page mainly runs in the|browser|database|keyboard|Node can also run it on servers.
Which is an array?|[1,2]|{a:1}|"12"|Square brackets make arrays.
A comment starts with|//|#|<<|Block comments use /* */.`,
"Linked lists":`A linked list is made of|nodes|pages|columns|Nodes are joined by links.
The first node is called the|head|tail|root page|Traversal starts there.
The last node of a simple list points to|null|the head|itself|That marks the end.
Unlike an array, a list can|grow node by node|give O(1) index access|be stored only together|Nodes are allocated separately.
Visiting every node takes|O(n)|O(1)|O(log n)|Each node is seen once.`,
"Stacks and queues":`Which operation adds to a stack?|push|pop|peek|pop removes.
Adding to a queue is called|enqueue|dequeue|pop|dequeue removes.
A line at a ticket counter is like a|queue|stack|tree|First come, first served.
A pile of plates is like a|stack|queue|graph|The top plate is taken first.
Popping an empty stack is called|underflow|overflow|recursion|There is nothing to remove.`,
"Trees and graphs":`The top node of a tree is the|root|leaf|edge|It has no parent.
A node with no children is a|leaf|root|cycle|It ends a branch.
A binary tree node has at most|2 children|1 child|3 children|Left and right.
A graph is made of vertices and|edges|rows|stacks|Edges connect vertices.
In a BST, smaller values go to the|left|right|root|Larger ones go right.`,
"DBMS and SQL":`SQL command that reads data?|SELECT|DELETE|DROP|It returns rows.
A table is made of rows and|columns|nodes|threads|Columns are attributes.
Which removes rows?|DELETE|SELECT|CREATE|Add WHERE to choose rows.
Which sorts results?|ORDER BY|GROUP BY|WHERE|GROUP BY groups rows.
DBMS stands for|Database Management System|Data Backup Main Server|Digital Base Memory Store|It manages databases.`,
"Operating systems":`Which is an operating system?|Linux|Chrome|Python|It manages the hardware.
The core of an OS is the|kernel|browser|compiler|It controls resources.
RAM is|volatile memory|permanent storage|a processor|It is cleared without power.
Who decides which process runs next?|scheduler|printer|editor|It shares CPU time.
A file system organises|files on storage|CPU cores|network cables|It tracks names and locations.`};
const MEDIUM={"C":[0,1,2,6,8],"Java":[0,2,3,5,7],"Python":[2,3,5,6,7],"JavaScript":[2,3,5,8,9],"Linked lists":[0,1,3,5,6],"Stacks and queues":[0,1,4,8,9],"Trees and graphs":[0,2,3,7,9],"DBMS and SQL":[1,2,3,6,8],"Operating systems":[0,4,5,6,9],"C++":[1,4,5,6,7],"Arrays and strings":[0,1,2,3,8],"OOP":[4,5,7,8,9]};
const lines=(name,level)=>{const all=CH[name].split("\n");if(level===null)return all;
  if(level===0)return EASY[name].split("\n");
  return all.filter((x,i)=>MEDIUM[name].includes(i)===(level===1))};

const s=$("quiz");
function chapters(){
  s.textContent="";el("h2","Chapter-wise quiz",s);
  for(const name in CH){
    const lv=!!EASY[name],best=user&&!lv?load("tough"+name):null;
    const b=el("button",name+(lv?"  ·  3 levels":best===null?"":"  ·  best "+best+"/10"),s);
    b.type="button";b.className="main";b.style.display="block";b.onclick=()=>lv?pickLevel(name):start(name,null);
  }
}
const score=(name,level)=>user?load("lv"+name+level):null;
function link(text,fn){const b=el("button",text,s);b.type="button";b.className="link";b.onclick=fn}
function pickLevel(name){
  s.textContent="";el("h2",name,s);link("← All chapters",chapters);
  ["Level 1: basics","Level 2: medium","Level 3: interview hard"].forEach((t,i)=>{
    const open=i===0||score(name,i-1)>=4,best=score(name,i);
    const b=el("button",t+(!open?"  ·  locked, get 4/5 on Level "+i:best===null?"":"  ·  best "+best+"/5"),s);
    b.type="button";b.className="main";b.style.display="block";b.disabled=!open;b.onclick=()=>start(name,i)});
}
function start(name,level){
  s.textContent="";el("h2",level===null?name:name+": Level "+(level+1),s);
  const back=el("button","← All chapters",s);back.type="button";back.className="link";back.onclick=chapters;
  const form=el("form","",s);
  const items=lines(name,level).map((line,i)=>{
    const q=line.split("|"),f=el("fieldset","",form);el("p",(i+1)+". "+q[0],f);
    q.slice(1,4).sort(()=>Math.random()-.5).forEach(o=>{const l=el("label","",f),r=el("input","",l);r.type="radio";r.name="c"+i;r.value=o;r.required=true;l.append(o)});
    return {q,f,note:el("p","",f)}});
  const go=el("button","Submit",form);go.className="main";
  const out=el("h3","",s);
  form.onsubmit=e=>{e.preventDefault();let n=0;
    items.forEach(({q,f,note})=>{const ok=f.querySelector("input:checked").value===q[1];n+=ok;note.className=ok?"ok":"bad";note.textContent=(ok?"Correct. ":"Wrong. Answer: "+q[1]+". ")+q[4]});
    go.disabled=true;out.textContent="You got "+n+" of "+items.length+".";
    const k=level===null?"tough"+name:"lv"+name+level;
    if(user&&n>(load(k)??-1))save(k,n);
    if(level!==null){link(n>=4&&level<2?"Level "+(level+2)+" unlocked. Choose level":"Choose level",()=>pickLevel(name))}
    const again=el("button","Try again",s);again.type="button";again.className="main";again.onclick=()=>start(name,level)};
}
chapters();
$("n_quiz").addEventListener("click",chapters);
})();
