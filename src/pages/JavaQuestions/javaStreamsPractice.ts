import type { QuestionItem } from "./JavaQuestions";

export interface JavaStreamsQuestion extends QuestionItem {
  id: number;
  difficulty: JavaStreamsDifficulty;
  expectedCollector: string;
  inputContext: string;
  starterCode: string;
  sampleInput?: string;
  expectedOutput?: string;
  answerCode?: string;
  java8AnswerCode?: string;
  java21AnswerCode?: string;
}

export type JavaStreamsDifficulty = "Easy" | "Medium" | "Hard";
type JavaStreamsInputKind =
  | "departments"
  | "employeeMap"
  | "employees"
  | "intArray"
  | "namesAndAges"
  | "nestedNumbers"
  | "numbers"
  | "orders"
  | "scores"
  | "sentence"
  | "salaries"
  | "skills"
  | "strings"
  | "students"
  | "text"
  | "words";

const getDifficulty = (pattern: string): JavaStreamsDifficulty => {
  const patternNumber = Number(pattern.match(/^Pattern (\d+):/)?.[1]);
  if ([4, 8, 12].includes(patternNumber)) return "Hard";
  if ([3, 5, 7, 9, 10, 11].includes(patternNumber)) return "Medium";
  return "Easy";
};

type RawStreamsQuestion = Pick<
  QuestionItem,
  "question" | "pattern" | "hint"
> & {
  expectedCollector?: string;
  answerCode?: string;
  // Set on questions that are self-contained instead of using the lookup maps.
  inputKind?: JavaStreamsInputKind;
  difficulty?: JavaStreamsDifficulty;
  output?: string;
};

