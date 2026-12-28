(()=>{
const css=el("style",`.wrap{max-width:none;padding:24px 4vw 60px}#login,#otp{max-width:720px;margin:auto}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}@media(max-width:900px){.cols{grid-template-columns:1fr}}
#viewer{width:100%;height:85vh;border:1px solid var(--line);border-radius:10px;position:sticky;top:10px;background:#fff}
#result{font-size:17px;line-height:1.8}#result h3{color:var(--acc);border-bottom:1px solid var(--line)}
.row button{margin-right:10px}.ok{color:#7ee2a0}.bad{color:#ff9d96}
.editor{display:flex;border:1px solid var(--line);border-radius:8px;background:#0d0e20;overflow:hidden}
.editor pre,.editor textarea{margin:0;padding:10px;font:14px/20px monospace;height:360px;border:0;background:none;white-space:pre;overflow:auto}
.editor pre{color:#7d81a8;text-align:right;overflow:hidden}.editor textarea{flex:1;min-height:0;color:#eef0ff;resize:none}`,document.head);
const button=(text,parent,fn)=>{const b=el("button",text,parent);b.type="button";b.className="main";b.onclick=fn;return b};

// Profile first
$("nav").prepend($("n_profile"));
const oldPage=page;let first=true;
page=p=>{if(first){first=false;p="profile"}oldPage(p)};

// Resume beside report
const cols=el("div","",$("report"));cols.className="cols";
const left=el("div","",cols),note=el("p","Choose a PDF to see it here.",left),view=el("iframe","",left);
view.id="viewer";view.title="Your resume";view.hidden=true;cols.append($("result"));
$("cv").addEventListener("change",()=>{const f=$("cv").files[0];if(!f)return;URL.revokeObjectURL(view.src);view.src=URL.createObjectURL(f);view.hidden=false;note.hidden=true});

// Quiz: question, right answer, two wrong, reason
const LEVELS=[[
["Which loop runs at least once?","do-while","for","while","The condition is checked after the body."],
["Index of the first array element?","0","1","-1","C++ arrays start at 0."],
["Which is last in, first out?","Stack","Queue","Array","The newest item leaves first."],
["Which SQL clause filters rows?","WHERE","ORDER BY","SELECT","WHERE keeps rows matching a condition."],
["Hiding data inside a class is called","Encapsulation","Recursion","Inheritance","Access is controlled through methods."]],[
["Binary search time?","O(log n)","O(n)","O(1)","Each step halves the range."],
["Average hash map lookup?","O(1)","O(n)","O(log n)","The hash picks a bucket directly."],
["Which call enables runtime polymorphism in C++?","Virtual function","Static function","Friend function","The object type decides at run time."],
["A primary key must be","unique and not null","a number","a foreign key","It identifies each row."],
["BFS on a graph uses a","queue","stack","heap","Nodes are visited level by level."]],[
["Worst case of quicksort?","O(n²)","O(n log n)","O(n)","Bad pivots split very unevenly."],
["Which is NOT needed for deadlock?","Preemption","Circular wait","Mutual exclusion","Deadlock needs no preemption."],
["Dynamic programming helps when subproblems","overlap","are unrelated","are sorted","Results are stored and reused."],
["An index in a database mainly","speeds up reads","removes duplicates","encrypts data","It avoids scanning every row."],
["Shortest path with non-negative weights?","Dijkstra","DFS","Kruskal","It always expands the closest node."]]];
function quiz(n){
  const s=$("quiz");s.textContent="";el("h2","Quiz: level "+(n+1),s);
  const tabs=el("div","",s);tabs.className="row";LEVELS.forEach((x,i)=>button("Level "+(i+1),tabs,()=>quiz(i)));
  const form=el("form","",s);
  const items=LEVELS[n].map((q,i)=>{const f=el("fieldset","",form);el("p",(i+1)+". "+q[0],f);
    q.slice(1,4).sort(()=>Math.random()-.5).forEach(o=>{const l=el("label","",f),r=el("input","",l);r.type="radio";r.name="q"+i;r.value=o;r.required=true;l.append(o)});
    return {q,f,note:el("p","",f)}});
  const go=el("button","Submit",form);go.className="main";
  const out=el("p","",s),after=el("div","",s);after.className="row";
  form.onsubmit=e=>{e.preventDefault();let score=0;
    items.forEach(({q,f,note})=>{const ok=f.querySelector("input:checked").value===q[1];score+=ok;note.className=ok?"ok":"bad";note.textContent=(ok?"Correct. ":"Wrong. Answer: "+q[1]+". ")+q[4]});
    go.disabled=true;out.textContent="You got "+score+" of 5.";after.textContent="";
    button("Try again",after,()=>quiz(n));if(n<2)button("Go to level "+(n+2),after,()=>quiz(n+1))};
}
quiz(0);

// Code practice: level, title, task, input, expected output, hint
const P=[
[1,"Sum of two numbers","Read two integers and print their sum.","3 4","7","Use cin >> a >> b."],
[1,"Largest element","Read n, then n numbers. Print the largest.","5\n3 9 2 7 1","9","Keep the best value seen."],
[1,"Reverse a string","Read a word and print it reversed.","hello","olleh","Swap from both ends."],
[2,"Two sum","Read n and target, then n numbers. Print the two indexes.","4 9\n2 7 11 15","0 1","Store earlier numbers in a map."],
[2,"Valid brackets","Read a bracket string. Print YES or NO.","([]{})","YES","Use a stack."],
[2,"Second largest","Read n, then n numbers. Print the second largest distinct value.","5\n3 9 2 7 1","7","Track the top two."],
[3,"Maximum subarray sum","Read n, then n numbers. Print the largest sum of a continuous part.","9\n-2 1 -3 4 -1 2 1 -5 4","6","Kadane's algorithm."],
[3,"Longest unique substring","Read a string. Print the length of the longest part with no repeated letter.","abcabcbb","3","Sliding window."],
[3,"Climbing stairs","Read n. You climb 1 or 2 steps. Print the number of ways.","10","89","Each answer is the sum of the previous two."],
[2,"Merge intervals","You are given n time intervals, each with a start and an end. Combine all intervals that overlap or touch, and print the result ordered by start.\n\nInput: n, then n lines of start and end.\nOutput: one merged interval per line.\nConstraints: n up to 10,000. Values from 0 to 1,000,000.","4\n1 3\n2 6\n8 10\n15 18","1 6\n8 10\n15 18","Sort by start first.","merge-intervals"],
[2,"Coin change","You have unlimited coins of some values. Find the fewest coins that add up to a target amount. Print -1 if it cannot be done.\n\nInput: number of coin types n and the amount, then the n values.\nOutput: the minimum number of coins.\nConstraints: n up to 12. Amount up to 10,000.","3 11\n1 2 5","3","Build answers for every amount from 0 upward.","coin-change"],
[2,"Number of islands","A grid holds 1 for land and 0 for water. Land cells that touch up, down, left or right belong to one island. Count the islands.\n\nInput: rows and columns, then each row as a string.\nOutput: the number of islands.\nConstraints: up to 300 by 300.","4 5\n11000\n11000\n00100\n00011","3","Run DFS from each unvisited land cell.","number-of-islands"],
[3,"Trapping rain water","Each number is the height of a bar of width 1. After rain, water collects between taller bars. Find the total units of water held.\n\nInput: n, then n heights.\nOutput: total water.\nConstraints: n up to 20,000. Heights from 0 to 100,000.","12\n0 1 0 2 1 0 1 3 2 1 2 1","6","Two pointers: move the side with the smaller maximum.","trapping-rain-water"],
[3,"Merge k sorted lists","You are given k lists, each already sorted. Merge them into one sorted list.\n\nInput: k, then one line per list: its length followed by its values.\nOutput: all values in order, separated by spaces.\nConstraints: k up to 10,000. Total values up to 10,000.","3\n3 1 4 5\n3 1 3 4\n2 2 6","1 1 2 3 4 4 5 6","Keep the front of each list in a min heap.","merge-k-sorted-lists"],
[3,"LRU cache","Build a cache with a fixed capacity. get key prints the value, or -1 if missing. put key value stores it. When the cache is full, remove the key used least recently.\n\nInput: capacity and number of operations q, then q operations.\nOutput: one line for each get.\nConstraints: get and put should take O(1) on average.","2 9\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nput 4 4\nget 1\nget 3\nget 4","1\n-1\n-1\n3\n4","Hash map plus doubly linked list.","lru-cache"],
[1,"Best time to buy and sell stock","You get the price of a stock on each day. Buy on one day and sell on a later day. Print the largest profit, or 0 if none is possible.\n\nInput: n, then n prices.","6\n7 1 5 3 6 4","5","Track the lowest price so far.","best-time-to-buy-and-sell-stock"],
[2,"House robber I","Houses in a row hold money. You cannot take from two neighbouring houses. Print the most you can collect.\n\nInput: n, then n amounts.","4\n1 2 3 1","4","At each house: skip it, or take it plus the best from two back.","house-robber"],
[2,"House robber II","Same as House robber I, but the houses form a circle, so the first and last are neighbours.\n\nInput: n, then n amounts.","3\n2 3 2","3","Solve twice: without the first house, then without the last.","house-robber-ii"],
[2,"Triangle","Go from the top of a number triangle to the bottom. Each step moves to one of the two numbers just below. Print the smallest path sum.\n\nInput: number of rows, then each row.","4\n2\n3 4\n6 5 7\n4 1 8 3","11","Work from the bottom row upward.","triangle"],
[3,"Cherry pickup II","Two robots start at the top left and top right of a grid. Each moves down one row, going left, straight or right. They collect cherries; a shared cell counts once. Print the most they can collect.\n\nInput: rows and columns, then the grid.","4 3\n3 1 1\n2 5 1\n1 5 5\n2 1 1","24","DP on the row and both column positions.","cherry-pickup-ii"],
[1,"Binary search","Find the target in a sorted list. Print its index from 0, or -1.\n\nInput: n and target, then n numbers.","6 9\n-1 0 3 5 9 12","4","Halve the range each step.","binary-search"],
[1,"Reverse a linked list","Store the values in a linked list, reverse the links, and print the list.\n\nInput: n, then n values.","5\n1 2 3 4 5","5 4 3 2 1","Keep previous, current and next pointers.","reverse-linked-list"],
[1,"Middle of a linked list","Print the middle value. If there are two middles, print the second.\n\nInput: n, then n values.","5\n1 2 3 4 5","3","Slow and fast pointers.","middle-of-the-linked-list"],
[2,"Next greater element","For each number, print the first larger number to its right, or -1.\n\nInput: n, then n numbers.","4\n4 5 2 25","5 25 25 -1","Use a stack of waiting positions.",""],
[2,"Height of a binary search tree","Insert the distinct values into a binary search tree in the given order. Print the number of nodes on its longest root to leaf path.\n\nInput: n, then n values.","5\n5 3 8 1 4","3","Recursion: 1 plus the taller side.",""],
[2,"Shortest path in a graph","An undirected graph has nodes 1 to n. Print the fewest edges from node 1 to node n, or -1.\n\nInput: n and m, then m edges.","4 4\n1 2\n2 4\n1 3\n3 4","2","BFS from node 1.",""]];
// hidden tests as input>output, and the topic of each problem
const T=[
[["-5 2","-3"],["0 0","0"]],[["3\n-4 -2 -9","-2"],["1\n5","5"]],[["a","a"],["abcd","dcba"]],
[["3 6\n3 2 4","1 2"],["2 6\n3 3","0 1"]],[["(]","NO"],["(((","NO"]],[["4\n10 10 8 9","9"],["2\n1 2","1"]],
[["1\n-3","-3"],["5\n5 4 -1 7 8","23"]],[["bbbbb","1"],["pwwkew","3"]],[["1","1"],["5","8"]],
[["2\n1 4\n4 5","1 5"],["2\n5 6\n1 2","1 2\n5 6"]],[["1 3\n2","-1"],["1 0\n1","0"]],[["1 3\n000","0"],["3 3\n101\n010\n101","5"]],
[["6\n4 2 0 3 2 5","9"],["3\n1 2 3","0"]],[["1\n2 1 2","1 2"],["2\n1 5\n2 1 9","1 5 9"]],
[["1 3\nput 1 1\nput 2 2\nget 1","-1"],["2 4\nput 1 1\nput 1 5\nget 1\nget 2","5\n-1"]],
[["5\n7 6 4 3 1","0"],["2\n1 2","1"]],[["5\n2 7 9 3 1","12"],["1\n5","5"]],[["4\n1 2 3 1","4"],["3\n1 2 3","3"]],
[["1\n-10","-10"],["2\n1\n2 3","3"]],
[["5 7\n1 0 0 0 0 0 1\n2 0 0 0 0 3 0\n2 0 9 0 0 0 0\n0 3 0 5 4 0 0\n1 0 2 3 0 0 6","28"],["1 2\n4 5","9"]],
[["6 2\n-1 0 3 5 9 12","-1"],["1 5\n5","0"]],[["1\n7","7"],["2\n1 2","2 1"]],[["4\n1 2 3 4","3"],["1\n9","9"]],
[["3\n3 2 1","-1 -1 -1"],["4\n1 3 2 4","3 4 4 -1"]],[["3\n1 2 3","3"],["1\n7","1"]],[["3 1\n1 2","-1"],["2 1\n1 2","1"]]];
const TOPIC={"Basics":[0],"Arrays":[1,5,9,12,15],"Strings":[2,7],"Hashing":[3],"Binary search":[20],"Linked lists":[13,14,21,22],"Stacks and queues":[4,23],"Trees":[24],"Graphs":[11,25],"Dynamic programming":[6,8,10,16,17,18,19]};
PAGES.practice="Code";
const sec=el("section","");sec.id="practice";sec.hidden=true;$("app").append(sec);
const tab=el("button","Code",null);tab.id="n_practice";tab.onclick=()=>page("practice");$("nav").insertBefore(tab,$("n_videos"));
el("h2","Code practice",sec);
const pick=el("select","",sec);const options=[];
for(const t in TOPIC){const g=el("optgroup","",pick);g.label=t;TOPIC[t].forEach(i=>{const o=el("option","",g);o.value=i;options[i]=o})}
const label=()=>options.forEach((o,i)=>o.textContent=(user&&load("solved"+P[i][1])?"✓ ":"")+"Level "+P[i][0]+": "+P[i][1]);label();
const lang=el("select","",sec);["C++","C","Python","Java","JavaScript"].forEach(x=>el("option",x,lang));
const grid=el("div","",sec);grid.className="cols";
const info=el("div","",grid),work=el("div","",grid);
const task=el("p","",info),more=el("a","",info),sample=el("pre","",info),hint=el("details","",info);el("summary","Hint",hint);const hintText=el("p","",hint);
const ed=el("div","",work);ed.className="editor";
const nums=el("pre","",ed),area=el("textarea","",ed);area.spellcheck=false;area.wrap="off";area.setAttribute("aria-label","Code editor");
el("label","Input (stdin)",work);const input=el("textarea","",work);
const START={
"C++":"#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // write your code here\n\n    return 0;\n}\n",
"C":"#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main() {\n    // write your code here\n\n    return 0;\n}\n",
"Python":"# write your code here\n# read input with input()\n",
"Java":"import java.util.*;\n\nclass Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // write your code here\n    }\n}\n",
"JavaScript":"const data = require('fs').readFileSync(0, 'utf8');\n// write your code here\n"};
const PREFIX={"C++":"gcc-head","C":"gcc-head-c","Python":"cpython-","Java":"openjdk-","JavaScript":"nodejs-"};
let compilers;
async function compiler(){
  if(!compilers)compilers=await (await fetch("https://wandbox.org/api/list.json")).json();
  const c=compilers.find(x=>x.name===PREFIX[lang.value])||compilers.find(x=>x.name.startsWith(PREFIX[lang.value]));
  if(!c)throw new Error(lang.value+" is not available on the code runner right now.");
  return c.name;
}
const key=()=>(lang.value==="C++"?"lc":"code"+lang.value)+pick.value;
// number, C++ signature, input reader, example 1→output→why, example 2→output, constraints
const LC=[
[1,"int sum(int a, int b)","int a=rd(),b=rd();cout<<s.sum(a,b);","a = 3, b = 4→7→3 + 4 = 7","a = -5, b = 2→-3","-10^9 <= a + b <= 10^9"],
[2,"int largest(vector<int>& nums)","auto a=rv();cout<<s.largest(a);","nums = [3,9,2,7,1]→9→9 is the biggest value","nums = [-4,-2,-9]→-2","1 <= nums.length <= 10^5"],
[344,"string reverseWord(string s)","cout<<s.reverseWord(rs());","s = \"hello\"→\"olleh\"→Letters are read from the end","s = \"abcd\"→\"dcba\"","1 <= s.length <= 10^5"],
[1,"vector<int> twoSum(vector<int>& nums, int target)","int n=rd(),t=rd();auto a=rv(n);auto r=s.twoSum(a,t);sort(r.begin(),r.end());pr(r);","nums = [2,7,11,15], target = 9→[0,1]→nums[0] + nums[1] = 9","nums = [3,2,4], target = 6→[1,2]","2 <= nums.length <= 10^4;Exactly one answer exists"],
[20,"bool isValid(string s)","cout<<(s.isValid(rs())?\"YES\":\"NO\");","s = \"([]{})\"→true→Every bracket closes in order","s = \"(]\"→false","1 <= s.length <= 10^4"],
[2,"int secondLargest(vector<int>& nums)","auto a=rv();cout<<s.secondLargest(a);","nums = [3,9,2,7,1]→7→9 is largest, 7 is next","nums = [10,10,8,9]→9","2 <= nums.length <= 10^5;At least two distinct values"],
[53,"int maxSubArray(vector<int>& nums)","auto a=rv();cout<<s.maxSubArray(a);","nums = [-2,1,-3,4,-1,2,1,-5,4]→6→[4,-1,2,1] sums to 6","nums = [5,4,-1,7,8]→23","1 <= nums.length <= 10^5"],
[3,"int lengthOfLongestSubstring(string s)","cout<<s.lengthOfLongestSubstring(rs());","s = \"abcabcbb\"→3→\"abc\" has no repeat","s = \"bbbbb\"→1","1 <= s.length <= 5 * 10^4;No spaces"],
[70,"int climbStairs(int n)","cout<<s.climbStairs(rd());","n = 10→89→Ways(n) = Ways(n-1) + Ways(n-2)","n = 5→8","1 <= n <= 45"],
[56,"vector<vector<int>> merge(vector<vector<int>>& intervals)","int n=rd();vector<vector<int>>a(n);for(auto&x:a)x=rv(2);for(auto&x:s.merge(a)){pr(x);cout<<'\\n';}","intervals = [[1,3],[2,6],[8,10],[15,18]]→[[1,6],[8,10],[15,18]]→[1,3] and [2,6] overlap","intervals = [[1,4],[4,5]]→[[1,5]]","1 <= intervals.length <= 10^4"],
[322,"int coinChange(vector<int>& coins, int amount)","int n=rd(),t=rd();auto a=rv(n);cout<<s.coinChange(a,t);","coins = [1,2,5], amount = 11→3→11 = 5 + 5 + 1","coins = [2], amount = 3→-1","1 <= coins.length <= 12;0 <= amount <= 10^4"],
[200,"int numIslands(vector<vector<char>>& grid)","int r=rd(),c=rd();vector<vector<char>>g(r,vector<char>(c));for(auto&x:g)for(auto&y:x)cin>>y;cout<<s.numIslands(g);","grid = [\"11000\",\"11000\",\"00100\",\"00011\"]→3→Three separate land groups","grid = [\"000\"]→0","1 <= rows, cols <= 300"],
[42,"int trap(vector<int>& height)","auto a=rv();cout<<s.trap(a);","height = [0,1,0,2,1,0,1,3,2,1,2,1]→6→Water fills the dips","height = [4,2,0,3,2,5]→9","1 <= n <= 2 * 10^4;0 <= height[i] <= 10^5"],
[23,"ListNode* mergeKLists(vector<ListNode*>& lists)","int k=rd();vector<ListNode*>a;while(k--)a.push_back(mk(rv()));pl(s.mergeKLists(a));","lists = [[1,4,5],[1,3,4],[2,6]]→[1,1,2,3,4,4,5,6]→All nodes in sorted order","lists = [[1,2]]→[1,2]","0 <= k <= 10^4;Each list is sorted"],
[146,"LRUCache","int c=rd(),q=rd();LRUCache x(c);while(q--){string o=rs();int k=rd();if(o==\"get\")cout<<x.get(k)<<'\\n';else x.put(k,rd());}","capacity = 2: put(1,1), put(2,2), get(1), put(3,3), get(2)→1, -1→put(3,3) removes key 2","capacity = 1: put(1,1), put(2,2), get(1)→-1","1 <= capacity <= 3000;get and put run in O(1)"],
[121,"int maxProfit(vector<int>& prices)","auto a=rv();cout<<s.maxProfit(a);","prices = [7,1,5,3,6,4]→5→Buy at 1, sell at 6","prices = [7,6,4,3,1]→0","1 <= prices.length <= 10^5"],
[198,"int rob(vector<int>& nums)","auto a=rv();cout<<s.rob(a);","nums = [1,2,3,1]→4→Take 1 and 3","nums = [2,7,9,3,1]→12","1 <= nums.length <= 100"],
[213,"int rob(vector<int>& nums)","auto a=rv();cout<<s.rob(a);","nums = [2,3,2]→3→First and last are neighbours","nums = [1,2,3,1]→4","1 <= nums.length <= 100"],
[120,"int minimumTotal(vector<vector<int>>& triangle)","int n=rd();vector<vector<int>>t;for(int i=1;i<=n;i++)t.push_back(rv(i));cout<<s.minimumTotal(t);","triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]→11→2 + 3 + 5 + 1","triangle = [[-10]]→-10","1 <= rows <= 200"],
[1463,"int cherryPickup(vector<vector<int>>& grid)","int r=rd(),c=rd();vector<vector<int>>g(r);for(auto&x:g)x=rv(c);cout<<s.cherryPickup(g);","grid = [[3,1,1],[2,5,1],[1,5,5],[2,1,1]]→24→The robots collect 12 each","grid = [[4,5]]→9","1 <= rows <= 70;2 <= cols <= 70"],
[704,"int search(vector<int>& nums, int target)","int n=rd(),t=rd();auto a=rv(n);cout<<s.search(a,t);","nums = [-1,0,3,5,9,12], target = 9→4→9 is at index 4","nums = [-1,0,3,5,9,12], target = 2→-1","Values are sorted and distinct"],
[206,"ListNode* reverseList(ListNode* head)","pl(s.reverseList(mk(rv())));","head = [1,2,3,4,5]→[5,4,3,2,1]→Every link is turned around","head = [1,2]→[2,1]","1 <= nodes <= 5000"],
[876,"ListNode* middleNode(ListNode* head)","cout<<s.middleNode(mk(rv()))->val;","head = [1,2,3,4,5]→[3,4,5]→The middle node is 3","head = [1,2,3,4]→[3,4]","1 <= nodes <= 100"],
[496,"vector<int> nextGreater(vector<int>& nums)","auto a=rv();pr(s.nextGreater(a));","nums = [4,5,2,25]→[5,25,25,-1]→Nothing is larger than 25","nums = [3,2,1]→[-1,-1,-1]","1 <= nums.length <= 10^5"],
[104,"int maxDepth(TreeNode* root)","TreeNode*root=0;for(int v:rv()){TreeNode**p=&root;while(*p)p=v<(*p)->val?&(*p)->left:&(*p)->right;*p=new TreeNode{v,0,0};}cout<<s.maxDepth(root);","root = BST from 5,3,8,1,4→3→Path 5, 3, 1","root = BST from 1,2,3→3","1 <= nodes <= 10^4"],
[1091,"int shortestPath(int n, vector<vector<int>>& edges)","int n=rd(),m=rd();vector<vector<int>>e(m);for(auto&x:e)x=rv(2);cout<<s.shortestPath(n,e);","n = 4, edges = [[1,2],[2,4],[1,3],[3,4]]→2→Path 1, 2, 4","n = 3, edges = [[1,2]]→-1","2 <= n <= 10^5"]];
const NODE="struct ListNode{int val;ListNode*next;};\nstruct TreeNode{int val;TreeNode*left,*right;};\n";
const IO="\nint rd(){int x;cin>>x;return x;}string rs(){string x;cin>>x;return x;}vector<int> rv(int n){vector<int>v(n);for(int&x:v)cin>>x;return v;}vector<int> rv(){return rv(rd());}void pr(const vector<int>&v){for(int x:v)cout<<x<<' ';}ListNode*mk(const vector<int>&v){ListNode*h=0,**p=&h;for(int x:v){*p=new ListNode{x,0};p=&(*p)->next;}return h;}void pl(ListNode*h){for(;h;h=h->next)cout<<h->val<<' ';}\n";
const starter=()=>{if(lang.value!=="C++")return START[lang.value];
  const sig=LC[pick.value][1],note=sig.includes("ListNode")?"// struct ListNode { int val; ListNode* next; };\n":sig.includes("TreeNode")?"// struct TreeNode { int val; TreeNode *left, *right; };\n":"";
  if(sig==="LRUCache")return "class LRUCache {\npublic:\n    LRUCache(int capacity) {\n        \n    }\n\n    int get(int key) {\n        \n    }\n\n    void put(int key, int value) {\n        \n    }\n};\n";
  return note+"class Solution {\npublic:\n    "+sig+" {\n        \n    }\n};\n"};
// add the hidden main() around a Solution class
const program=()=>{const code=area.value;if(lang.value!=="C++"||/\bint\s+main\s*\(/.test(code))return code;
  const d=LC[pick.value];return "#include <bits/stdc++.h>\nusing namespace std;\n"+NODE+"#line 1 \"prog.cc\"\n"+code+IO+"int main(){"+(d[1]==="LRUCache"?"":"Solution s;")+d[2]+"}\n"};

const lines=()=>{nums.textContent=area.value.split("\n").map((x,i)=>i+1).join("\n");nums.scrollTop=area.scrollTop};
area.oninput=()=>{lines();save(key(),area.value)};area.onscroll=()=>nums.scrollTop=area.scrollTop;
area.onkeydown=e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();area.setRangeText("    ",area.selectionStart,area.selectionEnd,"end");area.oninput()}};
const clean=x=>(x||"").replace(/\r/g,"").replace(/[ \t]+$/gm,"").trim();
async function exec(name,stdin){
  const r=await fetch("https://wandbox.org/api/compile.json",{method:"POST",body:JSON.stringify({compiler:name,code:program(),stdin})});
  if(!r.ok)throw new Error("Code runner is busy ("+r.status+"). Try again.");
  const d=await r.json(),err=(d.compiler_error||"")+(d.program_error||"");
  if(d.status==="0")return {out:clean(d.program_output)};
  const m=err.match(/prog\.\w+:(\d+)|prog\.\w+", line (\d+)/);
  return {title:"Error"+(m?" on line "+(m[1]||m[2]):""),error:err||d.signal||"The program stopped."};
}
const show=(text,cls)=>{status.textContent=text;status.className=cls||""};
async function judge(all){
  const i=+pick.value,p=P[i];run.disabled=submit.disabled=pick.disabled=lang.disabled=true;output.textContent="";show("Running…");
  try{
    const name=await compiler();
    if(!all){const x=await exec(name,input.value);
      if(x.error){show(x.title,"bad");output.textContent=x.error}
      else{output.textContent=x.out||"(no output)";if(input.value!==p[3])show("Output");else x.out===p[4]?show("Sample passed. Now press Submit.","ok"):show("Sample failed. Expected: "+p[4],"bad")}}
    else{const tests=[[p[3],p[4]],...T[i]];let n=0;
      for(;n<tests.length;n++){show("Running test "+(n+1)+" of "+tests.length+"…");const x=await exec(name,tests[n][0]);
        if(x.error){show("Not submitted. "+x.title+" in test "+(n+1),"bad");output.textContent=x.error;break}
        if(x.out!==tests[n][1]){show("Not submitted. Test "+(n+1)+" failed.","bad");output.textContent="Input:\n"+tests[n][0]+"\n\nExpected:\n"+tests[n][1]+"\n\nYour output:\n"+x.out;break}}
      if(n===tests.length){show("Accepted. All "+n+" tests passed.","ok");if(user){save("solved"+p[1],true);label()}}}
  }catch(e){show(e.message,"bad")}
  run.disabled=submit.disabled=pick.disabled=lang.disabled=false;
}
const row=el("div","",work);row.className="row";
const run=button("Run",row,()=>judge(false)),submit=button("Submit",row,()=>judge(true));
const status=el("p","",work),output=el("pre","",work);
el("small","Your code is sent to wandbox.org to run.",work);
const title=el("h3",""),badge=el("p",""),limits=el("div","",null);info.prepend(title,badge);sample.after(limits);sample.style.whiteSpace="pre-wrap";
function layout(p){const d=LC[pick.value],cpp=lang.value==="C++";
  title.textContent=d[0]+". "+p[1];badge.textContent=["Easy","Medium","Hard"][p[0]-1];badge.className=["ok","","bad"][p[0]-1];limits.textContent="";
  if(!cpp)return;
  task.textContent=p[2].split("\n\n")[0];
  sample.textContent=[d[3],d[4]].map((x,i)=>{const [a,b,why]=x.split("→");return "Example "+(i+1)+":\nInput: "+a+"\nOutput: "+b+(why?"\nExplanation: "+why:"")}).join("\n\n");
  el("h3","Constraints:",limits);const ul=el("ul","",limits);d[5].split(";").forEach(c=>el("li",c,ul));
}
function open(){const p=P[pick.value];task.textContent=p[2];task.className="pre";more.textContent=p[6]?"See it on LeetCode":"";if(p[6]){more.href="https://leetcode.com/problems/"+p[6]+"/";more.target="_blank";more.rel="noopener"}else more.removeAttribute("href");sample.textContent="Input:\n"+p[3]+"\n\nOutput:\n"+p[4];hintText.textContent=p[5];hint.open=false;
  area.value=(user&&load(key()))||starter();
  layout(p);input.value=p[3];status.textContent=output.textContent="";lines()}
pick.onchange=lang.onchange=open;open();tab.addEventListener("click",()=>{label();open()});

// remove the old coding problems from Interview
let old=[...$("vids").children].find(x=>x.textContent==="5. Coding problems");
while(old){const next=old.nextElementSibling;old.remove();old=next}
})();

