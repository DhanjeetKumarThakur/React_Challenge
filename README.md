# React_Challenge
This repo is to learn react by taking up challenges each day, at the end we will create a project.

## Day 1 - Learning

### What is React ?
React is an open-source JavaScript library used to build user interfaces (UI). It was developed by Meta (Facebook). 

React Features:
- Component based : Break UI into smaller, independent components.
- Declarative : Describe what the UI should look like.
- Reusability : Reuse components across different parts of an application.
- State management : Manage changing application data. 
- Ecosystem : Large ecosystem of libraries and developer tools.

Example: If we build __E-Commerce Application__ in React then instead of developing the entire application in one file, we can divide it into components.
```
E-Commerce Application
│
├── Navbar
│
├── Home
│   ├── Banner
│   ├── ProductList
│   │   ├── ProductCard
│   │   ├── ProductCard
│   │   └── ProductCard
│   │
│   └── Footer
│
└── Cart
```

__Important__: Components are the building blocks of React applications.

### What is JSX ?
Now we're getting into actual React development. __JSX stands for JavaScript XML__. It allows us to write HTML-like syntax inside JavaScript.

Rules:

- Return Single parent element but it can have any number of child element. 
- Use className instead of class.
    ```html
    <div className="container">
         Hello React
    </div>
    ```
- Use curly braces {} to embed JavaScript expressions.
```js
function App() {
    const name = "Dhanjeet";

    return (
        <h1>Hello {name}</h1>
    );
}
```

### What is Component ?
In modern React, a component is simply a JavaScript function that returns markup (written in a syntax called JSX, which looks like HTML).

>__Day1 Learning Point from Assignment__: Not everything needs state. Use state when data changes over time and that change should be reflected in the UI.

Refer [Day 1 Assignment Notes](/day1-basic/README.md)