const rawQuestions: RawStreamsQuestion[] = [
  {
    question:
      "Group Employee records by their department (Employee.getDept()).",
    pattern: "Pattern 1: Group by key",
    hint: "Use groupingBy with the department as the key. It creates one bucket per department.",
  },
  {
    question: "Count Employee records per department (Employee.getDept()).",
    pattern: "Pattern 2: Group and count",
    hint: "Use groupingBy with counting as the downstream collector.",
  },
  {
    question: "Find the average salary per department.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "Compose groupingBy with averagingDouble on salary.",
  },
  {
    question: "Find the highest-paid employee in each department.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "Group by department and use maxBy with a salary comparator downstream.",
  },
  {
    question: "Find the total salary cost per department.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "Group by department and use summingDouble on salary downstream.",
  },
  {
    question: "Group words by their length.",
    pattern: "Pattern 1: Group by key",
    hint: "Use groupingBy with String::length as the classifier.",
  },
  {
    question: "Group employees by decade of age (20s, 30s, 40s, ...).",
    pattern: "Pattern 1: Group by key",
    hint: "Compute an age-decade key (age / 10 * 10), then group by that key.",
  },
  {
    question: "Find the department with the most employees.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "Count employees per department, then select the map entry with the largest count.",
  },
  {
    question: "Group students by grade (A/B/C) computed from their score.",
    pattern: "Pattern 1: Group by key",
    hint: "Make the score-to-grade function the groupingBy classifier.",
  },
  {
    question:
      "Count how many employees are above and below the company average salary.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "Compute the average first, then compare each salary with it and count each side.",
  },
  {
    question: "Find the first repeating character in a string.",
    pattern: "Pattern 4: Preserve encounter order",
    hint: "Count characters into a LinkedHashMap, then find the first entry with a count greater than one.",
  },
  {
    question: "Find the first non-repeating character in a string.",
    pattern: "Pattern 4: Preserve encounter order",
    hint: "Count characters into a LinkedHashMap, then find the first entry with a count of one.",
  },
  {
    question:
      "Group numbers by parity (even/odd), preserving first-seen order within each group.",
    pattern: "Pattern 4: Preserve encounter order",
    hint: "Use groupingBy with a LinkedHashMap supplier; choose the key from whether a number is even or odd.",
  },
  {
    question: "Build a map of employee id to employee name.",
    pattern: "Pattern 5: Lookup with toMap",
    hint: "Use toMap with the id as key and name as value. Consider what duplicate ids should do.",
  },
  {
    question:
      "Build a map of department to total salary, handling duplicate departments with a merge function.",
    pattern: "Pattern 5: Lookup with toMap",
    hint: "Use toMap with department and salary mappings, and Double::sum as the merge function.",
  },
  {
    question:
      "Given two equal-length lists (names and ages), build a Map<String, Integer>.",
    pattern: "Pattern 5: Lookup with toMap",
    hint: "Pair elements by index, then collect each name-age pair into a map.",
  },
  {
    question:
      "Convert employees to Map<Integer, Employee> and detect duplicate ids (the conversion should throw).",
    pattern: "Pattern 5: Lookup with toMap",
    hint: "Use toMap with id as the key and the employee as the value; omit a merge function so duplicates throw.",
  },
  {
    question: "Partition employees into those earning above and below 60000.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "Use partitioningBy with the salary > 60000 predicate.",
  },
  {
    question: "Partition a list of integers into primes and non-primes.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "Write an isPrime predicate and pass it to partitioningBy.",
  },
  {
    question: "Partition words into palindromes and non-palindromes.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "Compare each word with its reverse inside a partitioningBy predicate.",
  },
  {
    question:
      "Flatten a List<List<Integer>> into one sorted list with duplicates removed.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Use flatMap(List::stream), then distinct and sorted before collecting.",
  },
  {
    question:
      "Get the distinct set of all skills across employees, where each employee has a List<String> skills.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Map each employee to their skills stream with flatMap, then distinct and collect to a set.",
  },
  {
    question:
      "Flatten a Map<String, List<Employee>> into one list sorted by salary.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Stream the map values, flatMap their employee lists, then sort by salary.",
  },
  {
    question:
      "Split a sentence into words, then flatten into all distinct characters used.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Turn words into character streams with flatMap, then apply distinct.",
  },
  {
    question: "Find the second-highest salary.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Remove duplicate salaries, sort descending, skip one, and take the next value.",
  },
  {
    question: "Find the third-lowest score in a list of exam scores.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort distinct scores ascending, skip two, and take the next value.",
  },
  {
    question: "Find the top three most frequent words.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Count words into a map, then sort entries by count descending and limit to three.",
  },
  {
    question: "Find the youngest employee in each department.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Group by department and select the employee with minimum age in each group.",
  },
  {
    question: "Find the total number of characters across all words.",
    pattern: "Pattern 9: Reduction",
    hint: "Map words to their lengths and sum with mapToInt.",
  },
  {
    question: "Find the longest word in a list of strings.",
    pattern: "Pattern 9: Reduction",
    hint: "Use max with a comparator based on String::length.",
  },
  {
    question:
      "Concatenate employee names with reduce (not joining), then explain why joining is better here.",
    pattern: "Pattern 9: Reduction",
    hint: "Reduce from an empty string; then compare with Collectors.joining, which is clearer and avoids repeated string concatenation.",
  },
  {
    question: "Find the product of all numbers in a list using reduce.",
    pattern: "Pattern 9: Reduction",
    hint: "Use 1 as the identity value and multiply each number into the accumulator.",
  },
  {
    question:
      "Find the employee with the maximum (salary - age) using a custom Comparator.",
    pattern: "Pattern 9: Reduction",
    hint: "Use max with a comparator whose key is salary minus age.",
  },
  {
    question:
      "Sort employees by department, then by salary descending within each department.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Chain comparing department with thenComparing salary in reverse order.",
  },
  {
    question: "Sort strings by length, then alphabetically for ties.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Build a comparator by length, then chain natural string order.",
  },
  {
    question:
      "Sort a Map<String, List<Employee>> by the size of its value lists, descending.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Stream the map entries and compare each value list's size in reverse order.",
  },
  {
    question:
      "Return distinct employees by id when equals() is not overridden.",
    pattern: "Pattern 11: Distinct by key",
    hint: "Collect to a map keyed by id, keep the first value on collisions, and use LinkedHashMap to preserve encounter order.",
  },
  {
    question:
      "Given orders with a customerId, keep the first order seen for each customer.",
    pattern: "Pattern 11: Distinct by key",
    hint: "Use toMap keyed by customerId with a merge function that keeps the existing value.",
  },
  {
    question:
      "Find the first repeating character again; justify in one line why this is not a good pure-stream candidate.",
    pattern: "Pattern 12: Recognize stateful scans",
    hint: "A first-seen scan needs prior-element state; prefer a loop or ordered frequency map over mutable state in a stream filter.",
  },
  {
    question:
      "Compute a running total (cumulative sum) of a list of numbers; explain why streams alone do not do this cleanly without external state.",
    pattern: "Pattern 12: Recognize stateful scans",
    hint: "A running total depends on previous elements; use a loop or a purpose-built collector rather than a stateful lambda.",
  },
  {
    question:
      "Find the longest substring without repeating characters; identify why this needs a loop/sliding window, not a stream one-liner.",
    pattern: "Pattern 12: Recognize stateful scans",
    hint: "The sliding window updates based on previously seen characters, so an explicit loop is the clearer tool.",
  },
  {
    question: "Join employee names into 'Alice, Bob, Carol'.",
    pattern: "Pattern 13: String joining",
    hint: "Map employees to names and collect with joining using a comma-space delimiter.",
  },
  {
    question:
      "Join department names into '[HR | Eng | Sales]' using a custom prefix, suffix, and delimiter.",
    pattern: "Pattern 13: String joining",
    hint: "Use joining with delimiter ' | ', prefix '[', and suffix ']'.",
  },
  {
    question: "Check whether any employee earns more than 100000.",
    pattern: "Pattern 14: Match and count",
    hint: "Use anyMatch with the salary > 100000 predicate.",
  },
  {
    question: "Check whether all employees earn above 30000.",
    pattern: "Pattern 14: Match and count",
    hint: "Use allMatch with the salary > 30000 predicate.",
  },
  {
    question: "Count how many words start with a vowel.",
    pattern: "Pattern 14: Match and count",
    hint: "Filter by whether the first character is a vowel, then count.",
  },
  {
    question:
      "Get minimum, maximum, average, and count of salaries in one pass.",
    pattern: "Pattern 15: Summary statistics",
    hint: "Map salaries to a DoubleStream and call summaryStatistics once.",
  },
  {
    question: "Get summary statistics of word lengths.",
    pattern: "Pattern 15: Summary statistics",
    hint: "Map words to their integer lengths and collect IntSummaryStatistics.",
  },
  {
    question:
      "Given int[] arr, find its sum and average without boxing to Integer.",
    pattern: "Pattern 16: Primitive streams",
    hint: "Use Arrays.stream(int[]) to get an IntStream; use its numeric operations without boxing.",
  },
  {
    question: "Return department names as a sorted TreeSet with no duplicates.",
    pattern: "Pattern 17: Collect into a structure",
    hint: "Map employees to department names and collect with toCollection(TreeSet::new).",
  },
  {
    question: "Find students whose first name starts with A, ignoring case.",
    pattern: "Pattern 14: Match and filter",
    hint: "Filter by a lower-cased name prefix.",
    expectedCollector: "filter + toList()",
    answerCode:
      'List<Student> result = students.stream().filter(student -> student.getName().toLowerCase(Locale.ROOT).startsWith("a")).toList();\nSystem.out.println(result);',
  },
  {
    question:
      "Group Student records by their department (Student.getDepartment()).",
    pattern: "Pattern 1: Group by key",
    hint: "Use the department as the groupingBy classifier.",
    expectedCollector: "groupingBy(Student::getDepartment)",
    answerCode:
      "Map<String, List<Student>> grouped = students.stream().collect(Collectors.groupingBy(Student::getDepartment));\nSystem.out.println(grouped);",
  },
  {
    question: "Find the total number of students.",
    pattern: "Pattern 14: Match and count",
    hint: "Use count() directly on the student stream.",
    expectedCollector: "count()",
    answerCode:
      "long count = students.stream().count();\nSystem.out.println(count);",
  },
  {
    question: "Return department names alphabetically without duplicates.",
    pattern: "Pattern 17: Collect into a structure",
    hint: "Map to department, then distinct and sort.",
    expectedCollector: "map + distinct + sorted",
    answerCode:
      "List<String> departments = students.stream().map(Student::getDepartment).distinct().sorted().toList();\nSystem.out.println(departments);",
  },
  {
    question: "Count Student records per department (Student.getDepartment()).",
    pattern: "Pattern 2: Group and count",
    hint: "Use groupingBy with counting as the downstream collector.",
    expectedCollector: "groupingBy(Student::getDepartment, counting())",
    answerCode:
      "Map<String, Long> counts = students.stream().collect(Collectors.groupingBy(Student::getDepartment, Collectors.counting()));\nSystem.out.println(counts);",
  },
  {
    question: "Find students whose rank is less than 3.",
    pattern: "Pattern 14: Match and filter",
    hint: "Filter using getRank() < 3.",
    expectedCollector: "filter + toList()",
    answerCode:
      "List<Student> result = students.stream().filter(student -> student.getRank() < 3).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find students whose rank is between 4 and 5 inclusive.",
    pattern: "Pattern 14: Match and filter",
    hint: "Both endpoints are included, so use >= 4 and <= 5.",
    expectedCollector: "filter + toList()",
    answerCode:
      "List<Student> result = students.stream().filter(student -> student.getRank() >= 4 && student.getRank() <= 5).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find the average rank of male and female students.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "Group by gender and average the integer rank.",
    expectedCollector:
      "groupingBy(Student::getGender, averagingInt(Student::getRank))",
    answerCode:
      "Map<String, Double> averageByGender = students.stream().collect(Collectors.groupingBy(Student::getGender, Collectors.averagingInt(Student::getRank)));\nSystem.out.println(averageByGender);",
  },
  {
    question: "Find students who live in KKL and sort them by name.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Filter the city case-insensitively, then sort by Student::getName.",
    expectedCollector:
      "filter + sorted(Comparator.comparing(Student::getName))",
    answerCode:
      'List<Student> result = students.stream().filter(student -> student.getCity().equalsIgnoreCase("kkl")).sorted(Comparator.comparing(Student::getName)).toList();\nSystem.out.println(result);',
  },
  {
    question: "Find the first student whose rank is 2.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Filter by rank and use findFirst; more than one student may share rank 2.",
    expectedCollector: "filter + findFirst()",
    answerCode:
      "Student result = students.stream().filter(student -> student.getRank() == 2).findFirst().orElseThrow();\nSystem.out.println(result);",
  },
  {
    question: "Display the student with the second-highest mark.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort by marks descending, skip the highest, and take the next student.",
    expectedCollector:
      "sorted(Comparator.comparingInt(Student::getMarks).reversed()) + skip(1)",
    answerCode:
      "Student result = students.stream().sorted(Comparator.comparingInt(Student::getMarks).reversed()).skip(1).findFirst().orElseThrow();\nSystem.out.println(result);",
  },
  {
    question: "Sort students by name, then by age.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Chain comparing by name with thenComparingInt by age.",
    expectedCollector:
      "sorted(Comparator.comparing(Student::getName).thenComparingInt(Student::getAge))",
    answerCode:
      "List<Student> result = students.stream().sorted(Comparator.comparing(Student::getName).thenComparingInt(Student::getAge)).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find the string with the minimum length.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Use min with a comparator based on String::length.",
    expectedCollector: "min(Comparator.comparingInt(String::length))",
    answerCode:
      "String result = strings.stream().min(Comparator.comparingInt(String::length)).orElseThrow();\nSystem.out.println(result);",
  },
  {
    question: "Sort students by rank in ascending order.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Use sorted with Comparator.comparingInt(Student::getRank).",
    expectedCollector: "sorted(Comparator.comparingInt(Student::getRank))",
    answerCode:
      "List<Student> result = students.stream().sorted(Comparator.comparingInt(Student::getRank)).toList();\nSystem.out.println(result);",
  },
  {
    question:
      "Return each duplicated integer once, preserving first-seen order.",
    pattern: "Pattern 4: Preserve encounter order",
    hint: "Count with a LinkedHashMap, then keep entries whose count exceeds one.",
    expectedCollector:
      "groupingBy(identity(), LinkedHashMap::new, counting()) + filter",
    answerCode:
      "List<Integer> result = numbers.stream().collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting())).entrySet().stream().filter(entry -> entry.getValue() > 1).map(Map.Entry::getKey).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find all prime numbers in a list of integers.",
    pattern: "Pattern 14: Match and filter",
    hint: "Filter values greater than one whose divisors from 2 through sqrt(n) all fail to divide evenly.",
    expectedCollector: "filter + IntStream.rangeClosed(...).allMatch(...) ",
    answerCode:
      "List<Integer> result = numbers.stream().filter(number -> number > 1 && IntStream.rangeClosed(2, (int) Math.sqrt(number)).allMatch(divisor -> number % divisor != 0)).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find all even numbers in a list.",
    pattern: "Pattern 14: Match and filter",
    hint: "Filter values whose remainder after division by two is zero.",
    expectedCollector: "filter(number -> number % 2 == 0)",
    answerCode:
      "List<Integer> result = numbers.stream().filter(number -> number % 2 == 0).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find all odd numbers in a list.",
    pattern: "Pattern 14: Match and filter",
    hint: "Filter values whose remainder after division by two is nonzero.",
    expectedCollector: "filter(number -> number % 2 != 0)",
    answerCode:
      "List<Integer> result = numbers.stream().filter(number -> number % 2 != 0).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find the longest string in a list.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Use max with a comparator based on String::length.",
    expectedCollector: "max(Comparator.comparingInt(String::length))",
    answerCode:
      'String result = strings.stream().max(Comparator.comparingInt(String::length)).orElse("");\nSystem.out.println(result);',
  },
  {
    question: "Find the second-highest distinct integer.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Remove duplicates, sort descending, skip the highest, then take the next value.",
    expectedCollector: "distinct + sorted(reverseOrder()) + skip(1)",
    answerCode:
      "int result = numbers.stream().distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst().orElseThrow();\nSystem.out.println(result);",
  },
  {
    question: "Convert every string in a list to uppercase.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Map each string through String::toUpperCase.",
    expectedCollector: "map(String::toUpperCase)",
    answerCode:
      "List<String> result = strings.stream().map(String::toUpperCase).toList();\nSystem.out.println(result);",
  },
  {
    question: "Count the integers greater than 10.",
    pattern: "Pattern 14: Match and count",
    hint: "Filter by n > 10 and count the remaining elements.",
    expectedCollector: "filter + count()",
    answerCode:
      "long count = numbers.stream().filter(number -> number > 10).count();\nSystem.out.println(count);",
  },
  {
    question: "Find the maximum integer in a list.",
    pattern: "Pattern 9: Reduction",
    hint: "Use max with Integer::compareTo.",
    expectedCollector: "max(Integer::compareTo)",
    answerCode:
      "int maximum = numbers.stream().max(Integer::compareTo).orElseThrow();\nSystem.out.println(maximum);",
  },
  {
    question: "Find the sum of all even integers.",
    pattern: "Pattern 16: Primitive streams",
    hint: "Use mapToInt, filter for even values, then sum.",
    expectedCollector: "mapToInt + filter + sum()",
    answerCode:
      "int sum = numbers.stream().mapToInt(Integer::intValue).filter(number -> number % 2 == 0).sum();\nSystem.out.println(sum);",
  },
  {
    question: "Sort a list of integers in reverse order.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Pass Comparator.reverseOrder() to sorted.",
    expectedCollector: "sorted(Comparator.reverseOrder())",
    answerCode:
      "List<Integer> result = numbers.stream().sorted(Comparator.reverseOrder()).toList();\nSystem.out.println(result);",
  },
  {
    question: "Find the frequency of every string in a list.",
    pattern: "Pattern 2: Group and count",
    hint: "Group by Function.identity() and count each group.",
    expectedCollector: "groupingBy(identity(), counting())",
    answerCode:
      "Map<String, Long> frequency = strings.stream().collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));\nSystem.out.println(frequency);",
  },
  {
    question: "Find both the minimum and maximum integer in a list.",
    pattern: "Pattern 15: Summary statistics",
    hint: "Use IntSummaryStatistics to calculate both in one pass.",
    expectedCollector: "mapToInt + summaryStatistics()",
    answerCode:
      'IntSummaryStatistics stats = numbers.stream().mapToInt(Integer::intValue).summaryStatistics();\nSystem.out.println("min = " + stats.getMin() + ", max = " + stats.getMax());',
  },
  {
    question: "Remove duplicates from integers and sort them descending.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Apply distinct, then sorted with Comparator.reverseOrder().",
    expectedCollector: "distinct + sorted(reverseOrder())",
    answerCode:
      "List<Integer> result = numbers.stream().distinct().sorted(Comparator.reverseOrder()).toList();\nSystem.out.println(result);",
  },
  {
    question:
      "Move all zeros in a list of integers to the end, preserving the order of the other values.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "Partition the list into nonzero and zero values, then concatenate the two lists in that order.",
    expectedCollector: "Stream.concat + filter",
    answerCode:
      "List<Integer> result = Stream.concat(numbers.stream().filter(number -> number != 0), numbers.stream().filter(number -> number == 0)).collect(Collectors.toList());\nSystem.out.println(result);",
  },
  {
    question: "Find the product of all non-negative integers.",
    pattern: "Pattern 9: Reduction",
    hint: "Filter for non-negative values and reduce using 1 as the identity.",
    expectedCollector: "filter + reduce(1, multiplication)",
    answerCode:
      "long product = numbers.stream().filter(number -> number >= 0).mapToLong(Integer::longValue).reduce(1L, (left, right) -> left * right);\nSystem.out.println(product);",
  },
  {
    question:
      "Print each student's rank increased by one without mutating students.",
    pattern: "Pattern 7: Map values",
    hint: "Map each student to a display value containing rank + 1.",
    expectedCollector: "map(Student -> rank + 1)",
    answerCode:
      'List<String> result = students.stream().map(student -> student.getName() + ": " + (student.getRank() + 1)).toList();\nSystem.out.println(result);',
  },
  {
    question: "Find the student with the highest rank number.",
    pattern: "Pattern 9: Reduction",
    hint: "Use max with a comparator on Student::getRank.",
    expectedCollector: "max(Comparator.comparingInt(Student::getRank))",
    answerCode:
      "Student result = students.stream().max(Comparator.comparingInt(Student::getRank)).orElseThrow();\nSystem.out.println(result);",
  },
  {
    question: "Find the name of the employee with the third-highest salary.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort employees by salary descending, map to name, skip two, and take the next value.",
    expectedCollector:
      "sorted(Comparator.comparingDouble(Employee::getSalary).reversed()) + skip(2)",
    answerCode:
      "String name = employees.stream().sorted(Comparator.comparingDouble(Employee::getSalary).reversed()).map(Employee::getName).skip(2).findFirst().orElseThrow();\nSystem.out.println(name);",
  },
  {
    question: "Find the largest and smallest values in an int[].",
    pattern: "Pattern 16: Primitive streams",
    hint: "Arrays.stream gives an IntStream with max and min.",
    expectedCollector: "IntStream.max() / min()",
    inputKind: "intArray",
    difficulty: "Easy",
    answerCode:
      'int max = Arrays.stream(arr).max().getAsInt();\nint min = Arrays.stream(arr).min().getAsInt();\nSystem.out.println("max=" + max + ", min=" + min);',
    output: "max=8, min=1",
  },
  {
    question: "Square every element of an int[] and return a new int[].",
    pattern: "Pattern 16: Primitive streams",
    hint: "IntStream.map keeps the stream primitive.",
    expectedCollector: "map + toArray()",
    inputKind: "intArray",
    difficulty: "Easy",
    answerCode:
      "int[] result = Arrays.stream(arr).map(n -> n * n).toArray();\nSystem.out.println(Arrays.toString(result));",
    output: "[25, 9, 64, 1]",
  },
  {
    question: "Convert an int[] to a List<Integer>.",
    pattern: "Pattern 16: Primitive streams",
    hint: "IntStream must be boxed before it can be collected into a List.",
    expectedCollector: "boxed() + toList()",
    inputKind: "intArray",
    difficulty: "Easy",
    answerCode:
      "List<Integer> result = Arrays.stream(arr).boxed().collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[5, 3, 8, 1]",
  },
  {
    question: "Find the second-largest distinct value in an int[].",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Box so you can sort in reverse order.",
    expectedCollector: "boxed + distinct + sorted(reverseOrder) + skip(1)",
    inputKind: "intArray",
    difficulty: "Medium",
    answerCode:
      "int result = Arrays.stream(arr).boxed().distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst().get();\nSystem.out.println(result);",
    output: "5",
  },
  {
    question: "Reverse an int[] using streams, without modifying the original.",
    pattern: "Pattern 9: Reduction",
    hint: "Stream the indexes and map each to the mirrored position.",
    expectedCollector: "IntStream.range + map",
    inputKind: "intArray",
    difficulty: "Medium",
    answerCode:
      "int[] result = IntStream.range(0, arr.length).map(i -> arr[arr.length - 1 - i]).toArray();\nSystem.out.println(Arrays.toString(result));",
    output: "[1, 8, 3, 5]",
  },
  {
    question: "Check whether an int[] contains any duplicate value.",
    pattern: "Pattern 14: Match and count",
    hint: "Compare the distinct count with the array length.",
    expectedCollector: "distinct().count()",
    inputKind: "intArray",
    difficulty: "Easy",
    answerCode:
      "boolean result = Arrays.stream(arr).distinct().count() < arr.length;\nSystem.out.println(result);",
    output: "false",
  },
  {
    question: "Count the orders placed by each customer.",
    pattern: "Pattern 2: Group and count",
    hint: "The entry value is the customerId.",
    expectedCollector: "groupingBy + counting()",
    inputKind: "orders",
    difficulty: "Easy",
    answerCode:
      "Map<Integer, Long> result = orders.stream().collect(Collectors.groupingBy(Map.Entry::getValue, Collectors.counting()));\nSystem.out.println(result);",
    output: "{1=2, 2=2, 3=1}",
  },
  {
    question: "Build a map of customerId to the list of their orderIds.",
    pattern: "Pattern 1: Group by key",
    hint: "Use mapping as the downstream collector to keep only orderIds.",
    expectedCollector: "groupingBy + mapping + toList()",
    inputKind: "orders",
    difficulty: "Medium",
    answerCode:
      "Map<Integer, List<Integer>> result = orders.stream().collect(Collectors.groupingBy(Map.Entry::getValue, Collectors.mapping(Map.Entry::getKey, Collectors.toList())));\nSystem.out.println(result);",
    output: "{1=[101, 103], 2=[102, 105], 3=[104]}",
  },
  {
    question: "Keep the latest (last seen) orderId for each customer.",
    pattern: "Pattern 11: Distinct by key",
    hint: "The merge function decides which value survives.",
    expectedCollector: "toMap with (first, next) -> next",
    inputKind: "orders",
    difficulty: "Medium",
    answerCode:
      "Map<Integer, Integer> result = orders.stream().collect(Collectors.toMap(Map.Entry::getValue, Map.Entry::getKey, (first, next) -> next, LinkedHashMap::new));\nSystem.out.println(result);",
    output: "{1=103, 2=105, 3=104}",
  },
  {
    question: "Find the customers who placed more than one order.",
    pattern: "Pattern 14: Match and count",
    hint: "Count per customer, then filter the entries.",
    expectedCollector: "groupingBy + counting + filter",
    inputKind: "orders",
    difficulty: "Medium",
    answerCode:
      "List<Integer> result = orders.stream().collect(Collectors.groupingBy(Map.Entry::getValue, Collectors.counting())).entrySet().stream().filter(e -> e.getValue() > 1).map(Map.Entry::getKey).sorted().collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[1, 2]",
  },
  {
    question: "Sort orders by customerId, then by orderId descending.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Chain two comparators on the entry.",
    expectedCollector: "comparing + thenComparing(reverseOrder)",
    inputKind: "orders",
    difficulty: "Easy",
    answerCode:
      "Comparator<Map.Entry<Integer, Integer>> byCustomer = Comparator.comparing(Map.Entry::getValue);\nList<Map.Entry<Integer, Integer>> result = orders.stream().sorted(byCustomer.thenComparing(Map.Entry::getKey, Comparator.reverseOrder())).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[103=1, 101=1, 105=2, 102=2, 104=3]",
  },
  {
    question: "Count the total number of skill entries, including repeats.",
    pattern: "Pattern 14: Match and count",
    hint: "Flatten, then count.",
    expectedCollector: "flatMap + count()",
    inputKind: "skills",
    difficulty: "Easy",
    answerCode:
      "long result = employeeSkills.stream().flatMap(List::stream).count();\nSystem.out.println(result);",
    output: "5",
  },
  {
    question: "Count how many employees have each skill.",
    pattern: "Pattern 2: Group and count",
    hint: "Flatten, then group by the skill itself.",
    expectedCollector: "flatMap + groupingBy + counting",
    inputKind: "skills",
    difficulty: "Medium",
    answerCode:
      "Map<String, Long> result = employeeSkills.stream().flatMap(List::stream).collect(Collectors.groupingBy(Function.identity(), TreeMap::new, Collectors.counting()));\nSystem.out.println(result);",
    output: "{Docker=1, Java=1, React=1, SQL=2}",
  },
  {
    question: "Find the most common skill.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Count each skill and take the entry with the largest count.",
    expectedCollector: "groupingBy + max(comparingByValue)",
    inputKind: "skills",
    difficulty: "Medium",
    answerCode:
      "String result = employeeSkills.stream().flatMap(List::stream).collect(Collectors.groupingBy(Function.identity(), Collectors.counting())).entrySet().stream().max(Map.Entry.comparingByValue()).get().getKey();\nSystem.out.println(result);",
    output: "SQL",
  },
  {
    question: "Count the employees who know Java.",
    pattern: "Pattern 14: Match and count",
    hint: "Filter the inner lists with contains.",
    expectedCollector: "filter + count()",
    inputKind: "skills",
    difficulty: "Easy",
    answerCode:
      'long result = employeeSkills.stream().filter(skills -> skills.contains("Java")).count();\nSystem.out.println(result);',
    output: "1",
  },
  {
    question:
      "Join all distinct skills alphabetically into one comma-separated string.",
    pattern: "Pattern 13: String joining",
    hint: "Flatten, distinct, sort, then join.",
    expectedCollector: "flatMap + distinct + sorted + joining",
    inputKind: "skills",
    difficulty: "Medium",
    answerCode:
      'String result = employeeSkills.stream().flatMap(List::stream).distinct().sorted().collect(Collectors.joining(", "));\nSystem.out.println(result);',
    output: "Docker, Java, React, SQL",
  },
  {
    question: "Sort department names by length, then alphabetically.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Chain comparingInt with natural order.",
    expectedCollector: "sorted(comparingInt + thenComparing)",
    inputKind: "departments",
    difficulty: "Easy",
    answerCode:
      "List<String> result = departments.stream().sorted(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[HR, Eng, Sales]",
  },
  {
    question:
      "Build a map from department name to its name length, keeping input order.",
    pattern: "Pattern 5: Lookup with toMap",
    hint: "Use the four-argument toMap with LinkedHashMap.",
    expectedCollector: "toMap + LinkedHashMap::new",
    inputKind: "departments",
    difficulty: "Easy",
    answerCode:
      "Map<String, Integer> result = departments.stream().collect(Collectors.toMap(Function.identity(), String::length, (x, y) -> x, LinkedHashMap::new));\nSystem.out.println(result);",
    output: "{HR=2, Eng=3, Sales=5}",
  },
  {
    question: "Check that no department name is blank.",
    pattern: "Pattern 14: Match and count",
    hint: "noneMatch reads better than a negated anyMatch.",
    expectedCollector: "noneMatch",
    inputKind: "departments",
    difficulty: "Easy",
    answerCode:
      "boolean result = departments.stream().noneMatch(d -> d.trim().isEmpty());\nSystem.out.println(result);",
    output: "true",
  },
  {
    question:
      "Create department codes (first two letters, uppercase) joined with hyphens.",
    pattern: "Pattern 13: String joining",
    hint: "Guard against names shorter than two characters.",
    expectedCollector: 'map + joining("-")',
    inputKind: "departments",
    difficulty: "Medium",
    answerCode:
      'String result = departments.stream().map(d -> d.substring(0, Math.min(2, d.length())).toUpperCase()).collect(Collectors.joining("-"));\nSystem.out.println(result);',
    output: "HR-EN-SA",
  },
  {
    question: "Reverse the order of the words in a sentence.",
    pattern: "Pattern 13: String joining",
    hint: "Split on spaces, then stream the indexes backwards.",
    expectedCollector: "IntStream + mapToObj + joining",
    inputKind: "sentence",
    difficulty: "Easy",
    answerCode:
      'String[] parts = sentence.split("\\\\s+");\nString result = IntStream.range(0, parts.length).mapToObj(i -> parts[parts.length - 1 - i]).collect(Collectors.joining(" "));\nSystem.out.println(result);',
    output: "streams java",
  },
  {
    question: "Capitalize the first letter of every word.",
    pattern: "Pattern 13: String joining",
    hint: "Map each word to its uppercased first letter plus the rest.",
    expectedCollector: 'map + joining(" ")',
    inputKind: "sentence",
    difficulty: "Easy",
    answerCode:
      'String result = Arrays.stream(sentence.split("\\\\s+")).map(w -> Character.toUpperCase(w.charAt(0)) + w.substring(1)).collect(Collectors.joining(" "));\nSystem.out.println(result);',
    output: "Java Streams",
  },
  {
    question: "Reverse each word while keeping the word order.",
    pattern: "Pattern 13: String joining",
    hint: "StringBuilder.reverse inside map.",
    expectedCollector: "map(reverse) + joining",
    inputKind: "sentence",
    difficulty: "Medium",
    answerCode:
      'String result = Arrays.stream(sentence.split("\\\\s+")).map(w -> new StringBuilder(w).reverse().toString()).collect(Collectors.joining(" "));\nSystem.out.println(result);',
    output: "avaj smaerts",
  },
  {
    question:
      "Count how often each non-space character appears, in first-seen order.",
    pattern: "Pattern 2: Group and count",
    hint: "Filter out spaces and group into a LinkedHashMap.",
    expectedCollector: "groupingBy(identity, LinkedHashMap::new, counting)",
    inputKind: "sentence",
    difficulty: "Medium",
    answerCode:
      "Map<Character, Long> result = sentence.chars().mapToObj(c -> (char) c).filter(c -> c != ' ').collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()));\nSystem.out.println(result);",
    output: "{j=1, a=3, v=1, s=2, t=1, r=1, e=1, m=1}",
  },
  {
    question: "Count the vowels in a sentence.",
    pattern: "Pattern 14: Match and count",
    hint: "Filter the IntStream of characters.",
    expectedCollector: "chars + filter + count",
    inputKind: "sentence",
    difficulty: "Easy",
    answerCode:
      'long result = sentence.toLowerCase().chars().filter(c -> "aeiou".indexOf(c) >= 0).count();\nSystem.out.println(result);',
    output: "4",
  },
  {
    question: "Find the sum of all numbers in a nested list.",
    pattern: "Pattern 16: Primitive streams",
    hint: "flatMapToInt or flatMap followed by mapToInt.",
    expectedCollector: "flatMap + mapToInt + sum",
    inputKind: "nestedNumbers",
    difficulty: "Easy",
    answerCode:
      "int result = nested.stream().flatMap(List::stream).mapToInt(Integer::intValue).sum();\nSystem.out.println(result);",
    output: "13",
  },
  {
    question: "Find the maximum of each inner list.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Map each list to its own maximum.",
    expectedCollector: "map + Collections.max",
    inputKind: "nestedNumbers",
    difficulty: "Easy",
    answerCode:
      "List<Integer> result = nested.stream().map(Collections::max).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[3, 4]",
  },
  {
    question: "Find the numbers that appear in every inner list.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Start from one list and keep values all others contain.",
    expectedCollector: "distinct + filter + allMatch",
    inputKind: "nestedNumbers",
    difficulty: "Medium",
    answerCode:
      "List<Integer> result = nested.get(0).stream().distinct().filter(n -> nested.stream().allMatch(list -> list.contains(n))).sorted().collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[1, 2]",
  },
  {
    question: "Count the even numbers across all inner lists.",
    pattern: "Pattern 14: Match and count",
    hint: "Flatten before filtering.",
    expectedCollector: "flatMap + filter + count",
    inputKind: "nestedNumbers",
    difficulty: "Easy",
    answerCode:
      "long result = nested.stream().flatMap(List::stream).filter(n -> n % 2 == 0).count();\nSystem.out.println(result);",
    output: "3",
  },
  {
    question: "Find the inner list with the largest sum.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Use max with a comparator that sums each list.",
    expectedCollector: "max(comparingInt(sum))",
    inputKind: "nestedNumbers",
    difficulty: "Medium",
    answerCode:
      "List<Integer> result = nested.stream().max(Comparator.comparingInt((List<Integer> l) -> l.stream().mapToInt(Integer::intValue).sum())).get();\nSystem.out.println(result);",
    output: "[2, 4, 1]",
  },
  {
    question: "Find the names of people older than 26.",
    pattern: "Pattern 14: Match and count",
    hint: "Stream the indexes to connect the two lists.",
    expectedCollector: "IntStream.range + filter + mapToObj",
    inputKind: "namesAndAges",
    difficulty: "Easy",
    answerCode:
      "List<String> result = IntStream.range(0, names.size()).filter(i -> ages.get(i) > 26).mapToObj(names::get).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[Ava, Cara]",
  },
  {
    question: "Find the name of the oldest person.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Pick the index with the maximum age.",
    expectedCollector: "IntStream + max(comparing)",
    inputKind: "namesAndAges",
    difficulty: "Medium",
    answerCode:
      "String result = IntStream.range(0, names.size()).boxed().max(Comparator.comparing(ages::get)).map(names::get).get();\nSystem.out.println(result);",
    output: "Ava",
  },
  {
    question: "Return the names sorted by age.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Sort indexes by age, then map them to names.",
    expectedCollector: "sorted(comparing(ages::get)) + map",
    inputKind: "namesAndAges",
    difficulty: "Medium",
    answerCode:
      "List<String> result = IntStream.range(0, names.size()).boxed().sorted(Comparator.comparing(ages::get)).map(names::get).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[Ben, Cara, Ava]",
  },
  {
    question: "Format the pairs as 'Ava(30); Ben(25); ...'.",
    pattern: "Pattern 13: String joining",
    hint: "Map each index to a formatted string.",
    expectedCollector: 'mapToObj + joining("; ")',
    inputKind: "namesAndAges",
    difficulty: "Easy",
    answerCode:
      'String result = IntStream.range(0, names.size()).mapToObj(i -> names.get(i) + "(" + ages.get(i) + ")").collect(Collectors.joining("; "));\nSystem.out.println(result);',
    output: "Ava(30); Ben(25); Cara(28)",
  },
  {
    question: "Find the total and average of all salaries.",
    pattern: "Pattern 16: Primitive streams",
    hint: "DoubleSummaryStatistics gives both in one pass.",
    expectedCollector: "mapToDouble + summaryStatistics",
    inputKind: "salaries",
    difficulty: "Easy",
    answerCode:
      'DoubleSummaryStatistics stats = salaries.stream().mapToDouble(Double::doubleValue).summaryStatistics();\nSystem.out.println("total=" + stats.getSum() + ", average=" + stats.getAverage());',
    output: "total=400000.0, average=80000.0",
  },
  {
    question: "Find the top three salaries.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort descending and limit.",
    expectedCollector: "sorted(reverseOrder) + limit(3)",
    inputKind: "salaries",
    difficulty: "Easy",
    answerCode:
      "List<Double> result = salaries.stream().sorted(Comparator.reverseOrder()).limit(3).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[110000.0, 95000.0, 72000.0]",
  },
  {
    question: "Partition salaries into above 70000 and the rest.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "partitioningBy always returns both true and false keys.",
    expectedCollector: "partitioningBy",
    inputKind: "salaries",
    difficulty: "Easy",
    answerCode:
      "Map<Boolean, List<Double>> result = salaries.stream().collect(Collectors.partitioningBy(s -> s > 70000));\nSystem.out.println(result);",
    output: "{false=[68000.0, 55000.0], true=[95000.0, 72000.0, 110000.0]}",
  },
  {
    question: "Find the median salary.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort, then average the one or two middle elements.",
    expectedCollector: "sorted + skip + limit + average",
    inputKind: "salaries",
    difficulty: "Hard",
    answerCode:
      "int n = salaries.size();\ndouble result = salaries.stream().mapToDouble(Double::doubleValue).sorted().skip((n - 1) / 2).limit(2 - n % 2).average().getAsDouble();\nSystem.out.println(result);",
    output: "72000.0",
  },
  {
    question: "Count the scores in each band of ten (60s, 70s, ...).",
    pattern: "Pattern 2: Group and count",
    hint: "Use score / 10 * 10 as the key.",
    expectedCollector: "groupingBy(score / 10 * 10, TreeMap, counting)",
    inputKind: "scores",
    difficulty: "Medium",
    answerCode:
      "Map<Integer, Long> result = scores.stream().collect(Collectors.groupingBy(s -> s / 10 * 10, TreeMap::new, Collectors.counting()));\nSystem.out.println(result);",
    output: "{60=1, 70=1, 80=2, 90=1}",
  },
  {
    question: "Count the scores strictly above the average.",
    pattern: "Pattern 14: Match and count",
    hint: "Compute the average once, outside the filter.",
    expectedCollector: "average + filter + count",
    inputKind: "scores",
    difficulty: "Medium",
    answerCode:
      "double average = scores.stream().mapToInt(Integer::intValue).average().orElse(0);\nlong result = scores.stream().filter(s -> s > average).count();\nSystem.out.println(result);",
    output: "3",
  },
  {
    question: "Assign each distinct score a rank, highest score first.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort the distinct scores, then pair each with its index.",
    expectedCollector: "distinct + sorted + IntStream + toMap",
    inputKind: "scores",
    difficulty: "Hard",
    answerCode:
      "List<Integer> sorted = scores.stream().distinct().sorted(Comparator.reverseOrder()).collect(Collectors.toList());\nMap<Integer, Integer> result = IntStream.range(0, sorted.size()).boxed().collect(Collectors.toMap(sorted::get, i -> i + 1, (x, y) -> x, LinkedHashMap::new));\nSystem.out.println(result);",
    output: "{90=1, 80=2, 70=3, 60=4}",
  },
  {
    question:
      "Partition scores into pass (70 or more) and fail, with a count of each.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "partitioningBy accepts a downstream collector.",
    expectedCollector: "partitioningBy + counting",
    inputKind: "scores",
    difficulty: "Easy",
    answerCode:
      "Map<Boolean, Long> result = scores.stream().collect(Collectors.partitioningBy(s -> s >= 70, Collectors.counting()));\nSystem.out.println(result);",
    output: "{false=1, true=4}",
  },
  {
    question:
      "Convert Map<String, List<Employee>> into a map of department to headcount.",
    pattern: "Pattern 5: Lookup with toMap",
    hint: "Stream entrySet and map each value to its size.",
    expectedCollector: "entrySet + toMap",
    inputKind: "employeeMap",
    difficulty: "Medium",
    answerCode:
      "Map<String, List<Employee>> byDept = employees.stream().collect(Collectors.groupingBy(Employee::getDept));\nMap<String, Integer> result = byDept.entrySet().stream().collect(Collectors.toMap(Map.Entry::getKey, e -> e.getValue().size()));\nSystem.out.println(result);",
    output: "{Engineering=2, Sales=2, HR=1}",
  },
  {
    question:
      "Find the department whose employees have the highest average salary.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Average each value list, then take the max entry.",
    expectedCollector: "entrySet + max(average)",
    inputKind: "employeeMap",
    difficulty: "Hard",
    answerCode:
      "Map<String, List<Employee>> byDept = employees.stream().collect(Collectors.groupingBy(Employee::getDept));\nString result = byDept.entrySet().stream().max(Comparator.comparingDouble((Map.Entry<String, List<Employee>> e) -> e.getValue().stream().mapToDouble(Employee::getSalary).average().orElse(0))).get().getKey();\nSystem.out.println(result);",
    output: "Engineering",
  },
  {
    question: "Find the departments having at least two employees.",
    pattern: "Pattern 14: Match and count",
    hint: "Filter entries by the value list size.",
    expectedCollector: "entrySet + filter + map",
    inputKind: "employeeMap",
    difficulty: "Medium",
    answerCode:
      "Map<String, List<Employee>> byDept = employees.stream().collect(Collectors.groupingBy(Employee::getDept));\nList<String> result = byDept.entrySet().stream().filter(e -> e.getValue().size() >= 2).map(Map.Entry::getKey).sorted().collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[Engineering, Sales]",
  },
  {
    question: "Flatten the map into 'department:name' strings.",
    pattern: "Pattern 7: Flatten nested collections",
    hint: "Inside flatMap, the entry key is still in scope.",
    expectedCollector: "entrySet + flatMap + map",
    inputKind: "employeeMap",
    difficulty: "Hard",
    answerCode:
      'Map<String, List<Employee>> byDept = employees.stream().collect(Collectors.groupingBy(Employee::getDept, TreeMap::new, Collectors.toList()));\nList<String> result = byDept.entrySet().stream().flatMap(e -> e.getValue().stream().map(emp -> e.getKey() + ":" + emp.getName())).collect(Collectors.toList());\nSystem.out.println(result);',
    output:
      "[Engineering:Alice, Engineering:Cara, HR:Erin, Sales:Bob, Sales:David]",
  },
  {
    question:
      "Find the names of employees in each department, comma-separated.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "mapping + joining as the downstream collector.",
    expectedCollector: "groupingBy + mapping + joining",
    inputKind: "employees",
    difficulty: "Medium",
    answerCode:
      'Map<String, String> result = employees.stream().collect(Collectors.groupingBy(Employee::getDept, TreeMap::new, Collectors.mapping(Employee::getName, Collectors.joining(", "))));\nSystem.out.println(result);',
    output: "{Engineering=Alice, Cara, HR=Erin, Sales=Bob, David}",
  },
  {
    question: "Get salary statistics for each department.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "summarizingDouble returns min, max, average, sum and count.",
    expectedCollector: "groupingBy + summarizingDouble",
    inputKind: "employees",
    difficulty: "Medium",
    answerCode:
      'Map<String, DoubleSummaryStatistics> stats = employees.stream().collect(Collectors.groupingBy(Employee::getDept, TreeMap::new, Collectors.summarizingDouble(Employee::getSalary)));\nString result = stats.entrySet().stream().map(e -> e.getKey() + " min=" + e.getValue().getMin() + " max=" + e.getValue().getMax()).collect(Collectors.joining("; "));\nSystem.out.println(result);',
    output:
      "Engineering min=95000.0 max=110000.0; HR min=55000.0 max=55000.0; Sales min=68000.0 max=72000.0",
  },
  {
    question: "Find the top two earners in each department.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "collectingAndThen can sort and limit each group.",
    expectedCollector: "groupingBy + collectingAndThen",
    inputKind: "employees",
    difficulty: "Hard",
    answerCode:
      "Map<String, List<Employee>> result = employees.stream().collect(Collectors.groupingBy(Employee::getDept, TreeMap::new, Collectors.collectingAndThen(Collectors.toList(), list -> list.stream().sorted(Comparator.comparingDouble(Employee::getSalary).reversed()).limit(2).collect(Collectors.toList()))));\nSystem.out.println(result);",
    output: "{Engineering=[Cara, Alice], HR=[Erin], Sales=[Bob, David]}",
  },
  {
    question:
      "Return the highest-paid employee per department without Optional values.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "toMap with BinaryOperator.maxBy avoids the Optional wrapper.",
    expectedCollector: "toMap + BinaryOperator.maxBy",
    inputKind: "employees",
    difficulty: "Hard",
    answerCode:
      "Map<String, Employee> result = employees.stream().collect(Collectors.toMap(Employee::getDept, Function.identity(), BinaryOperator.maxBy(Comparator.comparingDouble(Employee::getSalary)), TreeMap::new));\nSystem.out.println(result);",
    output: "{Engineering=Cara, HR=Erin, Sales=Bob}",
  },
  {
    question: "Partition employees by age 30 or older and list their names.",
    pattern: "Pattern 6: Partition into two groups",
    hint: "Combine partitioningBy with mapping.",
    expectedCollector: "partitioningBy + mapping",
    inputKind: "employees",
    difficulty: "Medium",
    answerCode:
      "Map<Boolean, List<String>> result = employees.stream().collect(Collectors.partitioningBy(e -> e.getAge() >= 30, Collectors.mapping(Employee::getName, Collectors.toList())));\nSystem.out.println(result);",
    output: "{false=[Bob, Erin], true=[Alice, Cara, David]}",
  },
  {
    question: "Find the total salary using reduce, without mutating anything.",
    pattern: "Pattern 9: Reduction",
    hint: "Map to salary first, then reduce with Double::sum.",
    expectedCollector: "map + reduce",
    inputKind: "employees",
    difficulty: "Easy",
    answerCode:
      "double result = employees.stream().map(Employee::getSalary).reduce(0.0, Double::sum);\nSystem.out.println(result);",
    output: "400000.0",
  },
  {
    question: "Find the names of the top three students by marks.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Sort by marks descending, limit, then map to name.",
    expectedCollector: "sorted + limit + map",
    inputKind: "students",
    difficulty: "Easy",
    answerCode:
      "List<String> result = students.stream().sorted(Comparator.comparingInt(Student::getMarks).reversed()).limit(3).map(Student::getName).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[Haseena, Ajay, Kiran]",
  },
  {
    question: "Find the topper in each department.",
    pattern: "Pattern 3: Group and aggregate",
    hint: "toMap with maxBy keeps one student per department.",
    expectedCollector: "toMap + BinaryOperator.maxBy",
    inputKind: "students",
    difficulty: "Medium",
    answerCode:
      "Map<String, Student> result = students.stream().collect(Collectors.toMap(Student::getDepartment, Function.identity(), BinaryOperator.maxBy(Comparator.comparingInt(Student::getMarks)), TreeMap::new));\nSystem.out.println(result);",
    output:
      "{EEE=Manoj (EEE, rank=5), IT=Haseena (IT, rank=2), MECH=Kiran (MECH, rank=3)}",
  },
  {
    question: "Group students by city, then by department, listing names.",
    pattern: "Pattern 1: Group by key",
    hint: "Nest one groupingBy inside another.",
    expectedCollector: "groupingBy(city, groupingBy(department, mapping))",
    inputKind: "students",
    difficulty: "Hard",
    answerCode:
      "Map<String, Map<String, List<String>>> result = students.stream().collect(Collectors.groupingBy(Student::getCity, TreeMap::new, Collectors.groupingBy(Student::getDepartment, TreeMap::new, Collectors.mapping(Student::getName, Collectors.toList()))));\nSystem.out.println(result);",
    output:
      "{bpl={EEE=[Manoj], MECH=[Uday]}, kkl={IT=[Ajay, Haseena]}, knl={MECH=[Kiran]}}",
  },
  {
    question: "Find the sum of the squares of all odd numbers.",
    pattern: "Pattern 9: Reduction",
    hint: "Filter, map to the square, then sum.",
    expectedCollector: "filter + mapToInt + sum",
    inputKind: "numbers",
    difficulty: "Easy",
    answerCode:
      "int result = numbers.stream().filter(n -> n % 2 != 0).mapToInt(n -> n * n).sum();\nSystem.out.println(result);",
    output: "157",
  },
  {
    question: "Find the numbers that appear exactly once.",
    pattern: "Pattern 11: Distinct by key",
    hint: "Count with a LinkedHashMap and keep counts of one.",
    expectedCollector: "groupingBy + counting + filter",
    inputKind: "numbers",
    difficulty: "Medium",
    answerCode:
      "List<Integer> result = numbers.stream().collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting())).entrySet().stream().filter(e -> e.getValue() == 1).map(Map.Entry::getKey).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[3, 4, 5, 11, 12]",
  },
  {
    question: "Find all unique pairs of values that add up to 6.",
    pattern: "Pattern 12: Recognize stateful scans",
    hint: "Stream distinct values and look for the complement in a Set.",
    expectedCollector: "distinct + filter + contains",
    inputKind: "numbers",
    difficulty: "Hard",
    answerCode:
      'Set<Integer> values = new HashSet<>(numbers);\nList<String> result = values.stream().filter(n -> n < 6 - n && values.contains(6 - n)).sorted().map(n -> "(" + n + "," + (6 - n) + ")").collect(Collectors.toList());\nSystem.out.println(result);',
    output: "[(1,5), (2,4)]",
  },
  {
    question:
      "Find the missing numbers between the minimum and maximum of the list.",
    pattern: "Pattern 16: Primitive streams",
    hint: "Generate the full range and remove what is present.",
    expectedCollector: "IntStream.rangeClosed + filter",
    inputKind: "numbers",
    difficulty: "Medium",
    answerCode:
      "Set<Integer> present = new HashSet<>(numbers);\nList<Integer> result = IntStream.rangeClosed(Collections.min(numbers), Collections.max(numbers)).filter(n -> !present.contains(n)).boxed().collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[6, 7, 8, 9, 10]",
  },
  {
    question: "Group strings by their first character.",
    pattern: "Pattern 1: Group by key",
    hint: "Use charAt(0) as the classifier.",
    expectedCollector: "groupingBy(s -> s.charAt(0))",
    inputKind: "strings",
    difficulty: "Easy",
    answerCode:
      "Map<Character, List<String>> result = strings.stream().collect(Collectors.groupingBy(s -> s.charAt(0)));\nSystem.out.println(result);",
    output: "{a=[apple], b=[banana], f=[fig], k=[kiwi], o=[orange]}",
  },
  {
    question: "Find the first string containing the letter 'n'.",
    pattern: "Pattern 14: Match and count",
    hint: "filter followed by findFirst short-circuits.",
    expectedCollector: "filter + findFirst",
    inputKind: "strings",
    difficulty: "Easy",
    answerCode:
      'String result = strings.stream().filter(s -> s.contains("n")).findFirst().orElse("none");\nSystem.out.println(result);',
    output: "banana",
  },
  {
    question: "Sort strings by their last character, then alphabetically.",
    pattern: "Pattern 10: Sort by multiple fields",
    hint: "Build the key from charAt(length - 1).",
    expectedCollector: "comparing(lastChar).thenComparing",
    inputKind: "strings",
    difficulty: "Medium",
    answerCode:
      "List<String> result = strings.stream().sorted(Comparator.comparing((String s) -> s.charAt(s.length() - 1)).thenComparing(Comparator.naturalOrder())).collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[banana, apple, orange, fig, kiwi]",
  },
  {
    question: "Group anagrams together.",
    pattern: "Pattern 2: Group and count",
    hint: "Words that are anagrams share the same sorted letters.",
    expectedCollector: "groupingBy(sorted letters)",
    inputKind: "words",
    difficulty: "Medium",
    answerCode:
      "Map<String, List<String>> result = words.stream().collect(Collectors.groupingBy(w -> w.chars().sorted().mapToObj(c -> String.valueOf((char) c)).collect(Collectors.joining()), TreeMap::new, Collectors.toList()));\nSystem.out.println(result);",
    output: "{aajv=[java, java], aemrst=[stream], ccelloort=[collector]}",
  },
  {
    question: "Find the second-longest distinct word.",
    pattern: "Pattern 8: Top-N and kth values",
    hint: "Deduplicate before sorting by length.",
    expectedCollector: "distinct + sorted(length desc) + skip(1)",
    inputKind: "words",
    difficulty: "Medium",
    answerCode:
      "String result = words.stream().distinct().sorted(Comparator.comparingInt(String::length).reversed()).skip(1).findFirst().get();\nSystem.out.println(result);",
    output: "stream",
  },
  {
    question: "Remove duplicate words while keeping first-seen order.",
    pattern: "Pattern 11: Distinct by key",
    hint: "distinct preserves encounter order on ordered streams.",
    expectedCollector: "distinct()",
    inputKind: "words",
    difficulty: "Easy",
    answerCode:
      "List<String> result = words.stream().distinct().collect(Collectors.toList());\nSystem.out.println(result);",
    output: "[stream, java, collector]",
  },
  {
    question: "Find the most frequent character in a string.",
    pattern: "Pattern 2: Group and count",
    hint: "Count in a LinkedHashMap so ties go to the first seen.",
    expectedCollector: "groupingBy + max(comparingByValue)",
    inputKind: "text",
    difficulty: "Medium",
    answerCode:
      "Character result = text.chars().mapToObj(c -> (char) c).collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting())).entrySet().stream().max(Map.Entry.comparingByValue()).get().getKey();\nSystem.out.println(result);",
    output: "s",
  },
  {
    question: "Check whether a string is a palindrome using streams.",
    pattern: "Pattern 14: Match and count",
    hint: "Compare mirrored characters up to the middle.",
    expectedCollector: "IntStream.range + allMatch",
    inputKind: "text",
    difficulty: "Easy",
    answerCode:
      "boolean result = IntStream.range(0, text.length() / 2).allMatch(i -> text.charAt(i) == text.charAt(text.length() - 1 - i));\nSystem.out.println(result);",
    output: "false",
  },
  {
    question: "Remove duplicate characters, keeping first-seen order.",
    pattern: "Pattern 4: Preserve encounter order",
    hint: "Apply distinct to the character stream.",
    expectedCollector: "chars + distinct + joining",
    inputKind: "text",
    difficulty: "Medium",
    answerCode:
      "String result = text.chars().mapToObj(c -> (char) c).distinct().map(String::valueOf).collect(Collectors.joining());\nSystem.out.println(result);",
    output: "swi",
  },
];