// ---- profile options for everyone + new look ----
(()=>{
["Diploma student","Postgraduate student","Passed out, looking for a first job","Working, looking to switch","Returning after a career break","Other"].forEach(x=>el("option",x,$("year")));
const label=(id,t)=>{const l=document.querySelector("label[for="+id+"]");if(l)l.textContent=t};
label("year","Where are you now?");label("college","College or last college (optional)");label("branch","Branch or field (optional)");
$("college").required=$("branch").required=false;
// tell the resume checker who the person is
if(db){const f=db.functions,invoke=f.invoke.bind(f);
  f.invoke=(name,opt)=>invoke(name,name!=="analyze-resume"?opt:{...opt,body:{...opt.body,role:($("role").value||"any suitable job").slice(0,35)+"; person: "+$("year").value}});
  Object.defineProperty(db,"functions",{value:f,configurable:true})}

el("style",`
:root{--bg:#f3f4ff;--ink:#1f2147;--mute:#5d608a;--line:#dcdef5;--acc:#5b4bdb;--on:#fff;color-scheme:light}
body{background:linear-gradient(135deg,#eef0ff,#fdf0f7 55%,#eafaf6) fixed;color:var(--ink)}
header{border:0;border-radius:18px;padding:14px 24px;background:linear-gradient(90deg,#5b4bdb,#d6489a);color:#fff;font-weight:700}
header .link{color:#fff;font:600 1rem system-ui}
section,#app nav,#f1,#otp{background:#fff}
#app section,#app nav,#f1,#otp{border:0;border-radius:18px;box-shadow:0 8px 28px #3b2f8f18}
#login{background:none;box-shadow:none}.hero{background:linear-gradient(135deg,#5b4bdb,#d6489a)}
@media(min-width:900px){#app{display:grid;grid-template-columns:220px minmax(0,1fr);gap:22px;align-items:start}
#app nav{flex-direction:column;gap:6px;padding:14px;position:sticky;top:14px}#app nav button{text-align:left}}
#app nav button{padding:10px 14px;border:0;border-radius:12px;font-weight:600}
#app nav button:hover{background:#eeecff}#app nav button.on{background:var(--acc);color:#fff}
h2{color:#3d2fb0}input,select,textarea{background:#f8f8ff;border-radius:10px}select option{background:#fff;color:#1f2147}
button.main,#f1 button.main{background:linear-gradient(90deg,#5b4bdb,#7b5cf0);color:#fff;border-radius:12px;font-weight:600}
#f3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 20px}#f3 button{justify-self:start;grid-column:1/-1}
pre{background:#f1f0ff}.ok{color:#157a43}.bad{color:#b3261e}textarea{color:var(--ink)}`,document.head);
})();

