import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as requestLogin } from "./memberApi";
import { useAuth } from "../../context/AuthContext";

export function Login() {
  const navi = useNavigate();
  const [message, setMessage] = useState("");
  const [memberId, setMemberId] = useState("");
  const [memberPwd, setMemberPwd] = useState("");

  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    //console.log(memberId, memberPwd);
    requestLogin({ memberId, memberPwd })
      .then((res) => {
        //console.log(res.data))
        //localStorage.setItem("accessToken", res.data.accessToken);
        //localStorage.setItem("refreshToken", res.data.refreshToken);
        //console.log(value);
        login(res.data);
        navi("/");
      })
      .catch((err) => {
        //console.err(err.repsonse.data));
        setMessage(err.response?.data?.msg ?? "로그인에 실패했습니다.");
      });
  };

  return (
    <>
      {message && (
        <p>
          <strong>{message}</strong>
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <label htmlFor="memberId">아이디</label>
        <input
          type="text"
          id="memberId"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
        />
        <label htmlFor="memberPwd">비밀번호</label>
        <input
          type="password"
          id="memberPwd"
          value={memberPwd}
          onChange={(e) => setMemberPwd(e.target.value)}
        />
        <p>
          <button>로그인</button>
        </p>
      </form>
      <p>
        아직 회원이 아니라면 <Link to="/signup">회원가입</Link>
      </p>
    </>
  );
}
