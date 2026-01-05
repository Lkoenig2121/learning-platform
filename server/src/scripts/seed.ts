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

HTML (HyperText Markup Language) is the standard markup language for creating web pages and web applications. It's the foundation of every website you visit on the internet. HTML provides the structural framework that tells web browsers how to display content - what text should be a heading, what should be a paragraph, where images should appear, and how different sections of a page relate to each other.

Think of HTML as the skeleton of a webpage. Just like a human skeleton provides structure and support for the body, HTML provides the structure and organization for web content. Without HTML, web browsers wouldn't know how to display text, images, links, or any other content on a page.

## What is HTML?

HTML describes the structure of a web page through a system of markup tags. These tags are special keywords enclosed in angle brackets that tell the browser how to interpret and display different pieces of content. HTML consists of a series of elements, where each element is defined by a pair of tags (an opening tag and a closing tag) that wrap around content.

The beauty of HTML lies in its simplicity and universality. It's a language that's easy to learn yet powerful enough to create complex web applications. Every web page you've ever visited was built using HTML in some form, whether it's a simple blog post or a sophisticated web application like Gmail or Facebook.

HTML works in conjunction with CSS (for styling) and JavaScript (for interactivity), but HTML alone is responsible for the semantic structure and meaning of your content. This semantic structure is crucial not only for how browsers display your page, but also for accessibility (screen readers use HTML structure to help visually impaired users navigate), search engine optimization (search engines use HTML to understand what your page is about), and maintaining clean, readable code.

## Basic HTML Structure

Every HTML document follows a standard structure that browsers expect. This structure ensures that your page displays correctly across different browsers and devices. Let's break down the essential components:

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

