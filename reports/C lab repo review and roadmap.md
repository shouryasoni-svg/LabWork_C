# Fix four bugs, then master functions

Your basic logic is good, so do not write another hundred small lab programs. Fix four broken programs first, learn to test your code, and then learn functions, which are the biggest gap in the repo. Of your 120 `.c` files, 118 contain code and 117 of those compile. On ordinary input, 113 of the 117 did what they seem meant to do. The weak spots are unusual inputs (0, negative numbers, very big numbers, too many elements, letters) and structure: **no program has a function other than `main`**. Pointers, structs, sorting, recursion and file handling are also missing. The best next step is one small, tested project built from code you already have.

## Five actions, in order

1. **Today:** fix the four bugs in the "Four programs are broken" section below. Each fix is only a few lines.
2. **Today:** turn on compiler warnings. These are messages about code that compiles but looks suspicious.
3. **This week:** add the size check to your array programs, then clean up the repo and add a README.
4. **Next 2-3 weeks:** learn functions through Project 1.
5. **After that:** build a student marks manager. `hackathon/project.c` is empty (0 bytes) today, so it is a free place to start one.

If you do only one thing after the bug fixes, do number 4.

## What is good: your logic and your second attempts

In 42 programs, the output was compared automatically with independently written correct answers. **39 had no mismatch.** These included binary search, second largest, matrix multiplication and leap year.

You also think about special cases. `LabWork_C/lab_15/q80.c` checks the matrix sizes before multiplying, and `LabWork_C/lab_13/q14.c` handles "there is no second largest". All nine `lab_16` programs read text safely with `fgets`.

Solving old problems again is a strong habit. `loops/loop12.c` handles Armstrong numbers of any length, while `lab_11/q1.c` does not. `loops/loop17.c` finds the HCF with Euclid's method, which is much faster than trying every number. But some second versions got worse, such as `arrays/array3.c` compared with `lab_13/q3.c`. So **run the old and new versions on the same inputs and compare**.

## Four programs are broken on normal input

All the corrected code below was compiled and run.

### `loops/loop20.c:8` prints 4, 9, 25 and 49 as primes

**Input:** none. **Wrong output:** `2 3 4 5 7 9 11 ...`

```c
for(i = 2; i*i <= n; i++){      /* was: i*i < n */
```

**Why:** when `n` is 9, `3*3 < 9` is false, so the loop stops before it tries 3. Your own comment on that line already says `<=`.

### `arrays/array3.c:11` gives the wrong minimum and maximum

**Input:** 5 elements, `5 1 9 2 4`. **Wrong output:** minimum 4, maximum 5. **Correct:** 1 and 9.

Replace lines 8-20 with:

```c
for(i = 0; i < n; i++){
    scanf("%d", &a[i]);
}

max = min = a[0];              /* once, after all elements are read */
for(i = 1; i < n; i++){
    if(a[i] < min) min = a[i];
    if(a[i] > max) max = a[i];
}
```

**Why:** `max = min = a[0]` was inside the loop, so every round threw away the earlier answer.

### `arrays/array7.c:12` deletes the wrong element

**Input:** 3 elements, `10 20 30`, position 1. **Wrong output:** `10 30`. **Correct:** `20 30`.

```c
for(i = pos - 1; i < n - 1; i++){      /* was: i = pos */
```

**Why:** people count positions from 1, but C counts array indexes from 0. Your `array8.c` already counts positions from 1.

### `LabWork_C/lab_15/q78.c:4` does not compile

```c
int a[10][10], n, i, j, sum = 0;       /* was: int [10][a10], ... */
```

**Why:** the array name and size were mixed up. With the fix, a 3 x 3 matrix of 1 to 9 correctly gives 15. Always fix the *first* compiler error first, because it often causes the rest.

**Check your question sheet for one more.** `LabWork_C/lab_11/q1.c:13` always uses the cube of each digit, so it says 1634 is not an Armstrong number. That is fine if the question said "3-digit number". If not, use the method in `loop12.c`.

## Recurring habits cause crashes on unusual input

