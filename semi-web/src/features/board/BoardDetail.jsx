import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteBoard, getBoard } from "./boardApi";
import { useEffect, useState } from "react";
import CommentSection from "../comment/CommentSection";
import { useAuth } from "../../context/AuthContext";

const isImage = (fileUrl) => /\.(jpg|png|gif|webp)$/i.test(fileUrl);

const BoardDetail = () => {
  const { boardNo } = useParams();
  const [board, setBoard] = useState(null);
  const [message, setMessage] = useState("");
  const { user } = useAuth();
  const navi = useNavigate();

  useEffect(() => {
    getBoard(boardNo)
      .then((res) => {
        //console.log(res);
        setBoard(res);
      })
      .catch((err) => {
        //console.error(err.response.data.message);
        setMessage(err.response.data.message);
      });
  }, [boardNo]);

  if (board === null) {
    return (
      <>
        {message ? <p>{message}</p> : <p>게시글을 불러오는 중입니다.</p>}
        <p>
          <Link to="/boards">목록으로 돌아가기</Link>
        </p>
      </>
    );
  }

  const isMine = board.boardWriter !== user?.memberId;

  const handleDelete = () => {
    if (!confirm("이 글을 삭제하시겠습니까?")) {
      return;
    }

    setBoard({
      boardTitle: "게시글을 삭제중입니다.",
      boardContent: "잠시만 기다려주세요",
      boardWriter: "사람",
      createDate: "기간",
    });

    deleteBoard(boardNo)
      .then(() => {
        console.log("머임?");
        navi("/boards");
      })
      //console.error(err);
      .catch((err) => {
        console.log(err?.response);
        setMessage(err.response?.data.msg);
      });
  };
  return (
    <>
      <h1>{board.boardTitle}</h1>
      <p>
        작성자 : {board.boardWriter} / 작성일 : {board.createDate}
      </p>
      {board.fileUrl && isImage(board.fileUrl) && (
        <figure>
          <img src={board.fileUrl} alt="첨부이미지"></img>
        </figure>
      )}
      {board.fileUrl && !isImage(board.fileUrl) && (
        <figure>
          <a href="{board.fileUrl">첨부파일 열기</a>
        </figure>
      )}
      <p style={{ whiteSpace: "pre-line" }}>{board.boardContent}</p>
      <p>
        <Link to="/boards">목록으로 돌아가기 </Link>
      </p>

      {!isMine && (
        <p>
          <button onClick={() => navi(`/boards/${boardNo}/form`)}>수정</button>
          <button type="reset" onClick={handleDelete}>
            삭제
          </button>
        </p>
      )}

      <CommentSection boardNo={boardNo} />
    </>
  );
};

export default BoardDetail;
