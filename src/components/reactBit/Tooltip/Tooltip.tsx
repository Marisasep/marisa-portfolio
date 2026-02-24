import "./tooltip.scss";

const socialLinks = [
  {
    name: "Facebook",
    iconText: "Fb",
    className: "facebookSVG",
    href: "#",
  },
  {
    name: "Instagram",
    iconText: "IG",
    className: "instagramSVG",
    href: "#",
  },
  {
    name: "Line",
    iconText: "Line",
    className: "lineSVG",
    href: "#",
  },
  {
    name: "Discord",
    iconText: "DC",
    className: "discordSVG",
    href: "#",
  },
  {
    name: "GitHub",
    iconText: "GH",
    className: "githubSVG",
    href: "#",
  },
  {
    name: "LinkedIn",
    iconText: "in",
    className: "linkedinSVG",
    href: "#",
  },
];

const Tooltip = () => {
  return (
    <div className="tooltip-container">
      {socialLinks.map((link, index) => (
        <div key={index}>
          <div className="tooltip">
            <div className="profile">
              <div className="user">
                <div className="img">{link.iconText}</div>
                <div className="details">
                  <div className="name">User</div>
                  <div className="username">@username</div>
                </div>
              </div>
              <div className="about">500+ Friends</div>
            </div>
          </div>

          <div className="text">
            <a
              className="icon"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="layer">
                <span />
                <span />
                <span />
                <span />
                <span className={link.className}>
                  {/* 👇 สำหรับ Facebook ใช้ SVG จริง, ที่เหลือใช้ Text หรือคุณจะใส่ SVG จริงในอนาคตก็ได้ */}
                  {link.name === "Facebook" ? (
                    <svg
                      viewBox="0 0 40 40"
                      xmlSpace="preserve"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <linearGradient
                        gradientUnits="userSpaceOnUse"
                        gradientTransform="matrix(40 0 0 -39.7778 11115.001 16212.334)"
                        y2="407.5726"
                        y1="406.6018"
                        x2="-277.375"
                        x1="-277.375"
                        id="a"
                      >
                        <stop stopColor="#0062e0" offset={0} />
                        <stop stopColor="#19afff" offset={1} />
                      </linearGradient>
                      <path
                        d="M16.7 39.8C7.2 38.1 0 29.9 0 20 0 9 9 0 20 0s20 9 20 20c0 9.9-7.2 18.1-16.7 19.8l-1.1-.9h-4.4l-1.1.9z"
                        fill="url(#a)"
                      />
                      <path
                        d="m27.8 25.6.9-5.6h-5.3v-3.9c0-1.6.6-2.8 3-2.8H29V8.2c-1.4-.2-3-.4-4.4-.4-4.6 0-7.8 2.8-7.8 7.8V20h-5v5.6h5v14.1c1.1.2 2.2.3 3.3.3 1.1 0 2.2-.1 3.3-.3V25.6h4.4z"
                        fill="#fff"
                      />
                    </svg>
                  ) : (
                    link.iconText
                  )}
                </span>
              </div>
              <div className="text">{link.name}</div>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Tooltip;
