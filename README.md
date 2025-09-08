---
🌴 API Endpoints
---
1. Get 🌴All Plants
```bash
https://openapi.programming-hero.com/api/plants
```

2. Get 🌴All categories <br/>
```bash
https://openapi.programming-hero.com/api/categories
```


3. Get 🌴plants by categories <br/>
```bash
https://openapi.programming-hero.com/api/category/${id}
```

```bash
https://openapi.programming-hero.com/api/category/1
```

4. Get 🌴Plants Detail <br/>

```bash
https://openapi.programming-hero.com/api/plant/${id}
```

```bash
https://openapi.programming-hero.com/api/plant/1
```
---

#### 1) What is the difference between var, let, and const? 
<br> Ans: var, let, and const are used to declare variables. They differ in scope, hoisting, and mutability. var is function-scoped and is hoisted to the top of its scope, which can lead to unexpected behaviors. It allows redeclaration and reassignment. let was introduced in ES6 and is block-scoped, meaning it is only accessible within the block it is defined in. It is hoisted too but not initialized, so using it before declaration throws a ReferenceError. let allows reassignment but not redeclaration in the same scope. const is also block-scoped and must be initialized at the time of declaration. Unlike let, const does not allow reassignment, making it ideal for defining constants.

#### 2) What is the difference between map(), forEach(), and filter()? 
<br> Ans: map(), forEach(), and filter() are array methods that iterate over elements, but each serves a different purpose. forEach() is used for executing a function on each array element without returning anything. It is purely for side effects. map() also runs a function on each element but returns a new array with the transformed values, leaving the original array unchanged. It's useful when someone wants to transform data. filter() also returns a new array, but only includes elements that pass a given condition. So while map() transforms every element, filter() selectively includes elements based on a condition. Importantly, neither map() nor filter() mutates the original array.

#### 3) What are arrow functions in ES6?
<br> Ans: Arrow functions are introduced in ES6. They provide a more concise syntax for writing function expressions. They use the => syntax and do not have their own this, arguments, or super. This makes them particularly useful in situations where someone wants to preserve the context of this, such as in callbacks or event handlers. For example, const add = (a, b) => a + b; is a simple arrow function that returns the sum of two numbers. They're often preferred for shorter functions due to their cleaner syntax and predictable behavior.

#### 4) How does destructuring assignment work in ES6?
<br> Ans: Destructuring assignment is a syntax in ES6 that allows us to unpack values from arrays or properties from objects into distinct variables. This leads to more concise and readable code. For example, we can extract values from an array like this: const [a, b] = [1, 2];, or from an object like this: const {name, age} = person;. It can also be used with function parameters and default values. Destructuring reduces the need to access object properties repeatedly and helps simplify function signatures when dealing with structured data.

#### 5) Explain template literals in ES6. How are they different from string concatenation?
<br> Ans: Template literals was introduced in ES6. It provides an easier and more readable way to create strings, especially when embedding variables or expressions. They use backticks (``) instead of quotes and allow interpolation using ${} syntax. For example: Hello, ${name}!. This is more readable and less error-prone compared to traditional string concatenation like "Hello, " + name + "!". Template literals also support multi-line strings without needing escape characters, making them more powerful and convenient for building complex or dynamic strings.
