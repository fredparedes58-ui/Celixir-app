import './BottomNav.css';

const BottomNav = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'home', label: 'Inicio', icon: <svg aria-label="Home" fill="currentColor" height="24" viewBox="0 0 24 24" width="24"><path d="M12 2.099 2 12h3v9h6v-6h2v6h6v-9h3L12 2.099z"></path></svg> },
        { id: 'academy', label: 'Academia', icon: <svg aria-label="Academy" fill="currentColor" height="24" viewBox="0 0 24 24" width="24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"></path><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"></path></svg> },
        { id: 'lessons', label: 'Lecciones', icon: <svg aria-label="Lessons" fill="currentColor" height="24" viewBox="0 0 24 24" width="24"><path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path></svg> },
        { id: 'brands', label: 'Marcas', icon: <svg aria-label="Brands" fill="currentColor" height="24" viewBox="0 0 24 24" width="24"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"></path></svg> },
        { id: 'connect', label: 'Conectar', icon: <img src="/portfolio/clean_girl_1.png" alt="Connect" className="nav-avatar" /> }
    ];

    return (
        <nav className="bottom-nav">
            {navItems.map((item) => (
                <div
                    key={item.id}
                    className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(item.id)}
                >
                    <div className="nav-icon-wrapper">
                        {item.icon}
                    </div>
                    <span className="nav-text">{item.label}</span>
                </div>
            ))}
        </nav>
    );
};

export default BottomNav;
