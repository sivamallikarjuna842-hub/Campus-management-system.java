# Java DSA Implementation - Complete Code Examples

## 1. Custom LinkedList Implementation

```java
// LinkedList.java
public class LinkedList<T> implements Iterable<T> {
    private Node<T> head;
    private int size;

    private static class Node<T> {
        T data;
        Node<T> next;

        Node(T data) {
            this.data = data;
        }
    }

    public LinkedList() {
        this.head = null;
        this.size = 0;
    }

    // Insert at beginning - O(1)
    public void insertFirst(T data) {
        Node<T> newNode = new Node<>(data);
        newNode.next = head;
        head = newNode;
        size++;
    }

    // Insert at end - O(n)
    public void insertLast(T data) {
        if (head == null) {
            insertFirst(data);
            return;
        }
        Node<T> current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = new Node<>(data);
        size++;
    }

    // Insert at position - O(n)
    public void insertAt(int index, T data) {
        if (index < 0 || index > size) {
            throw new IndexOutOfBoundsException("Invalid index");
        }
        if (index == 0) {
            insertFirst(data);
            return;
        }
        Node<T> current = head;
        for (int i = 0; i < index - 1; i++) {
            current = current.next;
        }
        Node<T> newNode = new Node<>(data);
        newNode.next = current.next;
        current.next = newNode;
        size++;
    }

    // Delete first - O(1)
    public T deleteFirst() {
        if (head == null) {
            throw new NoSuchElementException("List is empty");
        }
        T data = head.data;
        head = head.next;
        size--;
        return data;
    }

    // Delete at position - O(n)
    public T deleteAt(int index) {
        if (index < 0 || index >= size) {
            throw new IndexOutOfBoundsException("Invalid index");
        }
        if (index == 0) {
            return deleteFirst();
        }
        Node<T> current = head;
        for (int i = 0; i < index - 1; i++) {
            current = current.next;
        }
        T data = current.next.data;
        current.next = current.next.next;
        size--;
        return data;
    }

    // Search - O(n)
    public int indexOf(T data) {
        Node<T> current = head;
        int index = 0;
        while (current != null) {
            if (current.data.equals(data)) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1;
    }

    // Reverse - O(n)
    public void reverse() {
        Node<T> prev = null;
        Node<T> current = head;
        while (current != null) {
            Node<T> next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        head = prev;
    }

    // Get element - O(n)
    public T get(int index) {
        if (index < 0 || index >= size) {
            throw new IndexOutOfBoundsException("Invalid index");
        }
        Node<T> current = head;
        for (int i = 0; i < index; i++) {
            current = current.next;
        }
        return current.data;
    }

    public int size() {
        return size;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    @Override
    public Iterator<T> iterator() {
        return new Iterator<T>() {
            Node<T> current = head;

            @Override
            public boolean hasNext() {
                return current != null;
            }

            @Override
            public T next() {
                T data = current.data;
                current = current.next;
                return data;
            }
        };
    }
}
```

---

## 2. Binary Search Tree Implementation