const employeeInput = `id, name, department, salary, age
1, Alice, Engineering, 95000, 31
2, Bob, Sales, 72000, 27
3, Cara, Engineering, 110000, 38
4, David, Sales, 68000, 42
5, Erin, HR, 55000, 25`;

const examples: Record<
  number,
  { input: string; output: string; note?: string }
> = {
  1: {
    input: employeeInput,
    output: "Engineering -> [Alice, Cara]\nHR -> [Erin]\nSales -> [Bob, David]",
    note: "Map iteration order is unspecified unless you request an ordered map.",
  },
  2: {
    input: employeeInput,
    output: "Engineering -> 2\nHR -> 1\nSales -> 2",
  },
  3: {
    input: employeeInput,
    output: "Engineering -> 102500.0\nHR -> 55000.0\nSales -> 70000.0",
  },
  4: {
    input: employeeInput,
    output:
      "Engineering -> Cara (110000.0)\nHR -> Erin (55000.0)\nSales -> Bob (72000.0)",
  },
  5: {
    input: employeeInput,
    output: "Engineering -> 205000.0\nHR -> 55000.0\nSales -> 140000.0",
  },
  6: {
    input: 'words = ["stream", "java", "collector", "java"]',
    output: "4 -> [java, java]\n6 -> [stream]\n9 -> [collector]",
  },
  7: {
    input: employeeInput,
    output: "20s -> [Bob, Erin]\n30s -> [Alice, Cara]\n40s -> [David]",
  },
  8: {
    input: employeeInput,
    output: "Engineering=2",
    note: "Engineering and Sales are tied at 2; this answer returns only one of them.",
  },
  9: {
    input:
      "students = [(Ava, 95), (Ben, 84), (Cara, 76)]\nA: score >= 90; B: score >= 80; otherwise C",
    output: "A -> [Ava]\nB -> [Ben]\nC -> [Cara]",
  },
  10: {
    input: employeeInput,
    output:
      "Company average salary -> 80000.0\nAbove average -> 2\nBelow average -> 3",
  },
  11: {
    input: 'text = "swiss"',
    output: "s",
  },
  12: {
    input: 'text = "swiss"',
    output: "w",
  },
  13: {
    input: "numbers = [3, 2, 4, 1, 6, 5]",
    output: "odd -> [3, 1, 5]\neven -> [2, 4, 6]",
    note: "The first-seen group order is odd, then even; preserve it with LinkedHashMap.",
  },
  14: {
    input: employeeInput,
    output: "1 -> Alice\n2 -> Bob\n3 -> Cara\n4 -> David\n5 -> Erin",
  },
  15: {
    input: employeeInput,
    output: "Engineering -> 205000.0\nHR -> 55000.0\nSales -> 140000.0",
  },
  16: {
    input: 'names = ["Ava", "Ben", "Cara"]\nages = [30, 25, 28]',
    output: "Ava -> 30\nBen -> 25\nCara -> 28",
  },
  17: {
    input: "employees = [(1, Alice), (2, Bob), (1, Alex)]",
    output: "Throws IllegalStateException because employee id 1 is duplicated.",
  },
  18: {
    input: employeeInput + "\nPredicate: salary > 60000",
    output: "true -> [Alice, Bob, Cara, David]\nfalse -> [Erin]",
  },
  19: {
    input: "numbers = [2, 3, 4, 5, 8, 9]",
    output: "true (prime) -> [2, 3, 5]\nfalse (not prime) -> [4, 8, 9]",
  },
  20: {
    input: 'words = ["level", "java", "radar", "stream"]',
    output: "true (palindrome) -> [level, radar]\nfalse -> [java, stream]",
  },
  21: {
    input: "nested = [[3, 1, 2], [2, 4, 1]]",
    output: "[1, 2, 3, 4]",
  },
  22: {
    input:
      "Alice skills = [Java, SQL]\nBob skills = [SQL, Docker]\nCara skills = [React]",
    output: "[Docker, Java, React, SQL] (distinct skills; order may vary)",
  },
  23: {
    input:
      "Engineering = [Alice: 95000, Cara: 110000]\nSales = [Bob: 72000, David: 68000]\nHR = [Erin: 55000]",
    output:
      "Erin (55000.0)\nDavid (68000.0)\nBob (72000.0)\nAlice (95000.0)\nCara (110000.0)",
    note: "Sorted by salary ascending.",
  },
  24: {
    input: 'sentence = "java streams"',
    output: "Distinct characters -> j, a, v, (space), s, t, r, e, m",
  },
  25: {
    input: "salaries = [95000, 72000, 110000, 68000, 55000]",
    output: "95000.0",
  },
  26: {
    input: "scores = [70, 90, 80, 80, 60]",
    output: "80 (third-lowest distinct score)",
  },
  27: {
    input:
      'words = ["java", "stream", "java", "sql", "stream", "java", "sql", "api"]',
    output: "java -> 3\nsql -> 2\nstream -> 2",
    note: "The tie for second place is ordered alphabetically for this example.",
  },
  28: {
    input: employeeInput,
    output: "Engineering -> Alice (31)\nHR -> Erin (25)\nSales -> Bob (27)",
  },
  29: {
    input: 'words = ["java", "stream", "api"]',
    output: "13",
  },
  30: {
    input: 'words = ["sql", "stream", "java"]',
    output: "stream (length 6)",
  },
  31: {
    input: 'names = ["Alice", "Bob", "Cara"]',
    output: "AliceBobCara",
    note: "Joining with a StringBuilder/collector is preferable for many strings because repeated immutable concatenation creates extra intermediate strings.",
  },
  32: {
    input: "numbers = [2, 3, 4]",
    output: "24",
  },
  33: {
    input:
      "Alice: salary 95000, age 31\nBob: salary 72000, age 27\nCara: salary 110000, age 38",
    output: "Cara (salary - age = 109962.0)",
  },
  34: {
    input: employeeInput,
    output:
      "Engineering: Cara (110000.0), Alice (95000.0)\nHR: Erin (55000.0)\nSales: Bob (72000.0), David (68000.0)",
  },
  35: {
    input: 'words = ["pear", "fig", "kiwi", "plum", "apricot"]',
    output: "[fig, kiwi, pear, plum, apricot]",
  },
  36: {
    input: "Engineering -> [Alice, Cara]\nSales -> [Bob, David]\nHR -> [Erin]",
    output: "Engineering -> [Alice, Cara]\nSales -> [Bob, David]\nHR -> [Erin]",
  },
  37: {
    input: "employees = [(1, Alice), (2, Bob), (1, Alex)]",
    output: "[Alice, Bob] (keep the first employee per id)",
  },
  38: {
    input:
      "orders = [(101, customer 1), (102, customer 2), (103, customer 1), (104, customer 3), (105, customer 2)]",
    output: "[101, 102, 104] (first order per customer)",
  },
  39: {
    input: 'text = "swiss"',
    output:
      "s\nUse a loop or ordered frequency map; a first-seen scan requires state.",
  },
  40: {
    input: "numbers = [3, 1, 4, 2]",
    output: "[3, 4, 8, 10]",
  },
  41: {
    input: 'text = "abcabcbb"',
    output: '"abc" (length 3; first longest match)',
  },
  42: {
    input: 'names = ["Alice", "Bob", "Cara"]',
    output: "Alice, Bob, Cara",
  },
  43: {
    input: 'departments = ["HR", "Eng", "Sales"]',
    output: "[HR | Eng | Sales]",
  },
  44: {
    input: employeeInput + "\nThreshold: salary > 100000",
    output: "true",
  },
  45: {
    input: employeeInput + "\nThreshold: every salary > 30000",
    output: "true",
  },
  46: {
    input: 'words = ["apple", "banana", "orange", "umbrella", "kiwi"]',
    output: "3",
  },
  47: {
    input: employeeInput,
    output: "min = 55000.0\nmax = 110000.0\naverage = 80000.0\ncount = 5",
  },
  48: {
    input: 'words = ["java", "stream", "api"]',
    output: "min = 3\nmax = 6\naverage = 4.333333333333333\ncount = 3",
  },
  49: {
    input: "arr = [5, 3, 8, 1]",
    output: "sum = 17\naverage = 4.25",
  },
  50: {
    input: 'departments = ["Sales", "Engineering", "Sales", "HR"]',
    output: "[Engineering, HR, Sales]",
  },
  51: {
    input:
      "students = [Ajay(male, IT, rank=2), Kiran(male, MECH, rank=3), Manoj(male, EEE, rank=5), Haseena(female, IT, rank=2), Uday(male, MECH, rank=4)]",
    output: "[Ajay (IT, rank=2)]",
  },
  52: {
    input:
      "students = [Ajay(IT), Kiran(MECH), Manoj(EEE), Haseena(IT), Uday(MECH)]",
    output: "IT -> [Ajay, Haseena]\nMECH -> [Kiran, Uday]\nEEE -> [Manoj]",
  },
  53: {
    input: "students = [Ajay, Kiran, Manoj, Haseena, Uday]",
    output: "5",
  },
  54: {
    input: "students departments = [IT, MECH, EEE, IT, MECH]",
    output: "[EEE, IT, MECH]",
  },
  55: {
    input: "students departments = [IT, MECH, EEE, IT, MECH]",
    output: "IT -> 2\nMECH -> 2\nEEE -> 1",
  },
  56: {
    input: "students ranks = [2, 3, 5, 2, 4]",
    output: "[Ajay, Haseena]",
  },
  57: {
    input: "students ranks = [2, 3, 5, 2, 4]",
    output: "[Manoj, Uday]",
  },
  58: {
    input: "male ranks = [2, 3, 5, 4]\nfemale ranks = [2]",
    output: "male -> 3.5\nfemale -> 2.0",
  },
  59: {
    input: "students in KKL = [Ajay, Haseena]",
    output: "[Ajay, Haseena]",
  },
  60: {
    input: "students ranks = [2, 3, 5, 2, 4]",
    output: "Ajay (IT, rank=2)",
  },
  61: {
    input: "students marks = [91, 88, 77, 95, 82]",
    output: "Ajay (IT, rank=2)",
  },
  62: {
    input:
      "students = [Ajay(age=21), Kiran(age=22), Manoj(age=23), Haseena(age=21), Uday(age=22)]",
    output: "[Ajay, Haseena, Kiran, Manoj, Uday]",
  },
  63: {
    input: 'strings = ["apple", "banana", "kiwi", "fig", "orange"]',
    output: "fig",
  },
  64: {
    input: "students ranks = [2, 3, 5, 2, 4]",
    output: "[Ajay, Haseena, Kiran, Uday, Manoj]",
  },
  65: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "[1, 2]",
  },
  66: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "[2, 3, 2, 5, 11]",
  },
  67: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "[2, 2, 4, 12]",
  },
  68: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "[1, 3, 5, 1, 11]",
  },
  69: {
    input: 'strings = ["apple", "banana", "kiwi", "fig", "orange"]',
    output: "banana",
  },
  70: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "11",
  },
  71: {
    input: 'strings = ["apple", "banana", "kiwi", "fig", "orange"]',
    output: "[APPLE, BANANA, KIWI, FIG, ORANGE]",
  },
  72: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "2",
  },
  73: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "12",
  },
  74: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "20",
  },
  75: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "[12, 11, 5, 4, 3, 2, 2, 1, 1]",
  },
  76: {
    input: 'strings = ["java", "stream", "api", "java", "stream", "java"]',
    output: "{java=3, stream=2, api=1}",
    note: "Map iteration order may vary.",
  },
  77: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "min=1, max=12",
  },
  78: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "[12, 11, 5, 4, 3, 2, 1]",
  },
  79: {
    input: "numbers = [0, 1, 0, 3, 12]",
    output: "[1, 3, 12, 0, 0]",
    note: "The result is a new list; the input list is unchanged.",
  },
  80: {
    input: "numbers = [1, 2, 3, 2, 4, 5, 1, 11, 12]",
    output: "31680",
  },
  81: {
    input: "students ranks = [2, 3, 5, 2, 4]",
    output: "[Ajay: 3, Kiran: 4, Manoj: 6, Haseena: 3, Uday: 5]",
  },
  82: {
    input: "students ranks = [2, 3, 5, 2, 4]",
    output: "Manoj (EEE, rank=5)",
  },
  83: {
    input:
      "employees salaries = [Alice: 95000, Bob: 72000, Cara: 110000, David: 68000, Erin: 55000]",
    output: "Bob",
  },
};

