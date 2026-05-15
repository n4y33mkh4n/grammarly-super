# Task Manager Application - Custom Instructions

## Project Overview
This is a React TypeScript task manager web application built with Vite. The application allows users to:
- Add new tasks
- Delete existing tasks
- Mark tasks as completed/uncompleted
- View task list with completion status
- Filter tasks by status (All, Active, Completed)
- Persist tasks to localStorage

## Project Structure
- `/src` - React components and application logic
  - `App.tsx` - Main application component with state management
  - `components/` - Reusable UI components (TaskForm, TaskList, TaskItem)
  - `types/` - TypeScript type definitions (Task interface)
  - `styles/` - CSS files for component styling
- `/public` - Static assets
- `/.github/copilot-instructions.md` - Custom Copilot instructions
- `/.vscode/agents.json` - Custom Copilot agents definitions
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration

## Development Guidelines
- Use functional components with React hooks (useState, useEffect)
- Follow TypeScript best practices for type safety
- Keep components focused and single-responsibility
- Use CSS Modules or plain CSS for styling
- Maintain clear separation between UI and business logic
- Always validate user input before processing
- Confirm destructive actions (like delete) before executing

## Features

### Core Features
1. **Add Tasks** - Users can add tasks with title and optional description
2. **Delete Tasks** - Users can delete tasks with confirmation dialog
3. **Mark as Completed** - Toggle completion status with checkbox
4. **Filter Tasks** - Filter by All, Active, or Completed status
5. **Persistence** - Tasks are saved to localStorage and restored on load
6. **Statistics** - Display total, completed, and active task counts

### UI/UX Features
- Responsive design that works on mobile and desktop
- Visual feedback for completed tasks (strikethrough text)
- Hover effects on interactive elements
- Clear task creation and modification dates
- Accessible form inputs and buttons

## Running the Application
- Development: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Type checking: `npm run type-check` (if configured)

## Custom Copilot Agents
The workspace includes custom Copilot agents for:

1. **React Component Generator** - Generates React functional components with TypeScript
2. **Task Manager Features** - Assists with task manager specific implementations
3. **Bug Fixer** - Identifies and fixes bugs in the application
4. **TypeScript Expert** - Ensures proper TypeScript usage and type safety
5. **UI/UX Designer** - Helps with design and user experience improvements

## Naming Conventions
- **Components**: PascalCase (e.g., `TaskList.tsx`)
- **Functions**: camelCase (e.g., `handleAddTask`, `toggleComplete`)
- **Types**: PascalCase (e.g., `Task`, `TaskManagerState`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_TASK_LENGTH`)
- **CSS Classes**: kebab-case (e.g., `.task-item`, `.btn-primary`)

## Code Style
- Use strict mode in TypeScript (no `any` types unless absolutely necessary)
- Avoid `any` types when possible, use proper typing
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused (single responsibility)
- Use arrow functions for callbacks and event handlers
- Proper error handling and user feedback

## Testing Recommendations
- Test adding, deleting, and marking tasks as complete
- Verify localStorage persistence across page reloads
- Test filtering functionality with various task states
- Test responsive design on mobile viewport
- Verify form validation and error messages
- Test edge cases (empty list, duplicate tasks, special characters)

## Common Development Tasks

### Adding a New Feature
1. Define types in `src/types/task.ts`
2. Implement feature logic in components
3. Update relevant components (TaskForm, TaskList, TaskItem)
4. Add corresponding CSS for new UI elements
5. Update custom instructions if the feature changes project requirements

### Fixing a Bug
1. Check browser console for errors
2. Verify component state is correct
3. Check localStorage for persistence issues
4. Validate type definitions match actual data
5. Test with edge cases

### Styling Updates
- Maintain consistent color scheme (defined in CSS custom properties)
- Keep responsive breakpoints at 768px for mobile/tablet
- Use CSS custom properties for colors and spacing
- Ensure WCAG accessibility standards