### Array sizes are never checked (32 programs)

`LabWork_C/lab_13/q1.c:7` accepts 101 elements for `int a[100]`. In testing it printed all 101 numbers and looked correct, but it had written outside the array. With 120 elements it crashed. **Correct-looking output does not prove the program is correct.**

```c
if (scanf("%d", &n) != 1 || n < 1 || n > 100) {
    printf("Size must be from 1 to 100\n");
    return 1;
}
```

`scanf` returns how many values it read. If you type `abc`, it reads nothing and `n` keeps a leftover value. **None of your 148 `scanf` calls checks this.** The code above fixes both problems.

Match the limit to each array. For your 10 x 10 matrices, rows and columns must each be from 1 to 10. For insertion into `a[100]`, allow at most 99, because the new element needs a free place.

### Other checks to add

| Problem | Example | What happens | Fix |
|---|---|---|---|
| Position not checked | `lab_13/q12.c:16`, insert 99 at position 0 | The 99 is lost and memory outside the array is changed | Accept only 1 to `n + 1` for insert, and 1 to `n` for delete |
| Dividing by zero | `lab_14/q70.c:13`, `n = 0` | Crash at `k % n` | Use the size check above |
| Negative rotation | `lab_14/q70.c:13`, `k = -1` | Array does not change | After `k = k % n;` add `if (k < 0) k += n;` |
| No starting value | `lab_11/q4.c:4`, input `0 5` | Prints a random HCF | Start with `hcf = 1` and reject numbers below 1 |
| Number too big for its type (overflow) | `loops/loop7.c:9`, input 13 | Prints 1932053504, not 6227020800 | Use `long long` and `%lld`, and accept only 0 to 20 |
| Negative number skipped | `loops/loop10.c:7`, input -123 | Prints 0, not -321 | Use `while(n != 0)`, as in `Lab_10/q5.c` |
| Text too long | `lab_17/q1.c:6`, 60 characters | Crash | Use `scanf("%19s", date)` for `char date[20]` |
| Invalid value accepted | `Lab_8/q3.c:9`, input 105 | `Grade B` | Reject values below 0 or above 100 first |

(Paths starting with `lab_` or `Lab_` are inside `LabWork_C/`.)

### Test every program with awkward input

Before each commit, try one normal case and then **0, 1, a negative number, a very large number, a full array, one element too many, and `abc`**. Write the expected answer *before* you run it.

## Learn functions first, because the other topics build on them

