import logo from './logo.svg';
import './App.css';
// import Greeting from './components/Greeting';
import Counter from './components/Counter';
// import MyClass from './components/BasicClass';
// import BasicClass from './components/BasicClass';
// import { HelperComponent } from './components/BasicClass';
// import BasicFunction from './components/BasicFunction';

function App() {
  // let obj={
  //   age:"18",
  //   location:"cbe"
  // }
  // let arr = [10,20,30];
  // let a=10;
  return (
    <div className="App">
      {/* <MyClass name="Ridhu"/>
    
      <HelperComponent location = "cbe" occupation ="student"/>
      <BasicFunction/> */}
      {/* <Greeting name ="ridhu" user ={obj} newArr={arr} variable ={a}/>
      <Greeting name ="balu" user ={obj} newArr={arr}/> */}
      <Counter/>
     
    </div>
  );
}

export default App;
