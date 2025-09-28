import React from 'react';
import PostsList from './components/PostsList';
import Counter from './components/Counter';
import TodoApp from './components/TodoApp';
import UserCard from './components/UserCard';

function App() {
  return (
    <div>
      <h1>React Answers:-</h1>

      <PostsList />
      <hr />

      <Counter />
      <hr />

      <TodoApp />
      <hr />

      <h2>👤 User Cards</h2>
      <UserCard name="Deepak" age={23} city="Mumbai" />
      <UserCard name="Manav" age={25} city="Pune" />
    </div>
  );
}

export default App;
