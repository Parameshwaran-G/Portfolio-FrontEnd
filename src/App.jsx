import Header from './Header'
import Technologies from './Technologies'
import Projects from './Projects'
import './App.css'

function App() {
  return (
    <>
      <Header/>
      <div className='body'>
        <Technologies/>
        <Projects />
      </div>
    </>
  )
}

export default App