const getExpectedCollector = (questionNumber: number) => {
  if (questionNumber <= 10) {
    return "groupingBy (+ counting / averagingDouble / summingDouble / maxBy / minBy)";
  }
  if (questionNumber <= 13) {
    return "groupingBy(Function.identity(), LinkedHashMap::new, counting())";
  }
  if (questionNumber <= 17)
    return "toMap (include a merge function when needed)";
  if (questionNumber <= 20) return "partitioningBy";
  if (questionNumber <= 24) return "flatMap + distinct / sorted";
  if (questionNumber <= 28) {
    return "distinct + sorted + skip / limit, or groupingBy + minBy / maxBy";
  }
  if (questionNumber <= 33) return "reduce / mapToInt.sum / max(Comparator)";
  if (questionNumber <= 36) {
    return "sorted(Comparator.comparing(...).thenComparing(...))";
  }
  if (questionNumber <= 38) {
    return "toMap(key, value, (first, next) -> first, LinkedHashMap::new)";
  }
  if (questionNumber <= 41)
    return "Loop or sliding window (avoid a forced stream)";
  if (questionNumber <= 43)
    return "Collectors.joining(delimiter, prefix, suffix)";
  if (questionNumber <= 46) return "anyMatch / allMatch / filter + count";
  if (questionNumber <= 48) return "summaryStatistics()";
  if (questionNumber === 49)
    return "IntStream (mapToInt / Arrays.stream(int[]))";
  return "collect(Collectors.toCollection(TreeSet::new))";
};