```java
// BinarySearchTree.java
public class BinarySearchTree<T extends Comparable<T>> {
    private Node<T> root;
    private int size;

    private static class Node<T> {
        T data;
        Node<T> left;
        Node<T> right;
        int height;

        Node(T data) {
            this.data = data;
            this.height = 1;
        }
    }

    // Insert - O(log n) average, O(n) worst
    public void insert(T data) {
        root = insertRecursive(root, data);
    }

    private Node<T> insertRecursive(Node<T> node, T data) {
        if (node == null) {
            size++;
            return new Node<>(data);
        }

        int cmp = data.compareTo(node.data);
        if (cmp < 0) {
            node.left = insertRecursive(node.left, data);
        } else if (cmp > 0) {
            node.right = insertRecursive(node.right, data);
        } else {
            return node; // Duplicate
        }

        node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
        return node;
    }

    // Search - O(log n) average, O(n) worst
    public boolean contains(T data) {
        return searchRecursive(root, data) != null;
    }

    private Node<T> searchRecursive(Node<T> node, T data) {
        if (node == null) {
            return null;
        }

        int cmp = data.compareTo(node.data);
        if (cmp < 0) {
            return searchRecursive(node.left, data);
        } else if (cmp > 0) {
            return searchRecursive(node.right, data);
        } else {
            return node;
        }
    }

    // Delete - O(log n) average, O(n) worst
    public void delete(T data) {
        root = deleteRecursive(root, data);
    }

    private Node<T> deleteRecursive(Node<T> node, T data) {
        if (node == null) {
            return null;
        }

        int cmp = data.compareTo(node.data);
        if (cmp < 0) {
            node.left = deleteRecursive(node.left, data);
        } else if (cmp > 0) {
            node.right = deleteRecursive(node.right, data);
        } else {
            size--;
            // Case 1: No children
            if (node.left == null && node.right == null) {
                return null;
            }
            // Case 2: One child
            if (node.left == null) {
                return node.right;
            }
            if (node.right == null) {
                return node.left;
            }
            // Case 3: Two children
            Node<T> minRight = findMin(node.right);
            node.data = minRight.data;
            node.right = deleteRecursive(node.right, minRight.data);
        }

        node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
        return node;
    }

    // Find minimum - O(log n)
    public T findMin() {
        if (root == null) {
            throw new NoSuchElementException("Tree is empty");
        }
        return findMin(root).data;
    }

    private Node<T> findMin(Node<T> node) {
        while (node.left != null) {
            node = node.left;
        }
        return node;
    }

    // Find maximum - O(log n)
    public T findMax() {
        if (root == null) {
            throw new NoSuchElementException("Tree is empty");
        }
        return findMax(root).data;
    }

    private Node<T> findMax(Node<T> node) {
        while (node.right != null) {
            node = node.right;
        }
        return node;
    }

    // In-order traversal - O(n)
    public List<T> inOrder() {
        List<T> result = new ArrayList<>();
        inOrderRecursive(root, result);
        return result;
    }

    private void inOrderRecursive(Node<T> node, List<T> result) {
        if (node != null) {
            inOrderRecursive(node.left, result);
            result.add(node.data);
            inOrderRecursive(node.right, result);
        }
    }

    // Pre-order traversal - O(n)
    public List<T> preOrder() {
        List<T> result = new ArrayList<>();
        preOrderRecursive(root, result);
        return result;
    }

    private void preOrderRecursive(Node<T> node, List<T> result) {
        if (node != null) {
            result.add(node.data);
            preOrderRecursive(node.left, result);
            preOrderRecursive(node.right, result);
        }
    }

    // Level-order traversal (BFS) - O(n)
    public List<T> levelOrder() {
        List<T> result = new ArrayList<>();
        if (root == null) {
            return result;
        }
        Queue<Node<T>> queue = new LinkedList<>();
        queue.offer(root);
        while (!queue.isEmpty()) {
            Node<T> node = queue.poll();
            result.add(node.data);
            if (node.left != null) {
                queue.offer(node.left);
            }
            if (node.right != null) {
                queue.offer(node.right);
            }
        }
        return result;
    }

    private int getHeight(Node<T> node) {
        return node == null ? 0 : node.height;
    }

    public int size() {
        return size;
    }

    public boolean isEmpty() {
        return size == 0;
    }
}
```

---

## 3. Graph Implementation with Algorithms