This ranking comes from five published C courses and from which topic needs which: [CS50](https://cs50.harvard.edu/syllabus/), an [AICTE-based syllabus](https://makautexam.net/aicte_details/Syllabus/CSIT/AllSem25.pdf), [NPTEL](https://onlinecourses.nptel.ac.in/noc24_cs02/preview), [KTU](https://ee.cet.ac.in/program/btech/KTU_2019/c_programming.pdf) and [MIT](https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/pages/calendar/). Functions and pointers appear in all five. **If your college syllabus has a different order, follow your college.**

| Order | Missing topic | In simple words | First exercise from your own code |
|---|---|---|---|
| 1 | Functions | A named block of code you can reuse | Turn `loop17.c` into `int gcd(int a, int b)` |
| 2 | Sorting | Putting data in order | Write bubble and selection sort, then use `lab_13/q10.c` to search the result |
| 3 | Recursion | A function that calls itself | Write factorial again and compare it with the loop version |
| 4 | Pointers | A variable that stores a memory address | Turn `Lab_5/q3.c` into `swap(int *a, int *b)` |
| 5 | Structs | Several related values in one variable | Store roll number, name and marks together |
| 6 | Files | Saving data after the program ends | Save and load those students |
| 7 | Dynamic memory | Asking for memory while the program runs | Replace `int a[100]` with `malloc`, then `free` it |
| 8 | Linked lists | Items joined by pointers | Insert, delete, print and free |

One small habit can start now: write `#define SIZE 100` at the top and use `SIZE` instead of typing 100 everywhere.

## Clean the repo in three short commits, then add a README

Fix the bugs first, because the last step changes the file paths used in this report. These commands were tested on a copy of your repo with Git on Linux, not on Windows. **Use Git Bash**, because the `for` lines do not work in PowerShell.

### Stop tracking compiled files

Git is tracking three `.exe` files and one `.o` file. Anyone can rebuild these from your code. Save this list of files to ignore as `.gitignore` in the top folder:

```gitignore
# Compiled files
*.exe
*.o
*.out
build/
tempCodeRunnerFile*

# Settings that only fit one computer
.vscode/c_cpp_properties.json

# Python cache
__pycache__/

# Working notes
research_notes/
```

Git [keeps tracking files it already knows about](https://docs.github.com/en/get-started/git-basics/ignoring-files), so also run:

```bash
git rm --cached -- "*.exe" "*.o" .vscode/c_cpp_properties.json
git add .gitignore
git commit -m "Stop tracking compiled files and add .gitignore"
```

`--cached` keeps the files on your computer and only removes them from Git.

### Remove empty files

```bash
git rm loops/loop23.c python/Q1.py
git commit -m "Remove empty files"
```

If you will not start a project in `hackathon/project.c` soon, remove it in the same way.

### Use one naming style

Commit your other work and close VS Code first.

```bash
mkdir labs
git mv LabWork_C/FundamentalProgramming labs/fundamentals
for n in 4 5 6 8 9; do git mv LabWork_C/Lab_$n labs/lab_0$n; done
git mv LabWork_C/lab_7 labs/lab_07
git mv LabWork_C/Lab_10 labs/lab_10
for n in 11 12 13 14 15 16 17; do git mv LabWork_C/lab_$n labs/lab_$n; done
git commit -m "Move labs into one folder with one naming style"
```

### Write the README last

GitHub [recommends a README for every repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories). Keep yours short: one line about the repo, the topics covered, how to build a program, two sample outputs, and what you are learning next. This build command works after the rename:

```bash
gcc -std=c11 -Wall -Wextra labs/lab_13/q10.c -o q10.out -lm
./q10.out
```

From now on, write commit messages that say what changed, such as `Fix min/max bug in array3`.

## Build three core projects, and finish each one

The hours are rough guesses. **Two finished projects are worth more than six half-finished ones.**

### Project 1: array toolkit (about 6-10 hours)

Turn your `lab_13` programs into reusable functions. Here is a tested example that also avoids the `array7.c` bug:

```c
/* Deletes the element at position (counted from 1).
   Returns 1 if it worked, 0 if the position is not valid. */
int delete_at(int a[], int *n, int position) {
    if (position < 1 || position > *n) return 0;
    for (int i = position - 1; i < *n - 1; i++) a[i] = a[i + 1];
    *n = *n - 1;
    return 1;
}
```

You call it with `delete_at(a, &n, 1)`. The `&n` is the same idea you use in `scanf`: it gives the function the address of `n`, so the function can change it.

**Milestones:**

1. Put max, search, reverse, insert and delete into functions in one file.
2. Split the code into `arr.h` (the list of functions), `arr.c` (their code) and `main.c`.
3. Write `test_arr.c` using `assert`, which stops the program if a condition is false:

```c
#include <assert.h>
#include <stdio.h>
#include "arr.h"

int main(void) {
    int a[3] = {10, 20, 30}, n = 3;
    assert(delete_at(a, &n, 1) == 1);               /* delete the first */
    assert(n == 2 && a[0] == 20 && a[1] == 30);
    assert(delete_at(a, &n, 5) == 0 && n == 2);     /* bad position refused */
    printf("All tests passed\n");
    return 0;
}
```

4. Add a `Makefile`, a file of build instructions, so that `make test` builds and runs the tests. The indented lines must start with a Tab:

```make
CFLAGS = -std=c11 -Wall -Wextra -g -fsanitize=address,undefined

test: test_arr.out
	./test_arr.out

test_arr.out: test_arr.c arr.c arr.h
	gcc $(CFLAGS) test_arr.c arr.c -o test_arr.out

.PHONY: test
```

**Finished when:** there are no warnings, and the tests pass for empty, one-element and full arrays.

### Project 2: student marks manager (about 12-20 hours)

**Milestones:**

1. A menu with add, list and quit.
2. A `struct` for each student, stored in an array.
3. Search by roll number, sort by marks, and show the average and topper.
4. Reject bad input.
5. Save to a file and load it again.
6. Replace the fixed array with `malloc` and `realloc`.

**Finished when:** data is still there after you close and reopen the program, a missing file or typed letters do not break it, and a README shows a sample run.

### Project 3: data structures from scratch (about 20-30 hours)

**Milestones:** a growing array, then a linked list, then a stack and queue, then a hash table (it finds data quickly by a key, such as a name). Test each one before you start the next.

**Finished when:** each structure frees all its memory, and the tests cover empty, one item, and deleting the first, middle and last item.

For a fun break after Project 2, build Minesweeper in the terminal. It uses your matrix skills and recursion. Leave Python and C++ until after Project 3, unless your college starts them earlier.

## Add a few tools and use only three resources

**Warnings, today.** In `.vscode/tasks.json`, add `"-Wall",` and `"-Wextra",` on new lines before `"-g",`. They will show the unused `i` in `loop1.c` to `loop4.c`. They do **not** find the 101-element bug, so you also need the next tool.

**Sanitizers, with Project 1.** A sanitizer adds checks that report memory errors and overflow while your program runs. Your VS Code setup uses MinGW, which is gcc for Windows, and [a 2019 bug report](https://gcc.gnu.org/pipermail/gcc-bugs/2019-May/662686.html) says it lacks the memory-checking one. The easier route is WSL, which runs Linux inside Windows. Microsoft's [install guide](https://learn.microsoft.com/en-us/windows/wsl/install) starts with `wsl --install`, and VS Code has a [WSL guide for C and C++](https://code.visualstudio.com/docs/cpp/config-wsl). Then try this inside WSL, using the original `lab_13/q1.c` and 101 numbers:

```bash
gcc -std=c11 -Wall -Wextra -g -fsanitize=address,undefined q1.c -o q1.out -lm
./q1.out
```

It should report `stack-buffer-overflow`, which means you wrote outside the array.

**A debugger, with Project 1.** `gdb` runs your program one line at a time. Learn only `break`, `run`, `next`, `step` and `print` at first.

**Resources.** Use [Beej's Guide to C](https://beej.us/guide/bgc/html/) to read about each new topic, [Exercism's C track](https://exercism.org/tracks/c) for short exercises with ready-made tests, and [CS50x](https://cs50.harvard.edu/x/syllabus/) for its memory and data structures weeks. All three are free to use.

**A study routine.** Before you run a program, write down on paper what each variable will be. One [exam study](https://opus.lib.uts.edu.au/bitstream/10453/11384/1/2009002706OK.pdf) linked tracing and explaining code with better code-writing marks, although [a larger repeat study](https://par.nsf.gov/servlets/purl/10340072) had mixed results. Rewrite one old lab from a blank file each week.

**AI help.** Try alone first, then ask for a hint and not a full answer. In [one study of high-school maths students](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html), those who had practised with an unrestricted AI tutor scored 17% worse than the others once it was removed. That was maths, not C, so it is a warning, not proof. If you cannot explain a line, do not commit it.

## Limits of this review

- **The lab questions are not in the repo.** What each program "should" do was worked out from its prompts and variable names. Check your question sheets before you change `array7.c` or `lab_11/q1.c`.
- **Everything was tested on Linux with gcc 13.3, not on Windows.** Random values will differ on your computer.
- **Most web sources, including the courses and learning studies, were seen only as search extracts, not read in full.** The GitHub pages were read directly. A topic that was not seen in a syllabus may still be in it.
- **The project order, hours and learning order are judgement,** not research results.

## Conclusion

Some of your best work and two of your four bugs come from the same good habit: solving a problem a second time. The missing step is checking the new version against the old one. Tests do that for you, and functions make code easy to test. That is why Project 1 teaches both together.
