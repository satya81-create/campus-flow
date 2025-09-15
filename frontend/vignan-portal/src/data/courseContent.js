export const courseContent = {
  "Data Structures": {
    "Sorting Algorithms": `Sorting algorithms are fundamental procedures in computer science that arrange elements of a list or array into a specific order, typically numerical or lexicographical, in either ascending or descending fashion. 

The choice of algorithm depends on factors such as the size of the data set, whether stability is required (maintaining the relative order of equal elements), and memory constraints.

Key Concepts:
Time Complexity:



Measures the number of operations an algorithm performs as the input size grows. Expressed using Big O notation (e.g., O(n log n), O(n^2)).

Space Complexity:
Measures the amount of auxiliary memory an algorithm requires.











Stability:
A sorting algorithm is stable if it preserves the relative order of equal elements in the original input.

In-place Sorting:
Algorithms that sort data within the original array without requiring significant additional memory.





Common Sorting Algorithms:
Bubble Sort:
Mechanism: Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. Passes through the list are repeated until no swaps are needed.
Complexity: O(n^2) time, O(1) space.
Characteristics: Simple to understand, but inefficient for large datasets.

Insertion Sort:
Mechanism: Builds the final sorted array one item at a time. It iterates through the input elements and inserts each element into its correct position within the already sorted part of the array.
Complexity: O(n^2) time in worst case, O(n) in best case (nearly sorted data), O(1) space.
Characteristics: Efficient for small datasets or nearly sorted data, stable.

Merge Sort:
Mechanism: A divide-and-conquer algorithm. It recursively divides the unsorted list into n sublists, each containing one element (a list of one element is considered sorted). Then, it repeatedly merges sublists to produce new sorted sublists until there is only one sublist remaining.
Complexity: O(n log n) time, O(n) space.
Characteristics: Efficient for large datasets, stable.

Quick Sort:
Mechanism: Picks a pivot and partitions array around it.
Complexity: O(n log n) average, O(n^2) worst, O(log n) space.
Characteristics: Fast in practice, not stable.

Non-Comparison-Based Sorting:
Counting Sort, Radix Sort, Bucket Sort.

These algorithms offer different trade-offs in terms of performance and suitability for various data types and scenarios.`,
    "Binary Search Tree": `A Binary Search Tree (BST) is ...`,
    "Graph Traversals": `Graph traversal methods include BFS ...`
  },
  "Algorithms": {
    "Dynamic Programming": `Dynamic Programming is ...`,
    "Greedy": `Greedy algorithms make the locally optimal choice ...`
  }
};
