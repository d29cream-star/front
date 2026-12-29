import { useState } from "react";
import { signUp } from "./memberApi";

export function SignUp() {
  const [memberId, setMemberId] = useState("");
  const [memberPwd, setMemberPwd] = useState("");
  const [memberName, setMemberName] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    signUp({ memberId, memberPwd, memberName })
      .then(() => {
        alert("가입되었습니다.");
      })
      .catch((err) => console.error(err.response.data))
      .finally(() => setLoading(false));
  };

  return (
    <>
      <h1>회원가입</h1>
      <p>회원가입을 해보세요</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="memberId">아이디</label>
        <input
          type="text"
          id="memberId"
          placeholder="영어, 숫자, 5~15자 사이로 입력하세요."
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
        />
        <label htmlFor="memberPwd">비밀번호</label>
        <input
          type="password"
          id="memberPwd"
          placeholder="영어, 숫자 8~20자 사이로 입력하세요."
          value={memberPwd}
          onChange={(e) => setMemberPwd(e.target.value)}
        />
        <label htmlFor="memberName">이름</label>
        <input
          type="text"
          id="memberName"
          placeholder="2~8자 사이로 입력하세요"
          value={memberName}
          onChange={(e) => setMemberName(e.target.value)}
        />
        <p>
          <button disabled={loading}>회원가입</button>
        </p>
      </form>
    </>
  );
}
