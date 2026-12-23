const StudentDetails=()=>{
const obj = {
        name:"Chan Batcha",
        age:22,
        gender:"Male",
        cgpa: 74,
        relationship: false
    };

return(
    <div>
        {
           (obj.cgpa>=75)?<h1>First Class with Distinction</h1>:(cgpa<75) && (cgpa>=60)?<h1>First Class</h1>:<h1>Second class</h1>
        }
        {
           (obj.relationship===true)?<h1>I am Committed💏</h1>:<h1>I am Single🙍</h1>
        }
    </div>
  )
}
export default StudentDetails;