```java
// Graph.java
public class Graph<T> {
    private Map<T, List<T>> adjacencyList;
    private boolean isDirected;

    public Graph(boolean isDirected) {
        this.adjacencyList = new HashMap<>();
        this.isDirected = isDirected;
    }

    // Add vertex - O(1)
    public void addVertex(T vertex) {
        adjacencyList.putIfAbsent(vertex, new ArrayList<>());
    }

    // Add edge - O(1)
    public void addEdge(T source, T destination) {
        addVertex(source);
        addVertex(destination);
        adjacencyList.get(source).add(destination);

        if (!isDirected) {
            adjacencyList.get(destination).add(source);
        }
    }

    // BFS - O(V + E)
    public List<T> bfs(T start) {
        List<T> result = new ArrayList<>();
        Set<T> visited = new HashSet<>();
        Queue<T> queue = new LinkedList<>();

        queue.offer(start);
        visited.add(start);

        while (!queue.isEmpty()) {
            T vertex = queue.poll();
            result.add(vertex);

            for (T neighbor : adjacencyList.getOrDefault(vertex, new ArrayList<>())) {
                if (!visited.contains(neighbor)) {
                    queue.offer(neighbor);
                    visited.add(neighbor);
                }
            }
        }
        return result;
    }

    // DFS - O(V + E)
    public List<T> dfs(T start) {
        List<T> result = new ArrayList<>();
        Set<T> visited = new HashSet<>();
        dfsRecursive(start, visited, result);
        return result;
    }

    private void dfsRecursive(T vertex, Set<T> visited, List<T> result) {
        visited.add(vertex);
        result.add(vertex);

        for (T neighbor : adjacencyList.getOrDefault(vertex, new ArrayList<>())) {
            if (!visited.contains(neighbor)) {
                dfsRecursive(neighbor, visited, result);
            }
        }
    }

    // Check if path exists - O(V + E)
    public boolean hasPath(T source, T destination) {
        Set<T> visited = new HashSet<>();
        return dfsPath(source, destination, visited);
    }

    private boolean dfsPath(T current, T destination, Set<T> visited) {
        if (current.equals(destination)) {
            return true;
        }
        visited.add(current);

        for (T neighbor : adjacencyList.getOrDefault(current, new ArrayList<>())) {
            if (!visited.contains(neighbor)) {
                if (dfsPath(neighbor, destination, visited)) {
                    return true;
                }
            }
        }
        return false;
    }

    public int size() {
        return adjacencyList.size();
    }

    public boolean isEmpty() {
        return adjacencyList.isEmpty();
    }
}
```

---

## 4. Custom HashMap/HashTable Implementation

```java
// HashTable.java
public class HashTable<K, V> {
    private static final int DEFAULT_CAPACITY = 16;
    private static final float LOAD_FACTOR = 0.75f;

    private Entry<K, V>[] table;
    private int size;

    @SuppressWarnings("unchecked")
    public HashTable() {
        this.table = new Entry[DEFAULT_CAPACITY];
        this.size = 0;
    }

    private static class Entry<K, V> {
        K key;
        V value;
        Entry<K, V> next;

        Entry(K key, V value) {
            this.key = key;
            this.value = value;
        }
    }

    // Put - O(1) average, O(n) worst
    public void put(K key, V value) {
        if (size >= table.length * LOAD_FACTOR) {
            resize();
        }

        int hash = hash(key);
        int index = hash & (table.length - 1);

        Entry<K, V> entry = table[index];
        while (entry != null) {
            if (entry.key.equals(key)) {
                entry.value = value;
                return;
            }
            entry = entry.next;
        }

        Entry<K, V> newEntry = new Entry<>(key, value);
        newEntry.next = table[index];
        table[index] = newEntry;
        size++;
    }

    // Get - O(1) average, O(n) worst
    public V get(K key) {
        int hash = hash(key);
        int index = hash & (table.length - 1);

        Entry<K, V> entry = table[index];
        while (entry != null) {
            if (entry.key.equals(key)) {
                return entry.value;
            }
            entry = entry.next;
        }
        return null;
    }

    // Remove - O(1) average, O(n) worst
    public V remove(K key) {
        int hash = hash(key);
        int index = hash & (table.length - 1);

        Entry<K, V> entry = table[index];
        Entry<K, V> prev = null;

        while (entry != null) {
            if (entry.key.equals(key)) {
                if (prev == null) {
                    table[index] = entry.next;
                } else {
                    prev.next = entry.next;
                }
                size--;
                return entry.value;
            }
            prev = entry;
            entry = entry.next;
        }
        return null;
    }

    // Contains key - O(1) average, O(n) worst
    public boolean containsKey(K key) {
        return get(key) != null;
    }

    @SuppressWarnings("unchecked")
    private void resize() {
        Entry<K, V>[] oldTable = table;
        table = new Entry[oldTable.length * 2];
        size = 0;

        for (Entry<K, V> entry : oldTable) {
            while (entry != null) {
                put(entry.key, entry.value);
                entry = entry.next;
            }
        }
    }

    private int hash(K key) {
        return key == null ? 0 : key.hashCode();
    }

    public int size() {
        return size;
    }

    public boolean isEmpty() {
        return size == 0;
    }
}
```