const answerCodeByQuestion: Record<number, string> = {
  1: "Map<String, List<Employee>> byDepartment = employees.stream().collect(Collectors.groupingBy(Employee::getDept));\nSystem.out.println(byDepartment);",
  2: "Map<String, Long> counts = employees.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.counting()));\nSystem.out.println(counts);",
  3: "Map<String, Double> averages = employees.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.averagingDouble(Employee::getSalary)));\nSystem.out.println(averages);",
  4: "Map<String, Optional<Employee>> highestPaid = employees.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.maxBy(Comparator.comparingDouble(Employee::getSalary))));\nSystem.out.println(highestPaid);",
  5: "Map<String, Double> salaryTotals = employees.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.summingDouble(Employee::getSalary)));\nSystem.out.println(salaryTotals);",
  6: "Map<Integer, List<String>> byLength = words.stream().collect(Collectors.groupingBy(String::length));\nSystem.out.println(byLength);",
  7: "Map<Integer, List<Employee>> byDecade = employees.stream().collect(Collectors.groupingBy(employee -> employee.getAge() / 10 * 10));\nSystem.out.println(byDecade);",
  8: "Map<String, Long> counts = employees.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.counting()));\nMap.Entry<String, Long> largest = counts.entrySet().stream().max(Map.Entry.comparingByValue()).orElseThrow();\nSystem.out.println(largest);",
  9: 'Map<String, List<Student>> byGrade = students.stream().collect(Collectors.groupingBy(student -> student.getMarks() >= 90 ? "A" : student.getMarks() >= 80 ? "B" : "C"));\nSystem.out.println(byGrade);',
  10: 'double average = employees.stream().mapToDouble(Employee::getSalary).average().orElse(0);\nlong above = employees.stream().filter(employee -> employee.getSalary() > average).count();\nlong below = employees.stream().filter(employee -> employee.getSalary() < average).count();\nSystem.out.println("average=" + average + ", above=" + above + ", below=" + below);',
  11: "Map<Character, Long> counts = text.chars().mapToObj(value -> (char) value).collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()));\nCharacter result = counts.entrySet().stream().filter(entry -> entry.getValue() > 1).map(Map.Entry::getKey).findFirst().orElse(null);\nSystem.out.println(result);",
  12: "Map<Character, Long> counts = text.chars().mapToObj(value -> (char) value).collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()));\nCharacter result = counts.entrySet().stream().filter(entry -> entry.getValue() == 1).map(Map.Entry::getKey).findFirst().orElse(null);\nSystem.out.println(result);",
  13: 'Map<String, List<Integer>> byParity = numbers.stream().collect(Collectors.groupingBy(number -> number % 2 == 0 ? "even" : "odd", LinkedHashMap::new, Collectors.toList()));\nSystem.out.println(byParity);',
  14: "Map<Integer, String> namesById = employees.stream().collect(Collectors.toMap(Employee::getId, Employee::getName));\nSystem.out.println(namesById);",
  15: "Map<String, Double> salaryByDepartment = employees.stream().collect(Collectors.toMap(Employee::getDept, Employee::getSalary, Double::sum));\nSystem.out.println(salaryByDepartment);",
  16: "Map<String, Integer> ageByName = IntStream.range(0, names.size()).boxed().collect(Collectors.toMap(names::get, ages::get));\nSystem.out.println(ageByName);",
  17: "Map<Integer, Employee> employeesById = employees.stream().collect(Collectors.toMap(Employee::getId, Function.identity()));\nSystem.out.println(employeesById);",
  18: "Map<Boolean, List<Employee>> partitions = employees.stream().collect(Collectors.partitioningBy(employee -> employee.getSalary() > 60000));\nSystem.out.println(partitions);",
  19: "Map<Boolean, List<Integer>> partitions = numbers.stream().collect(Collectors.partitioningBy(number -> number > 1 && IntStream.rangeClosed(2, (int) Math.sqrt(number)).noneMatch(divisor -> number % divisor == 0)));\nSystem.out.println(partitions);",
  20: "Map<Boolean, List<String>> partitions = words.stream().collect(Collectors.partitioningBy(word -> word.equalsIgnoreCase(new StringBuilder(word).reverse().toString())));\nSystem.out.println(partitions);",
  21: "List<Integer> result = nested.stream().flatMap(List::stream).distinct().sorted().collect(Collectors.toList());\nSystem.out.println(result);",
  22: "Set<String> skills = employeeSkills.stream().flatMap(List::stream).collect(Collectors.toSet());\nSystem.out.println(skills);",
  23: "Map<String, List<Employee>> employeesByDepartment = employees.stream().collect(Collectors.groupingBy(Employee::getDept));\nList<Employee> result = employeesByDepartment.values().stream().flatMap(List::stream).sorted(Comparator.comparingDouble(Employee::getSalary)).collect(Collectors.toList());\nSystem.out.println(result);",
  24: "Set<Character> characters = sentence.chars().mapToObj(value -> (char) value).collect(Collectors.toCollection(LinkedHashSet::new));\nSystem.out.println(characters);",
  25: "Double secondHighest = salaries.stream().distinct().sorted(Comparator.reverseOrder()).skip(1).findFirst().orElseThrow();\nSystem.out.println(secondHighest);",
  26: "Integer thirdLowest = scores.stream().distinct().sorted().skip(2).findFirst().orElseThrow();\nSystem.out.println(thirdLowest);",
  27: "List<String> topThree = words.stream().collect(Collectors.groupingBy(Function.identity(), Collectors.counting())).entrySet().stream().sorted((left, right) -> { int byCount = Long.compare(right.getValue(), left.getValue()); return byCount != 0 ? byCount : left.getKey().compareTo(right.getKey()); }).limit(3).map(Map.Entry::getKey).collect(Collectors.toList());\nSystem.out.println(topThree);",
  28: "Map<String, Optional<Employee>> youngestByDepartment = employees.stream().collect(Collectors.groupingBy(Employee::getDept, Collectors.minBy(Comparator.comparingInt(Employee::getAge))));\nSystem.out.println(youngestByDepartment);",
  29: "int totalCharacters = words.stream().mapToInt(String::length).sum();\nSystem.out.println(totalCharacters);",
  30: "String longest = words.stream().max(Comparator.comparingInt(String::length)).orElseThrow();\nSystem.out.println(longest);",
  31: 'String concatenated = employees.stream().map(Employee::getName).reduce("", (left, right) -> left + right);\nSystem.out.println(concatenated);',
  32: "int product = numbers.stream().reduce(1, (left, right) -> left * right);\nSystem.out.println(product);",
  33: "Employee result = employees.stream().max(Comparator.comparingDouble((Employee employee) -> employee.getSalary() - employee.getAge())).orElseThrow();\nSystem.out.println(result);",
  34: "List<Employee> result = employees.stream().sorted(Comparator.comparing(Employee::getDept).thenComparing(Comparator.comparingDouble(Employee::getSalary).reversed())).collect(Collectors.toList());\nSystem.out.println(result);",
  35: "List<String> result = strings.stream().sorted(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())).collect(Collectors.toList());\nSystem.out.println(result);",
  36: "Map<String, List<Employee>> employeeMap = employees.stream().collect(Collectors.groupingBy(Employee::getDept));\nMap<String, List<Employee>> result = employeeMap.entrySet().stream().sorted(Comparator.comparingInt((Map.Entry<String, List<Employee>> entry) -> entry.getValue().size()).reversed()).collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (first, second) -> first, LinkedHashMap::new));\nSystem.out.println(result);",
  37: "Map<Integer, Employee> firstById = employees.stream().collect(Collectors.toMap(Employee::getId, Function.identity(), (first, duplicate) -> first, LinkedHashMap::new));\nList<Employee> result = new ArrayList<>(firstById.values());\nSystem.out.println(result);",
  38: "Map<Integer, Integer> firstOrderIdByCustomer = orders.stream().collect(Collectors.toMap(Map.Entry::getValue, Map.Entry::getKey, (first, duplicate) -> first, LinkedHashMap::new));\nSystem.out.println(new ArrayList<>(firstOrderIdByCustomer.values()));",
  39: "Set<Character> seen = new HashSet<>();\nCharacter firstRepeating = null;\nfor (char character : text.toCharArray()) {\n    if (!seen.add(character)) {\n        firstRepeating = character;\n        break;\n    }\n}\nSystem.out.println(firstRepeating);",
  40: "List<Integer> runningTotals = new ArrayList<>();\nint total = 0;\nfor (int number : numbers) {\n    total += number;\n    runningTotals.add(total);\n}\nSystem.out.println(runningTotals);",
  41: "Map<Character, Integer> lastSeen = new HashMap<>();\nint left = 0, bestStart = 0, bestLength = 0;\nfor (int right = 0; right < text.length(); right++) {\n    char character = text.charAt(right);\n    if (lastSeen.containsKey(character) && lastSeen.get(character) >= left) left = lastSeen.get(character) + 1;\n    lastSeen.put(character, right);\n    if (right - left + 1 > bestLength) { bestStart = left; bestLength = right - left + 1; }\n}\nString longestUniqueSubstring = text.substring(bestStart, bestStart + bestLength);\nSystem.out.println(longestUniqueSubstring);",
  42: 'String result = employees.stream().map(Employee::getName).collect(Collectors.joining(", "));\nSystem.out.println(result);',
  43: 'String result = departments.stream().collect(Collectors.joining(" | ", "[", "]"));\nSystem.out.println(result);',
  44: "boolean result = employees.stream().anyMatch(employee -> employee.getSalary() > 100000);\nSystem.out.println(result);",
  45: "boolean result = employees.stream().allMatch(employee -> employee.getSalary() > 30000);\nSystem.out.println(result);",
  46: 'long count = words.stream().filter(word -> !word.isEmpty() && "aeiou".indexOf(Character.toLowerCase(word.charAt(0))) >= 0).count();\nSystem.out.println(count);',
  47: 'DoubleSummaryStatistics stats = employees.stream().mapToDouble(Employee::getSalary).summaryStatistics();\nSystem.out.println("min=" + stats.getMin() + ", max=" + stats.getMax() + ", average=" + stats.getAverage() + ", count=" + stats.getCount());',
  48: 'IntSummaryStatistics stats = words.stream().mapToInt(String::length).summaryStatistics();\nSystem.out.println("min=" + stats.getMin() + ", max=" + stats.getMax() + ", average=" + stats.getAverage() + ", count=" + stats.getCount());',
  49: 'IntSummaryStatistics stats = Arrays.stream(arr).summaryStatistics();\nSystem.out.println("sum=" + stats.getSum() + ", average=" + stats.getAverage());',
  50: "Set<String> sortedDepartments = employees.stream().map(Employee::getDept).collect(Collectors.toCollection(TreeSet::new));\nSystem.out.println(sortedDepartments);",
};

