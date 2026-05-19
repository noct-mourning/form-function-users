function UserCard({ user }) {
    return (
        <div className="user-card">
        <div className="circle"></div>

        <h2>{user.name}</h2>

        <p>{user.email}</p>

        <div className="company-box">
        <span>{user.company.name}</span>
        </div>
        </div>
    );
}

export default UserCard;
