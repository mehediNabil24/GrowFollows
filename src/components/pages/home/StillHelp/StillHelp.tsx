// components/BlogSection.jsx
import Image from "next/image";
import Link from "next/link";

export default function BlogSection() {
  return (
    <section id="blog-sec" className="bg-[rgb(11,11,20)]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="row">
          <div className="col-sm-12 text-center">
            <h2 className="title text-center">
              Read Our Blog
            </h2>
            <p className="txt1 text-center">
              All comments are taken from forums and social media.
            </p>
            <p className="txt text-center max-w-4xl mx-auto">
              Discover the impact of Shakergainske through the testimonials of
              our satisfied clients. Read first-hand accounts of how our
              services have <br />
              propelled their social media success, increased their following,
              and transformed their online presence in Africa!
            </p>
          </div>
        </div>

        {/* Blog Posts */}
        <div className="row blog-post-row grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Post */}
          {[
            {
              img: "https://storage.perfectcdn.com/770smr/g7dij6x46mjji8dd.jpg",
              title: "How to Get More Followers on Spotify in 2025",
              txt: "Are you struggling to gain traction on Spotify? 🎵 The world of music streaming is changing fast...",
              link: "https://growfollows.com/blog/how-to-get-more-followers-on-spotify",
            },
            {
              img: "https://storage.perfectcdn.com/770smr/d7g8zjzc7slkgzx6.jpg",
              title: "Harnessing Employee Advocacy on LinkedIn: Expanding...",
              txt: "LinkedIn is no longer just a landscape for job seekers and recruiters...",
              link: "https://growfollows.com/blog/harnessing-employee-advocacy-on-linkedin",
            },
            {
              img: "https://storage.perfectcdn.com/770smr/aohq18tprhrq0tdo.jpg",
              title: "How to Handle Negative Comments on YouTube...",
              txt: "Finding effective solutions on how to handle negative comments on YouTube videos...",
              link: "https://growfollows.com/blog/how-to-handle-negative-comments-on-youtube-videos",
            },
          ].map((post, i) => (
            <div key={i} className="col-sm-4">
              <div className="blogpost">
                <div className="blogpost-img-wrap">
                  <Image
                    src={post.img}
                    alt=""
                    width={400}
                    height={250}
                    className="img-responsive w-full h-auto"
                  />
                </div>
                <h2 className="blogpost-title">{post.title}</h2>
                <p className="blogpost-txt">{post.txt}</p>
                <Link href={post.link} className="btn btn-primary icon-btn">
                  <div className="btn-primary-wrap">
                    <span className="icon-btn-txt">Read more</span>
                    <span className="icon-btn-icon">
                      <svg width="6" height="8" viewBox="0 0 6 8">
                        <path
                          d="M3.68351 4.00041L0.796143 1.11304L1.6211 0.288086L5.33341 4.00041L1.6211 7.71268L0.796143 6.88773Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Still Section */}
        <div className="still-wrap">
          <div className="row still-row">
            <div className="col-sm-6">
              <h2 className="still-title">
                Still, Need Any Help Contact With Growfollows
              </h2>
              <p className="txt">
                Don’t let confusion slow you down and get our support for the
                best SMM panel.
              </p>

              <div className="still-ftr">
                <Link href="/signup" className="btn btn-primary icon-btn">
                  <div className="btn-primary-wrap">
                    <span className="icon-btn-txt">Get Started</span>
                  </div>
                </Link>

                <div className="still-review">
                  <div className="still-review-head">
                    <Image
                      src="https://i.23robo.info/projects/growfollows/img/still-review-img.webp"
                      alt=""
                      width={50}
                      height={50}
                    />
                    <h2 className="still-review-count">68066+</h2>
                  </div>
                  <p className="still-review-txt">
                    People have signed up on our website.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="still-img-wrap">
                <Image
                  src="https://i.23robo.info/projects/growfollows/img/still-img.webp"
                  alt="Growfollows"
                  width={500}
                  height={400}
                  className="still-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
