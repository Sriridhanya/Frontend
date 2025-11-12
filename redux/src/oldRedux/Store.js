import {createStore} from 'redux';
import CounterReducer from './Reducer';

export let Store =createStore(CounterReducer);