### Theory of Extract Min Operation

In a min heap the smallest element is always at the root. The Extract Min operation removes it and then restores the heap:

   - Remove the root (the top-most node), which is the smallest element. In Heap Sort it is placed in the next position of the sorted output.
   - Move the last element of the heap to the root, and reduce the heap size by one.
   - Push the new root down: compare it with its children and, if it is larger than the smaller child, swap it with that child.
   - Repeat from the new position until the element is smaller than or equal to both its children, or it becomes a leaf.

Extract Min takes O(log n) time, because the element moves down one level with each swap.

**Note:** Extract Max on a max heap works on the same principle with the comparisons reversed: the root is the largest element, and the new root is swapped with its larger child while it is smaller than that child.

### Pictorial Representation of Extract Min Operation
<img src="images/min-heap.png"/>