// ---- searchable branch and role lists, tidy form ----
(()=>{
const LISTS={
branch:"Computer Science and Engineering;CSE (AI and ML);CSE (Data Science);CSE (Cyber Security);CSE (IoT);CSE (Cloud Computing);CSE (Business Systems);Artificial Intelligence and Data Science;Information Technology;Software Engineering;Electronics and Communication;Electrical and Electronics;Electrical Engineering;Electronics and Instrumentation;Mechanical Engineering;Mechatronics;Robotics and Automation;Automobile Engineering;Aerospace Engineering;Aeronautical Engineering;Civil Engineering;Architecture;Chemical Engineering;Petroleum Engineering;Mining Engineering;Metallurgical Engineering;Production Engineering;Industrial Engineering;Marine Engineering;Textile Engineering;Food Technology;Biotechnology;Biomedical Engineering;Agricultural Engineering;Environmental Engineering;BCA;MCA;B.Sc Computer Science;B.Sc Mathematics;B.Sc Physics;B.Com;BBA;MBA;BA;Design;Law;Pharmacy;Nursing;MBBS",
role:"Software Developer;Software Development Intern;Frontend Developer;Backend Developer;Full Stack Developer;Android Developer;iOS Developer;Game Developer;AI Engineer;Machine Learning Engineer;Data Scientist;Data Analyst;Data Engineer;Business Analyst;DevOps Engineer;Cloud Engineer;Cyber Security Analyst;QA / Test Engineer;Database Administrator;Network Engineer;System Administrator;Site Reliability Engineer;UI/UX Designer;Product Manager;Project Manager;Technical Support Engineer;Embedded Systems Engineer;VLSI Engineer;Electrical Design Engineer;Mechanical Design Engineer;Site Engineer;Research Intern;Technical Writer;Digital Marketing Executive;HR Executive;Finance Analyst;Sales Executive;Operations Executive;Graduate Engineer Trainee"};
for(const id in LISTS){const list=el("datalist","",document.body);list.id="list_"+id;
  LISTS[id].split(";").forEach(v=>el("option","",list).value=v);
  $(id).setAttribute("list",list.id);$(id).autocomplete="off";$(id).placeholder="Type to search, or write your own"}
el("style","#f3{display:block;max-width:640px}#f3 button{justify-self:auto}",document.head);
})();

