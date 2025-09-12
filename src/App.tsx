// npm run dev
import './App.css'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

function App() {
  return (
    // Page
    <div className='min-h-screen font-tasa bg-gray-50 dark:bg-black text-gray-800 dark:text-gray-200'>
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