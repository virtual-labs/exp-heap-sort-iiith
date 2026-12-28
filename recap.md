### What are Heaps (Min-Heaps)?

A heap is a complete binary tree: every level is full except possibly the last, which is filled from left to right. In a **min-heap**, every element is smaller than or equal to both its children, so the smallest element is always at the top (the root). A heap allows insertion and deletion in O(log n) time. A heap can be built from an array fastest in O(n) time.

**Note:** A **max-heap** is built on the same principle with the comparison reversed: every element is greater than or equal to both its children, so the largest element is at the root.

### How to Sort

Sorting an array using a min-heap involves the following steps.

   - **Insert** all elements from the array into the heap.
   - **Extract** the smallest element (the root) each time and place it in the next position of the sorted output, until the heap is empty.

For this, we want to learn the Insert and Extract Min operations on the heap. Repeated Insert and Extract Min will result in an array sorted in ascending order in O(n log n) time.

**Note:** With a max-heap, the same steps extract the largest element each time. Placing each extracted maximum at the end of the array itself gives ascending order without a separate output array (in-place Heap Sort).
