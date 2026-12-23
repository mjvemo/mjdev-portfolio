import { HomeScreen } from "./Components/HomeScreen";
import { Header } from "./Components/Header";

function App() {
  return (
    <>
      <div className="bg-bg min-h-screen flex flex-col p-4 md:p-8 gap-4">
        <Header />
        <main className="flex-1 flex flex-col ">
          <HomeScreen />
        </main>
      </div>
    </>
  );
}

export default App;
