import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { SignUp } from "./features/member/SignUp";
import { Login } from "./features/member/Login";
import { MyPage } from "./features/member/Mypage";
import { PrivateRoute } from "./components/common/PrivateRoute";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<div style={{ height: "400px" }}>메인페이지</div>}
          />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route element={<PrivateRoute />}>
            <Route path="/mypage" element={<MyPage />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
export default App;