// ---- own dropdown: click to see all, type to filter ----
(()=>{
for(const id of ["branch","role"]){
  const input=$(id),all=[...$("list_"+id).options].map(o=>o.value);
  input.removeAttribute("list");
  const box=el("div","");box.className="drop";box.hidden=true;input.after(box);
  const show=typed=>{const q=typed?input.value.trim().toLowerCase():"",hits=all.filter(v=>v.toLowerCase().includes(q));
    box.textContent="";box.hidden=false;
    if(!hits.length)el("p","No match. Your own text will be saved.",box);
    hits.forEach(v=>{const b=el("button",v,box);b.type="button";b.onmousedown=e=>{e.preventDefault();input.value=v;box.hidden=true}})};
  input.addEventListener("focus",()=>show(false));
  input.addEventListener("click",()=>show(false));
  input.addEventListener("input",()=>show(true));
  input.addEventListener("blur",()=>box.hidden=true);
  input.addEventListener("keydown",e=>{if(e.key==="Escape"||e.key==="Enter")box.hidden=true});
}
el("style",".drop{max-height:220px;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px #3b2f8f22}.drop button{display:block;width:100%;text-align:left;padding:8px 12px;border:0;background:none;color:var(--ink);font:inherit;cursor:pointer}.drop button:hover{background:#eeecff}.drop p{margin:0;padding:8px 12px}",document.head);
})();

