# QBench

## Instructions

- To install the project run `pnpm install`
- To run the tests run `pnpm run test`
- To start storybook run `pnpm run storybook`

Note that the project uses pnpm since it's faster and leaner in the dependency management.

## Considerations

### Design system

Tailwind's variables, found in `src/index.css`, are being used to define the design system styles. Here we have colors and border radius and we can include here any type of reusable styling like font size, padding, margin, shadows, among other design tokens.
For now this is enough, since Shadcn-ui uses css variables to get styles natively. We can also hook Tailwind's config to styles stored in JS if the necessity arises.

Note that the dashboard is completely responsive.

### Components

- Components installed by Shadcn-ui can be found in `src/components/ui`. Keep in mind that these components start with a lowercase letter.
- Components built by us, as indicated by the Shadcn-ui docs, and modified in any way are stored in the same folder but they start with an uppercase letter.
- Reusable Chart components can be found in `src/components/charts`. They use the 'recharts' library and can be passed dynamic data and attributed.
- Bigger or more complex components can be found in `src/components/custom`.
- Custom components use default exports so they can be imported and renamed at will.

- I used functions to render really dynamic JSX like when mapping over an array to clean the returned JSX, making it easier to read.

With this folder structure I wanted to separate Shadcn components from chart components and custom components.

### Import order

I ordered the imports like so:

1. Imports from React
1. Imports from third-party libraries
1. Local component imports
1. Local style imports

### Tests

Vitest is used for running tests, which are built with React Testing Library. Tests should be right next to the component being tested. For instance, the DatePicker components can be found in `src/components/ui/DatePicker.tsx` so the test is in `src/components/ui/DatePicker.test.tsx`.

### Storybook

Storybook is used to showcase th components so testing and component development is easier. Storybook can also be used as the documentation for the developers using the components in their projects.

### Accessibility

Shadcn-ui gives us accessible components out of the box so keyboard navigation was tested and verified without any modification to the core components. Also a good color contrast is ensured for users with visual impairments.

### Vite

I chose Vite to build the project because:

- It's super fast when running the dev server and preparing the production build.
- It works perfectly with TailwindCSS and Shadcn. Vite is even mentioned in the docs page for both Tailwind and Shadcn.
- Its configuration is simple.
- It produces smaller builds and faster compared with CRA.
- It works better with monorepos.

### Data

Data is mocked in `src/data/index.ts` and it's exported as:

- An array with the data for the charts.
- An array with the data for the table.

The library used to work with the charts is [Recharts](https://recharts.org/en-US), which offers easy-to-use and simple components.

The data and the chart components were created to support dynamic usage and code reusability as showcased in `src/App.tsx`. There you can see I'm mapping over the charts data and using only a block of code to render Line, Bar, and Pie charts dynamically. These components have similar props to support this.

### TypeScript

TypeScript is used in the entire project to add type safety and Intellisense. This improves the quality of the app and the Developer Experience.

### Absolute imports

I used absolute imports to streamline the imports, making them shorter (when importing from up the file tree) and standard.

## What would I do with more time

This is the initial step of creating a complete app. Although it's built for growth and scalability, this is what I'd do with more time to an app that's going to production.

1. Get the visual regression tests to work or try with other tools like Chromatic which, even being paid, offers ci/cd integration, snapshot storage and is more flexible than running these tests locally.
1. Base all the style variables and tokens on a predefined visual guideline created by designers, product, or dev team.
1. Adjust the dark theme to give users more customizability.
1. Use more Storybook features to make it even more helpful, like dynamic theme changing, a more comprehensive documentation, StorySource, and mock service workers.
1. Get Figma mockups to improve the presentation of the dashboard and all subsequent pages.
1. Write more unit tests to cover important functionality of the components.
1. Write End-to-end tests for the most critical workflows in the app.
1. Make this a monorepo so we can scale the repo to include more modules, APIs, apps, packages, etc.
1. Implement a ci/cd pipeline with checks like unit tests, visual regression tests, and e2e tests.
1. Get the data from an API and use React Query to fetch and cache it.
1. Apply more accessibility checks in unit tests (with tools such as react-axe), and Storybook. Also, implement mechanisms to test with Screen readers, and possibly get persons with disabilities to test our app and give feedback.
1. Install and use Prettier for the code formatting.
1. As the app grows, more folders can be added like:

- `src/components/pages` for page components.
- `src/components/charts/bar`, `src/components/charts/pie` if there are more than 1 kind of charts in one category.
- `src/components/ui/forms`, `src/components/ui/layout` if we get to use lots of components. This way we can categorize them.
- `src/components/custom/dashboard`, `src/components/custom/modals` to categorize related components when the list grows long.

### Usage of AI

I used ChatGPT in places like

- Configuration of Vitest with the visual regression testing tool.
- Assertions and some RTL commands for getting elements in tests.
- What would be better for Shadcn in terms of variables and the integration with TailwindCSS.
- The definition of the mock data for the table. This saved me several minutes of typing and thinking, making the mock table better by using values that are close to the real data.
- Types of data used in labs.
- Some TS types.
- The code to format dates.