const inputKindByQuestion: Record<number, JavaStreamsInputKind> = {};
const assignInputKind = (kind: JavaStreamsInputKind, questionIds: number[]) => {
  questionIds.forEach((questionId) => {
    inputKindByQuestion[questionId] = kind;
  });
};

assignInputKind(
  "employees",
  [
    1, 2, 3, 4, 5, 7, 8, 10, 14, 15, 17, 18, 28, 31, 33, 34, 37, 42, 44, 45, 47,
    50, 83,
  ],
);
assignInputKind("employeeMap", [23, 36]);
assignInputKind(
  "students",
  [9, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 64, 81, 82],
);
assignInputKind("words", [6, 20, 27, 29, 30, 46, 48]);
assignInputKind(
  "numbers",
  [13, 19, 32, 40, 65, 66, 67, 68, 70, 72, 73, 74, 75, 77, 78, 79, 80],
);
assignInputKind("text", [11, 12, 39, 41]);
assignInputKind("nestedNumbers", [21]);
assignInputKind("skills", [22]);
assignInputKind("namesAndAges", [16]);
assignInputKind("salaries", [25]);
assignInputKind("scores", [26]);
assignInputKind("strings", [35, 63, 69, 71, 76]);
assignInputKind("orders", [38]);
assignInputKind("sentence", [24]);
assignInputKind("departments", [43]);
assignInputKind("intArray", [49]);