// ---- my progress ----
(()=>{
const CHAPTERS={"C++":/c\+\+/i,"C":/\bC\b(?!\+)/,"Java":/\bjava\b/i,"Python":/python/i,"JavaScript":/javascript|react|node/i,"Arrays and strings":/array|string|dsa|algorithm/i,"Linked lists":/linked list|data structure/i,"Stacks and queues":/stack|queue|data structure/i,"Trees and graphs":/tree|graph|data structure/i,"OOP":/oop|object.oriented/i,"DBMS and SQL":/dbms|sql|database/i,"Operating systems":/operating system|\bOS\b/};
PAGES.progress="My progress";
const sec=el("section","");sec.id="progress";sec.hidden=true;$("app").append(sec);
const tab=el("button","My progress",null);tab.type="button";tab.id="n_progress";$("n_profile").after(tab);
function render(){
  sec.textContent="";el("h2","My progress",sec);if(!user)return;
  const report=load("report")||"";
  const after=report.split(/score out of 100/i)[1]||report,sm=after.match(/\b(\d{1,3})\b/),score=report&&sm?+sm[1]:null;
  const gaps=(report.split(/skill gaps/i)[1]||"").split(/preparation plan/i)[0];
  const quiz=Object.keys(CHAPTERS).map(name=>{let level=0,tried=false;for(let i=0;i<3;i++){const b=load("lv"+name+i);if(b!==null)tried=true;if(b>=4)level=i+1}return {name,level,tried,gap:CHAPTERS[name].test(gaps)}});
  let solved=0;try{solved=Object.keys(localStorage).filter(k=>k.startsWith("st_"+user.id+"solved")).length}catch(e){}
  const passed=quiz.reduce((a,q)=>a+q.level,0);
  const stats=el("div","",sec);stats.className="stats";
  [["Resume score",score===null?"Not checked":score+"/100",score||0],["Quiz levels",passed+" of 36",passed/36*100],["Problems solved",solved+" of 26",solved/26*100]].forEach(([t,v,pc])=>{const c=el("div","",stats);el("small",t,c);el("h3",v,c);const bar=el("progress","",c);bar.max=100;bar.value=pc});
  el("h3","Do this next",sec);
  const todo=[];
  if(score===null)todo.push(["Upload your resume to find your skill gaps.","report"]);else if(score<75)todo.push(["Improve your resume using the report, then check it again.","report"]);
  const weak=quiz.find(q=>q.gap&&q.level<3)||quiz.find(q=>q.tried&&q.level<3)||quiz.find(q=>q.level<3);
  if(weak)todo.push([(weak.gap?"Your report shows a gap here. ":"")+"Take the "+weak.name+" quiz, Level "+(weak.level+1)+".","quiz"]);
  if(solved<26)todo.push(["Solve one coding problem and press Submit.","practice"]);
  if(!load("plan"))todo.push(["Fill in the skill check to get a time table.","check"]);
  todo.slice(0,3).forEach(([text,to])=>{const b=el("button",text+"  →",sec);b.type="button";b.className="todo";b.onclick=()=>page(to)});
  el("h3","Quiz chapters",sec);
  const t=el("table","",sec);quiz.forEach(q=>{const tr=el("tr","",t);el("td",q.name+(q.gap?"  (skill gap)":""),tr);el("td",q.level?"Level "+q.level+" passed":q.tried?"Keep practising":"Not started",tr)});
}
tab.onclick=()=>{page("progress");render()};
el("style",".stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}.stats>div{border:1px solid var(--line);border-radius:14px;padding:14px}.stats h3{margin:4px 0}progress{width:100%;accent-color:var(--acc)}.todo{display:block;width:100%;text-align:left;margin:8px 0;padding:12px 16px;border:1px solid var(--line);border-left:5px solid var(--acc);border-radius:12px;background:none;color:var(--ink);font:inherit;cursor:pointer}",document.head);
})();

