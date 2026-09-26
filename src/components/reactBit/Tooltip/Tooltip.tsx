const spanBase =
  "absolute top-0 left-0 h-full w-full rounded-full border border-[#1877f2] text-[#1877f2] transition-all duration-300 group-hover/icon:shadow-[-1px_1px_3px_#1877f2]";

const socialLinks = [
  {
    name: "Facebook",
    iconText: "Fb",
    className:
      "text-[25px] flex items-center justify-center rounded-full bg-[linear-gradient(45deg,#1877f2_0%,#3b5998_25%,#1877f2_50%,#3b5998_75%,#1877f2_100%)]",
    href: "#",
  },
  {
    name: "Instagram",
    iconText: "IG",
    className:
      "text-white font-bold text-[20px] flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
    href: "#",
  },
  {
    name: "Line",
    iconText: "Line",
    className:
      "bg-[#06c755] text-white rounded-full font-bold flex items-center justify-center",
    href: "#",
  },
  {
    name: "Discord",
    iconText: "DC",
    className:
      "bg-[#7289da] text-white rounded-full font-bold flex items-center justify-center",
    href: "#",
  },
  {
    name: "GitHub",
    iconText: "GH",
    className:
      "bg-[#333] text-white rounded-full font-bold flex items-center justify-center",
    href: "#",
  },
  {
    name: "LinkedIn",
    iconText: "in",
    className:
      "bg-[#0077b5] text-white rounded-full font-bold flex items-center justify-center",
    href: "#",
  },
];

const Tooltip = () => {
  return (
    <div className="group relative flex gap-2.5 cursor-pointer transition-all duration-200 text-[17px] rounded-[10px]">
      {socialLinks.map((link, index) => (
        <div key={index}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 p-[10px] opacity-0 pointer-events-none transition-all duration-300 rounded-[15px] shadow-[inset_5px_5px_5px_rgba(0,0,0,0.2),inset_-5px_-5px_15px_rgba(255,255,255,0.1),5px_5px_15px_rgba(0,0,0,0.3),-5px_-5px_15px_rgba(255,255,255,0.1)] group-hover:top-[-150px] group-hover:opacity-100 group-hover:pointer-events-auto">
            <div className="bg-[#3b5998] rounded-[10px_15px] p-[10px] border border-[#29487d]">
              <div className="flex gap-2.5">
                <div className="w-[50px] h-[50px] text-[25px] font-bold border border-[#1877f2] rounded-[10px] flex items-center justify-center bg-white">
                  {link.iconText}
                </div>
                <div className="flex flex-col gap-0 text-white">
                  <div className="text-[17px] font-bold text-[#1877f2]">
                    User
                  </div>
                  <div className="username">@username</div>
                </div>
              </div>
              <div className="text-[#ccc] pt-[5px]">500+ Friends</div>
            </div>
          </div>

          <div>
            <a
              className="group/icon no-underline text-white block relative"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-[55px] h-[55px] border-[3px] border-[#1877f2] rounded-full transition-[transform,border,box-shadow] duration-300 ease-out shadow-[0_0_15px_rgba(24,119,242,0.7),0_0_20px_rgba(24,119,242,0.5)] group-hover/icon:[transform:rotate(-35deg)_skew(20deg)] group-hover/icon:shadow-[0_0_30px_rgba(24,119,242,1),0_0_40px_rgba(24,119,242,0.7)]">
                <span className={`${spanBase} group-hover/icon:opacity-20`} />
                <span
                  className={`${spanBase} group-hover/icon:opacity-40 group-hover/icon:translate-x-[5px] group-hover/icon:-translate-y-[5px]`}
                />
                <span
                  className={`${spanBase} group-hover/icon:opacity-60 group-hover/icon:translate-x-[10px] group-hover/icon:-translate-y-[10px]`}
                />
                <span
                  className={`${spanBase} group-hover/icon:opacity-80 group-hover/icon:translate-x-[15px] group-hover/icon:-translate-y-[15px]`}
                />
                <span
                  className={`${spanBase} group-hover/icon:opacity-100 group-hover/icon:translate-x-[20px] group-hover/icon:-translate-y-[20px] ${link.className}`}
                >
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
              <div className="absolute left-1/2 bottom-[-5px] -translate-x-1/2 opacity-0 font-medium text-[#1877f2] transition-[bottom,opacity] duration-300 ease-out group-hover/icon:bottom-[-35px] group-hover/icon:opacity-100">
                {link.name}
              </div>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Tooltip;
