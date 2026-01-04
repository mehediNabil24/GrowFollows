// components/WelcomeSection.jsx
import Image from "next/image";

export default function WelcomeSection() {
  return (
    <section  className=" fastest bg-black ">
      <div className="container mx-auto ">
        <div className="row">
          <div className="col-sm-12 text-center">
            <h5 className="title-sub mb-2">Best SMM Panel</h5>
            <h2 className="title mb-6">Welcome to Growfollows</h2>

            <p className="txt mb-2">
              We get it that the SMM panel world can be tough. Plus, you’ve probably run into shady panels, issues with orders, and slow support. Yes, all<br />of this wastes your time and money to do SMM panel tasks.
            </p>
            <p className="txt mb-2">
              As experienced users of the best SMM panel ourselves, we know exactly how frustrating that can be. But hey, don’t worry partner!
            </p>
            <p className="txt mb-2">
              We might not be the biggest SMM panel out there. However, Growfollows have grown fast over the last few years.
            </p>
            <p className="txt mb-2">
              And, the reason for that? Well, we work to put our client’s needs first and always focus on giving solid yet reliable plans. In other words, you<br />get the best SMM panel services.
            </p>
            <p className="txt mb-6">
              So, if you’re still unsure, no problem! We also offer a free sign-up for new customers to try out our services with no risk. Just reach out to our<br />live support team and ask for your queries to know everything.
            </p>

            {/* CEO Box */}
            <div className="ceo-box flex flex-col md:flex-row items-center justify-center gap-6 mt-8">
              <div className="ceo-box-left">
                <Image
                  className="img-responsive ceo-pic rounded-full"
                  src="https://i.23robo.info/projects/growfollows/img/ceo-pic.webp"
                  alt="Growfollows CEO"
                  width={200}
                  height={200}
                  title="Growfollows"
                />
              </div>

              <div className="ceo-box-right text-center md:text-left">
                <div className="ceo-box-name-wrap">
                  <Image
                    className="img-responsive ceo-name"
                    src="https://i.23robo.info/projects/growfollows/img/ceo-name.webp"
                    alt="Growfollows CEO Name"
                    width={180}
                    height={50}
                    title="Growfollows"
                  />
                  <h2 className="ceo-name-txt ">Growfollows CEO</h2>
                </div>
                <h2 className="ceo-name-title mt-2 text-xl font-bold">Ihsan Mahbub</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
