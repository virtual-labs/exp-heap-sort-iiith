### Theory of Rebuilding Heap

After the root is extracted, the last element is moved to the root, so the heap property may be broken at the root. The root node is compared with both its children and swapped with the smaller child if it is greater than that child; otherwise it is left unchanged. This is repeated from the new position until the heap property holds again.

### Algorithmic Description of Rebuilding the Heap (with Min Heap)

Rebuilding a heap is a process through which we swap array elements to make the tree satisfy the heap property, which is disturbed by replacing the root element. Rebuilding the heap takes O(log N) steps, and each time we ensure that the parent is smaller than or equal to both its children.

   - Start at the root position i.
   - Find the smaller of the children of i.
   - If A[i] is greater than that child, swap them and continue from the child's position; otherwise stop.

The same push-down step can also build a heap from an unsorted array quickly: apply it to every non-leaf node, starting from the last non-leaf node (position ⌊n/2⌋) and moving back to the root. This bottom-up method builds a heap in O(n) time, faster than n separate insertions (O(n log n)).

**Note:** Rebuilding a max heap follows the same principle with the comparisons reversed: the parent is swapped with its larger child while it is smaller than that child.

### Pictorial Representation of Rebuild Heap
<img src="images/rebuild-min-heap.svg" alt="Rebuilding a min heap after extracting the root 2: the last element 7 moves to the root, is swapped with its smaller child 3, then with its child 5"/>
