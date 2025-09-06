import {Route, Routes} from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Register from "./pages/Register";
import MemberList from "./pages/MemberList";
import AddMember from "./pages/AddMember";
import EditMember from "./pages/EditMember";


function App() {
  return (
        <Routes>
              <Route path='/' element={<Login />}/>
              <Route path='/register' element={<Register />}/>
              <Route path='home' element={<Home />}>
                  <Route path='member-list' element={<MemberList />}/>
                  <Route path='add-member' element={<AddMember />}/>
                  <Route path='edit-member/:id' element={<EditMember />}/>
              </Route>
        </Routes>
  );
}

export default App;
