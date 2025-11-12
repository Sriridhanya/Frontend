import logo from './logo.svg';
import './App.css';
import BasicEnvironment from './components/BasicEnvironment';

function App() {
  let url=process.env.REACT_APP_APIURL;
  let mode=process.env.REACT_APP_MODE;
  return (
    <div className="App">
      <h2>{url}</h2>
      <h2>{mode}</h2>
      <BasicEnvironment/>
    </div>
  );
}

export default App;
