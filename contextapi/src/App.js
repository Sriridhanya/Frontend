import logo from './logo.svg';
import './App.css';
import Principal from './Components/Principal';
import {MessageProvider} from './Context/MessageContext';
import Student from './Components/Student';

function App() {
  let message="Today you have exam , Please be ready!"
  return (
   <MessageProvider>
    <Principal/>
    <Student/>
   </MessageProvider>
  );
}

export default App;
