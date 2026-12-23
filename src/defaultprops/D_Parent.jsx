import D_Child from "./D_Child";

const D_Parent=()=>{
    const obj=[
        {
            name: "Chan",
            age: 23,
            email: "chanbatcha@gmail.com",
            avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkgBn1fkll8_uJok3PVKIzZZiU5ZSWax7i0AvivFj0HA&s=10"
        },
        {
            name: "Sundari"
        }
    ];

    return(
        <div className="homepage">
            {obj.map((student) => (
            <D_Child key={student} data={student} />
        ))}
        </div>
    );
};

export default D_Parent;
