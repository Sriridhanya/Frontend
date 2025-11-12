import logo from './logo.svg';
import './App.css';
import LoginButton, { HideMessage } from './Components/LoginButton';

function App() {
  return (
    <div className="App">
      <h1>Conditional Rendering</h1>
      <LoginButton/>
      <HideMessage/>
    </div>
  );
}

export default App;
