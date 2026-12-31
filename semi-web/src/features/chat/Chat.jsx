const Chat = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");

  return (
    <>
      <h1>학습도우미 사용하기</h1>
      <form action="">
        <label htmlFor="query">질문을 입력하세요</label>
        <textarea
          id="query"
          rows="10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></textarea>

        <p>
          <button disabled={loading}>질문하기</button>
        </p>
      </form>

      <p style={{ whiteSpace: "pre-line" }}>답변 :</p>
    </>
  );
};
export default Chat;
