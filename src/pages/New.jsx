import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Header from "../components/Header";
import Editer from "../components/Editer";

const New = () => {
  const nav = useNavigate();

  return (
    <div>
      <Header
        title={"새 일기 쓰기"}
        leftChild={
          <Button
            text={"<뒤로 가기"}
            onClick={() => {
              nav("/");
            }}
          />
        }
      />
      <Editer />
    </div>
  );
};

export default New;
