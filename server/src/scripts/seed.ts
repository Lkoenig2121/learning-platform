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

  // Course 6: Node.js Backend Development
  const nodejsCourse = await prisma.course.upsert({
    where: { id: 'nodejs-backend' },
    update: {},
    create: {
      id: 'nodejs-backend',
      title: 'Node.js Backend Development',
      description: 'Master server-side JavaScript with Node.js. Learn to build RESTful APIs, handle databases, and create scalable backend applications.',
      thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  // Node.js Lesson 1: Introduction to Node.js
  await prisma.lesson.upsert({
    where: { id: 'nodejs-1' },
    update: {
      content: `# Introduction to Node.js

![Node.js Logo](https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=400&fit=crop)

Node.js is a powerful JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript on the server side, opening up a world of possibilities for backend development.

## What is Node.js?

Node.js enables JavaScript to run outside of the browser, making it possible to build:
- Web servers
- API backends
- Command-line tools
- Real-time applications

## Key Features

### Asynchronous and Event-Driven

Node.js uses an event-driven, non-blocking I/O model, which makes it lightweight and efficient. This means Node.js can handle many concurrent connections with a single server.

\`\`\`javascript
const fs = require('fs');

// Asynchronous file reading
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('File content:', data);
});

console.log('This runs first!');
\`\`\`

### NPM (Node Package Manager)

NPM is the largest ecosystem of open-source libraries in the world. It comes bundled with Node.js and allows you to install and manage packages easily.

\`\`\`bash
npm install express
npm install --save-dev nodemon
\`\`\`

## Your First Node.js Application

Let's create a simple HTTP server:

\`\`\`javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, Node.js!');
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
\`\`\`

This creates a basic server that responds with "Hello, Node.js!" to all requests.

## Why Node.js?

- **Single Language**: Use JavaScript for both frontend and backend
- **Fast**: Built on V8 engine, one of the fastest JavaScript engines
- **Scalable**: Handles thousands of concurrent connections
- **Rich Ecosystem**: Millions of packages available via NPM

![Node.js Architecture](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop)

Node.js is perfect for building modern, scalable web applications!`,
      order: 1,
      duration: 30
    },
    create: {
      id: 'nodejs-1',
      courseId: 'nodejs-backend',
      title: 'Introduction to Node.js',
      description: 'Learn the fundamentals of Node.js and how to set up your first server application.',
      content: `# Introduction to Node.js

![Node.js Logo](https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=400&fit=crop)

Node.js is a powerful JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript on the server side, opening up a world of possibilities for backend development.

## What is Node.js?

Node.js enables JavaScript to run outside of the browser, making it possible to build:
- Web servers
- API backends
- Command-line tools
- Real-time applications

## Key Features

### Asynchronous and Event-Driven

Node.js uses an event-driven, non-blocking I/O model, which makes it lightweight and efficient. This means Node.js can handle many concurrent connections with a single server.

\`\`\`javascript
const fs = require('fs');

// Asynchronous file reading
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('File content:', data);
});

console.log('This runs first!');
\`\`\`

### NPM (Node Package Manager)

NPM is the largest ecosystem of open-source libraries in the world. It comes bundled with Node.js and allows you to install and manage packages easily.

\`\`\`bash
npm install express
npm install --save-dev nodemon
\`\`\`

## Your First Node.js Application

Let's create a simple HTTP server:

\`\`\`javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, Node.js!');
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
\`\`\`

This creates a basic server that responds with "Hello, Node.js!" to all requests.

## Why Node.js?

- **Single Language**: Use JavaScript for both frontend and backend
- **Fast**: Built on V8 engine, one of the fastest JavaScript engines
- **Scalable**: Handles thousands of concurrent connections
- **Rich Ecosystem**: Millions of packages available via NPM

![Node.js Architecture](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop)

Node.js is perfect for building modern, scalable web applications!

---

## 🎯 Practice Problem: Create a Simple HTTP Server

Now that you understand Node.js basics, let's build your first server!

**Problem:** Create a Node.js HTTP server that responds with different messages based on the URL path.

**Requirements:**
- Use Node.js's built-in \`http\` module
- Create a server that listens on port 3000
- Handle the root path (\`/\`) to return "Welcome to Node.js!"
- Handle \`/about\` path to return "About Page"
- Handle all other paths to return "404 - Page Not Found"
- Set appropriate status codes (200 for success, 404 for not found)

**Starter Code:**
\`\`\`javascript
const http = require('http');

// Your code here
// 1. Create an HTTP server
// 2. Handle different routes
// 3. Set status codes and responses
// 4. Listen on port 3000
\`\`\`

**Hints:**
1. Use \`http.createServer()\` to create the server
2. Check \`req.url\` to determine the path
3. Use \`res.writeHead()\` to set status codes and headers
4. Use \`res.end()\` to send the response

**Solution:**
\`\`\`javascript
const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Node.js!');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About Page');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Page Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
\`\`\`

Try building this server and test it with different URLs!`,
      order: 1,
      duration: 30
    }
  });

  // Questions for nodejs-1
  await prisma.question.upsert({
    where: { id: 'nodejs-1-q1' },
    update: {},
    create: {
      id: 'nodejs-1-q1',
      lessonId: 'nodejs-1',
      question: 'What is Node.js?',
      options: JSON.stringify([
        'A JavaScript framework for frontend development',
        'A JavaScript runtime built on Chrome\'s V8 engine',
        'A database management system',
        'A CSS preprocessor'
      ]),
      correctAnswer: 1,
      explanation: 'Node.js is a JavaScript runtime that allows you to run JavaScript on the server side, built on Chrome\'s V8 JavaScript engine.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'nodejs-1-q2' },
    update: {},
    create: {
      id: 'nodejs-1-q2',
      lessonId: 'nodejs-1',
      question: 'What does NPM stand for?',
      options: JSON.stringify([
        'Node Package Manager',
        'Node Program Manager',
        'Network Package Manager',
        'Node Project Manager'
      ]),
      correctAnswer: 0,
      explanation: 'NPM stands for Node Package Manager, which is the package manager that comes bundled with Node.js.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'nodejs-1-q3' },
    update: {},
    create: {
      id: 'nodejs-1-q3',
      lessonId: 'nodejs-1',
      question: 'What is a key advantage of Node.js\'s event-driven architecture?',
      options: JSON.stringify([
        'It requires more memory',
        'It can handle many concurrent connections efficiently',
        'It only works with synchronous code',
        'It requires a browser to run'
      ]),
      correctAnswer: 1,
      explanation: 'Node.js\'s event-driven, non-blocking I/O model allows it to handle thousands of concurrent connections efficiently with a single server.',
      order: 3
    }
  });

  // Node.js Lesson 2: Building REST APIs with Express
  await prisma.lesson.upsert({
    where: { id: 'nodejs-2' },
    update: {
      content: `# Building REST APIs with Express

![Express.js](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for building web and mobile applications.

## What is Express?

Express is the most popular Node.js web framework. It simplifies the process of writing server code by providing:
- Routing
- Middleware support
- Template engines
- Error handling

## Setting Up Express

First, install Express:

\`\`\`bash
npm init -y
npm install express
\`\`\`

Then create a basic Express server:

\`\`\`javascript
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello, Express!' });
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});
\`\`\`

## REST API Routes

REST (Representational State Transfer) is an architectural style for designing networked applications. Express makes it easy to create RESTful APIs:

\`\`\`javascript
// GET all items
app.get('/api/items', (req, res) => {
  res.json({ items: [] });
});

// GET a specific item
app.get('/api/items/:id', (req, res) => {
  const { id } = req.params;
  res.json({ id, name: 'Item Name' });
});

// POST create an item
app.post('/api/items', (req, res) => {
  res.json({ message: 'Item created', id: 1 });
});

// PUT update an item
app.put('/api/items/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: 'Item updated', id });
});

// DELETE an item
app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: 'Item deleted', id });
});
\`\`\`

## Middleware

Middleware functions have access to the request object (req), response object (res), and the next middleware function:

\`\`\`javascript
// Middleware to parse JSON
app.use(express.json());

// Custom middleware
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.path}\`);
  next();
});
\`\`\`

Express makes building APIs simple and powerful!`,
      order: 2,
      duration: 45
    },
    create: {
      id: 'nodejs-2',
      courseId: 'nodejs-backend',
      title: 'Building REST APIs with Express',
      description: 'Learn to build RESTful APIs using Express.js framework.',
      content: `# Building REST APIs with Express

![Express.js](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for building web and mobile applications.

## What is Express?

Express is the most popular Node.js web framework. It simplifies the process of writing server code by providing:
- Routing
- Middleware support
- Template engines
- Error handling

## Setting Up Express

First, install Express:

\`\`\`bash
npm init -y
npm install express
\`\`\`

Then create a basic Express server:

\`\`\`javascript
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello, Express!' });
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});
\`\`\`

## REST API Routes

REST (Representational State Transfer) is an architectural style for designing networked applications. Express makes it easy to create RESTful APIs:

\`\`\`javascript
// GET all items
app.get('/api/items', (req, res) => {
  res.json({ items: [] });
});

// GET a specific item
app.get('/api/items/:id', (req, res) => {
  const { id } = req.params;
  res.json({ id, name: 'Item Name' });
});

// POST create an item
app.post('/api/items', (req, res) => {
  res.json({ message: 'Item created', id: 1 });
});

// PUT update an item
app.put('/api/items/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: 'Item updated', id });
});

// DELETE an item
app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params;
  res.json({ message: 'Item deleted', id });
});
\`\`\`

## Middleware

Middleware functions have access to the request object (req), response object (res), and the next middleware function:

\`\`\`javascript
// Middleware to parse JSON
app.use(express.json());

// Custom middleware
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.path}\`);
  next();
});
\`\`\`

Express makes building APIs simple and powerful!

---

## 🎯 Practice Problem: Build a REST API for Tasks

Now that you understand Express, let's build a complete REST API!

**Problem:** Create an Express API for managing tasks with CRUD operations.

**Requirements:**
- Create an Express server
- Use \`express.json()\` middleware to parse JSON
- Implement GET \`/api/tasks\` to return all tasks
- Implement POST \`/api/tasks\` to create a new task
- Implement GET \`/api/tasks/:id\` to get a specific task
- Store tasks in memory (array)
- Each task should have: id, title, completed (boolean)

**Starter Code:**
\`\`\`javascript
const express = require('express');
const app = express();

// Your code here
// 1. Set up middleware
// 2. Create in-memory storage
// 3. Implement routes
// 4. Start server
\`\`\`

**Hints:**
1. Use \`app.use(express.json())\` for JSON parsing
2. Create an array to store tasks
3. Use \`req.body\` to access POST data
4. Use \`req.params\` to access URL parameters
5. Use \`app.get()\`, \`app.post()\` for routes

**Solution:**
\`\`\`javascript
const express = require('express');
const app = express();

app.use(express.json());

let tasks = [];
let nextId = 1;

// GET all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// GET a specific task
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// POST create a task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const task = {
    id: nextId++,
    title,
    completed: false
  };
  tasks.push(task);
  res.status(201).json(task);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
\`\`\`

Try building this API and test it with Postman or curl!`,
      order: 2,
      duration: 45
    }
  });

  // Questions for nodejs-2
  await prisma.question.upsert({
    where: { id: 'nodejs-2-q1' },
    update: {},
    create: {
      id: 'nodejs-2-q1',
      lessonId: 'nodejs-2',
      question: 'What is Express.js?',
      options: JSON.stringify([
        'A database management system',
        'A Node.js web application framework',
        'A frontend JavaScript library',
        'A CSS framework'
      ]),
      correctAnswer: 1,
      explanation: 'Express.js is a minimal and flexible Node.js web application framework that simplifies building web and mobile applications.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'nodejs-2-q2' },
    update: {},
    create: {
      id: 'nodejs-2-q2',
      lessonId: 'nodejs-2',
      question: 'What HTTP method is typically used to create a new resource in a REST API?',
      options: JSON.stringify([
        'GET',
        'POST',
        'PUT',
        'DELETE'
      ]),
      correctAnswer: 1,
      explanation: 'POST is the HTTP method used to create new resources in a REST API.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'nodejs-2-q3' },
    update: {},
    create: {
      id: 'nodejs-2-q3',
      lessonId: 'nodejs-2',
      question: 'What is middleware in Express?',
      options: JSON.stringify([
        'A database query tool',
        'Functions that have access to req, res, and next objects',
        'A template engine',
        'A testing framework'
      ]),
      correctAnswer: 1,
      explanation: 'Middleware functions in Express have access to the request object (req), response object (res), and the next middleware function in the application\'s request-response cycle.',
      order: 3
    }
  });

  // Course 7: TypeScript Fundamentals
  const tsCourse = await prisma.course.upsert({
    where: { id: 'typescript-fundamentals' },
    update: {},
    create: {
      id: 'typescript-fundamentals',
      title: 'TypeScript Fundamentals',
      description: 'Learn TypeScript, a typed superset of JavaScript that compiles to plain JavaScript. Build more robust and maintainable applications.',
      thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e6971beab1?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  // TypeScript Lesson 1: Introduction to TypeScript
  await prisma.lesson.upsert({
    where: { id: 'ts-1' },
    update: {
      content: `# Introduction to TypeScript

![TypeScript](https://images.unsplash.com/photo-1516116216624-53e6971beab1?w=800&h=400&fit=crop)

TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds static type definitions to JavaScript, making your code more robust and maintainable.

## What is TypeScript?

TypeScript extends JavaScript by adding:
- **Static typing**: Catch errors at compile time
- **Better IDE support**: Autocomplete and refactoring
- **Modern JavaScript features**: ES6+ support
- **Gradual adoption**: Use as much or as little as you want

## Why TypeScript?

### Type Safety

TypeScript catches errors before your code runs:

\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}

add(5, 10); // ✅ Works
add(5, "10"); // ❌ Error: Argument of type 'string' is not assignable to parameter of type 'number'
\`\`\`

### Better Developer Experience

IDEs can provide better autocomplete, navigation, and refactoring when they understand your types.

## Basic Types

TypeScript provides several basic types:

\`\`\`typescript
// Primitive types
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["Alice", "Bob"];

// Objects
let person: { name: string; age: number } = {
  name: "John",
  age: 30
};

// Functions
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Type Inference

TypeScript can often infer types automatically:

\`\`\`typescript
let message = "Hello"; // TypeScript infers: string
let count = 42; // TypeScript infers: number
\`\`\`

TypeScript makes JavaScript development more reliable and enjoyable!`,
      order: 1,
      duration: 35
    },
    create: {
      id: 'ts-1',
      courseId: 'typescript-fundamentals',
      title: 'Introduction to TypeScript',
      description: 'Learn the basics of TypeScript and why it\'s valuable for JavaScript development.',
      content: `# Introduction to TypeScript

![TypeScript](https://images.unsplash.com/photo-1516116216624-53e6971beab1?w=800&h=400&fit=crop)

TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds static type definitions to JavaScript, making your code more robust and maintainable.

## What is TypeScript?

TypeScript extends JavaScript by adding:
- **Static typing**: Catch errors at compile time
- **Better IDE support**: Autocomplete and refactoring
- **Modern JavaScript features**: ES6+ support
- **Gradual adoption**: Use as much or as little as you want

## Why TypeScript?

### Type Safety

TypeScript catches errors before your code runs:

\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}

add(5, 10); // ✅ Works
add(5, "10"); // ❌ Error: Argument of type 'string' is not assignable to parameter of type 'number'
\`\`\`

### Better Developer Experience

IDEs can provide better autocomplete, navigation, and refactoring when they understand your types.

## Basic Types

TypeScript provides several basic types:

\`\`\`typescript
// Primitive types
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["Alice", "Bob"];

// Objects
let person: { name: string; age: number } = {
  name: "John",
  age: 30
};

// Functions
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Type Inference

TypeScript can often infer types automatically:

\`\`\`typescript
let message = "Hello"; // TypeScript infers: string
let count = 42; // TypeScript infers: number
\`\`\`

TypeScript makes JavaScript development more reliable and enjoyable!

---

## 🎯 Practice Problem: Type-Safe Calculator

Now that you understand TypeScript basics, let's build a type-safe calculator!

**Problem:** Create a TypeScript calculator function with proper type annotations.

**Requirements:**
- Create a function \`calculate\` that takes two numbers and an operation
- The operation should be: '+', '-', '*', or '/'
- Use TypeScript types for all parameters and return value
- Handle division by zero
- Return the result or an error message

**Starter Code:**
\`\`\`typescript
// Your code here
// 1. Define the function signature with types
// 2. Implement the calculation logic
// 3. Handle edge cases
\`\`\`

**Hints:**
1. Use \`type\` or string literals for the operation parameter
2. Use \`: number\` for numeric parameters
3. Use \`: string | number\` for return type if returning errors
4. Check for division by zero

**Solution:**
\`\`\`typescript
type Operation = '+' | '-' | '*' | '/';

function calculate(a: number, b: number, operation: Operation): number | string {
  switch (operation) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      if (b === 0) {
        return 'Error: Division by zero';
      }
      return a / b;
    default:
      return 'Error: Invalid operation';
  }
}

// Usage
console.log(calculate(10, 5, '+')); // 15
console.log(calculate(10, 0, '/')); // Error: Division by zero
\`\`\`

Try building this calculator with full type safety!`,
      order: 1,
      duration: 35
    }
  });

  // Questions for ts-1
  await prisma.question.upsert({
    where: { id: 'ts-1-q1' },
    update: {},
    create: {
      id: 'ts-1-q1',
      lessonId: 'ts-1',
      question: 'What is TypeScript?',
      options: JSON.stringify([
        'A database management system',
        'A typed superset of JavaScript',
        'A CSS preprocessor',
        'A testing framework'
      ]),
      correctAnswer: 1,
      explanation: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript, adding static type definitions.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'ts-1-q2' },
    update: {},
    create: {
      id: 'ts-1-q2',
      lessonId: 'ts-1',
      question: 'What is the main advantage of TypeScript\'s static typing?',
      options: JSON.stringify([
        'It makes code run faster',
        'It catches errors at compile time',
        'It reduces file size',
        'It improves browser compatibility'
      ]),
      correctAnswer: 1,
      explanation: 'TypeScript\'s static typing catches errors at compile time, before your code runs, making it easier to find and fix bugs.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'ts-1-q3' },
    update: {},
    create: {
      id: 'ts-1-q3',
      lessonId: 'ts-1',
      question: 'What is type inference in TypeScript?',
      options: JSON.stringify([
        'Manually declaring types for all variables',
        'TypeScript automatically determining types based on values',
        'Converting types at runtime',
        'Removing types from JavaScript code'
      ]),
      correctAnswer: 1,
      explanation: 'Type inference is TypeScript\'s ability to automatically determine the type of a variable based on its initial value.',
      order: 3
    }
  });

  // TypeScript Lesson 2: Interfaces and Types
  await prisma.lesson.upsert({
    where: { id: 'ts-2' },
    update: {
      content: `# Interfaces and Types

![TypeScript Interfaces](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop)

Interfaces and types are powerful features in TypeScript that allow you to define the shape of objects and create reusable type definitions.

## Interfaces

Interfaces define the structure of an object:

\`\`\`typescript
interface User {
  name: string;
  age: number;
  email: string;
}

const user: User = {
  name: "John",
  age: 30,
  email: "john@example.com"
};
\`\`\`

## Optional Properties

You can make properties optional with \`?\`:

\`\`\`typescript
interface User {
  name: string;
  age?: number; // Optional
  email: string;
}
\`\`\`

## Type Aliases

Type aliases create a name for a type:

\`\`\`typescript
type ID = string | number;
type Status = "active" | "inactive" | "pending";

interface User {
  id: ID;
  status: Status;
}
\`\`\`

## Extending Interfaces

Interfaces can extend other interfaces:

\`\`\`typescript
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
  bark(): void;
}
\`\`\`

Interfaces and types make your code more maintainable and self-documenting!`,
      order: 2,
      duration: 40
    },
    create: {
      id: 'ts-2',
      courseId: 'typescript-fundamentals',
      title: 'Interfaces and Types',
      description: 'Learn to define and use interfaces and type aliases in TypeScript.',
      content: `# Interfaces and Types

![TypeScript Interfaces](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop)

Interfaces and types are powerful features in TypeScript that allow you to define the shape of objects and create reusable type definitions.

## Interfaces

Interfaces define the structure of an object:

\`\`\`typescript
interface User {
  name: string;
  age: number;
  email: string;
}

const user: User = {
  name: "John",
  age: 30,
  email: "john@example.com"
};
\`\`\`

## Optional Properties

You can make properties optional with \`?\`:

\`\`\`typescript
interface User {
  name: string;
  age?: number; // Optional
  email: string;
}
\`\`\`

## Type Aliases

Type aliases create a name for a type:

\`\`\`typescript
type ID = string | number;
type Status = "active" | "inactive" | "pending";

interface User {
  id: ID;
  status: Status;
}
\`\`\`

## Extending Interfaces

Interfaces can extend other interfaces:

\`\`\`typescript
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
  bark(): void;
}
\`\`\`

Interfaces and types make your code more maintainable and self-documenting!

---

## 🎯 Practice Problem: Type-Safe User Management

Now that you understand interfaces and types, let's build a type-safe user management system!

**Problem:** Create a TypeScript system for managing users with interfaces and type safety.

**Requirements:**
- Define a \`User\` interface with: id (string), name (string), email (string), age (number, optional)
- Create a \`UserStatus\` type with values: 'active' | 'inactive' | 'pending'
- Create a function \`createUser\` that takes user data and returns a User
- Create a function \`getUserStatus\` that returns the user's status
- Ensure all types are properly defined

**Starter Code:**
\`\`\`typescript
// Your code here
// 1. Define User interface
// 2. Define UserStatus type
// 3. Implement createUser function
// 4. Implement getUserStatus function
\`\`\`

**Hints:**
1. Use \`interface\` for User structure
2. Use \`type\` with union types for UserStatus
3. Make age optional with \`?\`
4. Add return type annotations to functions

**Solution:**
\`\`\`typescript
type UserStatus = 'active' | 'inactive' | 'pending';

interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
  status: UserStatus;
}

function createUser(
  id: string,
  name: string,
  email: string,
  age?: number
): User {
  return {
    id,
    name,
    email,
    age,
    status: 'pending'
  };
}

function getUserStatus(user: User): UserStatus {
  return user.status;
}

// Usage
const user = createUser('1', 'John Doe', 'john@example.com', 30);
console.log(getUserStatus(user)); // 'pending'
\`\`\`

Try building this system with full type safety!`,
      order: 2,
      duration: 40
    }
  });

  // Questions for ts-2
  await prisma.question.upsert({
    where: { id: 'ts-2-q1' },
    update: {},
    create: {
      id: 'ts-2-q1',
      lessonId: 'ts-2',
      question: 'What is an interface in TypeScript?',
      options: JSON.stringify([
        'A function that processes data',
        'A way to define the structure of an object',
        'A database table',
        'A CSS class'
      ]),
      correctAnswer: 1,
      explanation: 'An interface in TypeScript defines the structure or shape of an object, specifying what properties it should have and their types.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'ts-2-q2' },
    update: {},
    create: {
      id: 'ts-2-q2',
      lessonId: 'ts-2',
      question: 'How do you make a property optional in a TypeScript interface?',
      options: JSON.stringify([
        'Use the optional keyword',
        'Add a ? after the property name',
        'Use the null type',
        'Wrap it in parentheses'
      ]),
      correctAnswer: 1,
      explanation: 'You make a property optional in a TypeScript interface by adding a question mark (?) after the property name.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'ts-2-q3' },
    update: {},
    create: {
      id: 'ts-2-q3',
      lessonId: 'ts-2',
      question: 'What is the difference between an interface and a type alias?',
      options: JSON.stringify([
        'There is no difference',
        'Interfaces can be extended, types cannot',
        'Types can represent unions and intersections, interfaces cannot',
        'Both B and C are correct'
      ]),
      correctAnswer: 3,
      explanation: 'Both statements are correct: interfaces can be extended and merged, while type aliases can represent unions, intersections, and other complex types.',
      order: 3
    }
  });

  // Course 8: SQL & Database Design
  const sqlCourse = await prisma.course.upsert({
    where: { id: 'sql-database' },
    update: {},
    create: {
      id: 'sql-database',
      title: 'SQL & Database Design',
      description: 'Master SQL and learn to design efficient databases. Understand relationships, queries, and database optimization.',
      thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  // SQL Lesson 1: Introduction to SQL
  await prisma.lesson.upsert({
    where: { id: 'sql-1' },
    update: {
      content: `# Introduction to SQL

![SQL Database](https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop)

SQL (Structured Query Language) is the standard language for managing and manipulating relational databases.

## What is SQL?

SQL allows you to:
- **Query data**: Retrieve information from databases
- **Insert data**: Add new records
- **Update data**: Modify existing records
- **Delete data**: Remove records
- **Create and modify tables**: Define database structure

## Basic SELECT Query

The SELECT statement retrieves data from a table:

\`\`\`sql
SELECT * FROM users;
\`\`\`

Select specific columns:

\`\`\`sql
SELECT name, email FROM users;
\`\`\`

## WHERE Clause

Filter results with WHERE:

\`\`\`sql
SELECT * FROM users WHERE age > 18;
SELECT * FROM users WHERE name = 'John';
\`\`\`

## INSERT Statement

Add new records:

\`\`\`sql
INSERT INTO users (name, email, age)
VALUES ('Alice', 'alice@example.com', 25);
\`\`\`

## UPDATE Statement

Modify existing records:

\`\`\`sql
UPDATE users
SET age = 26
WHERE name = 'Alice';
\`\`\`

## DELETE Statement

Remove records:

\`\`\`sql
DELETE FROM users WHERE age < 18;
\`\`\`

SQL is essential for working with databases!`,
      order: 1,
      duration: 40
    },
    create: {
      id: 'sql-1',
      courseId: 'sql-database',
      title: 'Introduction to SQL',
      description: 'Learn the fundamentals of SQL and basic database operations.',
      content: `# Introduction to SQL

![SQL Database](https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop)

SQL (Structured Query Language) is the standard language for managing and manipulating relational databases.

## What is SQL?

SQL allows you to:
- **Query data**: Retrieve information from databases
- **Insert data**: Add new records
- **Update data**: Modify existing records
- **Delete data**: Remove records
- **Create and modify tables**: Define database structure

## Basic SELECT Query

The SELECT statement retrieves data from a table:

\`\`\`sql
SELECT * FROM users;
\`\`\`

Select specific columns:

\`\`\`sql
SELECT name, email FROM users;
\`\`\`

## WHERE Clause

Filter results with WHERE:

\`\`\`sql
SELECT * FROM users WHERE age > 18;
SELECT * FROM users WHERE name = 'John';
\`\`\`

## INSERT Statement

Add new records:

\`\`\`sql
INSERT INTO users (name, email, age)
VALUES ('Alice', 'alice@example.com', 25);
\`\`\`

## UPDATE Statement

Modify existing records:

\`\`\`sql
UPDATE users
SET age = 26
WHERE name = 'Alice';
\`\`\`

## DELETE Statement

Remove records:

\`\`\`sql
DELETE FROM users WHERE age < 18;
\`\`\`

SQL is essential for working with databases!

---

## 🎯 Practice Problem: Build a Library Database

Now that you understand SQL basics, let's create a complete database schema!

**Problem:** Design and create a database for a library management system.

**Requirements:**
- Create a \`books\` table with: id, title, author, isbn, published_year
- Create an \`authors\` table with: id, name, birth_year
- Create a \`borrowers\` table with: id, name, email, phone
- Create a \`loans\` table to track book loans with: id, book_id, borrower_id, loan_date, return_date
- Insert sample data for each table
- Write queries to find all books by a specific author
- Write a query to find all books currently on loan

**Starter Code:**
\`\`\`sql
-- Your code here
-- 1. Create tables
-- 2. Insert sample data
-- 3. Write queries
\`\`\`

**Hints:**
1. Use \`PRIMARY KEY\` for id columns
2. Use \`FOREIGN KEY\` for relationships
3. Use \`INSERT INTO\` to add data
4. Use \`JOIN\` to combine tables in queries

**Solution:**
\`\`\`sql
-- Create tables
CREATE TABLE authors (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  birth_year INT
);

CREATE TABLE books (
  id INT PRIMARY KEY,
  title VARCHAR(200),
  author_id INT,
  isbn VARCHAR(20),
  published_year INT,
  FOREIGN KEY (author_id) REFERENCES authors(id)
);

CREATE TABLE borrowers (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20)
);

CREATE TABLE loans (
  id INT PRIMARY KEY,
  book_id INT,
  borrower_id INT,
  loan_date DATE,
  return_date DATE,
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (borrower_id) REFERENCES borrowers(id)
);

-- Insert sample data
INSERT INTO authors VALUES (1, 'Jane Austen', 1775);
INSERT INTO books VALUES (1, 'Pride and Prejudice', 1, '978-0141439518', 1813);

-- Query: Find all books by an author
SELECT b.title, a.name
FROM books b
JOIN authors a ON b.author_id = a.id
WHERE a.name = 'Jane Austen';

-- Query: Find books currently on loan
SELECT b.title, br.name, l.loan_date
FROM loans l
JOIN books b ON l.book_id = b.id
JOIN borrowers br ON l.borrower_id = br.id
WHERE l.return_date IS NULL;
\`\`\`

Try building this database and writing your own queries!`,
      order: 1,
      duration: 40
    }
  });

  // Questions for sql-1
  await prisma.question.upsert({
    where: { id: 'sql-1-q1' },
    update: {},
    create: {
      id: 'sql-1-q1',
      lessonId: 'sql-1',
      question: 'What does SQL stand for?',
      options: JSON.stringify([
        'Simple Query Language',
        'Structured Query Language',
        'Standard Query Language',
        'System Query Language'
      ]),
      correctAnswer: 1,
      explanation: 'SQL stands for Structured Query Language, the standard language for managing relational databases.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'sql-1-q2' },
    update: {},
    create: {
      id: 'sql-1-q2',
      lessonId: 'sql-1',
      question: 'Which SQL statement is used to retrieve data from a database?',
      options: JSON.stringify([
        'GET',
        'SELECT',
        'FETCH',
        'RETRIEVE'
      ]),
      correctAnswer: 1,
      explanation: 'The SELECT statement is used to retrieve data from a database table.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'sql-1-q3' },
    update: {},
    create: {
      id: 'sql-1-q3',
      lessonId: 'sql-1',
      question: 'What is the purpose of the WHERE clause in SQL?',
      options: JSON.stringify([
        'To sort results',
        'To filter results based on conditions',
        'To group results',
        'To join tables'
      ]),
      correctAnswer: 1,
      explanation: 'The WHERE clause is used to filter results based on specified conditions.',
      order: 3
    }
  });

  // SQL Lesson 2: JOINs and Relationships
  await prisma.lesson.upsert({
    where: { id: 'sql-2' },
    update: {
      content: `# JOINs and Relationships

![Database Relationships](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

JOINs allow you to combine rows from two or more tables based on a related column between them.

## Types of JOINs

### INNER JOIN

Returns only matching rows from both tables:

\`\`\`sql
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id;
\`\`\`

### LEFT JOIN

Returns all rows from the left table and matching rows from the right:

\`\`\`sql
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
\`\`\`

### RIGHT JOIN

Returns all rows from the right table and matching rows from the left:

\`\`\`sql
SELECT users.name, orders.total
FROM users
RIGHT JOIN orders ON users.id = orders.user_id;
\`\`\`

## Relationships

### One-to-Many

One user can have many orders:

\`\`\`sql
-- Users table
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);

-- Orders table
CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT,
  total DECIMAL(10,2),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
\`\`\`

JOINs are essential for working with relational data!`,
      order: 2,
      duration: 45
    },
    create: {
      id: 'sql-2',
      courseId: 'sql-database',
      title: 'JOINs and Relationships',
      description: 'Learn to use JOINs to combine data from multiple tables and understand database relationships.',
      content: `# JOINs and Relationships

![Database Relationships](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

JOINs allow you to combine rows from two or more tables based on a related column between them.

## Types of JOINs

### INNER JOIN

Returns only matching rows from both tables:

\`\`\`sql
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id;
\`\`\`

### LEFT JOIN

Returns all rows from the left table and matching rows from the right:

\`\`\`sql
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
\`\`\`

### RIGHT JOIN

Returns all rows from the right table and matching rows from the left:

\`\`\`sql
SELECT users.name, orders.total
FROM users
RIGHT JOIN orders ON users.id = orders.user_id;
\`\`\`

## Relationships

### One-to-Many

One user can have many orders:

\`\`\`sql
-- Users table
CREATE TABLE users (
  id INT PRIMARY KEY,
  name VARCHAR(100)
);

-- Orders table
CREATE TABLE orders (
  id INT PRIMARY KEY,
  user_id INT,
  total DECIMAL(10,2),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
\`\`\`

JOINs are essential for working with relational data!

---

## 🎯 Practice Problem: Complex JOIN Query

Now that you understand JOINs, let's write complex queries!

**Problem:** Write SQL queries using JOINs to analyze e-commerce data.

**Requirements:**
- You have \`customers\`, \`orders\`, and \`order_items\` tables
- Write a query to find all customers who have placed orders
- Write a query to find the total amount spent by each customer
- Write a query to find customers who have never placed an order
- Write a query to find the most popular product (by quantity sold)

**Starter Code:**
\`\`\`sql
-- Your code here
-- 1. Query customers with orders
-- 2. Calculate total per customer
-- 3. Find customers without orders
-- 4. Find most popular product
\`\`\`

**Hints:**
1. Use \`INNER JOIN\` for customers with orders
2. Use \`LEFT JOIN\` to find customers without orders
3. Use \`SUM()\` and \`GROUP BY\` for aggregations
4. Use \`ORDER BY\` and \`LIMIT\` for most popular

**Solution:**
\`\`\`sql
-- Customers who have placed orders
SELECT DISTINCT c.name, c.email
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id;

-- Total amount per customer
SELECT c.name, SUM(oi.quantity * oi.price) as total_spent
FROM customers c
JOIN orders o ON c.id = o.customer_id
JOIN order_items oi ON o.id = oi.order_id
GROUP BY c.id, c.name;

-- Customers who never placed an order
SELECT c.name, c.email
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;

-- Most popular product
SELECT p.name, SUM(oi.quantity) as total_sold
FROM products p
JOIN order_items oi ON p.id = oi.product_id
GROUP BY p.id, p.name
ORDER BY total_sold DESC
LIMIT 1;
\`\`\`

Try writing these queries and experiment with different JOIN types!`,
      order: 2,
      duration: 45
    }
  });

  // Questions for sql-2
  await prisma.question.upsert({
    where: { id: 'sql-2-q1' },
    update: {},
    create: {
      id: 'sql-2-q1',
      lessonId: 'sql-2',
      question: 'What does an INNER JOIN return?',
      options: JSON.stringify([
        'All rows from both tables',
        'Only matching rows from both tables',
        'All rows from the left table',
        'All rows from the right table'
      ]),
      correctAnswer: 1,
      explanation: 'INNER JOIN returns only the rows that have matching values in both tables.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'sql-2-q2' },
    update: {},
    create: {
      id: 'sql-2-q2',
      lessonId: 'sql-2',
      question: 'What is a FOREIGN KEY used for?',
      options: JSON.stringify([
        'To create a primary key',
        'To establish a relationship between tables',
        'To index a column',
        'To encrypt data'
      ]),
      correctAnswer: 1,
      explanation: 'A FOREIGN KEY is used to establish a relationship between two tables by referencing the primary key of another table.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'sql-2-q3' },
    update: {},
    create: {
      id: 'sql-2-q3',
      lessonId: 'sql-2',
      question: 'What does a LEFT JOIN return?',
      options: JSON.stringify([
        'Only matching rows',
        'All rows from the left table and matching rows from the right',
        'All rows from both tables',
        'Only rows from the left table'
      ]),
      correctAnswer: 1,
      explanation: 'LEFT JOIN returns all rows from the left table and the matching rows from the right table.',
      order: 3
    }
  });

  // Course 9: Git & Version Control
  const gitCourse = await prisma.course.upsert({
    where: { id: 'git-version-control' },
    update: {},
    create: {
      id: 'git-version-control',
      title: 'Git & Version Control',
      description: 'Master Git and version control. Learn to track changes, collaborate with teams, and manage your codebase effectively.',
      thumbnail: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  // Git Lesson 1: Git Basics
  await prisma.lesson.upsert({
    where: { id: 'git-1' },
    update: {
      content: `# Git Basics

![Git Version Control](https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=400&fit=crop)

Git is a distributed version control system that tracks changes in your code and allows multiple developers to work on the same project.

## What is Git?

Git helps you:
- **Track changes**: See what changed and when
- **Collaborate**: Work with teams without conflicts
- **Revert mistakes**: Go back to previous versions
- **Branch**: Work on features independently

## Basic Git Commands

### Initialize a Repository

\`\`\`bash
git init
\`\`\`

### Check Status

\`\`\`bash
git status
\`\`\`

### Add Files

\`\`\`bash
git add filename.js
git add .  # Add all files
\`\`\`

### Commit Changes

\`\`\`bash
git commit -m "Add new feature"
\`\`\`

### View History

\`\`\`bash
git log
\`\`\`

## Remote Repositories

### Clone a Repository

\`\`\`bash
git clone https://github.com/user/repo.git
\`\`\`

### Push to Remote

\`\`\`bash
git push origin main
\`\`\`

### Pull from Remote

\`\`\`bash
git pull origin main
\`\`\`

Git is essential for modern software development!`,
      order: 1,
      duration: 35
    },
    create: {
      id: 'git-1',
      courseId: 'git-version-control',
      title: 'Git Basics',
      description: 'Learn the fundamentals of Git and basic version control operations.',
      content: `# Git Basics

![Git Version Control](https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=400&fit=crop)

Git is a distributed version control system that tracks changes in your code and allows multiple developers to work on the same project.

## What is Git?

Git helps you:
- **Track changes**: See what changed and when
- **Collaborate**: Work with teams without conflicts
- **Revert mistakes**: Go back to previous versions
- **Branch**: Work on features independently

## Basic Git Commands

### Initialize a Repository

\`\`\`bash
git init
\`\`\`

### Check Status

\`\`\`bash
git status
\`\`\`

### Add Files

\`\`\`bash
git add filename.js
git add .  # Add all files
\`\`\`

### Commit Changes

\`\`\`bash
git commit -m "Add new feature"
\`\`\`

### View History

\`\`\`bash
git log
\`\`\`

## Remote Repositories

### Clone a Repository

\`\`\`bash
git clone https://github.com/user/repo.git
\`\`\`

### Push to Remote

\`\`\`bash
git push origin main
\`\`\`

### Pull from Remote

\`\`\`bash
git pull origin main
\`\`\`

Git is essential for modern software development!

---

## 🎯 Practice Problem: Git Workflow

Now that you understand Git basics, let's practice a complete workflow!

**Problem:** Complete a Git workflow for a new feature.

**Requirements:**
- Initialize a new Git repository
- Create a new file \`feature.js\`
- Add and commit the file
- Create a new branch called \`feature/new-feature\`
- Make changes to \`feature.js\` on the branch
- Commit the changes
- Switch back to main and merge the branch
- Push to a remote repository (simulate with git log)

**Starter Code:**
\`\`\`bash
# Your commands here
# 1. Initialize repository
# 2. Create and commit file
# 3. Create and switch to branch
# 4. Make changes and commit
# 5. Merge branch
\`\`\`

**Hints:**
1. Use \`git init\` to initialize
2. Use \`git checkout -b\` to create and switch branches
3. Use \`git merge\` to combine branches
4. Use \`git log --oneline --graph\` to visualize history

**Solution:**
\`\`\`bash
# Initialize repository
git init

# Create and commit initial file
echo "console.log('Hello');" > feature.js
git add feature.js
git commit -m "Add initial feature file"

# Create and switch to feature branch
git checkout -b feature/new-feature

# Make changes
echo "console.log('New feature');" >> feature.js
git add feature.js
git commit -m "Add new feature functionality"

# Switch back to main and merge
git checkout main
git merge feature/new-feature

# View history
git log --oneline --graph
\`\`\`

Try following this workflow step by step!`,
      order: 1,
      duration: 35
    }
  });

  // Questions for git-1
  await prisma.question.upsert({
    where: { id: 'git-1-q1' },
    update: {},
    create: {
      id: 'git-1-q1',
      lessonId: 'git-1',
      question: 'What is Git?',
      options: JSON.stringify([
        'A programming language',
        'A distributed version control system',
        'A database system',
        'A web framework'
      ]),
      correctAnswer: 1,
      explanation: 'Git is a distributed version control system that tracks changes in code and enables collaboration.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'git-1-q2' },
    update: {},
    create: {
      id: 'git-1-q2',
      lessonId: 'git-1',
      question: 'What command is used to initialize a new Git repository?',
      options: JSON.stringify([
        'git start',
        'git init',
        'git create',
        'git new'
      ]),
      correctAnswer: 1,
      explanation: 'The git init command initializes a new Git repository in the current directory.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'git-1-q3' },
    update: {},
    create: {
      id: 'git-1-q3',
      lessonId: 'git-1',
      question: 'What does git commit do?',
      options: JSON.stringify([
        'Downloads changes from remote',
        'Saves changes to the local repository',
        'Uploads changes to remote',
        'Creates a new branch'
      ]),
      correctAnswer: 1,
      explanation: 'git commit saves your staged changes to the local repository with a descriptive message.',
      order: 3
    }
  });

  // Git Lesson 2: Branching and Merging
  await prisma.lesson.upsert({
    where: { id: 'git-2' },
    update: {
      content: `# Branching and Merging

![Git Branches](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop)

Branches allow you to work on different features or versions of your code simultaneously without affecting the main codebase.

## Creating Branches

### Create and Switch to a New Branch

\`\`\`bash
git checkout -b feature/new-feature
# Or with newer Git:
git switch -c feature/new-feature
\`\`\`

### List Branches

\`\`\`bash
git branch
\`\`\`

### Switch Branches

\`\`\`bash
git checkout main
# Or:
git switch main
\`\`\`

## Merging Branches

### Merge a Branch

\`\`\`bash
git checkout main
git merge feature/new-feature
\`\`\`

### Delete a Branch

\`\`\`bash
git branch -d feature/new-feature
\`\`\`

## Resolving Conflicts

When merging, conflicts may occur:

\`\`\`bash
# Git will mark conflicts in files
# Edit files to resolve conflicts
git add resolved-file.js
git commit -m "Resolve merge conflict"
\`\`\`

Branching enables parallel development and feature isolation!`,
      order: 2,
      duration: 40
    },
    create: {
      id: 'git-2',
      courseId: 'git-version-control',
      title: 'Branching and Merging',
      description: 'Learn to create branches, merge changes, and resolve conflicts in Git.',
      content: `# Branching and Merging

![Git Branches](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop)

Branches allow you to work on different features or versions of your code simultaneously without affecting the main codebase.

## Creating Branches

### Create and Switch to a New Branch

\`\`\`bash
git checkout -b feature/new-feature
# Or with newer Git:
git switch -c feature/new-feature
\`\`\`

### List Branches

\`\`\`bash
git branch
\`\`\`

### Switch Branches

\`\`\`bash
git checkout main
# Or:
git switch main
\`\`\`

## Merging Branches

### Merge a Branch

\`\`\`bash
git checkout main
git merge feature/new-feature
\`\`\`

### Delete a Branch

\`\`\`bash
git branch -d feature/new-feature
\`\`\`

## Resolving Conflicts

When merging, conflicts may occur:

\`\`\`bash
# Git will mark conflicts in files
# Edit files to resolve conflicts
git add resolved-file.js
git commit -m "Resolve merge conflict"
\`\`\`

Branching enables parallel development and feature isolation!

---

## 🎯 Practice Problem: Resolve Merge Conflicts

Now that you understand branching, let's practice resolving conflicts!

**Problem:** Create a merge conflict scenario and resolve it.

**Requirements:**
- Create a file \`config.js\` on the main branch
- Create a feature branch and modify \`config.js\` differently
- Merge the branch to create a conflict
- Resolve the conflict by combining both changes
- Complete the merge

**Starter Code:**
\`\`\`bash
# Your commands here
# 1. Create file on main
# 2. Create branch and modify file
# 3. Modify file differently on main
# 4. Attempt merge (creates conflict)
# 5. Resolve conflict
# 6. Complete merge
\`\`\`

**Hints:**
1. Use \`git checkout -b\` to create branches
2. Conflicts are marked with \`<<<<<<<\`, \`=======\`, \`>>>>>>>\`
3. Edit the file to resolve conflicts
4. Use \`git add\` and \`git commit\` to complete merge

**Solution:**
\`\`\`bash
# On main branch
echo "const port = 3000;" > config.js
git add config.js
git commit -m "Add config file"

# Create feature branch
git checkout -b feature/config-update
echo "const host = 'localhost';" >> config.js
git add config.js
git commit -m "Add host to config"

# Switch to main and modify
git checkout main
echo "const env = 'development';" >> config.js
git add config.js
git commit -m "Add env to config"

# Merge (creates conflict)
git merge feature/config-update

# Resolve conflict in config.js:
# Remove conflict markers and keep both changes:
# const port = 3000;
# const host = 'localhost';
# const env = 'development';

git add config.js
git commit -m "Resolve merge conflict"
\`\`\`

Try creating and resolving a merge conflict!`,
      order: 2,
      duration: 40
    }
  });

  // Questions for git-2
  await prisma.question.upsert({
    where: { id: 'git-2-q1' },
    update: {},
    create: {
      id: 'git-2-q1',
      lessonId: 'git-2',
      question: 'What is the purpose of Git branches?',
      options: JSON.stringify([
        'To store backup copies',
        'To work on different features simultaneously',
        'To delete files',
        'To change the repository name'
      ]),
      correctAnswer: 1,
      explanation: 'Git branches allow you to work on different features or versions of your code simultaneously without affecting the main codebase.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'git-2-q2' },
    update: {},
    create: {
      id: 'git-2-q2',
      lessonId: 'git-2',
      question: 'What command creates and switches to a new branch?',
      options: JSON.stringify([
        'git branch new-branch',
        'git checkout -b new-branch',
        'git create new-branch',
        'git new branch new-branch'
      ]),
      correctAnswer: 1,
      explanation: 'git checkout -b new-branch creates a new branch and switches to it in one command.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'git-2-q3' },
    update: {},
    create: {
      id: 'git-2-q3',
      lessonId: 'git-2',
      question: 'What happens when you merge a branch?',
      options: JSON.stringify([
        'The branch is deleted',
        'Changes from the branch are combined into the current branch',
        'The branch is renamed',
        'All files are deleted'
      ]),
      correctAnswer: 1,
      explanation: 'Merging a branch combines the changes from that branch into the current branch you are on.',
      order: 3
    }
  });

  // Course 10: Docker & DevOps
  const dockerCourse = await prisma.course.upsert({
    where: { id: 'docker-devops' },
    update: {},
    create: {
      id: 'docker-devops',
      title: 'Docker & DevOps',
      description: 'Learn Docker containerization and DevOps practices. Deploy applications consistently across environments.',
      thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=250&fit=crop',
      instructorId: instructor.id
    }
  });

  // Docker Lesson 1: Introduction to Docker
  await prisma.lesson.upsert({
    where: { id: 'docker-1' },
    update: {
      content: `# Introduction to Docker

![Docker Containers](https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=400&fit=crop)

Docker is a platform for developing, shipping, and running applications using containerization technology.

## What is Docker?

Docker packages applications and their dependencies into containers, which are:
- **Lightweight**: Share the OS kernel
- **Portable**: Run anywhere Docker is installed
- **Isolated**: Don't interfere with each other
- **Consistent**: Same environment everywhere

## Key Concepts

### Images

Images are read-only templates for creating containers:

\`\`\`bash
docker pull node:18
\`\`\`

### Containers

Containers are running instances of images:

\`\`\`bash
docker run node:18 node --version
\`\`\`

## Dockerfile

A Dockerfile defines how to build an image:

\`\`\`dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\`

## Building and Running

\`\`\`bash
# Build an image
docker build -t my-app .

# Run a container
docker run -p 3000:3000 my-app
\`\`\`

Docker simplifies deployment and ensures consistency!`,
      order: 1,
      duration: 40
    },
    create: {
      id: 'docker-1',
      courseId: 'docker-devops',
      title: 'Introduction to Docker',
      description: 'Learn the fundamentals of Docker and containerization.',
      content: `# Introduction to Docker

![Docker Containers](https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=400&fit=crop)

Docker is a platform for developing, shipping, and running applications using containerization technology.

## What is Docker?

Docker packages applications and their dependencies into containers, which are:
- **Lightweight**: Share the OS kernel
- **Portable**: Run anywhere Docker is installed
- **Isolated**: Don't interfere with each other
- **Consistent**: Same environment everywhere

## Key Concepts

### Images

Images are read-only templates for creating containers:

\`\`\`bash
docker pull node:18
\`\`\`

### Containers

Containers are running instances of images:

\`\`\`bash
docker run node:18 node --version
\`\`\`

## Dockerfile

A Dockerfile defines how to build an image:

\`\`\`dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
\`\`\`

## Building and Running

\`\`\`bash
# Build an image
docker build -t my-app .

# Run a container
docker run -p 3000:3000 my-app
\`\`\`

Docker simplifies deployment and ensures consistency!

---

## 🎯 Practice Problem: Containerize a Node.js App

Now that you understand Docker, let's containerize an application!

**Problem:** Create a Dockerfile for a Node.js Express application.

**Requirements:**
- Create a Dockerfile that uses Node.js 18
- Set working directory to /app
- Copy package files and install dependencies
- Copy application code
- Expose port 3000
- Set the command to start the server
- Build and run the container

**Starter Code:**
\`\`\`dockerfile
# Your Dockerfile here
# 1. Choose base image
# 2. Set working directory
# 3. Copy and install dependencies
# 4. Copy application
# 5. Expose port
# 6. Set command
\`\`\`

**Hints:**
1. Use \`FROM node:18\` for base image
2. Use \`WORKDIR\` to set directory
3. Copy \`package*.json\` before code for better caching
4. Use \`RUN npm install\` for dependencies
5. Use \`EXPOSE\` for port
6. Use \`CMD\` for startup command

**Solution:**
\`\`\`dockerfile
FROM node:18

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "server.js"]
\`\`\`

**Build and run:**
\`\`\`bash
docker build -t my-node-app .
docker run -p 3000:3000 my-node-app
\`\`\`

Try building and running your containerized application!`,
      order: 1,
      duration: 40
    }
  });

  // Questions for docker-1
  await prisma.question.upsert({
    where: { id: 'docker-1-q1' },
    update: {},
    create: {
      id: 'docker-1-q1',
      lessonId: 'docker-1',
      question: 'What is Docker?',
      options: JSON.stringify([
        'A programming language',
        'A platform for containerization',
        'A database system',
        'A web server'
      ]),
      correctAnswer: 1,
      explanation: 'Docker is a platform for developing, shipping, and running applications using containerization technology.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'docker-1-q2' },
    update: {},
    create: {
      id: 'docker-1-q2',
      lessonId: 'docker-1',
      question: 'What is the difference between a Docker image and a container?',
      options: JSON.stringify([
        'There is no difference',
        'An image is a template, a container is a running instance',
        'A container is a template, an image is a running instance',
        'Images are for development, containers are for production'
      ]),
      correctAnswer: 1,
      explanation: 'A Docker image is a read-only template used to create containers, while a container is a running instance of an image.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'docker-1-q3' },
    update: {},
    create: {
      id: 'docker-1-q3',
      lessonId: 'docker-1',
      question: 'What is a Dockerfile?',
      options: JSON.stringify([
        'A configuration file for Docker Compose',
        'A script that defines how to build a Docker image',
        'A database schema',
        'A web application'
      ]),
      correctAnswer: 1,
      explanation: 'A Dockerfile is a text file that contains instructions for building a Docker image.',
      order: 3
    }
  });

  // Docker Lesson 2: Docker Compose
  await prisma.lesson.upsert({
    where: { id: 'docker-2' },
    update: {
      content: `# Docker Compose

![Docker Compose](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

Docker Compose allows you to define and run multi-container Docker applications with a single configuration file.

## docker-compose.yml

Define your services in a YAML file:

\`\`\`yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db

  db:
    image: postgres:14
    environment:
      - POSTGRES_DB=myapp
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
\`\`\`

## Running with Compose

\`\`\`bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down
\`\`\`

Docker Compose simplifies multi-container applications!`,
      order: 2,
      duration: 35
    },
    create: {
      id: 'docker-2',
      courseId: 'docker-devops',
      title: 'Docker Compose',
      description: 'Learn to use Docker Compose to manage multi-container applications.',
      content: `# Docker Compose

![Docker Compose](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

Docker Compose allows you to define and run multi-container Docker applications with a single configuration file.

## docker-compose.yml

Define your services in a YAML file:

\`\`\`yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db

  db:
    image: postgres:14
    environment:
      - POSTGRES_DB=myapp
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
\`\`\`

## Running with Compose

\`\`\`bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down
\`\`\`

Docker Compose simplifies multi-container applications!

---

## 🎯 Practice Problem: Multi-Container Application

Now that you understand Docker Compose, let's orchestrate multiple services!

**Problem:** Create a docker-compose.yml for a web app with a database.

**Requirements:**
- Create a web service that builds from a Dockerfile
- Create a database service using PostgreSQL
- Set up environment variables
- Configure volumes for database persistence
- Set up networking between services
- Use depends_on to ensure database starts first

**Starter Code:**
\`\`\`yaml
# Your docker-compose.yml here
# 1. Define version
# 2. Create web service
# 3. Create database service
# 4. Configure volumes
# 5. Set up networking
\`\`\`

**Hints:**
1. Use version \`'3.8'\` or higher
2. Use \`build: .\` for web service
3. Use \`image: postgres:14\` for database
4. Use \`environment:\` for variables
5. Use \`volumes:\` for persistence
6. Use \`depends_on:\` for service order

**Solution:**
\`\`\`yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:password@db:5432/myapp
    depends_on:
      - db
    volumes:
      - ./src:/app/src

  db:
    image: postgres:14
    environment:
      - POSTGRES_DB=myapp
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - db-data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  db-data:
\`\`\`

**Run:**
\`\`\`bash
docker-compose up -d
docker-compose logs -f
docker-compose down
\`\`\`

Try orchestrating your multi-container application!`,
      order: 2,
      duration: 35
    }
  });

  // Questions for docker-2
  await prisma.question.upsert({
    where: { id: 'docker-2-q1' },
    update: {},
    create: {
      id: 'docker-2-q1',
      lessonId: 'docker-2',
      question: 'What is Docker Compose used for?',
      options: JSON.stringify([
        'To build single containers',
        'To define and run multi-container applications',
        'To delete containers',
        'To update Docker images'
      ]),
      correctAnswer: 1,
      explanation: 'Docker Compose is used to define and run multi-container Docker applications using a single configuration file.',
      order: 1
    }
  });

  await prisma.question.upsert({
    where: { id: 'docker-2-q2' },
    update: {},
    create: {
      id: 'docker-2-q2',
      lessonId: 'docker-2',
      question: 'What file format does Docker Compose use?',
      options: JSON.stringify([
        'JSON',
        'YAML',
        'XML',
        'TOML'
      ]),
      correctAnswer: 1,
      explanation: 'Docker Compose uses YAML (YAML Ain\'t Markup Language) format for its configuration files.',
      order: 2
    }
  });

  await prisma.question.upsert({
    where: { id: 'docker-2-q3' },
    update: {},
    create: {
      id: 'docker-2-q3',
      lessonId: 'docker-2',
      question: 'What command starts all services defined in docker-compose.yml?',
      options: JSON.stringify([
        'docker start',
        'docker-compose up',
        'docker run',
        'docker build'
      ]),
      correctAnswer: 1,
      explanation: 'docker-compose up starts all services defined in the docker-compose.yml file.',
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

