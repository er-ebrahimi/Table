This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Requirements

This project is the solution to the following technical challenge:

**Requirements:**

- Built using React and TypeScript
- Use of any libraries is permitted with no restrictions
- The program must be fully functional and executable
- All terms and messages should be in Persian (UI language is Persian)
- Forms must display proper error messages to users when errors occur
- The program should have a good appearance as much as possible

**Functionality:**

1. **Array Dimensions Input**: At the beginning of the program, the dimensions of a two-dimensional array should be taken. For example, m and n dimensions of the array must be odd and greater than 2.

2. **Table Input Form**: In the next form, we want a table with the given dimensions to be drawn and the array values to be taken from the user. The values must be numeric and have validation on them.

3. **Alternating Sort & Display**: Then the rows should be sorted alternately ascending and descending, and the output should be displayed.

**Example:**

```
Input (m=5, n=3):
1   4   2   7   3
40  30  10  70  80
900 400 500 200 700

Result:
1   2   3   4   7    (ascending)
80  70  40  30  10   (descending)
200 400 500 700 900  (ascending)
```

## Architecture & Design Principles

This project follows **SOLID principles** for clean code and well-structured folder management:

- **S**ingle Responsibility Principle - Each class/component has one reason to change
- **O**pen/Closed Principle - Open for extension, closed for modification
- **L**iskov Substitution Principle - Derived classes must be substitutable for base classes
- **I**nterface Segregation Principle - No client should depend on methods it doesn't use
- **D**ependency Inversion Principle - Depend on abstractions, not concretions

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Build for Production

To create a production build:

```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
```

The build artifacts will be stored in the `.next/` directory. You can start the production server with:

```bash
npm start
# or
yarn start
# or
pnpm start
# or
bun start
```

## Live Demo

🚀 **Live Application**: [https://table-sigma-cyan.vercel.app/](https://table-sigma-cyan.vercel.app/)

The application is deployed and ready to use. You can interact with the table sorting functionality directly in your browser.

## Features

- **Dynamic Table Creation**: Create tables with custom dimensions (n × m)
- **Smart Sorting**: Alternating ascending and descending row sorting
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Validation**: Input validation with user-friendly error messages
- **Clean UI**: Modern, intuitive interface with dark/light theme support
