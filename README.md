# React Todo App

A performance-optimized React Todo application demonstrating best practices for preventing unnecessary re-renders using `React.memo` and `useCallback`.

## 🚀 Features

- ✅ **List Management**: Display a list of todo items
- ✅ **Add Todos**: Add new tasks to the list
- ✅ **Toggle Completion**: Mark todos as complete/incomplete
- ✅ **Performance Optimized**: Prevents unnecessary re-renders using React optimization techniques
- ✅ **Component Architecture**: Clean separation with child components

## 🏗️ Project Structure

```
react-todo-app/
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── index.jsx         # Application entry point
    ├── App.jsx           # Main app component with state management
    ├── styles.css        # Global styles
    └── components/
        └── Todo.jsx      # Individual todo item component (memoized)
```

## 🎯 Performance Optimization Implementation

### 1. React.memo for Child Components

The `Todo` component is wrapped with `React.memo` to prevent unnecessary re-renders:

```jsx
const Todo = React.memo(function Todo({ id, task, status, onToggle }) {
    console.log(`Rendering: ${task}`);
    return (
        <div className={`todo ${status ? "done" : ""}`}>
            <button onClick={() => onToggle(id)}>
                {status ? "Undo" : "Complete"}
            </button>
            <span>{task}</span>
            <input type="checkbox" checked={status} readOnly />
        </div>
    );
});
```

**Benefits:**
- Only re-renders when props actually change
- Prevents cascading re-renders when parent state updates
- Includes console.log to demonstrate when renders occur

### 2. useCallback for Event Handlers

The `toggleTodo` function is wrapped with `useCallback` to maintain referential equality:

```jsx
const toggleTodo = React.useCallback((id) => {
    setTodos((prev) =>
        prev.map((todo) =>
            todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
        )
    );
}, []); // Empty dependency array - function never changes
```

**Benefits:**
- Prevents `Todo` components from re-rendering due to function reference changes
- Maintains stable reference across parent re-renders
- Essential for `React.memo` effectiveness

### 3. How It Works Together

1. **Parent Re-render**: When `App` component re-renders (e.g., when adding a new todo)
2. **Stable References**: `useCallback` ensures `onToggle` function reference stays the same
3. **Memoized Children**: `React.memo` compares props and skips re-rendering unchanged todos
4. **Performance Gain**: Only the new todo renders, existing todos remain untouched

## 🛠️ Technical Stack

- **React 18.2.0**: Modern React with concurrent features
- **Vite 4.4.5**: Fast build tool and dev server
- **ES Modules**: Modern JavaScript module system
- **JSX**: React's syntax extension

## 📦 Installation & Setup

1. **Clone or download the project**
   ```bash
   cd react-todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173/
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally

## 🧪 Testing Performance Optimization

To see the optimization in action:

1. **Open Browser DevTools** and go to the Console tab
2. **Add a few todos** using the "Add Todo" button
3. **Toggle individual todos** - notice only the affected todo logs "Rendering"
4. **Add more todos** - existing todos won't re-render (no console logs)

### Without Optimization (what happens without React.memo + useCallback):
```
// When adding a new todo, ALL todos would re-render:
Rendering: Task 1
Rendering: Task 2  
Rendering: Task 3
Rendering: Task 4  // <- New todo
```

### With Optimization (current implementation):
```
// When adding a new todo, only the new one renders:
Rendering: Task 4  // <- Only new todo
```

## 📚 Key React Concepts Demonstrated

### 1. React.memo
- **Purpose**: Shallow comparison of props to prevent re-renders
- **When to use**: Child components that receive stable props
- **Performance**: Reduces unnecessary DOM operations

### 2. useCallback
- **Purpose**: Memoizes function references between renders
- **When to use**: Functions passed as props to memoized components
- **Dependency Array**: Empty `[]` means function never changes

### 3. State Management Patterns
- **Functional Updates**: Using `setTodos(prev => ...)` for state updates
- **Immutable Updates**: Spreading objects `{...todo, isCompleted: !todo.isCompleted}`
- **Key Props**: Proper `key` prop for list rendering

## 🎨 Component Architecture

```
App (State Container)
├── State: todos array
├── Handlers: toggleTodo (useCallback), addTodo
└── Renders: Todo components (React.memo)
    ├── Props: id, task, status, onToggle
    ├── Optimization: React.memo prevents unnecessary renders
    └── Events: Calls onToggle with todo id
```

## 🔄 Data Flow

1. **User Action**: Clicks "Add Todo" or "Complete" button
2. **Event Handler**: Calls `addTodo()` or `toggleTodo(id)`
3. **State Update**: Updates todos array immutably
4. **Re-render**: App re-renders with new state
5. **Optimization**: React.memo prevents unchanged Todo re-renders
6. **DOM Update**: Only affected todos update in DOM

## 🎓 Learning Outcomes

This project demonstrates:
- **Performance optimization** techniques in React
- **Component composition** and prop drilling patterns
- **Memoization strategies** for preventing unnecessary renders
- **Modern React patterns** with hooks and functional components
- **Build tooling** with Vite for fast development

## 🚀 Future Enhancements

Potential improvements to explore:
- Add todo editing functionality
- Implement todo deletion
- Add categories/tags
- Persist data to localStorage
- Add animations for state changes
- Implement drag-and-drop reordering

## 📄 License

ISC License - Feel free to use this project for learning and development!