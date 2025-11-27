import Header from "./components/header"
import Main from "./components/main"

function App() {

  return (
    <>
      <div className="container">
        <header className="header-text">
            <Header/>
        </header>
        <main className="main-text">
           <Main/>
        </main>
      </div>
    </>
  )
}

export default App
