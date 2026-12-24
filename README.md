# React_Challenge
This repo is to learn react by taking up challenges each day, at the end we will create a project.

## Table of Content 
- [What is React](#what-is-react-)
- [What is JSX](#what-is-jsx-)
- [What is Component](#what-is-component-)
- [What is Props](#what-is-props-)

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

--- 

## Day 2 

### What is Props ?
Props stands for Properties. Props allow us to pass data from a parent component to a child component. Think of a Java method that accepts parameters.

For example:
```java
public void displayEmployee(String name, String role) {
    System.out.println(name);
    System.out.println(role);
}
```
Every time  you call the method you can pass different value. 

React Props follow the similar idea 

Let's implement
```React.js
export default function Employee(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.role}</p>
            <p>{props.department}</p>
        </div>
    );
}
```
Now while using the component we can pass the different values from parent to child 
```React.js
function App() {
    return (
        <>
            <Employee name="Rahul" role="Developer" department="IT"  />
            <Employee name="Priya" role="Tester" department="QA" />
            <Employee name="Amit" role="Manager" department="HR" />
        </>
    );
}
```
Here `App` component --> is Parent Component
     `Employee` component ---> is Child component because we are using it inside `App`, `App` is parent and `Employee` is Child.

The `Employee` component receives the information through `props`.

We have successfully reused the same component three times!

Remember: Props are read-only. A child component should not directly modify the props it receives.

#### Props with Destructuring
`props` is an object that's why at the component declaration we used `{props.name}` accessing using key. But JavaScript gives us a cleaner way to write this using object destructuring.

__Previous approach__
```javascript
function Employee(props) {

    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.role}</p>
        </div>
    );
}
```
__Destructuring approach__
```javascript
function Employee({ name, role }) {

    return (
        <div>
            <h2>{name}</h2>
            <p>{role}</p>
        </div>
    );
}
```
What's happening?

Instead of receiving the entire props object and accessing each property, we're extracting the required properties directly from the object.

Equivalent JavaScript:
```js
const employee = {
    name: "Rahul",
    role: "Developer"
};

const { name, role } = employee;
```
Props aren't limited to strings.

You can pass:
- Strings
- Numbers
- Booleans
- Arrays
- Objects
- Functions
- Other React elements

Suppose you want to create a reusable Card component.

You want the card to display different content depending on where it's used.

Let's say, if we have to create a card for _Employee Details__ with name of size `h1`, Designation `h2` and for text message the size `h4`. We have another card
for __Learning Progress__ card with Subject title of size `h1`, topic `h2`  and some text message in size `h4`. 

Both have a similar outer structure but different content.

We can achieve this using the special `children` prop.

##### Create a Card component
```js
function Card({ children }) {

    return (
        <div className="card">
            {children}
        </div>
    );
}
```
Now use it
```js
function App() {

    return (
        <>
            <Card>
                <h2>Rahul</h2>
                <p>Software Developer</p>
            </Card>

            <Card>
                <h2>React - Day 2</h2>
                <p>Learning Props and Composition</p>
            </Card>
        </>
    );
}
```
What happens here?

Whatever you write between the opening and closing `Card` tags becomes the `children` prop.

Conceptually:
```html
<Card>
    <h2>Rahul</h2>
    <p>Software Developer</p>
</Card>
```
Is similar to passing a React element through:
```js
<Card children={
    <>
        <h2>Rahul</h2>
        <p>Software Developer</p>
    </>
} />
```
You don't normally need to write it this way, but it helps understand what's happening.

Remember: `children` allows components to accept flexible content instead of hardcoding everything inside them.

Let's implement a simplified version.

```js
function Navbar() {
    return <h1>Employee Management</h1>;
}

function EmployeeCard({ name, role }) {
    return (
        <div>
            <h3>{name}</h3>
            <p>{role}</p>
        </div>
    );
}

function Dashboard() {
    return (
        <div>
            <EmployeeCard name="Rahul" role="Developer" />
            <EmployeeCard name="Priya" role="Tester" />
        </div>
    );
}

function Footer() {
    return <p>Copyright 2026</p>;
}

function App() {
    return (
        <>
            <Navbar />
            <Dashboard />
            <Footer />
        </>
    );
}

export default App;
```

