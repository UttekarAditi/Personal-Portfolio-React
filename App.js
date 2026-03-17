import './style.css';

import Header from './components/Header';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Header />
      <Navbar />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;


// React renders components in the order you write them.
// Component order = Display order
// React renders top to bottom


// "Why did you use .js instead of .jsx?"
// "React supports JSX inside .js files. The extension does not affect functionality; 
// it's just a naming convention for clarity."


// HTML	                                     React
// class                        ->         className
// onclick                      ->          onClick
// for                          ->          htmlFor
// document.getElementById      ->  	      useState
// onclick	                    ->          onClick
// All in one file              ->     	Component-based
// Manual modal control	        ->    Conditional rendering


// "I converted my static portfolio into a React application by breaking it into reusable components like Navbar,
//  Projects, and Modal. I used useState to manage modal visibility instead of manipulating the DOM directly."

