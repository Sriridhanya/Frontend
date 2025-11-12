import logo from './logo.svg';
import {Provider} from 'react-redux'
import './App.css';
import CounterApp from './components/CounterApp';
import { store } from './Store/ReduxStore';
// import { Store } from './oldRedux/Store';

function App() {
  return (
    <div className="App">
      {/* <Provider store={Store} > */}
      <Provider store={store}>
        <CounterApp/>
      </Provider>
    </div>
  );
}

export default App;
