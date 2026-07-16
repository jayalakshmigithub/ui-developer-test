const OrbitSection = () => {
  const workflowCards = [
    {
      title: (
        <>
          Compliance &amp;
          <br />
          Mobility Teams
        </>
      ),
      icon: "/assets/icons/icon1.svg",
      className: "left-[12%] top-[22%]",
    },
    {
      title: (
        <>
          Immigration
          <br />
          Law Firms
        </>
      ),
      icon: "/assets/icons/icon2.svg",
      className: "right-[13%] top-[12%]",
    },
    {
      title: (
        <>
          Financial
          <br />
          Institutions
        </>
      ),
      icon: "/assets/icons/icon3.svg",
      className: "right-[10%] top-[48%]",
    },
    {
      title: (
        <>
          HR &amp; Recruitment
          <br />
          Firms
        </>
      ),
      icon: "/assets/icons/icon4.svg",
      className: "left-[10%] bottom-[16%]",
    },
    {
      title: (
        <>
          Universities &amp; Training
          <br />
          Institutes
        </>
      ),
      icon: "/assets/icons/icon1.svg",
      className: "right-[14%] bottom-[10%]",
    },
  ];
  return (
    <section
      aria-labelledby="workflows-heading"
      className="relative z-20 overflow-hidden  pb-24 pt-4 sm:pb-32 lg:-mt-[226px] lg:bg-[linear-gradient(to_bottom,transparent_0,transparent_220px,#f9f9f9_220px)] lg:pb-44 lg:pt-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-30 -left-30 size-[500px] rounded-full bg-[#ffcf50]/60 blur-[120px]"
      />

      <article className="relative mx-auto min-h-[590px] max-w-[1740px] overflow-hidden sm:min-h-[720px] lg:h-[760px] lg:min-h-0 scale-[0.85] translate-x-2 sm:scale-[0.95] lg:scale-[1] min-[1740px]:ml-[calc((100%-1740px)/2)] min-[1740px]:w-[calc(100%-(100%-1740px)/2)] min-[1740px]:max-w-none">
        <img
          src="/assets/images/FolderTop.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0  z-0 size-full -translate-x-2 scale-[1.022] object-fill opacity-90"
        />
        <img
          src="/assets/images/FolderTop.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 right-8 z-10 size-full -translate-x-2 object-fill mt-6 "
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[220px] z-20
             bg-gradient-to-b
             from-transparent
             via-[#f9f9f9]/40
             to-[#f9f9f9]"
        />
        <div className="relative z-20 mx-auto flex max-w-[1450px] flex-col justify-center px-[38px] py-[100px] sm:px-[74px] sm:py-[154px] lg:min-h-[430px] lg:px-[122px] lg:py-[180px]">
          <h2 className="max-w-[1420px] text-[38px] font-light  leading-[1.04] tracking-[-0.06em] text-[#292929] sm:text-[57px] lg:text-[68px] xl:text-[74px] mt-10">
            PDFs get forged. Emails get lost. Manual checks create liability.
          </h2>
          <p className="mt-7 max-w-[1410px] text-[31px] font-light leading-[1.1] tracking-[-0.055em] text-gray-400 sm:text-[45px] lg:mt-10 lg:text-[59px] xl:text-[64px]">
            Lorem replaces static documents with cryptographically signed
            credentials issued directly from the source, with a full audit
            trail.
          </p>
        </div>
      </article>

      <div className="relative mx-auto  max-w-[1280px] px-5 text-center sm:mt-4 sm:px-8 lg:mt-8">
        <p className="text-[17px] font-medium text-[#e9aa00]">
          • Who It&apos;s For
        </p>
        <h2
          id="workflows-heading"
          className="mx-auto mt-3 max-w-[900px] text-[42px] font-medium leading-[0.96] tracking-[-0.06em] text-[#292929] sm:text-[62px] lg:text-[74px]"
        >
          Built for workflows where
          <span className="block">trust is non-negotiable.</span>
        </h2>
        <p className="mt-6 font-serif text-[18px] text-[#626262] sm:text-[21px]">
          Wherever credentials matter, Lorem handles the verification
        </p>

        <div className="relative mx-auto mt-10 hidden h-[650px] max-w-[1080px] lg:block">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[610px] -translate-x-1/2 -translate-y-1/2 rounded-[39%] border-[8px] border-white/75"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[35%] border-[7px] border-white/85"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[396px] -translate-x-1/2 -translate-y-1/2 rounded-[31%] border-[7px] border-white/90 bg-[radial-gradient(circle_at_65%_38%,#fffadf_0%,#ffe7a7_42%,#f4d78f_100%)] shadow-[0_0_65px_rgba(255,207,79,0.42)]"
          />
          <div className="absolute left-1/2 top-1/2 grid size-[122px] bg-transparent -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[30px] border-4 border-white  shadow-[0_10px_28px_rgba(201,151,36,0.12)]">
            <img
              src="/assets/images/logo.png"
              alt="Lorem"
              className="h-[55px] w-auto"
            />
          </div>

          {workflowCards.map((card) => (
            <div
              key={card.className}
              className={`absolute ${card.className}
      flex items-center gap-3
      rounded-full
      border border-white/70
      bg-white/80
      px-6 py-3
      shadow-[0_10px_30px_rgba(0,0,0,0.03)]
      backdrop-blur-sm`}
            >
              <img src={card.icon} alt="" className="h-6 w-6 flex-shrink-0" />

              <span className="text-[18px] leading-tight  text-[#777]">
                {card.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OrbitSection;
