import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateform } from "../formSlice";
import Formfilde from "../Commponanet/formfilde";
function Page2() {
  const navigate = useNavigate();
  const form = useSelector((state) => state.dataform);
  const dispatch = useDispatch();
  const handelChange = (e) => {
    dispatch(
      updateform({
        [e.target.name]: e.target.value,
      })
    );
  };
  return (
    <div className="form">
      <button onClick={() => navigate("/")}>Go to page1</button>
      <div>
        <Formfilde form={form} onchange={handelChange} />
      </div>
    </div>
  );
}

export default Page2;