---

## 5. Sorting Algorithms

```java
// Sorting.java
public class Sorting {

    // QuickSort - O(n log n) average, O(n²) worst
    public static <T extends Comparable<T>> void quickSort(List<T> list) {
        if (list.isEmpty()) return;
        quickSortRecursive(list, 0, list.size() - 1);
    }

    private static <T extends Comparable<T>> void quickSortRecursive(
            List<T> list, int low, int high) {
        if (low < high) {
            int pi = partition(list, low, high);
            quickSortRecursive(list, low, pi - 1);
            quickSortRecursive(list, pi + 1, high);
        }
    }

    private static <T extends Comparable<T>> int partition(
            List<T> list, int low, int high) {
        T pivot = list.get(high);
        int i = low - 1;

        for (int j = low; j < high; j++) {
            if (list.get(j).compareTo(pivot) < 0) {
                i++;
                Collections.swap(list, i, j);
            }
        }
        Collections.swap(list, i + 1, high);
        return i + 1;
    }

    // MergeSort - O(n log n) all cases
    public static <T extends Comparable<T>> void mergeSort(List<T> list) {
        if (list.size() <= 1) return;
        mergeSortRecursive(list, 0, list.size() - 1);
    }

    private static <T extends Comparable<T>> void mergeSortRecursive(
            List<T> list, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSortRecursive(list, left, mid);
            mergeSortRecursive(list, mid + 1, right);
            merge(list, left, mid, right);
        }
    }

    private static <T extends Comparable<T>> void merge(
            List<T> list, int left, int mid, int right) {
        List<T> leftPart = new ArrayList<>(list.subList(left, mid + 1));
        List<T> rightPart = new ArrayList<>(list.subList(mid + 1, right + 1));

        int i = 0, j = 0, k = left;

        while (i < leftPart.size() && j < rightPart.size()) {
            if (leftPart.get(i).compareTo(rightPart.get(j)) <= 0) {
                list.set(k++, leftPart.get(i++));
            } else {
                list.set(k++, rightPart.get(j++));
            }
        }

        while (i < leftPart.size()) {
            list.set(k++, leftPart.get(i++));
        }

        while (j < rightPart.size()) {
            list.set(k++, rightPart.get(j++));
        }
    }

    // HeapSort - O(n log n) all cases
    public static <T extends Comparable<T>> void heapSort(List<T> list) {
        int n = list.size();

        // Build max heap
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(list, n, i);
        }

        // Extract elements from heap
        for (int i = n - 1; i > 0; i--) {
            Collections.swap(list, 0, i);
            heapify(list, i, 0);
        }
    }

    private static <T extends Comparable<T>> void heapify(
            List<T> list, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && list.get(left).compareTo(list.get(largest)) > 0) {
            largest = left;
        }

        if (right < n && list.get(right).compareTo(list.get(largest)) > 0) {
            largest = right;
        }

        if (largest != i) {
            Collections.swap(list, i, largest);
            heapify(list, n, largest);
        }
    }
}
```

