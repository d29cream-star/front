import { useEffect, useState } from "react";
import { createComment, getComments } from "./commentApi";
import { formatDate } from "../../util/formatDate";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const CommentSection = ({ boardNo }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    getComments(boardNo)
      .then((list) => {
        console.log(list);
        setComments([...list]);
      })
      .catch((err) => {
        console.error(err.resonse);
      });
  }, [boardNo, flag]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    createComment({ commentContent, refBoardNo: boardNo })
      .then(() => {
        setCommentContent("");
        setFlag((flag) => !flag);
      })
      .catch((err) => {
        console.error(err.response);
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <h2>댓글 {comments.length}개 </h2>
      <hr />
      {user ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="commentContent">댓글 작성</label>
          <textarea
            style={{ resize: "none" }}
            rows="3"
            id="commentContent"
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
          ></textarea>
          <p>
            <button disabled={loading}>작성하기</button>
          </p>
        </form>
      ) : (
        <p>
          댓글을 작성하려면 <Link to="/login">로그인</Link>이 필요합니다.
        </p>
      )}

      {comments.map((c) => (
        <article key={c.commentNo}>
          <h3>{c.commentWriter}</h3>
          <p>{c.commentContent}</p>
          <small>{formatDate(c.createDate)}</small>
        </article>
      ))}
    </>
  );
};
export default CommentSection;
