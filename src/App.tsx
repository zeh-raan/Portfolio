// npm run dev
import './App.css'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

function App() {
  return (
    // Page
    <div className='min-h-screen font-tasa bg-white dark:bg-neutral-900 dark:text-white'>
      {/* HEADER */}
      <Header />
      {/* BODY */}
      <Main />      
      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App