---

## 6. Searching Algorithms

```java
// Searching.java
public class Searching {

    // Binary Search - O(log n)
    public static <T extends Comparable<T>> int binarySearch(List<T> list, T target) {
        int left = 0, right = list.size() - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            int cmp = target.compareTo(list.get(mid));

            if (cmp == 0) {
                return mid;
            } else if (cmp < 0) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        return -1;
    }

    // Linear Search - O(n)
    public static <T extends Comparable<T>> int linearSearch(List<T> list, T target) {
        for (int i = 0; i < list.size(); i++) {
            if (list.get(i).equals(target)) {
                return i;
            }
        }
        return -1;
    }

    // Find first occurrence - O(log n)
    public static <T extends Comparable<T>> int findFirst(List<T> list, T target) {
        int index = binarySearch(list, target);
        if (index == -1) return -1;

        while (index > 0 && list.get(index - 1).compareTo(target) == 0) {
            index--;
        }
        return index;
    }

    // Find last occurrence - O(log n)
    public static <T extends Comparable<T>> int findLast(List<T> list, T target) {
        int index = binarySearch(list, target);
        if (index == -1) return -1;

        while (index < list.size() - 1 && list.get(index + 1).compareTo(target) == 0) {
            index++;
        }
        return index;
    }
}
```

---

## 7. Campus-Specific Algorithms

```java
// PerformancePredictionAlgorithm.java
public class PerformancePredictionAlgorithm {

    /**
     * Predict student performance using weighted average
     * and historical trend analysis
     */
    public static double predictPerformance(List<Double> historicalScores) {
        if (historicalScores.isEmpty()) {
            return 0.0;
        }

        double weightedSum = 0.0;
        double weightSum = 0.0;

        // Most recent scores have higher weight
        for (int i = 0; i < historicalScores.size(); i++) {
            double weight = (i + 1) / (double) historicalScores.size();
            weightedSum += historicalScores.get(i) * weight;
            weightSum += weight;
        }

        return weightedSum / weightSum;
    }

    /**
     * Identify at-risk students using performance threshold
     */
    public static List<String> identifyAtRiskStudents(
            Map<String, List<Double>> studentScores,
            double threshold) {
        List<String> atRiskStudents = new ArrayList<>();

        for (Map.Entry<String, List<Double>> entry : studentScores.entrySet()) {
            double predicted = predictPerformance(entry.getValue());
            if (predicted < threshold) {
                atRiskStudents.add(entry.getKey());
            }
        }

        return atRiskStudents;
    }
}

// TimeSlotSchedulingAlgorithm.java
public class TimeSlotSchedulingAlgorithm {

    /**
     * Find optimal time slots avoiding conflicts
     * using greedy algorithm
     */
    public static List<TimeSlot> scheduleClasses(
            List<Course> courses,
            List<TimeSlot> availableSlots) {
        List<TimeSlot> schedule = new ArrayList<>();

        // Sort courses by duration (longest first)
        courses.sort((c1, c2) -> Integer.compare(c2.getDuration(), c1.getDuration()));

        for (Course course : courses) {
            TimeSlot slot = findOptimalSlot(course, availableSlots, schedule);
            if (slot != null) {
                schedule.add(slot);
                availableSlots.remove(slot);
            }
        }

        return schedule;
    }

    private static TimeSlot findOptimalSlot(
            Course course,
            List<TimeSlot> availableSlots,
            List<TimeSlot> schedule) {
        for (TimeSlot slot : availableSlots) {
            if (isCompatible(slot, schedule) && slot.canAccommodate(course)) {
                return slot;
            }
        }
        return null;
    }

    private static boolean isCompatible(TimeSlot slot, List<TimeSlot> schedule) {
        for (TimeSlot scheduled : schedule) {
            if (slot.overlaps(scheduled)) {
                return false;
            }
        }
        return true;
    }
}

// StudentGroupingAlgorithm.java
public class StudentGroupingAlgorithm {

    /**
     * Group students by performance using clustering algorithm
     */
    public static Map<String, List<Student>> groupStudentsByPerformance(
            List<Student> students) {
        Map<String, List<Student>> groups = new HashMap<>();
        groups.put("high", new ArrayList<>());
        groups.put("medium", new ArrayList<>());
        groups.put("low", new ArrayList<>());

        for (Student student : students) {
            double cgpa = student.getCgpa();
            if (cgpa >= 8.0) {
                groups.get("high").add(student);
            } else if (cgpa >= 6.5) {
                groups.get("medium").add(student);
            } else {
                groups.get("low").add(student);
            }
        }

        return groups;
    }

    /**
     * Find optimal mentor-mentee pairs
     */
    public static List<Pair<Student, Student>> createMentorPairs(
            List<Student> students) {
        List<Student> highPerformers = new ArrayList<>();
        List<Student> lowPerformers = new ArrayList<>();

        for (Student s : students) {
            if (s.getCgpa() >= 8.0) {
                highPerformers.add(s);
            } else if (s.getCgpa() < 6.5) {
                lowPerformers.add(s);
            }
        }

        List<Pair<Student, Student>> pairs = new ArrayList<>();
        for (int i = 0; i < Math.min(highPerformers.size(), lowPerformers.size()); i++) {
            pairs.add(new Pair<>(highPerformers.get(i), lowPerformers.get(i)));
        }

        return pairs;
    }
}
```

