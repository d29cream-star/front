import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createBoard, getBoard, updateBoard } from "./boardApi";
import { useAuth } from "../../context/AuthContext";

const BoardForm = () => {
  const [boardTitle, setBoardTitle] = useState("");
  const [boardContent, setBoardContent] = useState("");
  const [file, setFile] = useState(null);
  const navi = useNavigate();

  const { boardNo } = useParams();
  const editing = boardNo !== undefined;

  const [ready, setReady] = useState(!editing);
  const { user } = useAuth();
  const [fileUrl, setFileUrl] = useState(""); //수정시 원래 붙어 있던 이미지

  useEffect(() => {
    if (!editing) {
      return;
    }

    getBoard(boardNo)
      .then((board) => {
        if (board.boardWriter !== user.memberId) {
          alert("본인만 수정할 수 있습니다.");
          navi("/boards");
        }
        setBoardTitle(board.boardTitle);
        setBoardContent(board.boardContent);
        setFileUrl(board.fileUrl ?? "");
        setReady(true);
      })
      .catch(() => {
        alert("잘못된 요청입니다.");
        navi("/boards");
      });
  }, [editing, boardNo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("boardTitle", boardTitle);
    formData.append("boardContent", boardContent);

    if (file) {
      formData.append("file", file);
    }

    const request = editing
      ? updateBoard(boardNo, formData)
      : createBoard(formData);
    request
      .then(() => navi(editing ? `/boards/${boardNo}` : "/boards"))
      .catch((err) => {
        console.error(err.response);
      });
  };

  return (
    <>
      <h1>게시글 {editing ? "수정하기" : " 작성하기"} </h1>

      {ready && (
        <form onSubmit={handleSubmit}>
          <label htmlFor="boardTitle">제목</label>
          <input
            type="text"
            id="boardTitle"
            value={boardTitle}
            onChange={(e) => setBoardTitle(e.target.value)}
          />

          <label htmlFor="boardContent">내용</label>
          <textarea
            id="boardContent"
            rows="8"
            value={boardContent}
            onChange={(e) => setBoardContent(e.target.value)}
          ></textarea>
          <label htmlFor="file">첨부이미지</label>
          <input
            type="file"
            accept="image/*"
            id="file"
            onChange={(e) => setFile(e.target.files[0] ?? null)}
          />

          {fileUrl && (
            <figure>
              <img src="{fileUrl}" alt="원본 이미지" />
              <figcaption>원본 이미지</figcaption>
            </figure>
          )}

          <p>
            <button>{editing ? "수정하기" : "등록하기"}</button>
          </p>
        </form>
      )}
      <p>
        <Link to="/boards">목록으로 돌아가기</Link>
      </p>
    </>
  );
};
export default BoardForm;