The \`<!DOCTYPE html>\` declaration at the very top tells the browser that this is an HTML5 document. This is important because different versions of HTML have different rules, and the DOCTYPE declaration ensures the browser interprets your code correctly.

The \`<html>\` tag is the root element that wraps all other HTML content on the page. It serves as the container for everything else. Inside the \`<html>\` tag, you'll find two main sections: the \`<head>\` and the \`<body>\`.

The \`<head>\` section contains metadata about the document - information that describes the page but isn't displayed directly on the page itself. This includes the page title (which appears in the browser tab), links to CSS stylesheets, meta tags for SEO, and other configuration information. The \`<title>\` tag is particularly important as it sets the text that appears in the browser tab and is used by search engines.

The \`<body>\` section contains all the visible content of your webpage - headings, paragraphs, images, links, buttons, and everything else that users see and interact with. This is where you'll spend most of your time writing HTML, as it's where the actual content of your page lives.

## Key Concepts

Understanding these fundamental concepts will help you write better HTML:

- **Elements**: HTML elements are the building blocks of web pages. An element consists of an opening tag, content, and a closing tag. For example, \`<p>Hello</p>\` is a paragraph element. Some elements, like \`<img>\`, are self-closing and don't have a closing tag.

- **Tags**: HTML tags are the keywords enclosed in angle brackets that define elements. Tags come in pairs (opening and closing) for most elements, with the closing tag including a forward slash before the tag name. Tags tell the browser what type of content it's dealing with and how to display it.

- **Attributes**: Attributes provide additional information about elements. They're always specified in the opening tag and come in name-value pairs. For example, in \`<a href="https://example.com">Link</a>\`, \`href\` is an attribute that specifies where the link should go. Attributes allow you to customize how elements behave and appear.

## Common HTML Tags

Here are some of the most frequently used HTML tags that you'll encounter in almost every web project:

- \`<h1>\` to \`<h6>\`: These are heading tags, with \`<h1>\` being the most important (largest) and \`<h6>\` being the least important (smallest). Headings help organize content hierarchically and are crucial for both visual structure and SEO.

- \`<p>\`: The paragraph tag is used for blocks of text. Browsers automatically add spacing before and after paragraphs, making them ideal for body text and content.

- \`<a>\`: The anchor tag creates hyperlinks. It requires an \`href\` attribute that specifies the destination URL. Links are what make the web interconnected - they allow users to navigate between pages and resources.

- \`<img>\`: The image tag embeds images into your webpage. It requires a \`src\` attribute that points to the image file location. The \`alt\` attribute is also important for accessibility, providing a text description of the image.

- \`<div>\`: The division tag is a generic container element. It doesn't have any semantic meaning on its own but is incredibly useful for grouping and organizing other elements, especially when combined with CSS for layout purposes.

![HTML Code Example](https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop)

## Next Steps

Now that you understand the basics, try creating a simple webpage with:
- A heading using \`<h1>\` or \`<h2>\`
- A few paragraphs using \`<p>\` tags
- An image using the \`<img>\` tag with both \`src\` and \`alt\` attributes
- A link using the \`<a>\` tag with an \`href\` attribute

Remember: HTML is all about structure and semantics. Make your code clean and organized, use appropriate tags for their intended purpose, and always think about the meaning and hierarchy of your content. Good HTML structure makes your pages more accessible, easier to style with CSS, and better understood by search engines!

---

## 🎯 Practice Problem: Build Your First HTML Page

Now that you understand HTML structure, let's create a complete HTML page!

**Problem:** Create a complete HTML document with the following structure:

- A proper DOCTYPE declaration
- An HTML root element with head and body sections
- A title in the head section: "My Portfolio"
- In the body: a main heading (h1) with your name, a paragraph introducing yourself, an image (use a placeholder URL), and a link to your favorite website

**Requirements:**
- Include all required HTML structure elements
- Use semantic HTML tags appropriately
- Add an alt attribute to the image for accessibility
- Make sure all tags are properly closed

**Starter Code:**
\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <!-- Your title here -->
</head>
<body>
  <!-- Your content here -->
</body>
</html>
\`\`\`

**Hints:**
1. Start with the DOCTYPE declaration: \`<!DOCTYPE html>\`
2. Create the html, head, and body structure
3. Add a title tag inside the head
4. Use h1 for the main heading
5. Use p for paragraphs
6. Use img tag with src and alt attributes
7. Use a tag with href attribute for the link

**Solution:**
\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <title>My Portfolio</title>
</head>
<body>
  <h1>John Doe</h1>
  <p>Hello! I'm a web developer learning HTML. I love creating beautiful websites!</p>
  <img src="https://via.placeholder.com/300" alt="Profile picture">
  <p>Visit my favorite website: <a href="https://example.com">Example.com</a></p>
</body>
</html>
\`\`\`

Try building this page and experiment with different content!`,
      order: 1,
      duration: 30
    }
  });

  // Add questions for web-dev-1 - Enhanced to relate directly to lesson content
  await prisma.question.upsert({
    where: { id: 'web-dev-1-q1' },
    update: {},
    create: {
      id: 'web-dev-1-q1',
      lessonId: 'web-dev-1',
      question: 'According to the lesson, what is the relationship between HTML and the structure of a webpage?',
      options: JSON.stringify([
        'HTML provides the structural framework that tells browsers how to display and organize content',
        'HTML only handles styling and colors',
        'HTML is only used for JavaScript functionality',
        'HTML is optional and not required for web pages'
      ]),
      correctAnswer: 0,
      explanation: 'HTML provides the structural framework (like a skeleton) that tells web browsers how to display content - what should be a heading, what should be a paragraph, where images should appear, and how different sections relate to each other.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-1-q2' },
    update: {},
    create: {
      id: 'web-dev-1-q2',
      lessonId: 'web-dev-1',
      question: 'Based on the lesson explanation, what is the difference between the <head> and <body> sections in an HTML document?',
      options: JSON.stringify([
        '<head> contains metadata that isn\'t displayed, while <body> contains all visible content',
        'Both sections display the same content',
        '<head> is for styling and <body> is for scripts',
        'There is no difference between them'
      ]),
      correctAnswer: 0,
      explanation: 'The <head> section contains metadata about the document (like the title that appears in the browser tab) but doesn\'t display visible content. The <body> section contains all the visible content that users see and interact with on the page.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'web-dev-1-q3' },
    update: {},
    create: {
      id: 'web-dev-1-q3',
      lessonId: 'web-dev-1',
      question: 'The lesson mentions that HTML elements consist of opening tags, content, and closing tags. Which of the following correctly demonstrates this structure?',
      options: JSON.stringify([
        '<p>Hello World</p> - where <p> is opening tag, "Hello World" is content, and </p> is closing tag',
        '<p>Hello World - where everything is just one tag',
        'p Hello World p - where tags don\'t use angle brackets',
        '<p>Hello</p><p>World</p> - where there are no closing tags needed'
      ]),
      correctAnswer: 0,
      explanation: 'HTML elements follow the pattern: opening tag (like <p>), content (the text or other elements inside), and closing tag (like </p>). The example <p>Hello World</p> correctly shows this structure.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'web-dev-2' },
    update: {
      content: `# CSS Styling Basics

![CSS Styling](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop)

CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation and visual styling of HTML documents. While HTML provides the structure and content of a webpage, CSS is responsible for making that content look beautiful, organized, and visually appealing. It's what transforms a plain, unstyled HTML document into a polished, professional-looking website.

CSS gives you complete control over the appearance of your web pages. You can change colors, fonts, spacing, layout, positioning, and even create animations and transitions. Without CSS, every website would look like a plain text document with default browser styling - functional, but not very attractive or user-friendly.

## What is CSS?

CSS describes how HTML elements should be displayed on screen, paper, or in other media. Think of HTML as the skeleton of a webpage - it provides the structure and bones. CSS is like the skin, clothing, makeup, and styling that makes the skeleton look good. HTML tells the browser "this is a heading" or "this is a paragraph," while CSS tells the browser "make this heading large and blue" or "make this paragraph have 20 pixels of spacing and use the Arial font."

The "Cascading" part of CSS refers to how styles are applied. When multiple CSS rules could apply to the same element, CSS uses a specific set of rules (the cascade) to determine which styles take precedence. This allows you to set general styles for your entire site and then override them for specific elements when needed. This cascading behavior makes CSS very powerful and flexible - you can define styles at different levels (inline, in a stylesheet, or in external files) and CSS will intelligently combine them.

![CSS in Action](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop)

## CSS Syntax

The basic syntax of CSS follows a simple pattern that's easy to learn but powerful enough to create complex designs:

\`\`\`css
selector {
    property: value;
}
\`\`\`

The selector identifies which HTML elements you want to style. It could be a tag name (like \`h1\` or \`p\`), a class (prefixed with a dot, like \`.my-class\`), an ID (prefixed with a hash, like \`#my-id\`), or a combination of these. The selector tells CSS "apply these styles to these elements."

Inside the curly braces, you define one or more property-value pairs. Each property is a specific aspect of styling (like \`color\`, \`font-size\`, \`margin\`, or \`background\`), and the value is what you want that property to be. The property and value are separated by a colon, and each declaration ends with a semicolon. This syntax allows you to apply multiple styles to the same selector, giving you fine-grained control over every aspect of an element's appearance.

## Example

Here's a practical example that demonstrates how CSS transforms plain HTML:

\`\`\`css
h1 {
    color: blue;
    font-size: 24px;
    text-align: center;
}
\`\`\`

This CSS rule targets all \`<h1>\` elements on your page and applies three different styles. The \`color: blue;\` property changes the text color to blue, \`font-size: 24px;\` sets the text size to 24 pixels (making it larger than the default), and \`text-align: center;\` centers the heading horizontally. When you apply this CSS to your HTML, every heading will instantly become blue, larger, and centered - demonstrating how CSS can quickly transform the appearance of your entire page.

You can apply multiple properties to the same selector, and each property affects a different aspect of the element's appearance. This allows you to create complex, polished designs by combining simple property declarations.

## CSS Selectors

CSS uses selectors to target specific HTML elements. Understanding different types of selectors is crucial because it determines which elements your styles will affect. The more specific your selector, the more control you have over styling:

- **Element selector**: Selects elements by their tag name (e.g., \`h1\`, \`p\`, \`div\`). This is the broadest type of selector and affects all elements of that type on the page. For example, \`p { color: red; }\` would make all paragraphs red.

- **Class selector**: Selects elements with a specific class attribute (e.g., \`.my-class\`). Classes are reusable - you can apply the same class to multiple elements, and they'll all receive the same styling. This is one of the most commonly used selectors because it provides a good balance between specificity and reusability. In HTML, you'd write \`<div class="my-class">\` and in CSS, \`.my-class { ... }\`.

- **ID selector**: Selects elements with a specific ID attribute (e.g., \`#my-id\`). IDs should be unique on a page - only one element should have a particular ID. This makes ID selectors very specific and powerful, but less reusable than classes. Use IDs when you need to style a single, unique element.

![CSS Selectors](https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=400&fit=crop)

You can also combine selectors to create more specific targeting. For example, \`.container p\` would select all paragraphs inside elements with the class "container", giving you fine-grained control over which elements receive which styles.

## Common Properties

Here are some essential CSS properties that you'll use in almost every project. Understanding these fundamental properties will give you the foundation to create beautiful, well-styled web pages:

- \`color\`: This property sets the text color of an element. You can use color names (like \`blue\` or \`red\`), hexadecimal codes (like \`#FF5733\`), or RGB values (like \`rgb(255, 87, 51)\`). The color property affects the foreground text, making it one of the most frequently used properties.

- \`background-color\`: This sets the background color of an element. It works similarly to the \`color\` property but affects the background instead of the text. You can create visual contrast and hierarchy by using different background colors for different sections of your page.

- \`font-size\`: Controls the size of text. You can use various units: pixels (\`px\`) for fixed sizes, ems (\`em\`) or rems (\`rem\`) for relative sizes that scale with the user's preferences, or percentages. Choosing the right font size is crucial for readability and visual hierarchy.

- \`margin\`: This property creates space outside an element's border. It pushes other elements away, creating breathing room between different parts of your page. You can set margin for all sides at once or individually (margin-top, margin-right, margin-bottom, margin-left).

- \`padding\`: This creates space inside an element, between the element's content and its border. While margin creates space outside, padding creates space inside. This is particularly useful for making text more readable and buttons more clickable by adding space around the content.

Understanding how these properties work together is key to creating well-designed web pages. Try styling your HTML pages with CSS to make them visually appealing and experiment with different combinations of these properties to see how they interact!

---

## 🎯 Practice Problem: Style a Card Component

Now that you understand CSS, let's style an HTML card!

**Problem:** Write CSS to style a card component with the following requirements:

- Set the background color to white
- Add a border with 2px solid and color #e0e0e0
- Add border-radius of 8px for rounded corners
- Add padding of 20px inside the card
- Set the heading (h2) color to #333 and font-size to 24px
- Set paragraph text color to #666 and font-size to 16px
- Add a margin of 10px around the card

**Requirements:**
- Use a class selector (.card)
- Style the h2 and p elements inside the card
- Use appropriate CSS properties

**Starter Code:**
\`\`\`css
.card {
  /* Your CSS here */
}

.card h2 {
  /* Your CSS here */
}

.card p {
  /* Your CSS here */
}
\`\`\`

**Hints:**
1. Use background-color for the background
2. Use border property: width style color
3. Use border-radius for rounded corners
4. Use padding for inner spacing
5. Use margin for outer spacing
6. Use color for text color
7. Use font-size for text size

**Solution:**
\`\`\`css
.card {
  background-color: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin: 10px;
}

.card h2 {
  color: #333;
  font-size: 24px;
}

.card p {
  color: #666;
  font-size: 16px;
}
\`\`\`

Try styling your own card component!`
    },
    create: {
      id: 'web-dev-2',
      courseId: webDevCourse.id,
      title: 'CSS Styling Basics',
      description: 'Learn how to style your web pages with CSS',
      content: `# CSS Styling Basics

![CSS Styling](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop)

CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation and visual styling of HTML documents. While HTML provides the structure and content of a webpage, CSS is responsible for making that content look beautiful, organized, and visually appealing. It's what transforms a plain, unstyled HTML document into a polished, professional-looking website.

CSS gives you complete control over the appearance of your web pages. You can change colors, fonts, spacing, layout, positioning, and even create animations and transitions. Without CSS, every website would look like a plain text document with default browser styling - functional, but not very attractive or user-friendly.

## What is CSS?

CSS describes how HTML elements should be displayed on screen, paper, or in other media. Think of HTML as the skeleton of a webpage - it provides the structure and bones. CSS is like the skin, clothing, makeup, and styling that makes the skeleton look good. HTML tells the browser "this is a heading" or "this is a paragraph," while CSS tells the browser "make this heading large and blue" or "make this paragraph have 20 pixels of spacing and use the Arial font."

The "Cascading" part of CSS refers to how styles are applied. When multiple CSS rules could apply to the same element, CSS uses a specific set of rules (the cascade) to determine which styles take precedence. This allows you to set general styles for your entire site and then override them for specific elements when needed. This cascading behavior makes CSS very powerful and flexible - you can define styles at different levels (inline, in a stylesheet, or in external files) and CSS will intelligently combine them.

![CSS in Action](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop)

## CSS Syntax

The basic syntax of CSS follows a simple pattern that's easy to learn but powerful enough to create complex designs:

\`\`\`css
selector {
    property: value;
}
\`\`\`

The selector identifies which HTML elements you want to style. It could be a tag name (like \`h1\` or \`p\`), a class (prefixed with a dot, like \`.my-class\`), an ID (prefixed with a hash, like \`#my-id\`), or a combination of these. The selector tells CSS "apply these styles to these elements."

Inside the curly braces, you define one or more property-value pairs. Each property is a specific aspect of styling (like \`color\`, \`font-size\`, \`margin\`, or \`background\`), and the value is what you want that property to be. The property and value are separated by a colon, and each declaration ends with a semicolon. This syntax allows you to apply multiple styles to the same selector, giving you fine-grained control over every aspect of an element's appearance.

## Example

Here's a practical example that demonstrates how CSS transforms plain HTML:

\`\`\`css
h1 {
    color: blue;
    font-size: 24px;
    text-align: center;
}
\`\`\`

This CSS rule targets all \`<h1>\` elements on your page and applies three different styles. The \`color: blue;\` property changes the text color to blue, \`font-size: 24px;\` sets the text size to 24 pixels (making it larger than the default), and \`text-align: center;\` centers the heading horizontally. When you apply this CSS to your HTML, every heading will instantly become blue, larger, and centered - demonstrating how CSS can quickly transform the appearance of your entire page.

You can apply multiple properties to the same selector, and each property affects a different aspect of the element's appearance. This allows you to create complex, polished designs by combining simple property declarations.

## CSS Selectors

CSS uses selectors to target specific HTML elements. Understanding different types of selectors is crucial because it determines which elements your styles will affect. The more specific your selector, the more control you have over styling:

- **Element selector**: Selects elements by their tag name (e.g., \`h1\`, \`p\`, \`div\`). This is the broadest type of selector and affects all elements of that type on the page. For example, \`p { color: red; }\` would make all paragraphs red.

- **Class selector**: Selects elements with a specific class attribute (e.g., \`.my-class\`). Classes are reusable - you can apply the same class to multiple elements, and they'll all receive the same styling. This is one of the most commonly used selectors because it provides a good balance between specificity and reusability. In HTML, you'd write \`<div class="my-class">\` and in CSS, \`.my-class { ... }\`.

- **ID selector**: Selects elements with a specific ID attribute (e.g., \`#my-id\`). IDs should be unique on a page - only one element should have a particular ID. This makes ID selectors very specific and powerful, but less reusable than classes. Use IDs when you need to style a single, unique element.

![CSS Selectors](https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=400&fit=crop)

You can also combine selectors to create more specific targeting. For example, \`.container p\` would select all paragraphs inside elements with the class "container", giving you fine-grained control over which elements receive which styles.

## Common Properties

Here are some essential CSS properties that you'll use in almost every project. Understanding these fundamental properties will give you the foundation to create beautiful, well-styled web pages:

- \`color\`: This property sets the text color of an element. You can use color names (like \`blue\` or \`red\`), hexadecimal codes (like \`#FF5733\`), or RGB values (like \`rgb(255, 87, 51)\`). The color property affects the foreground text, making it one of the most frequently used properties.

- \`background-color\`: This sets the background color of an element. It works similarly to the \`color\` property but affects the background instead of the text. You can create visual contrast and hierarchy by using different background colors for different sections of your page.

- \`font-size\`: Controls the size of text. You can use various units: pixels (\`px\`) for fixed sizes, ems (\`em\`) or rems (\`rem\`) for relative sizes that scale with the user's preferences, or percentages. Choosing the right font size is crucial for readability and visual hierarchy.

- \`margin\`: This property creates space outside an element's border. It pushes other elements away, creating breathing room between different parts of your page. You can set margin for all sides at once or individually (margin-top, margin-right, margin-bottom, margin-left).

- \`padding\`: This creates space inside an element, between the element's content and its border. While margin creates space outside, padding creates space inside. This is particularly useful for making text more readable and buttons more clickable by adding space around the content.

Understanding how these properties work together is key to creating well-designed web pages. Try styling your HTML pages with CSS to make them visually appealing and experiment with different combinations of these properties to see how they interact!

---

## 🎯 Practice Problem: Style a Card Component

Now that you understand CSS, let's style an HTML card!

**Problem:** Write CSS to style a card component with the following requirements:

- Set the background color to white
- Add a border with 2px solid and color #e0e0e0
- Add border-radius of 8px for rounded corners
- Add padding of 20px inside the card
- Set the heading (h2) color to #333 and font-size to 24px
- Set paragraph text color to #666 and font-size to 16px
- Add a margin of 10px around the card

**Requirements:**
- Use a class selector (.card)
- Style the h2 and p elements inside the card
- Use appropriate CSS properties

**Starter Code:**
\`\`\`css
.card {
  /* Your CSS here */
}

.card h2 {
  /* Your CSS here */
}

.card p {
  /* Your CSS here */
}
\`\`\`

**Hints:**
1. Use background-color for the background
2. Use border property: width style color
3. Use border-radius for rounded corners
4. Use padding for inner spacing
5. Use margin for outer spacing
6. Use color for text color
7. Use font-size for text size

**Solution:**
\`\`\`css
.card {
  background-color: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin: 10px;
}

.card h2 {
  color: #333;
  font-size: 24px;
}

.card p {
  color: #666;
  font-size: 16px;
}
\`\`\`

Try styling your own card component!`,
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

Start practicing JavaScript to add interactivity to your web pages!

---

## 🎯 Practice Problem: Build a Calculator Function

Now that you understand JavaScript functions and control flow, let's build a calculator!

**Problem:** Create a JavaScript function called \`calculate\` that takes three parameters: \`num1\`, \`num2\`, and \`operation\`. The function should perform the specified operation (+, -, *, /) and return the result.

**Requirements:**
- Handle addition (+), subtraction (-), multiplication (*), and division (/)
- Return an error message if division by zero is attempted
- Return an error message for invalid operations
- Use if/else or switch statements for control flow

**Starter Code:**
\`\`\`javascript
function calculate(num1, num2, operation) {
  // Your code here
}

// Test cases:
// calculate(10, 5, '+') should return 15
// calculate(10, 5, '-') should return 5
// calculate(10, 5, '*') should return 50
// calculate(10, 5, '/') should return 2
// calculate(10, 0, '/') should return "Error: Division by zero"
\`\`\`

**Hints:**
1. Use if/else or switch to check the operation
2. For division, check if num2 is 0 before dividing
3. Return the result for valid operations
4. Return an error string for invalid cases

**Solution:**
\`\`\`javascript
function calculate(num1, num2, operation) {
  if (operation === '+') {
    return num1 + num2;
  } else if (operation === '-') {
    return num1 - num2;
  } else if (operation === '*') {
    return num1 * num2;
  } else if (operation === '/') {
    if (num2 === 0) {
      return "Error: Division by zero";
    }
    return num1 / num2;
  } else {
    return "Error: Invalid operation";
  }
}
\`\`\`

Try building this function and test it with different inputs!`,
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
    update: {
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
name = "Alice"  # String
age = 25        # Integer
height = 5.6    # Float
is_student = True  # Boolean
\`\`\`

## Basic Operations

\`\`\`python
# Arithmetic
result = 10 + 5
product = 3 * 4

# String operations
greeting = "Hello" + " " + "World"
\`\`\`

Python is versatile and beginner-friendly!

---

## 🎯 Practice Problem: Create a Personal Information Program

Now that you understand Python basics, let's create a program that stores and displays personal information!

**Problem:** Write a Python program that:
- Stores your name, age, and favorite programming language in variables
- Prints a formatted message introducing yourself
- Uses string formatting to combine the variables

**Requirements:**
- Use variables to store: name (string), age (integer), language (string)
- Use print() to display the information
- Format the output as: "Hi, I'm [name], I'm [age] years old, and I love [language]!"

**Starter Code:**
\`\`\`python
# Your code here
# 1. Create variables for name, age, and language
# 2. Print a formatted message

# Example output:
# Hi, I'm Alice, I'm 25 years old, and I love Python!
\`\`\`

**Hints:**
1. Use = to assign values to variables
2. Use print() with f-strings or .format() for formatting
3. Combine strings using + or f-strings
4. Make sure age is an integer, not a string

**Solution:**
\`\`\`python
name = "Alice"
age = 25
language = "Python"

print(f"Hi, I'm {name}, I'm {age} years old, and I love {language}!")
\`\`\`

Try building this program and experiment with different values!`
    },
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

Practice using control structures to build more complex programs!

---

## 🎯 Practice Problem: Build a Number Guessing Game

Now that you understand control structures, let's create a number guessing game!

**Problem:** Write a Python function \`guess_number\` that takes a target number and a list of guesses. The function should check each guess and return feedback.

**Requirements:**
- If a guess equals the target, return "Correct!"
- If a guess is too high, return "Too high!"
- If a guess is too low, return "Too low!"
- Use a for loop to iterate through guesses
- Use if/elif/else for comparisons

**Starter Code:**
\`\`\`python
def guess_number(target, guesses):
    # Your code here
    pass

# Example:
# guess_number(42, [10, 50, 30, 42, 60])
# Should process each guess and return feedback
\`\`\`

**Hints:**
1. Use a for loop to iterate through the guesses list
2. Use if/elif/else to compare each guess with the target
3. Return or print feedback for each guess
4. Break the loop if the correct number is found

**Solution:**
\`\`\`python
def guess_number(target, guesses):
    for guess in guesses:
        if guess == target:
            print("Correct!")
            break
        elif guess > target:
            print("Too high!")
        else:
            print("Too low!")
\`\`\`

Try building this game and experiment with different numbers!`,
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
    update: {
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
def add_numbers(a, b):
    return a + b

result = add_numbers(5, 3)
print(result)  # Output: 8
\`\`\`

## Default Parameters

\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Alice"))  # Uses default greeting
print(greet("Bob", "Hi"))  # Uses custom greeting
\`\`\`

## Modules

\`\`\`python
# my_module.py
def my_function():
    return "Hello from module!"

# main.py
import my_module
my_module.my_function()
\`\`\`

Functions make your code more organized and reusable!

---

## 🎯 Practice Problem: Create a Temperature Converter

Now that you understand functions, let's build a temperature converter!

**Problem:** Create a Python function \`convert_temperature\` that converts between Celsius and Fahrenheit.

**Requirements:**
- Function takes two parameters: \`temp\` (temperature value) and \`unit\` ('C' for Celsius, 'F' for Fahrenheit)
- Convert Celsius to Fahrenheit: F = (C * 9/5) + 32
- Convert Fahrenheit to Celsius: C = (F - 32) * 5/9
- Return the converted temperature rounded to 2 decimal places
- Handle invalid units with an error message

**Starter Code:**
\`\`\`python
def convert_temperature(temp, unit):
    # Your code here
    pass

# Examples:
# convert_temperature(0, 'C') should return 32.0 (0°C = 32°F)
# convert_temperature(32, 'F') should return 0.0 (32°F = 0°C)
# convert_temperature(100, 'C') should return 212.0
\`\`\`

**Hints:**
1. Use if/elif/else to check the unit
2. Apply the conversion formula based on the unit
3. Use round() to round to 2 decimal places
4. Return an error message for invalid units

**Solution:**
\`\`\`python
def convert_temperature(temp, unit):
    if unit == 'C':
        # Convert Celsius to Fahrenheit
        fahrenheit = (temp * 9/5) + 32
        return round(fahrenheit, 2)
    elif unit == 'F':
        # Convert Fahrenheit to Celsius
        celsius = (temp - 32) * 5/9
        return round(celsius, 2)
    else:
        return "Error: Invalid unit. Use 'C' for Celsius or 'F' for Fahrenheit"
\`\`\`

Try building this converter and test it with different temperatures!`
    },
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

Functions make your code more organized and reusable!

---

## 🎯 Practice Problem: Create a Temperature Converter

Now that you understand functions, let's build a temperature converter!

**Problem:** Create a Python function \`convert_temperature\` that converts between Celsius and Fahrenheit.

**Requirements:**
- Function takes two parameters: \`temp\` (temperature value) and \`unit\` ('C' for Celsius, 'F' for Fahrenheit)
- Convert Celsius to Fahrenheit: F = (C * 9/5) + 32
- Convert Fahrenheit to Celsius: C = (F - 32) * 5/9
- Return the converted temperature rounded to 2 decimal places
- Handle invalid units with an error message

**Starter Code:**
\`\`\`python
def convert_temperature(temp, unit):
    # Your code here
    pass

# Examples:
# convert_temperature(0, 'C') should return 32.0 (0°C = 32°F)
# convert_temperature(32, 'F') should return 0.0 (32°F = 0°C)
# convert_temperature(100, 'C') should return 212.0
\`\`\`

**Hints:**
1. Use if/elif/else to check the unit
2. Apply the conversion formula based on the unit
3. Use round() to round to 2 decimal places
4. Return an error message for invalid units

**Solution:**
\`\`\`python
def convert_temperature(temp, unit):
    if unit == 'C':
        # Convert Celsius to Fahrenheit
        fahrenheit = (temp * 9/5) + 32
        return round(fahrenheit, 2)
    elif unit == 'F':
        # Convert Fahrenheit to Celsius
        celsius = (temp - 32) * 5/9
        return round(celsius, 2)
    else:
        return "Error: Invalid unit. Use 'C' for Celsius or 'F' for Fahrenheit"
\`\`\`

Try building this converter and test it with different temperatures!`,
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

NumPy is essential for data science work!

---

## 🎯 Practice Problem: Array Operations with NumPy

Now that you understand NumPy, let's practice array operations!

**Problem:** Write a Python function using NumPy that:
- Creates an array from a list of numbers
- Calculates the mean, max, and min of the array
- Returns a dictionary with these statistics

**Requirements:**
- Import numpy as np
- Use np.array() to create an array
- Use np.mean(), np.max(), np.min() for calculations
- Return a dictionary with keys: 'mean', 'max', 'min'

**Starter Code:**
\`\`\`python
import numpy as np

def array_stats(numbers):
    # Your code here
    pass

# Example:
# array_stats([1, 2, 3, 4, 5])
# Should return {'mean': 3.0, 'max': 5, 'min': 1}
\`\`\`

**Hints:**
1. Convert the list to a NumPy array using np.array()
2. Use np.mean(), np.max(), np.min() on the array
3. Create a dictionary with the results
4. Return the dictionary

**Solution:**
\`\`\`python
import numpy as np

def array_stats(numbers):
    arr = np.array(numbers)
    return {
        'mean': np.mean(arr),
        'max': np.max(arr),
        'min': np.min(arr)
    }
\`\`\`

Try building this function and experiment with different number arrays!`,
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
    update: {
      content: `# Working with Pandas

![Pandas DataFrame](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

Pandas is a powerful library for data manipulation and analysis.

## What is Pandas?

Pandas provides data structures and data analysis tools. The main data structure is the DataFrame, which is like a spreadsheet in Python.

## Creating DataFrames

\`\`\`python
import pandas as pd

# From a dictionary
data = {
    'name': ['Alice', 'Bob', 'Charlie'],
    'age': [25, 30, 35],
    'city': ['NYC', 'LA', 'Chicago']
}
df = pd.DataFrame(data)
\`\`\`

## Reading Data

\`\`\`python
# Read CSV
df = pd.read_csv('data.csv')

# Read Excel
df = pd.read_excel('data.xlsx')
\`\`\`

## Data Operations

\`\`\`python
# Select columns
ages = df['age']

# Filter rows
adults = df[df['age'] >= 18]

# Group by
grouped = df.groupby('city').mean()
\`\`\`

Pandas makes data analysis much easier!

---

## 🎯 Practice Problem: Analyze a Dataset with Pandas

Now that you understand Pandas, let's analyze some data!

**Problem:** Write a Python function that creates a DataFrame from a dictionary and performs basic analysis.

**Requirements:**
- Create a DataFrame with columns: 'name', 'age', 'city'
- Filter rows where age is greater than 25
- Calculate the average age of filtered results
- Return both the filtered DataFrame and the average age

**Starter Code:**
\`\`\`python
import pandas as pd

def analyze_data(data_dict):
    # Your code here
    # 1. Create DataFrame
    # 2. Filter by age > 25
    # 3. Calculate average age
    # 4. Return filtered DataFrame and average
    pass

# Example data:
# data = {
#     'name': ['Alice', 'Bob', 'Charlie', 'Diana'],
#     'age': [25, 30, 22, 28],
#     'city': ['NYC', 'LA', 'NYC', 'Chicago']
# }
\`\`\`

**Hints:**
1. Use pd.DataFrame() to create a DataFrame from the dictionary
2. Use boolean indexing: df[df['age'] > 25]
3. Use .mean() to calculate average age
4. Return both the filtered DataFrame and the mean value

**Solution:**
\`\`\`python
import pandas as pd

def analyze_data(data_dict):
    df = pd.DataFrame(data_dict)
    filtered = df[df['age'] > 25]
    avg_age = filtered['age'].mean()
    return filtered, avg_age
\`\`\`

Try building this analysis function and experiment with different datasets!`
    },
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

Pandas makes data analysis much easier!

---

## 🎯 Practice Problem: Analyze a Dataset with Pandas

Now that you understand Pandas, let's analyze some data!

**Problem:** Write a Python function that creates a DataFrame from a dictionary and performs basic analysis.

**Requirements:**
- Create a DataFrame with columns: 'name', 'age', 'city'
- Filter rows where age is greater than 25
- Calculate the average age of filtered results
- Return both the filtered DataFrame and the average age

**Starter Code:**
\`\`\`python
import pandas as pd

def analyze_data(data_dict):
    # Your code here
    # 1. Create DataFrame
    # 2. Filter by age > 25
    # 3. Calculate average age
    # 4. Return filtered DataFrame and average
    pass

# Example data:
# data = {
#     'name': ['Alice', 'Bob', 'Charlie', 'Diana'],
#     'age': [25, 30, 22, 28],
#     'city': ['NYC', 'LA', 'NYC', 'Chicago']
# }
\`\`\`

**Hints:**
1. Use pd.DataFrame() to create a DataFrame from the dictionary
2. Use boolean indexing: df[df['age'] > 25]
3. Use .mean() to calculate average age
4. Return both the filtered DataFrame and the mean value

**Solution:**
\`\`\`python
import pandas as pd

def analyze_data(data_dict):
    df = pd.DataFrame(data_dict)
    filtered = df[df['age'] > 25]
    avg_age = filtered['age'].mean()
    return filtered, avg_age
\`\`\`

Try building this analysis function and experiment with different datasets!`,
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

React is a powerful JavaScript library developed by Facebook for building user interfaces. It has revolutionized the way developers create web applications by introducing a component-based architecture that makes code more modular, reusable, and maintainable.

## What is React?

React allows you to build complex UIs from small, reusable pieces called components. Think of components as building blocks - just like LEGO pieces, you can combine them in different ways to create larger, more complex structures. Each component is responsible for rendering a specific part of your user interface, and they can be composed together to build entire applications.

The key advantage of React's component-based approach is that it promotes code reusability. Instead of writing the same HTML and JavaScript code multiple times, you can create a component once and use it throughout your application with different data. This not only saves time but also makes your code easier to maintain - if you need to update how a component looks or behaves, you only need to change it in one place.

![React Components](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop)

## Setting Up React

Before you can start building with React, you need to set up a development environment. The easiest way to get started is using Create React App, which is an officially supported tool that sets up a modern React development environment with all the necessary build tools and configurations.

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

The \`npx create-react-app\` command creates a new React application in a folder called "my-app" with all the necessary files and dependencies. Once the setup is complete, you can navigate into the project directory and run \`npm start\` to launch a development server. This will open your application in the browser, typically at http://localhost:3000, and it will automatically reload whenever you make changes to your code.

## Your First Component

Components in React are essentially JavaScript functions that return JSX (JavaScript XML), which looks like HTML but is actually JavaScript. Let's create your first React component:

\`\`\`jsx
import React from 'react';

function Welcome() {
  return <h1>Hello, World!</h1>;
}

export default Welcome;
\`\`\`

This is a simple functional component called \`Welcome\`. It's a regular JavaScript function that returns JSX. The \`export default\` statement makes this component available to be imported and used in other files. When React renders this component, it will display "Hello, World!" as an h1 heading on the page.

Components can be as simple or as complex as you need them to be. They can contain HTML-like elements, other components, JavaScript logic, and more. The beauty of React is that you can break down your entire user interface into these small, manageable pieces.

## JSX Syntax

JSX is a syntax extension for JavaScript that allows you to write HTML-like code directly in your JavaScript files. It makes React components more readable and easier to write. JSX looks like HTML, but it's actually transformed into regular JavaScript function calls by React.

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

In this example, we're using JSX to create a component that displays a greeting. Notice how we can embed JavaScript expressions inside JSX using curly braces \`{}\`. The variable \`name\` is evaluated and its value is inserted into the rendered output. This is one of the most powerful features of JSX - you can seamlessly mix HTML-like syntax with JavaScript logic.

JSX has a few important rules: all tags must be closed (either with a closing tag or as a self-closing tag), you must return a single root element (or use a Fragment), and certain HTML attributes are written in camelCase (like \`className\` instead of \`class\`).

## Props

Props (short for "properties") are how you pass data from a parent component down to a child component in React. They are one of the fundamental concepts that make React components reusable and flexible. Think of props as arguments that you pass to a function - they allow you to customize how a component renders or behaves.

When you create a component that accepts props, you're essentially creating a template that can be used with different data. The parent component passes data down through props, and the child component receives and uses that data to render itself. This creates a unidirectional data flow - data flows down from parent to child, never the other way around.

\`\`\`jsx
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Usage
<Greeting name="Alice" />
\`\`\`

In this example, we have a \`Greeting\` component that accepts a \`props\` object. When we use the component with \`<Greeting name="Alice" />\`, React automatically creates a props object containing \`{ name: "Alice" }\` and passes it to the \`Greeting\` function. The component then accesses the \`name\` property using \`props.name\` and displays it in the rendered output.

You can pass multiple props to a component, and they can be of any type - strings, numbers, objects, arrays, functions, or even other React elements. This flexibility allows you to create highly reusable components that can adapt to different use cases.

Here's a more complex example showing how props flow through multiple levels of components:

\`\`\`jsx
function UserCard(props) {
  return (
    <div>
      <h2>{props.user.name}</h2>
      <p>Email: {props.user.email}</p>
      <Greeting name={props.user.name} />
    </div>
  );
}

function App() {
  const user = { name: "Alice", email: "alice@example.com" };
  return <UserCard user={user} />;
}
\`\`\`

In this example, the \`App\` component passes a \`user\` object to \`UserCard\`, which then extracts the \`name\` and passes it down to the \`Greeting\` component. This demonstrates the hierarchical nature of props - they flow down through the component tree, allowing parent components to control what their children display.

It's important to remember that props are read-only. A component should never modify its own props. This immutability is a core principle of React that helps prevent bugs and makes your application's behavior more predictable. If you need to change data, you should use state (which we'll cover in the next lesson) or pass callback functions as props that can update state in parent components.

## Component Composition

Component composition is the practice of building complex UIs by combining simpler components together. Instead of creating one massive component that does everything, you break your UI into smaller, focused components that each handle a specific piece of functionality.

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

This example shows how you can compose an application by combining multiple components. The \`App\` component doesn't contain all the logic for rendering the header, main content, and footer - instead, it delegates that responsibility to specialized components. Each of these components (\`Header\`, \`Main\`, \`Footer\`) can be further broken down into even smaller components if needed.

This compositional approach has several benefits: it makes your code more organized and easier to understand, it allows multiple developers to work on different parts of the application simultaneously, it makes testing easier since you can test components in isolation, and it promotes reusability since well-designed components can be used in multiple places.

Start building with React and experiment with creating your own components!

---

## 🎯 Practice Problem: Build a User Profile Component

Now that you understand props and component composition, let's practice! Create a component that displays a user profile.

**Problem:** Create a React component called \`UserProfile\` that accepts props for a user's name, email, and avatar URL, and displays them in a card format.

**Requirements:**
- The component should accept props: \`name\`, \`email\`, and \`avatar\`
- Display the name as a heading
- Display the email below the name
- Show the avatar image (or a placeholder if not provided)
- Style it as a card with some padding and border

**Starter Code:**
\`\`\`jsx
function UserProfile(props) {
  // Your code here
}

// Usage example:
// <UserProfile 
//   name="Alice Johnson" 
//   email="alice@example.com" 
//   avatar="https://example.com/avatar.jpg" 
// />
\`\`\`

**Hints:**
1. Remember that props are accessed via \`props.propertyName\`
2. Use JSX to structure your component's return statement
3. You can use conditional rendering with \`&&\` or ternary operators for the avatar
4. Add some basic styling with inline styles or className

**Solution:**
\`\`\`jsx
function UserProfile(props) {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      borderRadius: '8px', 
      padding: '20px',
      maxWidth: '300px'
    }}>
      {props.avatar ? (
        <img 
          src={props.avatar} 
          alt={props.name}
          style={{ width: '100px', height: '100px', borderRadius: '50%' }}
        />
      ) : (
        <div style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          backgroundColor: '#ddd',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          No Avatar
        </div>
      )}
      <h2>{props.name}</h2>
      <p>{props.email}</p>
    </div>
  );
}
\`\`\`

Try building this component and experiment with passing different props!

---

## 🎯 Practice Problem: Build a Button Component with Props

Now that you understand props, let's create a reusable button component!

**Problem:** Create a React component called \`CustomButton\` that accepts props for text, color, and onClick handler.

**Requirements:**
- Accept props: \`text\` (button label), \`color\` (background color), \`onClick\` (click handler)
- Apply the color as inline style
- Call the onClick handler when clicked
- Display the text prop as the button label

**Starter Code:**
\`\`\`jsx
function CustomButton(props) {
  // Your code here
}

// Usage:
// <CustomButton text="Click Me" color="blue" onClick={() => alert('Clicked!')} />
\`\`\`

**Hints:**
1. Access props using props.propertyName
2. Use style prop with backgroundColor for the color
3. Add onClick handler to the button element
4. Display props.text as the button content

**Solution:**
\`\`\`jsx
function CustomButton(props) {
  return (
    <button
      onClick={props.onClick}
      style={{ backgroundColor: props.color, padding: '10px 20px', color: 'white', border: 'none', borderRadius: '5px' }}
    >
      {props.text}
    </button>
  );
}
\`\`\`

Try building this component and create multiple buttons with different props!`,
      order: 1,
      duration: 50
    }
  });

  // Add questions for react-1 - Enhanced to relate directly to lesson content
  await prisma.question.upsert({
    where: { id: 'react-1-q1' },
    update: {},
    create: {
      id: 'react-1-q1',
      lessonId: 'react-1',
      question: 'Based on the lesson, what is the primary advantage of React\'s component-based architecture?',
      options: JSON.stringify([
        'It makes code more modular, reusable, and maintainable',
        'It automatically optimizes performance',
        'It eliminates the need for JavaScript',
        'It only works with TypeScript'
      ]),
      correctAnswer: 0,
      explanation: 'React\'s component-based architecture allows you to break down complex UIs into small, reusable pieces. This makes code more modular (organized into logical pieces), reusable (components can be used multiple times), and maintainable (easier to update and debug).',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'react-1-q2' },
    update: {},
    create: {
      id: 'react-1-q2',
      lessonId: 'react-1',
      question: 'In the lesson example, when you write `<Greeting name="Alice" />`, what happens to the "Alice" value?',
      options: JSON.stringify([
        'It is automatically passed as a prop object { name: "Alice" } to the Greeting component',
        'It is stored in a global variable',
        'It is ignored by React',
        'It must be manually extracted using a special function'
      ]),
      correctAnswer: 0,
      explanation: 'When you write `<Greeting name="Alice" />`, React automatically creates a props object containing `{ name: "Alice" }` and passes it to the Greeting function. This is how props flow from parent to child components.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'react-1-q3' },
    update: {},
    create: {
      id: 'react-1-q3',
      lessonId: 'react-1',
      question: 'According to the lesson, why are props described as "read-only" and what does this mean for component behavior?',
      options: JSON.stringify([
        'Props cannot be modified by the component that receives them, ensuring predictable data flow',
        'Props can only be read once and then disappear',
        'Props are only available in class components',
        'Props must be declared with the const keyword'
      ]),
      correctAnswer: 0,
      explanation: 'Props are read-only, meaning a component should never modify its own props. This immutability is a core principle of React that helps prevent bugs and makes your application\'s behavior more predictable. If you need to change data, you should use state or pass callback functions as props.',
      order: 3
    }
  });

  await prisma.lesson.upsert({
    where: { id: 'react-2' },
    update: {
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

Hooks make React development more powerful and flexible!

---

## 🎯 Practice Problem: Build a Data Fetcher with useEffect

Now that you understand the useEffect hook, let's practice building a component that fetches and displays data!

**Problem:** Create a React component called \`UserProfile\` that uses \`useEffect\` to fetch user data from an API and display it. The component should:

- Use \`useState\` to manage the user data and loading state
- Use \`useEffect\` to fetch data when the component mounts
- Display "Loading..." while data is being fetched
- Display the user's name and email once the data is loaded
- Handle the case where the API might fail

**Requirements:**
- Import \`useState\` and \`useEffect\` from React
- Create state for \`user\` (object) and \`loading\` (boolean)
- Use \`useEffect\` with an empty dependency array to fetch on mount
- Fetch from \`https://jsonplaceholder.typicode.com/users/1\`
- Update state with the fetched data
- Render loading state or user data conditionally

**Starter Code:**
\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile() {
  // Your code here
  // 1. Set up useState for user and loading
  // 2. Set up useEffect to fetch data
  // 3. Return JSX with conditional rendering
  
  return (
    <div>
      {/* Your rendering logic here */}
    </div>
  );
}

// Usage:
// <UserProfile />
\`\`\`

**Hints:**
1. Start by setting up two useState hooks: one for user data (initially null) and one for loading (initially true)
2. In useEffect, use fetch() to get data from the API endpoint
3. Remember to convert the response to JSON using .then(res => res.json())
4. Update both the user state and loading state after fetching
5. In your return statement, use a ternary operator: loading ? "Loading..." : display user data
6. Access user properties like user.name and user.email

**Solution:**
\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching user:', error);
        setLoading(false);
      });
  }, []); // Empty array means run once on mount
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!user) {
    return <div>Failed to load user data</div>;
  }
  
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}
\`\`\`

Try building this component! The useEffect hook will run once when the component mounts, fetch the user data, and update the state to display it.`
    },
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

Hooks make React development more powerful and flexible!

---

## 🎯 Practice Problem: Build a Data Fetcher with useEffect

Now that you understand the useEffect hook, let's practice building a component that fetches and displays data!

**Problem:** Create a React component called \`UserProfile\` that uses \`useEffect\` to fetch user data from an API and display it. The component should:

- Use \`useState\` to manage the user data and loading state
- Use \`useEffect\` to fetch data when the component mounts
- Display "Loading..." while data is being fetched
- Display the user's name and email once the data is loaded
- Handle the case where the API might fail

**Requirements:**
- Import \`useState\` and \`useEffect\` from React
- Create state for \`user\` (object) and \`loading\` (boolean)
- Use \`useEffect\` with an empty dependency array to fetch on mount
- Fetch from \`https://jsonplaceholder.typicode.com/users/1\`
- Update state with the fetched data
- Render loading state or user data conditionally

**Starter Code:**
\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile() {
  // Your code here
  // 1. Set up useState for user and loading
  // 2. Set up useEffect to fetch data
  // 3. Return JSX with conditional rendering
  
  return (
    <div>
      {/* Your rendering logic here */}
    </div>
  );
}

// Usage:
// <UserProfile />
\`\`\`

**Hints:**
1. Start by setting up two useState hooks: one for user data (initially null) and one for loading (initially true)
2. In useEffect, use fetch() to get data from the API endpoint
3. Remember to convert the response to JSON using .then(res => res.json())
4. Update both the user state and loading state after fetching
5. In your return statement, use a ternary operator: loading ? "Loading..." : display user data
6. Access user properties like user.name and user.email

**Solution:**
\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching user:', error);
        setLoading(false);
      });
  }, []); // Empty array means run once on mount
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!user) {
    return <div>Failed to load user data</div>;
  }
  
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}
\`\`\`

Try building this component! The useEffect hook will run once when the component mounts, fetch the user data, and update the state to display it.`,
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
The algorithm learns from labeled data. Examples include:
- **Classification**: Predicting categories (spam/not spam)
- **Regression**: Predicting numerical values (house prices)

![Supervised Learning](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop)

### 2. Unsupervised Learning
The algorithm finds patterns in data without labels. Examples include:
- **Clustering**: Grouping similar data points
- **Dimensionality Reduction**: Reducing data complexity

## Machine Learning Workflow

1. **Data Collection**: Gather relevant data
2. **Data Preprocessing**: Clean and prepare data
3. **Model Training**: Train the algorithm on data
4. **Evaluation**: Test the model's performance
5. **Deployment**: Use the model for predictions

### Key Concepts:
- **Features**: Input variables (X)
- **Labels**: Output variables (y)
- **Training**: The process of teaching the model
- **Testing**: Evaluating model performance on new data

![ML Workflow](https://images.unsplash.com/photo-1555949963-aa79d4e38f71?w=800&h=400&fit=crop)

Ready to dive deeper into machine learning? Let's start with your first algorithm!

---

## 🎯 Practice Problem: Calculate Mean and Standard Deviation

Now that you understand machine learning basics, let's practice data preprocessing!

**Problem:** Write a Python function that calculates the mean and standard deviation of a dataset, which are essential for data normalization in machine learning.

**Requirements:**
- Import numpy as np
- Function takes a list of numbers
- Calculate the mean using np.mean()
- Calculate the standard deviation using np.std()
- Return both values as a tuple

**Starter Code:**
\`\`\`python
import numpy as np

def calculate_stats(data):
    # Your code here
    # Calculate mean
    # Calculate standard deviation
    # Return both as (mean, std)
    pass

# Example:
# calculate_stats([1, 2, 3, 4, 5])
# Should return (3.0, 1.414...)
\`\`\`

**Hints:**
1. Convert the list to a NumPy array
2. Use np.mean() to calculate the mean
3. Use np.std() to calculate standard deviation
4. Return as a tuple: (mean, std)

**Solution:**
\`\`\`python
import numpy as np

def calculate_stats(data):
    arr = np.array(data)
    mean = np.mean(arr)
    std = np.std(arr)
    return (mean, std)
\`\`\`

Try building this function - these statistics are crucial for machine learning preprocessing!`
    },
    create: {
      id: 'ml-1',
      courseId: mlCourse.id,
      title: 'Introduction to Machine Learning',
      description: 'Learn the fundamentals of machine learning',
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

Ready to dive deeper into machine learning? Let's start with your first algorithm!

---

## 🎯 Practice Problem: Calculate Mean and Standard Deviation

Now that you understand machine learning basics, let's practice data preprocessing!

**Problem:** Write a Python function that calculates the mean and standard deviation of a dataset, which are essential for data normalization in machine learning.

**Requirements:**
- Import numpy as np
- Function takes a list of numbers
- Calculate the mean using np.mean()
- Calculate the standard deviation using np.std()
- Return both values as a tuple

**Starter Code:**
\`\`\`python
import numpy as np

def calculate_stats(data):
    # Your code here
    # Calculate mean
    # Calculate standard deviation
    # Return both as (mean, std)
    pass

# Example:
# calculate_stats([1, 2, 3, 4, 5])
# Should return (3.0, 1.414...)
\`\`\`

**Hints:**
1. Convert the list to a NumPy array
2. Use np.mean() to calculate the mean
3. Use np.std() to calculate standard deviation
4. Return as a tuple: (mean, std)

**Solution:**
\`\`\`python
import numpy as np

def calculate_stats(data):
    arr = np.array(data)
    mean = np.mean(arr)
    std = np.std(arr)
    return (mean, std)
\`\`\`

Try building this function - these statistics are crucial for machine learning preprocessing!`,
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

Linear Regression is a great starting point for machine learning!

---

## 🎯 Practice Problem: Implement Simple Linear Regression

Now that you understand linear regression, let's implement a simple version!

**Problem:** Write a Python function that calculates the slope and intercept for a simple linear regression line using the least squares method.

**Requirements:**
- Function takes two arrays: X (features) and y (target)
- Calculate slope: m = (n*Σ(xy) - Σ(x)*Σ(y)) / (n*Σ(x²) - (Σ(x))²)
- Calculate intercept: b = (Σ(y) - m*Σ(x)) / n
- Return slope and intercept as a tuple

**Starter Code:**
\`\`\`python
import numpy as np

def linear_regression(X, y):
    # Your code here
    # Calculate slope (m)
    # Calculate intercept (b)
    # Return (slope, intercept)
    pass

# Example:
# X = [1, 2, 3, 4, 5]
# y = [2, 4, 5, 4, 5]
# linear_regression(X, y) should return slope and intercept
\`\`\`

**Hints:**
1. Convert X and y to NumPy arrays
2. Calculate n (number of samples)
3. Calculate sums: Σ(x), Σ(y), Σ(xy), Σ(x²)
4. Apply the formulas for slope and intercept
5. Return as (slope, intercept)

**Solution:**
\`\`\`python
import numpy as np

def linear_regression(X, y):
    X = np.array(X)
    y = np.array(y)
    n = len(X)
    
    sum_x = np.sum(X)
    sum_y = np.sum(y)
    sum_xy = np.sum(X * y)
    sum_x_squared = np.sum(X ** 2)
    
    slope = (n * sum_xy - sum_x * sum_y) / (n * sum_x_squared - sum_x ** 2)
    intercept = (sum_y - slope * sum_x) / n
    
    return (slope, intercept)
\`\`\`

Try implementing this - it's the foundation of linear regression!`,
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

