# ENIDE Language Support

> Write code in your own language — ENIDE supports 100+ natural languages in a single, unified syntax.

ENIDE is a programming language where the keywords adapt to you. The same program
can be written in English, Portuguese, Arabic, Swahili, or any of 100+ supported
human languages — only the keywords change, never the structure. This extension
brings full editor support for `.nd` files directly into VS Code.

---

## Features

- **Syntax highlighting** — types, variables, functions, control flow, operators, strings, and comments are all distinctly coloured in `.nd` files
- **File icon** — `.nd` files get the ENIDE icon in the Explorer
- **Run button** — a **▶** button appears in the editor title bar to execute the current file instantly

---

## Requirements

Install the ENIDE runtime before using the run button.
Download it and find all supported languages at the [official ENIDE website](https://enide.programmer-claudio.workers.dev/).

---

## Getting Started

**1. Install the runtime**

```sh
# Check that ENIDE is installed
enide version
```

**2. Find your language**

```sh
enide languages
```

**3. Create a `.nd` file, include your language pack, and start coding**

```nd
#include<english.lang>;

function greet(string name) {
    print("Hello,", name);
}

greet("world");
```

**4. Click ▶ or run from the terminal**

```sh
enide myFile.nd
```

---

## Syntax Overview

ENIDE covers variables, arrays, objects, functions, control flow, loops, exceptions, and classes. Below is a quick reference using the English keyword set.

### Variables & arrays

```nd
#include<english.lang>;

string  name  = "claudio";
number  age   = 16;
bool    adult = false;

string fruits = ["apple", "banana", "cherry"];
number scores = [];
```

### Functions

```nd
#include<english.lang>;

function add(number a, number b) {
    return(a + b);
}

print(add(3, 7));   /* 10 */
```

### Control flow & loops

```nd
#include<english.lang>;

number score = 72;

if(score >= 90) {
    print("Grade: A");
} else if(score >= 60) {
    print("Grade: C");
} else {
    print("Grade: F");
}

for(number i = 0, i < 5, i++) {
    print(i);
}

while(score > 0) {
    score -= 10;
}
```

### Objects & classes

```nd
#include<english.lang>;

object person = {
    string name = "claudio";
    number age  = 16;
}

print(person.name);

class Animal {
    constructor {
        public  string name;
        private number age;
    }

    function speak() {
        print(self.name, "makes a sound.");
    }
}

object dog = new Animal("Rex", 3);
dog.speak();
```

### Exceptions

```nd
#include<english.lang>;

try {
    print("Trying...");
} catch {
    print("Something went wrong.");
} finally {
    print("Always runs.");
}
```

### Includes & modules

```nd
#include<english.lang>;
#include<math.lib>;
#include<./utils.nd>;

print(Sqrt(144));   /* 12 */
utils.helper();
```

---

## Language-specific example

The structure is always identical — only the keywords change. Here is the same `greet` function in Portuguese:

```nd
#incluir<portugues.lang>;

função cumprimentar(texto nome) {
    escreva("Olá,", nome);
}

cumprimentar("mundo");
```

Run with UTF-8 support:

```sh
enide cumprimentar.nd utf-8
```

---

## Useful CLI Commands

| Command           | Description                                |
| ----------------- | ------------------------------------------ |
| `enide version`   | Show the installed ENIDE version           |
| `enide languages` | List all supported human languages         |
| `enide file.nd`   | Execute an ENIDE program                   |
| `enide english-g` | Show full keyword reference for a language |
| `enide english-d` | Show full translated documentation         |

Replace `english` with your chosen language name.

---

## Links

- [ENIDE website & guide](https://enide.programmer-claudio.workers.dev/)
- [Report an issue](https://github.com/claudiobentodaladev/enide/issues)

---

_Licensed under GPL-3.0_
