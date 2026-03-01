import './ProfileHeader.css';

const ProfileHeader = () => {
    return (
        <header className="profile-header">
            <div className="profile-top">
                <div className="profile-avatar-container">
                    <div className="story-ring"></div>
                    <img src="/avatar.png" alt="Celicir | Imagen & Confianza" className="profile-avatar" />
                </div>

                <div className="profile-stats">
                    <div className="stat-item">
                        <span className="stat-number">284</span>
                        <span className="stat-label">Posts</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">42.1K</span>
                        <span className="stat-label">Followers</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">812</span>
                        <span className="stat-label">Following</span>
                    </div>
                </div>
            </div>

            <div className="profile-info">
                <h1 className="profile-name">Celicir Academy | Empoderamiento</h1>
                <p className="profile-category">Educación & Belleza</p>
                <div className="profile-bio">
                    <p>🎓 Formo a mujeres en el arte del maquillaje con alma</p>
                    <p>💫 Programas de 21 días para transformar tu confianza</p>
                    <p>💎 Experiencias educativas que despiertan tu esencia</p>
                </div>
                <a href="#" className="profile-link">celicir.com/academia</a>
            </div>

            <div className="profile-actions">
                <button className="btn btn-action">Experiencias</button>
                <button className="btn btn-outline btn-action">Mensaje</button>
            </div>
        </header>
    );
};

export default ProfileHeader;
