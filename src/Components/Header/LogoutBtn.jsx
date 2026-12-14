import { useDispatch } from "react-redux";
import authServices from "../../Appwrite/confg";
import logout from "../../Store/authSlice"

const LogoutBtn = () => {
          const dispatch=useDispatch();
          const logoutHandler=()=>{
                    authServices.logout().then(()=>{
                              dispatch(logout())
                    })
          }

  return (
  <button onClick={logoutHandler}>Logout</button>
  )
}

export default LogoutBtn
