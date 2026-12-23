import DefaultProps from "./defaultprops/DefaultProps";
import UseStatehook from "./usestateTask/UseStateTask";
import Student_id_card from "./student_id_card/Student_id_card";
import SpaceX from "./components/SpaceX";
import Products from "./Products_card/Products";
import RegisterForm from "./registerform/RegisterForm";
import Tailwindcss from "./tailwindcss/Tailwindcss";
import ControlledForm from "./formHandling/controlledForm/ControlledForm";

const App=()=>{
    return(
        <div>
            {/* <Student_id_card/> */}
            {/* <DefaultProps/> */}
            {/* <UseStatehook/> */}
            {/* <SpaceX/> */}
            {/* <Products/> */}
            {/* <RegisterForm/> */}
            {/* <Tailwindcss/>  */}
            <ControlledForm/>
        </div>
    )
}
export default App;