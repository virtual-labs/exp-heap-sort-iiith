### Theory of Insert Heap

In a min heap the parent node is always less than or equal to both its children, so the smallest element is at the root. In a max heap the parent node is always greater than or equal to both its children. This experiment uses a min heap.

### Algorithmic Description of Insert Heap

Building a heap is a process through which an array of elements in any given order is converted to a min heap (or a max heap).
The following are the steps to insert an element into a min heap:

   - Place the new element at the first empty leaf position (the end of the array).
   - Compare the new element with its parent.
   - If the new element is smaller than its parent, the min heap property is violated, so swap them.
   - Repeat the comparison from the new position until the element is greater than or equal to its parent, or it reaches the root (shift up).

To build a heap from an input array A of n elements, the elements are inserted one by one. Each insertion takes O(log n) time, so building a heap this way takes O(n log n) time.

**Note:** A max heap is built on the same principle with the comparison reversed: the new element moves up while it is larger than its parent.

### Pictorial Representation of Insert Heap Operation
<img src="images/insert-min-heap.svg" alt="Inserting 3 into a min heap: 3 is placed at the next leaf, swapped with its parent 9, then swapped with the root 5, and becomes the new root"/>
