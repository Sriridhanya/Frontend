import logo from './logo.svg';
import './App.css';
import ClickCounter from './Components/ClickCounter';
import HoverCounter from './Components/HoverCounter';
// import HoverCounter from './Components/HoverCounter';
// import ClickCounter from './Components/ClickCounter';
// import withCounter from './HOC/withCounter';

function App() {
  return (
    <div className="App">
      <ClickCounter/>
      <HoverCounter/>
  
    </div>
  );
}

export default App;
