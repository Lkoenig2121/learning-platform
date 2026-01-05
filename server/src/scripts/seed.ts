import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create instructor user
  const instructorPassword = await bcrypt.hash('instructor123', 10);
  const instructor = await prisma.user.upsert({
    where: { email: 'instructor@example.com' },
    update: {},
    create: {
      email: 'instructor@example.com',
      password: instructorPassword,
      name: 'Dr. Sarah Johnson',
      role: 'instructor'
    }
  });

  console.log('✅ Created instructor:', instructor.email);

  // Create student user
  const studentPassword = await bcrypt.hash('student123', 10);
  const student = await prisma.user.upsert({
    where: { email: 'student@example.com' },
    update: {},
    create: {
      email: 'student@example.com',
      password: studentPassword,
      name: 'Test Student',
      role: 'student'
    }
  });

  console.log('✅ Created student:', student.email);

  // Course 1: Web Development Fundamentals
  const webDevCourse = await prisma.course.upsert({
    where: { id: 'web-dev-fundamentals' },
    update: {},
    create: {
      id: 'web-dev-fundamentals',
      title: 'Web Development Fundamentals',
      description: 'Learn the basics of web development including HTML, CSS, and JavaScript. Perfect for beginners who want to start their journey in web development.',
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  // Lessons for Web Development
  await prisma.lesson.upsert({
    where: { id: 'web-dev-1' },
    update: {
      content: `# Introduction to HTML

![HTML Structure](https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop)

HTML (HyperText Markup Language) is the standard markup language for creating web pages.

## What is HTML?

HTML describes the structure of a web page. HTML consists of a series of elements that tell the browser how to display content.

## Basic HTML Structure

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My First Web Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first paragraph.</p>
</body>
</html>
\`\`\`

## Key Concepts

- **Elements**: HTML elements are the building blocks of web pages
- **Tags**: HTML tags label pieces of content
- **Attributes**: Provide additional information about elements

## Common HTML Tags

- \`<h1>\` to \`<h6>\`: Headings
- \`<p>\`: Paragraphs
- \`<a>\`: Links
- \`<img>\`: Images
- \`<div>\`: Container elements

Practice creating your first HTML page and experiment with different tags!`,
    },
    create: {
      id: 'web-dev-1',
      courseId: webDevCourse.id,
      title: 'Introduction to HTML',
      description: 'Learn the structure and basics of HTML',
      content: `# Introduction to HTML

![HTML Structure](https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop)

HTML (HyperText Markup Language) is the standard markup language for creating web pages.

## What is HTML?

HTML describes the structure of a web page. HTML consists of a series of elements that tell the browser how to display content.

## Basic HTML Structure

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My First Web Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first paragraph.</p>
</body>
</html>
\`\`\`

## Key Concepts

- **Elements**: HTML elements are the building blocks of web pages
- **Tags**: HTML tags label pieces of content
- **Attributes**: Provide additional information about elements

## Common HTML Tags

- \`<h1>\` to \`<h6>\`: Headings
- \`<p>\`: Paragraphs
- \`<a>\`: Links
- \`<img>\`: Images
- \`<div>\`: Container elements

Practice creating your first HTML page and experiment with different tags!

![HTML Code Example](https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop)

## Next Steps

Now that you understand the basics, try creating a simple webpage with:
- A heading
- A few paragraphs
- An image
- A link

Remember: HTML is all about structure. Make your code clean and organized!`,
      order: 1,
      duration: 30
    }
  });

  // Add questions for web-dev-1
  await prisma.question.upsert({
    where: { id: 'web-dev-1-q1' },
    update: {},
    create: {
      id: 'web-dev-1-q1',
      lessonId: 'web-dev-1',
      question: 'What does HTML stand for?',
      options: JSON.stringify([
        'HyperText Markup Language',
        'High Tech Modern Language',
        'Home Tool Markup Language',
        'Hyperlink and Text Markup Language'
      ]),
      correctAnswer: 0,
      explanation: 'HTML stands for HyperText Markup Language, which is the standard markup language for creating web pages.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-1-q2' },
    update: {},
    create: {
      id: 'web-dev-1-q2',
      lessonId: 'web-dev-1',
      question: 'Which tag is used to create a paragraph in HTML?',
      options: JSON.stringify([
        '<paragraph>',
        '<p>',
        '<para>',
        '<text>'
      ]),
      correctAnswer: 1,
      explanation: 'The <p> tag is used to create paragraphs in HTML. It is one of the most commonly used HTML elements.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-1-q3' },
    update: {},
    create: {
      id: 'web-dev-1-q3',
      lessonId: 'web-dev-1',
      question: 'What is the purpose of the <head> tag in HTML?',
      options: JSON.stringify([
        'To display visible content on the page',
        'To contain metadata and page information',
        'To create navigation links',
        'To style the webpage'
      ]),
      correctAnswer: 1,
      explanation: 'The <head> tag contains metadata about the document, including the title, character set, styles, and scripts. It does not display visible content.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'web-dev-2' },
    update: {},
    create: {
      id: 'web-dev-2',
      courseId: webDevCourse.id,
      title: 'CSS Styling Basics',
      description: 'Learn how to style your web pages with CSS',
      content: `# CSS Styling Basics

![CSS Styling](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop)

CSS (Cascading Style Sheets) is used to style and layout web pages. It's what makes websites beautiful and visually appealing!

## What is CSS?

CSS describes how HTML elements should be displayed on screen, paper, or in other media. Think of HTML as the skeleton of a webpage, and CSS as the skin and clothing that makes it look good.

![CSS in Action](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop)

## CSS Syntax

The basic syntax of CSS is simple:

\`\`\`css
selector {
    property: value;
}
\`\`\`

## Example

Here's a practical example:

\`\`\`css
h1 {
    color: blue;
    font-size: 24px;
    text-align: center;
}
\`\`\`

This makes all \`<h1>\` elements blue, 24 pixels in size, and centered.

## CSS Selectors

CSS uses selectors to target HTML elements:

- **Element selector**: Selects elements by tag name (e.g., \`h1\`, \`p\`)
- **Class selector**: Selects elements with a specific class (e.g., \`.my-class\`)
- **ID selector**: Selects elements with a specific ID (e.g., \`#my-id\`)

![CSS Selectors](https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=400&fit=crop)

## Common Properties

Here are some essential CSS properties you'll use frequently:

- \`color\`: Text color
- \`background-color\`: Background color
- \`font-size\`: Text size
- \`margin\`: Outer spacing
- \`padding\`: Inner spacing

Try styling your HTML pages with CSS to make them visually appealing!`,
      order: 2,
      duration: 45
    }
  });

  // Add questions for web-dev-2
  await prisma.question.upsert({
    where: { id: 'web-dev-2-q1' },
    update: {},
    create: {
      id: 'web-dev-2-q1',
      lessonId: 'web-dev-2',
      question: 'What does CSS stand for?',
      options: JSON.stringify([
        'Computer Style Sheets',
        'Cascading Style Sheets',
        'Creative Style System',
        'Colorful Style Syntax'
      ]),
      correctAnswer: 1,
      explanation: 'CSS stands for Cascading Style Sheets, which is used to style and format web pages.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-2-q2' },
    update: {},
    create: {
      id: 'web-dev-2-q2',
      lessonId: 'web-dev-2',
      question: 'Which symbol is used to select elements by class in CSS?',
      options: JSON.stringify([
        '#',
        '.',
        '*',
        '@'
      ]),
      correctAnswer: 1,
      explanation: 'The period (.) is used to select elements by class in CSS. For example, .my-class selects all elements with class="my-class".',
      order: 2
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'web-dev-3' },
    update: {},
    create: {
      id: 'web-dev-3',
      courseId: webDevCourse.id,
      title: 'JavaScript Basics',
      description: 'Introduction to JavaScript programming',
      content: `# JavaScript Basics

![JavaScript Code](https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=400&fit=crop)

JavaScript is a programming language that makes web pages interactive.

## What is JavaScript?

JavaScript is a high-level, interpreted programming language that is one of the core technologies of the web.

## Variables

\`\`\`javascript
let name = "John";
const age = 25;
var city = "New York";
\`\`\`

## Functions

\`\`\`javascript
function greet(name) {
    return "Hello, " + name + "!";
}

// Arrow function
const greetArrow = (name) => {
    return \`Hello, \${name}!\`;
};
\`\`\`

## Control Flow

\`\`\`javascript
if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a minor");
}
\`\`\`

## Arrays and Objects

\`\`\`javascript
// Array
const fruits = ["apple", "banana", "orange"];

// Object
const person = {
    name: "John",
    age: 25,
    city: "New York"
};
\`\`\`

Start practicing JavaScript to add interactivity to your web pages!`,
      order: 3,
      duration: 60
    }
  });

  // Add questions for web-dev-3
  await prisma.question.upsert({
    where: { id: 'web-dev-3-q1' },
    update: {},
    create: {
      id: 'web-dev-3-q1',
      lessonId: 'web-dev-3',
      question: 'What is JavaScript primarily used for?',
      options: JSON.stringify([
        'Styling web pages',
        'Making web pages interactive',
        'Creating database schemas',
        'Designing layouts'
      ]),
      correctAnswer: 1,
      explanation: 'JavaScript is a programming language that makes web pages interactive by adding dynamic behavior and functionality.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-3-q2' },
    update: {},
    create: {
      id: 'web-dev-3-q2',
      lessonId: 'web-dev-3',
      question: 'Which keyword is used to declare a constant variable in JavaScript?',
      options: JSON.stringify([
        'var',
        'let',
        'const',
        'constant'
      ]),
      correctAnswer: 2,
      explanation: 'The `const` keyword is used to declare a constant variable in JavaScript, which cannot be reassigned after declaration.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-3-q3' },
    update: {},
    create: {
      id: 'web-dev-3-q3',
      lessonId: 'web-dev-3',
      question: 'What is the correct syntax for an arrow function in JavaScript?',
      options: JSON.stringify([
        'function name() => {}',
        'const name = () => {}',
        'arrow name() {}',
        'name => function {}'
      ]),
      correctAnswer: 1,
      explanation: 'Arrow functions use the syntax `const name = () => {}` or `const name = (param) => {}` for functions with parameters.',
      order: 3
    }
  });

  // Course 2: Python Programming
  const pythonCourse = await prisma.course.upsert({
    where: { id: 'python-programming' },
    update: {},
    create: {
      id: 'python-programming',
      title: 'Python Programming for Beginners',
      description: 'Master Python programming from scratch. Learn syntax, data structures, and build real-world projects.',
      thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'python-1' },
    update: {},
    create: {
      id: 'python-1',
      courseId: pythonCourse.id,
      title: 'Python Setup and Basics',
      description: 'Get started with Python programming',
      content: `# Python Setup and Basics

![Python Programming](https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&h=400&fit=crop)

Python is a powerful, easy-to-learn programming language.

## Installing Python

1. Download Python from python.org
2. Install it on your system
3. Verify installation: \`python --version\`

## Your First Program

\`\`\`python
print("Hello, World!")
\`\`\`

## Variables and Data Types

\`\`\`python
# String
name = "Alice"
# Integer
age = 30
# Float
height = 5.6
# Boolean
is_student = True
\`\`\`

## Basic Operations

\`\`\`python
# Arithmetic
result = 10 + 5
product = 3 * 4
quotient = 15 / 3

# String operations
greeting = "Hello" + " " + "World"
\`\`\`

## Input and Output

\`\`\`python
name = input("What's your name? ")
print(f"Nice to meet you, {name}!")
\`\`\`

Welcome to Python programming!`,
      order: 1,
      duration: 40
    }
  });

  // Add questions for python-1
  await prisma.question.upsert({
    where: { id: 'python-1-q1' },
    update: {},
    create: {
      id: 'python-1-q1',
      lessonId: 'python-1',
      question: 'Which command is used to verify Python installation?',
      options: JSON.stringify([
        'python --check',
        'python --version',
        'python --install',
        'python --verify'
      ]),
      correctAnswer: 1,
      explanation: 'The `python --version` command displays the installed Python version, which is used to verify the installation.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'python-1-q2' },
    update: {},
    create: {
      id: 'python-1-q2',
      lessonId: 'python-1',
      question: 'What is the correct syntax to print "Hello, World!" in Python?',
      options: JSON.stringify([
        'print("Hello, World!")',
        'echo "Hello, World!"',
        'console.log("Hello, World!")',
        'printf("Hello, World!")'
      ]),
      correctAnswer: 0,
      explanation: 'In Python, the `print()` function is used to output text to the console. The correct syntax is `print("Hello, World!")`.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'python-1-q3' },
    update: {},
    create: {
      id: 'python-1-q3',
      lessonId: 'python-1',
      question: 'Which data type is used to store text in Python?',
      options: JSON.stringify([
        'int',
        'str',
        'text',
        'char'
      ]),
      correctAnswer: 1,
      explanation: 'In Python, the `str` (string) data type is used to store text. Strings can be created using single or double quotes.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'python-2' },
    update: {},
    create: {
      id: 'python-2',
      courseId: pythonCourse.id,
      title: 'Control Structures',
      description: 'Learn if statements, loops, and conditionals',
      content: `# Control Structures in Python

![Python Code Flow](https://images.unsplash.com/photo-1526374965328-7f61d4f18be5?w=800&h=400&fit=crop)

Control structures allow you to control the flow of your program.

## If Statements

\`\`\`python
age = 18

if age >= 18:
    print("You are an adult")
elif age >= 13:
    print("You are a teenager")
else:
    print("You are a child")
\`\`\`

## For Loops

\`\`\`python
# Iterate over a list
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)

# Range function
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4
\`\`\`

## While Loops

\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

## Break and Continue

\`\`\`python
# Break exits the loop
for i in range(10):
    if i == 5:
        break
    print(i)

# Continue skips the rest of the iteration
for i in range(10):
    if i % 2 == 0:
        continue
    print(i)  # Only prints odd numbers
\`\`\`

Practice using control structures to build more complex programs!`,
      order: 2,
      duration: 50
    }
  });

  // Add questions for python-2
  await prisma.question.upsert({
    where: { id: 'python-2-q1' },
    update: {},
    create: {
      id: 'python-2-q1',
      lessonId: 'python-2',
      question: 'What keyword is used for the "else if" condition in Python?',
      options: JSON.stringify([
        'elseif',
        'elif',
        'else if',
        'ifelse'
      ]),
      correctAnswer: 1,
      explanation: 'In Python, `elif` is used for "else if" conditions. It allows you to check multiple conditions in sequence.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'python-2-q2' },
    update: {},
    create: {
      id: 'python-2-q2',
      lessonId: 'python-2',
      question: 'What does the `range(5)` function generate?',
      options: JSON.stringify([
        'Numbers 1 to 5',
        'Numbers 0 to 4',
        'Numbers 1 to 6',
        'Numbers 0 to 5'
      ]),
      correctAnswer: 1,
      explanation: 'The `range(5)` function generates numbers from 0 to 4 (5 numbers total). In Python, ranges are zero-indexed and exclusive of the end value.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'python-2-q3' },
    update: {},
    create: {
      id: 'python-2-q3',
      lessonId: 'python-2',
      question: 'What does the `break` statement do in a loop?',
      options: JSON.stringify([
        'Skips the current iteration',
        'Exits the loop completely',
        'Continues to the next iteration',
        'Restarts the loop'
      ]),
      correctAnswer: 1,
      explanation: 'The `break` statement exits the loop completely, stopping all further iterations. This is different from `continue`, which only skips the current iteration.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'python-3' },
    update: {},
    create: {
      id: 'python-3',
      courseId: pythonCourse.id,
      title: 'Functions and Modules',
      description: 'Learn to create reusable code with functions',
      content: `# Functions and Modules

![Python Functions](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop)

Functions allow you to organize and reuse code.

## Defining Functions

\`\`\`python
def greet(name):
    """This function greets a person"""
    return f"Hello, {name}!"

# Call the function
message = greet("Alice")
print(message)
\`\`\`

## Function Parameters

\`\`\`python
def add(a, b):
    return a + b

result = add(5, 3)  # Returns 8

# Default parameters
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"
\`\`\`

## Lambda Functions

\`\`\`python
# Anonymous function
square = lambda x: x ** 2
print(square(5))  # Prints 25
\`\`\`

## Modules

\`\`\`python
# Import a module
import math

# Use module functions
result = math.sqrt(16)  # Returns 4.0

# Import specific functions
from math import pi, cos

# Import with alias
import numpy as np
\`\`\`

## Creating Your Own Module

Create a file \`my_module.py\`:

\`\`\`python
def my_function():
    return "Hello from my module!"
\`\`\`

Then import it:

\`\`\`python
import my_module
my_module.my_function()
\`\`\`

Functions make your code more organized and reusable!`,
      order: 3,
      duration: 55
    }
  });

  // Add questions for python-3
  await prisma.question.upsert({
    where: { id: 'python-3-q1' },
    update: {},
    create: {
      id: 'python-3-q1',
      lessonId: 'python-3',
      question: 'What keyword is used to define a function in Python?',
      options: JSON.stringify([
        'function',
        'def',
        'func',
        'define'
      ]),
      correctAnswer: 1,
      explanation: 'In Python, the `def` keyword is used to define a function. The syntax is `def function_name(parameters):`.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'python-3-q2' },
    update: {},
    create: {
      id: 'python-3-q2',
      lessonId: 'python-3',
      question: 'How do you import a specific function from a module in Python?',
      options: JSON.stringify([
        'import function from module',
        'from module import function',
        'import module.function',
        'module.import(function)'
      ]),
      correctAnswer: 1,
      explanation: 'To import a specific function from a module, use `from module import function`. This allows you to use the function directly without the module prefix.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'python-3-q3' },
    update: {},
    create: {
      id: 'python-3-q3',
      lessonId: 'python-3',
      question: 'What is the purpose of the `return` statement in a function?',
      options: JSON.stringify([
        'To print a value',
        'To exit the function and return a value',
        'To continue execution',
        'To define the function'
      ]),
      correctAnswer: 1,
      explanation: 'The `return` statement exits the function and sends a value back to the caller. If no value is specified, it returns `None`.',
      order: 3
    }
  });

  // Course 3: Data Science with Python
  const dataScienceCourse = await prisma.course.upsert({
    where: { id: 'data-science-python' },
    update: {},
    create: {
      id: 'data-science-python',
      title: 'Data Science with Python',
      description: 'Learn data analysis, visualization, and machine learning using Python and popular libraries like Pandas and NumPy.',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'ds-1' },
    update: {},
    create: {
      id: 'ds-1',
      courseId: dataScienceCourse.id,
      title: 'Introduction to NumPy',
      description: 'Learn the fundamentals of NumPy for numerical computing',
      content: `# Introduction to NumPy

![Data Science](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

NumPy is the fundamental package for numerical computing in Python.

## Installing NumPy

\`\`\`bash
pip install numpy
\`\`\`

## Creating Arrays

\`\`\`python
import numpy as np

# Create array from list
arr = np.array([1, 2, 3, 4, 5])

# Create 2D array
matrix = np.array([[1, 2, 3], [4, 5, 6]])

# Create array of zeros
zeros = np.zeros((3, 3))

# Create array of ones
ones = np.ones((2, 2))

# Create array with range
range_arr = np.arange(0, 10, 2)  # [0, 2, 4, 6, 8]
\`\`\`

## Array Operations

\`\`\`python
arr1 = np.array([1, 2, 3])
arr2 = np.array([4, 5, 6])

# Element-wise operations
sum_arr = arr1 + arr2  # [5, 7, 9]
product = arr1 * arr2  # [4, 10, 18]

# Mathematical operations
sqrt_arr = np.sqrt(arr1)
exp_arr = np.exp(arr1)
\`\`\`

## Array Indexing and Slicing

\`\`\`python
arr = np.array([0, 1, 2, 3, 4, 5])

# Indexing
first = arr[0]  # 0
last = arr[-1]  # 5

# Slicing
subset = arr[1:4]  # [1, 2, 3]
\`\`\`

NumPy is essential for data science work!`,
      order: 1,
      duration: 45
    }
  });

  // Add questions for ds-1
  await prisma.question.upsert({
    where: { id: 'ds-1-q1' },
    update: {},
    create: {
      id: 'ds-1-q1',
      lessonId: 'ds-1',
      question: 'What is NumPy primarily used for?',
      options: JSON.stringify([
        'Web development',
        'Numerical computing and array operations',
        'Database management',
        'Text processing'
      ]),
      correctAnswer: 1,
      explanation: 'NumPy (Numerical Python) is a library primarily used for numerical computing, array operations, and mathematical functions in Python.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'ds-1-q2' },
    update: {},
    create: {
      id: 'ds-1-q2',
      lessonId: 'ds-1',
      question: 'How do you create a NumPy array from a Python list?',
      options: JSON.stringify([
        'np.array(list)',
        'np.create(list)',
        'np.new(list)',
        'np.make(list)'
      ]),
      correctAnswer: 0,
      explanation: 'To create a NumPy array from a Python list, use `np.array(list)`. This converts the list into a NumPy array for efficient numerical operations.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'ds-1-q3' },
    update: {},
    create: {
      id: 'ds-1-q3',
      lessonId: 'ds-1',
      question: 'What does array slicing `arr[1:4]` return?',
      options: JSON.stringify([
        'Elements at indices 1, 2, 3, and 4',
        'Elements at indices 1, 2, and 3',
        'Elements at indices 0, 1, 2, and 3',
        'Only the element at index 1'
      ]),
      correctAnswer: 1,
      explanation: 'Array slicing `arr[1:4]` returns elements from index 1 up to (but not including) index 4, so it returns elements at indices 1, 2, and 3.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'ds-2' },
    update: {},
    create: {
      id: 'ds-2',
      courseId: dataScienceCourse.id,
      title: 'Working with Pandas',
      description: 'Master data manipulation with Pandas DataFrames',
      content: `# Working with Pandas

![Data Analysis](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop)

Pandas is a powerful library for data manipulation and analysis.

## Installing Pandas

\`\`\`bash
pip install pandas
\`\`\`

## Creating DataFrames

\`\`\`python
import pandas as pd

# From dictionary
data = {
    'name': ['Alice', 'Bob', 'Charlie'],
    'age': [25, 30, 35],
    'city': ['New York', 'London', 'Tokyo']
}
df = pd.DataFrame(data)

# From CSV file
df = pd.read_csv('data.csv')
\`\`\`

## Exploring Data

\`\`\`python
# View first few rows
df.head()

# View last few rows
df.tail()

# Get info about DataFrame
df.info()

# Get statistics
df.describe()

# Get shape
df.shape  # (rows, columns)
\`\`\`

## Selecting Data

\`\`\`python
# Select column
ages = df['age']

# Select multiple columns
subset = df[['name', 'age']]

# Filter rows
adults = df[df['age'] >= 18]

# Select by index
row = df.iloc[0]  # First row
\`\`\`

## Data Manipulation

\`\`\`python
# Add new column
df['salary'] = [50000, 60000, 70000]

# Drop column
df = df.drop('city', axis=1)

# Sort by column
df_sorted = df.sort_values('age')

# Group by
grouped = df.groupby('city').mean()
\`\`\`

Pandas makes data analysis much easier!`,
      order: 2,
      duration: 60
    }
  });

  // Add questions for ds-2
  await prisma.question.upsert({
    where: { id: 'ds-2-q1' },
    update: {},
    create: {
      id: 'ds-2-q1',
      lessonId: 'ds-2',
      question: 'What is a DataFrame in Pandas?',
      options: JSON.stringify([
        'A single column of data',
        'A two-dimensional labeled data structure',
        'A function for calculations',
        'A data type for strings'
      ]),
      correctAnswer: 1,
      explanation: 'A DataFrame in Pandas is a two-dimensional labeled data structure with columns of potentially different types, similar to a spreadsheet or SQL table.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'ds-2-q2' },
    update: {},
    create: {
      id: 'ds-2-q2',
      lessonId: 'ds-2',
      question: 'How do you read a CSV file into a Pandas DataFrame?',
      options: JSON.stringify([
        'pd.read_csv("file.csv")',
        'pd.load_csv("file.csv")',
        'pd.import_csv("file.csv")',
        'pd.open_csv("file.csv")'
      ]),
      correctAnswer: 0,
      explanation: 'To read a CSV file into a Pandas DataFrame, use `pd.read_csv("file.csv")`. This function reads the CSV file and creates a DataFrame.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'ds-2-q3' },
    update: {},
    create: {
      id: 'ds-2-q3',
      lessonId: 'ds-2',
      question: 'What does `df.groupby("column").mean()` do?',
      options: JSON.stringify([
        'Groups rows by column and calculates the mean',
        'Deletes the column',
        'Sorts the DataFrame',
        'Renames the column'
      ]),
      correctAnswer: 0,
      explanation: 'The `groupby()` method groups rows by the specified column, and `.mean()` calculates the mean value for each group. This is useful for aggregating data.',
      order: 3
    }
  });

  // Course 4: React Development
  const reactCourse = await prisma.course.upsert({
    where: { id: 'react-development' },
    update: {},
    create: {
      id: 'react-development',
      title: 'Modern React Development',
      description: 'Build modern web applications with React. Learn hooks, state management, and best practices.',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'react-1' },
    update: {},
    create: {
      id: 'react-1',
      courseId: reactCourse.id,
      title: 'React Basics and Components',
      description: 'Introduction to React and component-based development',
      content: `# React Basics and Components

![React Development](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop)

React is a JavaScript library for building user interfaces.

## What is React?

React allows you to build complex UIs from small, reusable pieces called components.

## Setting Up React

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

## Your First Component

\`\`\`jsx
import React from 'react';

function Welcome() {
  return <h1>Hello, World!</h1>;
}

export default Welcome;
\`\`\`

## JSX Syntax

\`\`\`jsx
function App() {
  const name = "Alice";
  
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Welcome to React</p>
    </div>
  );
}
\`\`\`

## Props

\`\`\`jsx
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Usage
<Greeting name="Alice" />
\`\`\`

## Component Composition

\`\`\`jsx
function App() {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
\`\`\`

Start building with React!`,
      order: 1,
      duration: 50
    }
  });

  // Add questions for react-1
  await prisma.question.upsert({
    where: { id: 'react-1-q1' },
    update: {},
    create: {
      id: 'react-1-q1',
      lessonId: 'react-1',
      question: 'What is React?',
      options: JSON.stringify([
        'A programming language',
        'A JavaScript library for building user interfaces',
        'A database management system',
        'A CSS framework'
      ]),
      correctAnswer: 1,
      explanation: 'React is a JavaScript library developed by Facebook for building user interfaces, particularly web applications with component-based architecture.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'react-1-q2' },
    update: {},
    create: {
      id: 'react-1-q2',
      lessonId: 'react-1',
      question: 'What is JSX?',
      options: JSON.stringify([
        'A JavaScript extension that allows HTML-like syntax',
        'A CSS preprocessor',
        'A database query language',
        'A package manager'
      ]),
      correctAnswer: 0,
      explanation: 'JSX (JavaScript XML) is a syntax extension that allows you to write HTML-like code in JavaScript, making React components more readable and easier to write.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'react-1-q3' },
    update: {},
    create: {
      id: 'react-1-q3',
      lessonId: 'react-1',
      question: 'How do you pass data to a React component?',
      options: JSON.stringify([
        'Using props',
        'Using variables',
        'Using imports',
        'Using exports'
      ]),
      correctAnswer: 0,
      explanation: 'Props (short for properties) are used to pass data from parent components to child components in React. They are read-only and help make components reusable.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'react-2' },
    update: {},
    create: {
      id: 'react-2',
      courseId: reactCourse.id,
      title: 'State and Hooks',
      description: 'Learn to manage component state with React Hooks',
      content: `# State and Hooks

![React Hooks](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop)

React Hooks allow you to use state and other React features in function components.

## useState Hook

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## Multiple State Variables

\`\`\`jsx
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  return (
    <form>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
    </form>
  );
}
\`\`\`

## useEffect Hook

\`\`\`jsx
import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => setData(data));
  }, []); // Empty array means run once
  
  return <div>{data ? data.message : 'Loading...'}</div>;
}
\`\`\`

## Custom Hooks

\`\`\`jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  
  return { count, increment, decrement };
}

// Usage
function App() {
  const { count, increment, decrement } = useCounter(0);
  // ...
}
\`\`\`

Hooks make React development more powerful and flexible!`,
      order: 2,
      duration: 55
    }
  });

  // Add questions for react-2
  await prisma.question.upsert({
    where: { id: 'react-2-q1' },
    update: {},
    create: {
      id: 'react-2-q1',
      lessonId: 'react-2',
      question: 'What is the useState hook used for?',
      options: JSON.stringify([
        'To fetch data from an API',
        'To manage component state in function components',
        'To style components',
        'To import modules'
      ]),
      correctAnswer: 1,
      explanation: 'The useState hook allows you to add state to function components in React. It returns a stateful value and a function to update it.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'react-2-q2' },
    update: {},
    create: {
      id: 'react-2-q2',
      lessonId: 'react-2',
      question: 'What does the useEffect hook do?',
      options: JSON.stringify([
        'Manages component state',
        'Performs side effects in function components',
        'Creates new components',
        'Handles user input'
      ]),
      correctAnswer: 1,
      explanation: 'The useEffect hook allows you to perform side effects (like data fetching, subscriptions, or DOM manipulation) in function components, similar to componentDidMount and componentDidUpdate in class components.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'react-2-q3' },
    update: {},
    create: {
      id: 'react-2-q3',
      lessonId: 'react-2',
      question: 'What does an empty dependency array [] mean in useEffect?',
      options: JSON.stringify([
        'Run the effect on every render',
        'Run the effect only once after the initial render',
        'Never run the effect',
        'Run the effect twice'
      ]),
      correctAnswer: 1,
      explanation: 'An empty dependency array [] in useEffect means the effect will only run once after the initial render, similar to componentDidMount in class components.',
      order: 3
    }
  });

  // Course 5: Machine Learning Basics
  const mlCourse = await prisma.course.upsert({
    where: { id: 'machine-learning' },
    update: {},
    create: {
      id: 'machine-learning',
      title: 'Machine Learning Fundamentals',
      description: 'Introduction to machine learning concepts, algorithms, and practical applications using Python.',
      thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'ml-1' },
    update: {
      content: `# Introduction to Machine Learning

![Machine Learning](https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop)

Machine Learning is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed.

## What is Machine Learning?

Machine Learning is the science of getting computers to act without being explicitly programmed. Instead of writing code for every possible scenario, we train algorithms on data.

![AI Brain](https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop)

## Types of Machine Learning

### 1. Supervised Learning
The algorithm learns from labeled training data. Examples include:
- **Classification**: Predicting categories (spam/not spam)
- **Regression**: Predicting numerical values (house prices)

![Supervised Learning](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

### 2. Unsupervised Learning
The algorithm finds patterns in data without labels. Examples include:
- **Clustering**: Grouping similar data points
- **Dimensionality Reduction**: Reducing data complexity

### 3. Reinforcement Learning
The algorithm learns through trial and error, receiving rewards or penalties.

## Real-World Applications

Machine Learning is everywhere:
- **Recommendation Systems**: Netflix, Amazon product suggestions
- **Image Recognition**: Facebook photo tagging, medical imaging
- **Natural Language Processing**: Siri, Google Translate
- **Autonomous Vehicles**: Self-driving cars

![Applications](https://images.unsplash.com/photo-1527477396000-e771bf422e8e?w=800&h=400&fit=crop)

## The Machine Learning Workflow

1. **Collect Data**: Gather relevant data for your problem
2. **Prepare Data**: Clean and preprocess the data
3. **Choose Model**: Select an appropriate algorithm
4. **Train Model**: Feed data to the algorithm
5. **Evaluate**: Test the model's performance
6. **Deploy**: Use the model for predictions

## Key Concepts

- **Features**: Input variables used to make predictions
- **Labels**: Output variables we want to predict
- **Training**: The process of teaching the model
- **Testing**: Evaluating model performance on new data

![ML Workflow](https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop)

Ready to dive deeper into machine learning? Let's start with your first algorithm!`
    },
    create: {
      id: 'ml-1',
      courseId: mlCourse.id,
      title: 'Introduction to Machine Learning',
      description: 'Learn the basics of machine learning',
      content: `# Introduction to Machine Learning

![Machine Learning](https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop)

Machine Learning is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed.

## What is Machine Learning?

Machine Learning is the science of getting computers to act without being explicitly programmed. Instead of writing code for every possible scenario, we train algorithms on data.

![AI Brain](https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop)

## Types of Machine Learning

### 1. Supervised Learning
The algorithm learns from labeled training data. Examples include:
- **Classification**: Predicting categories (spam/not spam)
- **Regression**: Predicting numerical values (house prices)

![Supervised Learning](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

### 2. Unsupervised Learning
The algorithm finds patterns in data without labels. Examples include:
- **Clustering**: Grouping similar data points
- **Dimensionality Reduction**: Reducing data complexity

### 3. Reinforcement Learning
The algorithm learns through trial and error, receiving rewards or penalties.

## Real-World Applications

Machine Learning is everywhere:
- **Recommendation Systems**: Netflix, Amazon product suggestions
- **Image Recognition**: Facebook photo tagging, medical imaging
- **Natural Language Processing**: Siri, Google Translate
- **Autonomous Vehicles**: Self-driving cars

![Applications](https://images.unsplash.com/photo-1527477396000-e771bf422e8e?w=800&h=400&fit=crop)

## The Machine Learning Workflow

1. **Collect Data**: Gather relevant data for your problem
2. **Prepare Data**: Clean and preprocess the data
3. **Choose Model**: Select an appropriate algorithm
4. **Train Model**: Feed data to the algorithm
5. **Evaluate**: Test the model's performance
6. **Deploy**: Use the model for predictions

## Key Concepts

- **Features**: Input variables used to make predictions
- **Labels**: Output variables we want to predict
- **Training**: The process of teaching the model
- **Testing**: Evaluating model performance on new data

![ML Workflow](https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop)

Ready to dive deeper into machine learning? Let's start with your first algorithm!`,
      order: 1,
      duration: 50
    }
  });

  // Add questions for ml-1
  await prisma.question.upsert({
    where: { id: 'ml-1-q1' },
    update: {},
    create: {
      id: 'ml-1-q1',
      lessonId: 'ml-1',
      question: 'What is Machine Learning?',
      options: JSON.stringify([
        'A programming language',
        'A subset of AI that enables computers to learn from data',
        'A database management system',
        'A web development framework'
      ]),
      correctAnswer: 1,
      explanation: 'Machine Learning is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'ml-1-q2' },
    update: {},
    create: {
      id: 'ml-1-q2',
      lessonId: 'ml-1',
      question: 'Which type of machine learning uses labeled training data?',
      options: JSON.stringify([
        'Unsupervised Learning',
        'Supervised Learning',
        'Reinforcement Learning',
        'Deep Learning'
      ]),
      correctAnswer: 1,
      explanation: 'Supervised Learning uses labeled training data to learn patterns and make predictions. Examples include classification and regression tasks.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'ml-1-q3' },
    update: {},
    create: {
      id: 'ml-1-q3',
      lessonId: 'ml-1',
      question: 'What are the input variables used to make predictions called?',
      options: JSON.stringify([
        'Labels',
        'Features',
        'Models',
        'Algorithms'
      ]),
      correctAnswer: 1,
      explanation: 'Features are the input variables used to make predictions in machine learning. Labels are the output variables we want to predict.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'ml-2' },
    update: {},
    create: {
      id: 'ml-2',
      courseId: mlCourse.id,
      title: 'Linear Regression',
      description: 'Learn your first ML algorithm',
      content: `# Linear Regression

![Linear Regression](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

Linear Regression is one of the simplest and most widely used machine learning algorithms.

## What is Linear Regression?

Linear Regression predicts a continuous output variable based on input features using a linear relationship.

## Simple Linear Regression

\`\`\`python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
import numpy as np

# Sample data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 6, 8, 10])

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Create and train model
model = LinearRegression()
model.fit(X_train, y_train)

# Make predictions
predictions = model.predict(X_test)

# Evaluate
score = model.score(X_test, y_test)
print(f"R² Score: {score}")
\`\`\`

## Multiple Linear Regression

\`\`\`python
# Multiple features
X = np.array([[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]])
y = np.array([3, 5, 7, 9, 11])

model = LinearRegression()
model.fit(X, y)

# Predict
new_data = np.array([[6, 7]])
prediction = model.predict(new_data)
\`\`\`

## Model Evaluation Metrics

- **R² Score**: Coefficient of determination
- **Mean Squared Error (MSE)**: Average squared difference
- **Mean Absolute Error (MAE)**: Average absolute difference

Linear Regression is a great starting point for machine learning!`,
      order: 2,
      duration: 60
    }
  });

  // Add questions for ml-2
  await prisma.question.upsert({
    where: { id: 'ml-2-q1' },
    update: {},
    create: {
      id: 'ml-2-q1',
      lessonId: 'ml-2',
      question: 'What does Linear Regression predict?',
      options: JSON.stringify([
        'Categorical values',
        'Continuous numerical values',
        'Boolean values',
        'Text strings'
      ]),
      correctAnswer: 1,
      explanation: 'Linear Regression is used to predict continuous numerical values (like prices, temperatures, or scores) based on input features using a linear relationship.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'ml-2-q2' },
    update: {},
    create: {
      id: 'ml-2-q2',
      lessonId: 'ml-2',
      question: 'What is the purpose of train_test_split in machine learning?',
      options: JSON.stringify([
        'To combine training and test data',
        'To split data into training and testing sets',
        'To delete data',
        'To sort data'
      ]),
      correctAnswer: 1,
      explanation: 'train_test_split is used to divide your dataset into training and testing sets. The training set is used to train the model, and the test set is used to evaluate its performance on unseen data.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'ml-2-q3' },
    update: {},
    create: {
      id: 'ml-2-q3',
      lessonId: 'ml-2',
      question: 'What does the R² score measure in Linear Regression?',
      options: JSON.stringify([
        'The number of features',
        'How well the model fits the data',
        'The training time',
        'The number of predictions'
      ]),
      correctAnswer: 1,
      explanation: 'The R² (R-squared) score measures how well the linear regression model fits the data. It ranges from 0 to 1, where 1 indicates a perfect fit.',
      order: 3
    }
  });

  // Verify data was created
  const courseCount = await prisma.course.count();
  const lessonCount = await prisma.lesson.count();
  const userCount = await prisma.user.count();
  
  console.log('✅ Seed completed successfully!');
  console.log(`📚 Created ${courseCount} courses with ${lessonCount} lessons`);
  console.log(`👤 Created ${userCount} users`);
  
  if (courseCount === 0) {
    console.error('⚠️  WARNING: No courses were created!');
  }
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    console.error('Error stack:', e.stack);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

