import logo from './logo.svg';
import './App.css';
import ShowPosts from './components/ShowPosts';
import SendPosts from './components/SendPosts';

function App() {
  return (
    <div className="App">
      <ShowPosts/>
      <SendPosts/>
    </div>
  );
}

export default App;
