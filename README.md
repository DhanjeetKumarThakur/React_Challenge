# React_Challenge
This repo is to learn react by taking up challenges each day, at the end we will create a project.

## Table of Content 
- [Day 1 - What is React](#what-is-react-)
- [Day 1 - What is JSX](#what-is-jsx-)
- [Day 1 - What is Component](#what-is-component-)
- [Day 2 - What is Props](#what-is-props-)
- [Day 3 - What is State](#what-is-state-in-react-)
- [Day 3 - useState Hook](#day-3---react-state-management-and-usestate)
- [Day 4 - Event Handling and Conditional Rendering](#day-4---event-handling-and-conditional-rendering) 
- [Day 4 - Question](#quick-question)
- [Day 5 - Rendering Lists and Keys in React](#day-5---rendering-lists-and-keys-in-react)
- [Day 6 - Forms and Controlled Inputs in React](#day-6---forms-and-controlled-inputs-in-react)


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

## Day 2 - Props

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
```js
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
```js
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
Here `App` component --> is Parent Component.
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

---
## Day 3 - React State Management and useState
### What is State in React ?
__State is data managed by a component that can change over time. When state changes, React re-renders the component to reflect the updated data.__

Let's take a small example to understand it. 

Imagine you're building an employee dashboard. It displays:
- Employee name
- Employee designation
- Current project status
- Number of pending tasks
Some information remains constant, while other information changes.

For example

| Information                   | Changes?     |
|-------------------------------|--------------|
| Employee name                 | Usually no   |
| Designation                   | Occasionally |
| Project status                | Yes          |
| Pending task count            | Yes          |


React needs a way to manage information that can change over time. That's where State comes in.

#### Props vs State
| Props                     | State                 |
|---------------------------|-----------------------|
|Passed from parent to child| Managed inside a component|
|Read-only for the receiving component| Updated using a state setter|
|Used to share data between components| Used to manage changing data |
|Parent controls the value| Component manages its own state|

### Introduction to useState 
React provides a built-in Hook called useState to manage state in functional components.

Syntax:
```javascript
const [state, setState] = useState(initialValue);
```
Let's understand each part:
- useState – React Hook used to create state.
- state – Current state value.
- setState – Function used to update the state.
- initialValue – Initial value of the state.

```javascript
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </>
    );
}

export default Counter;
```
What's happening here?
1. Initially, `count` is `0`.
2. React renders the component and displays `Count: 0`.
3. You click the Increase button.
4. `setCount(count + 1)` requests a state update.
5. React renders the component again with the updated count.
6. The UI now displays `Count: 1`.

__One thing to remember__: calling a state setter does not immediately change the state variable in the currently executing code.

```javascript
const [count, setCount] = useState(0);

const increaseCount = () => {
    setCount(count + 1);

    console.log(count);
};
```
You might expect the console to print `1`, but it prints `0` during that execution.

Why?

Because the `count` variable belongs to the current render. The setter schedules an update, and React provides the updated value during the next render.

This is why we say state updates are scheduled rather than immediately changing the current render's state snapshot.

__Important rule: Never mutate State directly__

consider this example
```javascript
const [user, setUser] = useState({
    name: "Rahul",
    role: "Developer"
});

// Incorrect approach
user.role = "Manager";
```
What's wrong here?

You're modifying the existing object directly instead of asking React to update the state.

Correct approach:
```javascript
setUser({
    ...user,
    role: "Manager"
});
```
The spread operator (...) creates a new object with the existing properties, and we override role.

The same principle applies to arrays.
```javascript
const [skills, setSkills] = useState(["Java", "Spring Boot"]);

// Correct way to add a skill
setSkills([...skills, "React"]);
```
__Remember:__ Treat state objects and arrays as immutable. Create new objects or arrays when updating them.

---

## Day 4 - Event Handling and Conditional Rendering
### What is Event Handling?
An event is an action that occurs because of user interaction or browser activity.

Some common examples:
|Event	        |When it occurs             |
|---------------|---------------------------|
|onClick	    | User clicks an element    |
|onChange	    | Input value changes       |
onSubmit	    | Form is submitted         |
|onMouseEnter   | Mouse enters an element   |
|onKeyDown	    | User presses a key        |

React allows us to listen to these events using event handler props.

For example
```javascript
function App() {

    const handleClick = () => {
        console.log("Button clicked!");
    };

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}
```
Notice something important:
```javascript
onClick={handleClick}     // Correct
onClick={handleClick()}   // Usually incorrect
```
Why?
- handleClick passes the function reference to React.
- handleClick() executes the function immediately during rendering and passes its return value.

We generally want React to execute the handler when the user clicks, not while the component renders.

__Event Handling with State__

Let's combine what we learned on Day 3
```javascript
import { useState } from 'react';

function Counter() {

    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    return (
        <>
            <h2>Count: {count}</h2>

            <button onClick={handleIncrement}>
                Increase
            </button>
        </>
    );
}
```
The flow is:
1. User clicks the button.
2. React invokes handleIncrement.
3. setCount requests a state update.
4. React renders the component with the new value.
5. Updated count appears on the screen.

A useful improvement: Functional state updates

When the next state depends on the previous state, use the updater function:
```javascript
setCount(previousCount => previousCount + 1);
```
Why?

Because React may batch multiple state updates. The updater function calculates the next value from the latest queued state.

For example:
```javascript
const handleIncrement = () => {
    setCount(previousCount => previousCount + 1);
    setCount(previousCount => previousCount + 1);
    setCount(previousCount => previousCount + 1);
};
```
One click increases the counter by 3.

__Passing Arguments to Event Handlers__
```javascript
function Employee() {

    const handleGreeting = (name) => {
        alert(`Hello ${name}`);
    };

    return (
        <button onClick={() => handleGreeting("Rahul")}>
            Greet Employee
        </button>
    );
}
```
Here, we use an arrow function to pass the argument when the event occurs.

Remember:
```javascript
onClick={() => handleGreeting("Rahul")}
```
The arrow function is executed on click, and then it calls `handleGreeting`.

#### Understanding the Event Object
React event handlers can receive an event object containing information about the event.
```javascript
function App() {

    const handleClick = (event) => {
        console.log(event);
        console.log(event.target);
    };

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}
```
Here:
- event contains information about the event.
- event.target identifies the element that triggered the event.

#### What is Conditional Rendering?
__Conditional Rendering means displaying different UI elements based on a condition.__

React supports normal JavaScript conditional logic inside components.

__A. Using the ternary operator (? :)__

Use this when you want to display one of two possible outputs.
```javascript
function EmployeeStatus() {

    const isActive = true;

    return (
        <h2>
            {isActive ? "Employee Active" : "Employee Inactive"}
        </h2>
    );
}
```
If isActive is true, React displays Employee Active. Otherwise, it displays Employee Inactive.

__B. Using logical AND (&&)__

Use this when you want to display something only if a condition is true.
```javascript
function Employee() {

    const isAdmin = true;

    return (
        <>
            <h2>Employee Dashboard</h2>

            {isAdmin && <button>Delete Employee</button>}
        </>
    );
}
```
If `isAdmin` is `true`, the button is displayed. If `false`, nothing is displayed.

__Important JavaScript detail:__ Be careful with numeric conditions.
```javascript
{count && <p>Tasks completed!</p>}
```
If count is 0, React can render the number 0 rather than rendering nothing.

A safer version

```javascript
{count > 0 && <p>Tasks completed!</p>}
```

#### Quick Question
Suppose you write
```javascript
const [count, setCount] = useState(0);

const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
};
```
__After one click, what will the count become: 1 or 3? Why?__

__My Answer :__ 

> The answer to the above question is 1 and the reason is
>> - When the next state depends on the previous state then we should use updater function so that updater function calculate the next value from the previous state value.

__A polished explanation :__
> When multiple state updates are performed using the current state variable, they access the same state snapshot. However, when we use functional updater functions, React calculates each update using the latest pending state. Therefore, when the next state depends on the previous state, we should prefer functional updates.

---

## Day 5 - Rendering Lists and Keys in React
Imagine we want to display an employee card for each employee.

One approach would be:
```javascript
<EmployeeCard name="Rahul" role="Developer" />
<EmployeeCard name="Priya" role="Tester" />
<EmployeeCard name="Amit" role="Designer" />
<EmployeeCard name="Sneha" role="Developer" />
<EmployeeCard name="Karan" role="Manager" />
```

What's the problem?
- What if we have 100 employees?
- What if employees are added dynamically?
- What if employees are removed?
- What if employee information comes from an API?

Writing individual components for every employee isn't practical.

We need a way to generate components dynamically based on our data.

That's where JavaScript's `map()` comes into the picture.

### Part 2: Understanding map()
Before React, let's understand something from JavaScript.

Suppose we have an array:
```javascript
const employees = ["Rahul", "Priya", "Amit", "Sneha"];
```
We want to generate a new array containing a greeting for every employee.

Using `map()`:
```javasript
const greetings = employees.map((employee) => {
    return `Hello ${employee}`;
});

console.log(greetings);
```
Output:
```
[
    "Hello Rahul",
    "Hello Priya",
    "Hello Amit",
    "Hello Sneha"
]
```
What exactly happened?

The `map()` method:
1. Iterates over every element in the original array.
2. Executes the callback function for each element.
3. Collects the returned values.
4. Returns a new array.

__Important:__ `map()` does not modify the original array.

__One important distinction__

Consider these two methods:
```javascript
employees.forEach((employee) => {
    console.log(employee);
});
```
And:
```javascript
const result = employees.map((employee) => {
    return employee.toUpperCase();
});
```
`forEach()` executes an operation for each element but doesn't return a new array.

`map()` transforms each element and returns a new array.

This distinction becomes important when working with React.

#### Part 3: Rendering arrays in React
Now let's bring React into the picture.

Consider this component:
```javascript
const EmployeeList = () => {

    const employees = ["Rahul", "Priya", "Amit", "Sneha"];

    return (
        <>
            {
                employees.map((employee) => {
                    return <h3>{employee}</h3>;
                })
            }
        </>
    );
};

export default EmployeeList;
```
What's happening?
- `employees.map()` iterates over the employee array.
- For every employee, it returns an `<h3>` element.
- React receives an array of React elements.
- React renders those elements inside the component.

That's it!

__React can render arrays of elements returned from JavaScript expressions.__ 
However, there's something missing in our implementation.

You might notice a warning in the browser console:

> Each child in a list should have a unique "key" prop.

#### Part 4: Understanding the key prop
Imagine our employee list initially looks like this:
```
Rahul
Priya
Amit
Sneha
```
Now suppose we add a new employee at the beginning:
```
Karan
Rahul
Priya
Amit
Sneha
```
React needs to identify which elements correspond to which employees when reconciling the previous and updated UI.

This is where the key prop helps.

#### Why does React need it?
__React uses keys to identify elements across renders.__

__When items are added, removed, or reordered, keys help React match elements between renders and determine what needs updating.__

__Think of a key as an identity assigned to an element in a rendered list.__

Important rules for keys
1. Keys should be unique among siblings. Example: `key={employee.id}`
2. Keys should be stable. Example An employee's ID shouldn't change every time the component renders.
3. Avoid generating random keys during rendering. Example `key={Math.random()}`
This is a bad approach because React will see different keys on every render.

#### Part 5: Why shouldn't we use array indexes as keys?
When we add any new element at the 0th index then the index of every elements gets changed. Then is this wrong ?
```javascript
employees.map((employee, index) => (
    <h3 key={index}>{employee.name}</h3>
))
```
Not necessarily.

If the __list is static and never changes its order__ or membership, __indexes can be acceptable.__

#### Questions
Q1. What's the difference between map() and forEach()? Why is map() particularly useful when rendering lists in React?
- `map()` and `forEach()` both are arrays methods but the differ in there execution, what i mean is 
- `map()` perform some operation on every elements of array, collect elements and return a new array. 
- `forEach()` can perform some operation on every elements but it will never collect elements and not return any. 
- Neither `map()` nor `forEach()` inherently mutates the original array, but the callback function can mutate its elements.
```javascript
const employees = [
    { id: 101, active: true },
    { id: 102, active: true }
];

employees.forEach(employee => {
    employee.active = false;
});
```
Here, we have modified the original employee objects.

Q2. Why does React need a key prop when rendering lists? What problem does it help solve?  

Ans: key props helps React in identifying the elements when re-rendering the components.
This becomes particularly important when elements are:
- Added
- Removed
- Reordered
Keys also help React preserve the correct component state across renders.

---

### Day 6 - Forms and Controlled Inputs in React
Before React, let's understand how traditional HTML forms work.

Imagine we want to collect the following employee information:
- Employee Name
- Email
- Designation
- Department

A basic HTML form looks like this:
```html
<form>
    <label>Name:</label>
    <input type="text" />

    <label>Email:</label>
    <input type="email" />

    <button type="submit">Submit</button>
</form>
```
When a user enters information, the browser maintains the input values.

But here's an important question:

How does React know what the user has entered inside these input fields?

That's where controlled components come in.

#### Part 2: What are Controlled Components?

Let's understand this with an example.

When user enters some value ( eg: "Dhanjeet") in the input field (`<input type="text" />`). Then the browser maintains this value internally.React doesn't automatically maintain this value in its component state.

Now, what if we want React to know the current input value?

We can connect the input field with React state.
```javascript
import { useState } from "react";

const EmployeeForm = () => {

    const [name, setName] = useState("");

    return (
        <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
        />
    );
};

export default EmployeeForm;
```
1. State initialization `const [name, setName] = useState("");` Initially, the input value is an empty string.
2. value attribute `value={name}` We tell React that the input's displayed value should come from the name state.
3. onChange event `onChange={(event) => setName(event.target.value)}`

Whenever the user types something:
- The `onChange` event gets triggered.
- We receive the event object.
- `event.target.value` gives us the current input value.
- We update our state using `setName()`.
- React re-renders the component.
- The updated state becomes the input's value.

Important takeaway
A controlled input is an input whose value is controlled by React state.

The relationship looks like this:
```
       User types something
                |
                v
           onChange
                |
                v
       event.target.value
                |
                v
          setName()
                |
                v
          React State
                |
                v
         Component renders
                |
                v
          Updated input

```
#### Part 3: Managing Multiple Input Fields
Now imagine our employee form has five fields.

One approach would be:
```javascript
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [role, setRole] = useState("");
const [department, setDepartment] = useState("");
const [phone, setPhone] = useState("");
```
This works perfectly fine.

But imagine having 15 or 20 fields. Managing individual state variables can become repetitive.

We can use an object instead.
```javascript
const [employee, setEmployee] = useState({
    name: "",
    email: "",
    role: "",
    department: ""
});
```
Now we have one state object containing all our form fields.

But how do we update individual properties without losing the existing values?

Remember our Day 3 discussion about immutable state updates?

We'll use the same concept.
```javascript
const handleChange = (event) => {

    const { name, value } = event.target;

    setEmployee(prevEmployee => ({
        ...prevEmployee,
        [name]: value
    }));
};
```
Let's break this down.

Step 1: `const { name, value } = event.target;` We're extracting the name and value properties from the input element.

Step 2: `...prevEmployee` We're copying all existing properties from the previous state. 

Step 3: `[name]: value` This is called a computed property name. It dynamically updates the property whose name matches the input's name attribute.

For example:

If the input has: `name="email"` Then `[name]: value`  Essentially becomes `email: value` 

Reconnect
```javascript
const EmployeeForm = () => {

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        role: ""
    });

    const handleChange = (event) => {

        const { name, value } = event.target;

        setEmployee(prevEmployee => ({
            ...prevEmployee,
            [name]: value
        }));
    };

    return (
        <>
            <input
                type="text"
                name="name"
                value={employee.name}
                onChange={handleChange}
                placeholder="Employee Name"
            />

            <input
                type="email"
                name="email"
                value={employee.email}
                onChange={handleChange}
                placeholder="Email"
            />

            <input
                type="text"
                name="role"
                value={employee.role}
                onChange={handleChange}
                placeholder="Designation"
            />
        </>
    );
};
```
Notice that we're using the same handleChange function for all three inputs.

That's one of the benefits of managing related form fields using an object.

### Part 4: Handling Form Submission
So far, we've learned how to collect information.

But how do we submit the form?

Consider:
```javascript
<form onSubmit={handleSubmit}>
    {/* Input fields */}

    <button type="submit">Add Employee</button>
</form>
```
Now let's implement the handler
```javascript
const handleSubmit = (event) => {

    event.preventDefault();

    console.log(employee);
};
```
#### Why do we need `event.preventDefault()`?
By default, submitting a traditional HTML form triggers browser behaviour, typically including a page navigation or reload.

But in a React application, we generally want to handle the submission ourselves.

Therefore:
```javascript
event.preventDefault();
```

#### Different Input types
Let's understand the importance types
1. Text and Email
```javascript
    <input
    type="text"
    value={employee.name}
    onChange={handleChange}
/>
```
2. Select Dropdown, Suppose we want users to select an employee's department.
```html
<select
    name="department"
    value={employee.department}
    onChange={handleChange}
>
    <option value="">Select Department</option>
    <option value="IT">IT</option>
    <option value="HR">HR</option>
    <option value="Finance">Finance</option>
</select>
```
Notice that we're still using `value` and `onChange`.

The same controlled-component principle applies.

3. Checkbox
Here's something important.

For checkboxes, we use checked instead of value to control whether the checkbox is selected.
```javascript
<input
    type="checkbox"
    checked={employee.active}
    onChange={(event) => {
        setEmployee(prev => ({
            ...prev,
            active: event.target.checked
        }));
    }}
/>
```
Why?

Because event.target.checked returns a boolean(`true or false`).

Part 6: Basic Form Validation
What happens if someone submits an empty employee form?

We shouldn't accept incomplete information.

Let's introduce basic validation.
```javascript
const handleSubmit = (event) => {

    event.preventDefault();

    if (!employee.name.trim()) {
        alert("Employee name is required");
        return;
    }

    if (!employee.email.trim()) {
        alert("Email is required");
        return;
    }

    console.log("Employee submitted:", employee);
};
```
Here we're using:
- `trim()` to remove whitespace.
- if conditions to validate fields.
- return to stop execution when validation fails.

