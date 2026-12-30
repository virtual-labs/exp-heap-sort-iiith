 
<iframe src="https://www.youtube.com/embed/PSDztNb-b8k" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

### So what is Heap Sort?
Recall that Heap Sort only uses insert and extract to sort an array. We have learnt both these operations; now we will use them together to get an array in increasing order.

   - Insert all n elements into a min heap (Build Heap).
   - Repeatedly extract the smallest element (the root) and place it in the next position of the sorted output, until the heap is empty.

Building the heap takes O(n log n) time with repeated insertion (O(n) with the bottom-up method), and each of the n extractions takes O(log n) time, so Heap Sort runs in O(n log n) time. Using a separate sorted output array needs O(n) extra space.

**Note:** Heap Sort with a max heap works on the same principle with the comparisons reversed. Each extracted maximum is swapped with the last element of the heap, so the sorted part grows from the end of the same array. This in-place version, the one usually given in textbooks, needs only O(1) extra space and also produces ascending order.

