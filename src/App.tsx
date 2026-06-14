import React from 'react';
// import './App.css';
import useFetch from './hooks/useFetch';
import { UserProfile } from './types/UserProfile';

function App() {


  const {data, error, isLoading} = useFetch<UserProfile[]>({url: 'https://dummyuser.vercel.app/users'})

  return (
    <div className="App">
      <header className="App-header">
       {isLoading ? (
        <div> Loading..... </div>
       ): (
        <div> Not loading.... </div>
       )}
      </header>
    </div>
  );
}

export default App;
