import Header from "./header";
import { Routes, Route } from "react-router";
import { TripList } from "./trip/TripList";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<h2>메인화면</h2>} />
        <Route path="trips" element={<TripList />} />
      </Routes>
    </>
  );
}
export default App;
