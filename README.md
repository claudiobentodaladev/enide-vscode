# ENIDE Language Support

VS Code extension for the ENIDE programming language — a translatable language
that allows programming in any natural language.

## Features

- Syntax highlighting for `.nd` files
- File icons
- Run button (▶) in the editor title bar
- Keyboard shortcut **F5** to execute

## Usage

1. Open or create a file with the `.nd` extension
2. Write your ENIDE code
3. Press **F5** or click the **▶** button to run

## Syntax Example
```nd
/* comment */

for(number i = 0, i < 5, i++){
    print("Insert a number", i,":");
    scan(number, values[i]);
}

for(number i = 0, i < 5, i++){
    if(values[i] % 2 == 0){
        print(values[i], "is even.");
    }
}

```