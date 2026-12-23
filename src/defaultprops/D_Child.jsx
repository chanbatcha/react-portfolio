
const D_Child = ({
    data: {
        name = "USER",
        age = "18",
        email = "-",
        avatar = "https://img.magnific.com/premium-vector/silver-membership-icon-default-avatar-profile-icon-membership-icon-social-media-user-image-vector-illustration_561158-4195.jpg?semt=ais_hybrid&w=740&q=80s"
       }={}
    })=>{
    return (
        <div className="card">
            <div className="img-section">
                <img src={avatar} className="image" />
            </div>
            <div className="details-section">
                <h2>Name:{name}</h2>
                <p>Age:{age}</p>
                <p>Email:{email}</p>
            </div>
        </div>
    );
};

export default D_Child;
