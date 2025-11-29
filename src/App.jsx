import './App.css';
import CustomProvider from './itemContext';
import Items from "./Components/Items";
import Navbar from './Components/Navbar';
import { itemContext } from './itemContext';


function App() {
  
  return (
   <CustomProvider>
        <div className='App'>
          <h2>Shopping Cart</h2>
            <Navbar />
            <Items />
        </div>
        </CustomProvider>
       
  );
}
export default App;