const employeeClass = `class Employee {
    private final int id;
    private final String name;
    private final String dept;
    private final double salary;
    private final int age;

    Employee(int id, String name, String dept, double salary, int age) {
        this.id = id;
        this.name = name;
        this.dept = dept;
        this.salary = salary;
        this.age = age;
    }

    int getId() { return id; }
    String getName() { return name; }
    String getDept() { return dept; }
    double getSalary() { return salary; }
    int getAge() { return age; }

    @Override
    public String toString() { return name; }
}`;

const studentClass = `class Student {
    private final String name;
    private final String gender;
    private final String department;
    private final String city;
    private final int rank;
    private final int marks;
    private final int age;

    Student(String name, String gender, String department, String city, int rank, int marks, int age) {
        this.name = name;
        this.gender = gender;
        this.department = department;
        this.city = city;
        this.rank = rank;
        this.marks = marks;
        this.age = age;
    }

    String getName() { return name; }
    String getGender() { return gender; }
    String getDepartment() { return department; }
    String getCity() { return city; }
    int getRank() { return rank; }
    int getMarks() { return marks; }
    int getAge() { return age; }

    @Override
    public String toString() { return name + " (" + department + ", rank=" + rank + ")"; }
}`;

const getInputContext = (kind: JavaStreamsInputKind) => {
  switch (kind) {
    case "departments":
      return "Input type: List<String> department names.";
    case "employeeMap":
      return "Input type: Employee records grouped into Map<String, List<Employee>>. Use Employee.getDept() for department.";
    case "employees":
      return "Input type: List<Employee>. Use Employee.getDept() for department.";
    case "intArray":
      return "Input type: int[] primitive array.";
    case "namesAndAges":
      return "Input type: two parallel lists, List<String> names and List<Integer> ages.";
    case "nestedNumbers":
      return "Input type: List<List<Integer>>.";
    case "numbers":
      return "Input type: List<Integer>.";
    case "orders":
      return "Input type: order entries (orderId, customerId), represented as Map.Entry<Integer, Integer>.";
    case "scores":
      return "Input type: List<Integer> exam scores.";
    case "sentence":
      return "Input type: one String sentence.";
    case "salaries":
      return "Input type: List<Double> salaries.";
    case "skills":
      return "Input type: employee skill lists, represented as List<List<String>>.";
    case "strings":
      return "Input type: List<String> strings.";
    case "students":
      return "Input type: List<Student>. Use Student.getDepartment() for department.";
    case "text":
      return "Input type: one String.";
    case "words":
      return "Input type: List<String> words.";
    default:
      throw new Error(`Missing input context for ${kind}.`);
  }
};