// ---- match resume with a job description ----
(()=>{
const h=document.querySelector(".hero h1");if(h)h.textContent="Your career prep, in one place";
const sec=el("div","",$("report"));
el("h2","Match with a job",sec);
el("label","Paste the job description (your resume above is used)",sec);
const jd=el("textarea","",sec);jd.placeholder="Paste the full job description here";jd.style.minHeight="160px";
const go=el("button","Match my resume",sec);go.type="button";go.className="main";
const out=el("div","",sec);out.className="pre";out.setAttribute("role","status");
$("out").addEventListener("click",()=>{jd.value="";out.textContent=""});
go.onclick=async()=>{
  const f=$("cv").files[0];
  if(!f||f.type!=="application/pdf"||f.size>4e6){out.textContent="First choose your resume PDF (under 4 MB) at the top.";return}
  if(jd.value.trim().length<80){out.textContent="Paste the full job description.";return}
  go.disabled=true;out.textContent="Comparing…";
  try{
    const pdf=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(",")[1]);r.onerror=no;r.readAsDataURL(f)});
    const {data,error}=await db.functions.invoke("analyze-resume",{body:{pdf,role:$("role").value,jd:jd.value.slice(0,6000)}});
    if(error){const d=await error.context?.json?.().catch(()=>null);out.textContent=d?.error||error.message}
    else out.textContent=data.matched?data.text.replace(/[*#]/g,""):"Please update the analyze-resume function in Supabase first, then try again.";
  }catch(e){out.textContent=e.message}
  go.disabled=false;
};
})();

