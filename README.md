1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Answer: getElementById and getElementsByClassName only accept raw string names.Do not need to use CSS prefixes like # or .. Example:-
document.getElementById('header'); 
document.getElementsByClassName('active');

querySelector and querySelectorAll accept any valid CSS3 selector.  We must include standard CSS syntax (# for IDs, . for classes, or complex combinators).Example:-

document.querySelector('#header'); 
document.querySelectorAll('.menu-item > a[target="_blank"]');


2.getElementsByClassName returns live HTML collection.It maintains a live link to the DOM. If we add or remove elements matching that class name later in script, the collection updates automatically without running the method again.

querySelectorAll returns Static (NodeList). It is a snapshot taken at the exact moment the code executes. If the DOM changes later, the collection remains identical.

3.getElementById and getElementsByClassName run faster.
querySelector and querySelectorAll are slightly slower 

4.NodeList (from querySelectorAll) features a built-in .forEach() method.

HTMLCollection (from getElementsByClassName) does not have .forEach(). To use array methods, must first convert it using Array.from().



2. How do you create and insert a new element into the DOM?

Answer:To create and insert a new element into the DOM, we have to follow a three-step process: create the element, configure its content and properties, and append it to an existing parent element. Examples:-

 Step 1: Create the element
const newDiv = document.createElement('div');

 Step 2: Configure content and classes
newDiv.textContent = 'Hello, World!';

 Step 3: Insert it into the DOM (e.g., at the end of the body)
document.body.appendChild(newDiv);



3. What is Event Bubbling? And how does it work?
Answer: Event bubbling is a default JavaScript mechanism where an event triggered on a deeply nested DOM element propagates upward through all its ancestor elements.

When an event (such as a click, hover, or keypress) occurs on an element, the browser triggers the event on that specific element (the target) first. After executing any listeners attached to the target, the browser checks if the parent element has a listener for the same event. If it does, that listener fires. This process repeats, climbing the DOM tree until it reaches the global document or window object


4. What is Event Delegation in JavaScript? Why is it useful?

Answer: Event Delegation is a technique where we attach one event listener to a parent element instead of attaching event listeners to each child element. It works because of Event Bubbling. We use event.target to identify which child element was clicked. It improves performance, reduces memory usage, and also works for dynamically created elements.

5. What is the difference between preventDefault() and stopPropagation() methods?

Answer: preventDefault() prevents the browser's default action, such as form submission or link navigation. stopPropagation() prevents the event from bubbling up to parent elements.

