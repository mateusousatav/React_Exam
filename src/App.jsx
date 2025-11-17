import Card from './components/card.jsx'
import './App.css'

function App() {

  

  return (
  <div>
    <h1>Mateus Sousa</h1>
    <div className = "container">
      <Card image = "../src/assets/shoe.png" 
            name = "Jordan 3s" 
            code = "NJRD3"
            color = "WHITE/BLACK/RED"
            desc = "Crossing hardwood comfort with off-court flair. '80s-inspired construction, bold details and nothin'-but-net style"
            price = "$219.99"/> 
      
      <Card image = "../src/assets/shoe2.png" 
            name = "Runners" 
            code = "RNR6"
            color = "WHITE/BLACK"
            desc = "Crossing hardwood comfort with off-court flair. '80s-inspired construction, bold details and nothin'-but-net style"
            price = "$69.99"/> 

      <Card image = "../src/assets/shoe3.png" 
            name = "Air" 
            code = "AIR12"
            color = "WHITE/BLACK/BLUE"
            desc = "Crossing hardwood comfort with off-court flair. '80s-inspired construction, bold details and nothin'-but-net style"
            price = "$89.99"/> 

      <Card image = "../src/assets/shoe4.png" 
            name = "Air Max" 
            code = "AMAX3"
            color = "BLACK/BLUE"
            desc = "Crossing hardwood comfort with off-court flair. '80s-inspired construction, bold details and nothin'-but-net style"
            price = "$119.99"/> 

      <Card image = "../src/assets/shoe5.png" 
            name = "Air Force 1s Mid" 
            code = "AFRC1M"
            color = "WHITE/GREY"
            desc = "Crossing hardwood comfort with off-court flair. '80s-inspired construction, bold details and nothin'-but-net style"
            price = "$110.00"/> 
          
      <Card image = "../src/assets/shoe6.png" 
            name = "Yes We Can - Obama 1s" 
            code = "OBAMA1S"
            color = "WHITE/BLUE/RED"
            desc = "Crossing hardwood comfort with off-court flair. '80s-inspired construction, bold details and nothin'-but-net style"
            price = "$2009 (limited edition)"/> 
      </div>
  </div>
  )
}

export default App