// ---- companies suggested from the resume ----
(()=>{
const sec=el("div","",$("report"));
el("h2","Companies for you",sec);
el("p","Suggestions from your resume. Check each careers page for openings and eligibility.",sec);
const go=el("button","Find companies",sec);go.type="button";go.className="main";
const out=el("div","",sec);out.setAttribute("role","status");
function show(list){out.textContent="";if(!list)return;
  [["ready","Ready to apply"],["improve","Apply after improving"],["dream","Dream companies"]].forEach(([g,title])=>{
    const hits=list.filter(c=>c.group===g);if(!hits.length)return;el("h3",title,out);
    hits.forEach(c=>{const p=el("p","",out);el("strong",c.name,p);p.append(" : "+c.why+(c.missing?.length?" Add: "+[].concat(c.missing).join(", ")+". ":" "));
      const a=el("a","Search careers",p);a.href="https://www.google.com/search?q="+encodeURIComponent(c.name+" careers internship India");a.target="_blank";a.rel="noopener"})})}
go.onclick=async()=>{
  const f=$("cv").files[0];
  if(!f||f.type!=="application/pdf"||f.size>4e6){out.textContent="First choose your resume PDF (under 4 MB) at the top.";return}
  go.disabled=true;out.textContent="Looking at your skills…";
  try{
    const pdf=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(",")[1]);r.onerror=no;r.readAsDataURL(f)});
    const {data,error}=await db.functions.invoke("analyze-resume",{body:{pdf,role:$("role").value,mode:"companies"}});
    if(error){const d=await error.context?.json?.().catch(()=>null);out.textContent=d?.error||error.message}
    else if(!Array.isArray(data.companies))out.textContent="Please update the analyze-resume function in Supabase first, then try again.";
    else{save("companies",data.companies);show(data.companies)}
  }catch(e){out.textContent=e.message}
  go.disabled=false;
};
$("n_report").addEventListener("click",()=>{if(user)show(load("companies"))});
$("out").addEventListener("click",()=>out.textContent="");
})();

// ---- name and installable app ----
(()=>{
document.title="PrepTwin";
document.querySelector("header span").textContent="PrepTwin";
[["manifest","manifest.json"],["apple-touch-icon","icon-192.png"],["icon","icon-192.png"]].forEach(([rel,href])=>{
  if(rel==="manifest"&&location.protocol==="file:")return;
  const l=el("link","",document.head);l.rel=rel;l.href=href});
const m=el("meta","",document.head);m.name="theme-color";m.content="#5b4bdb";
})();