const getStarterData = (
  questionId: number,
  kind: JavaStreamsInputKind,
): string => {
  switch (kind) {
    case "departments":
      return 'List<String> departments = Arrays.asList("HR", "Eng", "Sales");';
    case "employeeMap":
    case "employees":
      if (questionId === 17 || questionId === 37) {
        return `List<Employee> employees = Arrays.asList(
            new Employee(1, "Alice", "Engineering", 95000, 31),
            new Employee(2, "Bob", "Sales", 72000, 27),
            new Employee(1, "Alex", "HR", 55000, 25)
        );`;
      }
      if (questionId === 31 || questionId === 42) {
        return `List<Employee> employees = Arrays.asList(
            new Employee(1, "Alice", "Engineering", 95000, 31),
            new Employee(2, "Bob", "Sales", 72000, 27),
            new Employee(3, "Cara", "Engineering", 110000, 38)
        );`;
      }
      return `List<Employee> employees = Arrays.asList(
            new Employee(1, "Alice", "Engineering", 95000, 31),
            new Employee(2, "Bob", "Sales", 72000, 27),
            new Employee(3, "Cara", "Engineering", 110000, 38),
            new Employee(4, "David", "Sales", 68000, 42),
            new Employee(5, "Erin", "HR", 55000, 25)
        );`;
    case "intArray":
      return "int[] arr = {5, 3, 8, 1};";
    case "namesAndAges":
      return 'List<String> names = Arrays.asList("Ava", "Ben", "Cara");\n        List<Integer> ages = Arrays.asList(30, 25, 28);';
    case "nestedNumbers":
      return "List<List<Integer>> nested = Arrays.asList(Arrays.asList(3, 1, 2), Arrays.asList(2, 4, 1));";
    case "numbers":
      if (questionId === 13)
        return "List<Integer> numbers = Arrays.asList(3, 2, 4, 1, 6, 5);";
      if (questionId === 19)
        return "List<Integer> numbers = Arrays.asList(2, 3, 4, 5, 8, 9);";
      if (questionId === 32)
        return "List<Integer> numbers = Arrays.asList(2, 3, 4);";
      if (questionId === 40)
        return "List<Integer> numbers = Arrays.asList(3, 1, 4, 2);";
      if (questionId === 79)
        return "List<Integer> numbers = Arrays.asList(0, 1, 0, 3, 12);";
      return "List<Integer> numbers = Arrays.asList(1, 2, 3, 2, 4, 5, 1, 11, 12);";
    case "orders":
      return "List<Map.Entry<Integer, Integer>> orders = Arrays.asList(new AbstractMap.SimpleEntry<>(101, 1), new AbstractMap.SimpleEntry<>(102, 2), new AbstractMap.SimpleEntry<>(103, 1), new AbstractMap.SimpleEntry<>(104, 3), new AbstractMap.SimpleEntry<>(105, 2));";
    case "scores":
      return "List<Integer> scores = Arrays.asList(70, 90, 80, 80, 60);";
    case "sentence":
      return 'String sentence = "java streams";';
    case "salaries":
      return "List<Double> salaries = Arrays.asList(95000.0, 72000.0, 110000.0, 68000.0, 55000.0);";
    case "skills":
      return 'List<List<String>> employeeSkills = Arrays.asList(Arrays.asList("Java", "SQL"), Arrays.asList("SQL", "Docker"), Arrays.asList("React"));';
    case "strings":
      if (questionId === 35) {
        return 'List<String> strings = Arrays.asList("pear", "fig", "kiwi", "plum", "apricot");';
      }
      if (questionId === 76) {
        return 'List<String> strings = Arrays.asList("java", "stream", "api", "java", "stream", "java");';
      }
      return 'List<String> strings = Arrays.asList("apple", "banana", "kiwi", "fig", "orange");';
    case "students":
      if (questionId === 9) {
        return `List<Student> students = Arrays.asList(
            new Student("Ava", "female", "IT", "kkl", 1, 95, 20),
            new Student("Ben", "male", "CS", "knl", 2, 84, 21),
            new Student("Cara", "female", "IT", "bpl", 3, 76, 22)
        );`;
      }
      return `List<Student> students = Arrays.asList(
            new Student("Ajay", "male", "IT", "kkl", 2, 91, 21),
            new Student("Kiran", "male", "MECH", "knl", 3, 88, 22),
            new Student("Manoj", "male", "EEE", "bpl", 5, 77, 23),
            new Student("Haseena", "female", "IT", "kkl", 2, 95, 21),
            new Student("Uday", "male", "MECH", "bpl", 4, 82, 22)
        );`;
    case "text":
      if (questionId === 41) return 'String text = "abcabcbb";';
      return 'String text = "swiss";';
    case "words":
      if (questionId === 20)
        return 'List<String> words = Arrays.asList("level", "java", "radar", "stream");';
      if (questionId === 27)
        return 'List<String> words = Arrays.asList("java", "stream", "java", "sql", "stream", "java", "sql", "api");';
      if (questionId === 29)
        return 'List<String> words = Arrays.asList("java", "stream", "api");';
      if (questionId === 30)
        return 'List<String> words = Arrays.asList("sql", "stream", "java");';
      if (questionId === 46)
        return 'List<String> words = Arrays.asList("apple", "banana", "orange", "umbrella", "kiwi");';
      if (questionId === 48)
        return 'List<String> words = Arrays.asList("java", "stream", "api");';
      return 'List<String> words = Arrays.asList("stream", "java", "collector", "java");';
    default:
      throw new Error(`Missing starter data for question ${questionId}.`);
  }
};

const getStarterCode = (questionId: number, kind: JavaStreamsInputKind) => {
  const modelClass =
    kind === "employees" || kind === "employeeMap"
      ? employeeClass
      : kind === "students"
        ? studentClass
        : "";
  const data = getStarterData(questionId, kind);

  return `import java.util.*;
import java.util.function.*;
import java.util.stream.*;

${modelClass ? `${modelClass}\n\n` : ""}public class Main {
    public static void main(String[] args) {
        ${data}

        // Solve question ${questionId} here.
    }
}
`;
};

export const javaStreamsQuestions: JavaStreamsQuestion[] = rawQuestions.map(
  (rawQuestion, index) => {
    const id = index + 1;
    const inputKind = rawQuestion.inputKind ?? inputKindByQuestion[id];
    const answerCode = rawQuestion.answerCode ?? answerCodeByQuestion[id];
    if (!inputKind) {
      throw new Error(`Missing input type for Streams question ${id}.`);
    }
    if (!answerCode) {
      throw new Error(`Missing answer code for Streams question ${id}.`);
    }

    return {
      id,
      question: rawQuestion.question,
      difficulty:
        rawQuestion.difficulty ?? getDifficulty(rawQuestion.pattern ?? ""),
      explanation: "",
      inputs:
        examples[id]?.input ??
        getStarterData(id, inputKind).replace(/\n\s+/g, "\n"),
      pattern: rawQuestion.pattern,
      hint: rawQuestion.hint,
      expectedCollector:
        rawQuestion.expectedCollector ?? getExpectedCollector(id),
      inputContext: getInputContext(inputKind),
      starterCode: getStarterCode(id, inputKind),
      answerCode,
      java21AnswerCode: answerCode.replace(
        /\.collect\(Collectors\.toList\(\)\)/g,
        ".toList()",
      ),
      java8AnswerCode: answerCode
        .replace(
          /(?<!Collectors)\.toList\(\)/g,
          ".collect(Collectors.toList())",
        )
        .replace(
          /\.orElseThrow\(\)/g,
          ".orElseThrow(NoSuchElementException::new)",
        ),
      sampleInput: examples[id]?.note,
      expectedOutput: examples[id]?.output ?? rawQuestion.output,
    };
  },
);