---

## 8. Repository with Complex Queries

```java
// StudentRepository.java
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT s FROM Student s WHERE s.name LIKE %:query% OR s.email LIKE %:query%")
    List<Student> searchByNameOrEmail(@Param("query") String query);

    @Query("SELECT s FROM Student s WHERE s.cgpa >= :cgpa ORDER BY s.cgpa DESC")
    List<Student> findByMinimumCGPA(@Param("cgpa") Double cgpa);

    @Query("SELECT AVG(s.cgpa) FROM Student s")
    Double getAverageCGPA();

    @Query("SELECT COUNT(s) FROM Student s WHERE s.status = :status")
    long countByStatus(@Param("status") StudentStatus status);

    @Query(value = "SELECT s.*, COUNT(a.id) as attendance_count " +
           "FROM students s LEFT JOIN attendance a ON s.id = a.student_id " +
           "GROUP BY s.id ORDER BY attendance_count DESC", nativeQuery = true)
    List<Object[]> getStudentAttendanceStats();

    List<Student> findByDepartment(String department);

    List<Student> findByCgpaGreaterThanEqualOrderByCgpaDesc(Double cgpa);
}
```

---

## Time Complexity Summary

```
Data Structure Complexities:
================================

LinkedList:
- Insert at beginning:     O(1)
- Insert at end:           O(n)
- Insert at position:      O(n)
- Delete:                  O(n)
- Search:                  O(n)
- Reverse:                 O(n)

BinarySearchTree:
- Insert:                  O(log n) avg, O(n) worst
- Search:                  O(log n) avg, O(n) worst
- Delete:                  O(log n) avg, O(n) worst
- Traversal:               O(n)

Graph:
- BFS:                     O(V + E)
- DFS:                     O(V + E)
- Path finding:            O(V + E)

HashTable:
- Put:                     O(1) avg, O(n) worst
- Get:                     O(1) avg, O(n) worst
- Remove:                  O(1) avg, O(n) worst
- Contains:                O(1) avg, O(n) worst

Sorting:
- QuickSort:               O(n log n) avg, O(n²) worst
- MergeSort:               O(n log n) all cases
- HeapSort:                O(n log n) all cases

Searching:
- BinarySearch:            O(log n) - requires sorted array
- LinearSearch:            O(n)
```

---

This implementation provides strong DSA knowledge crucial for full-stack development!
