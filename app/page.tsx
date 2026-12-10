import { Reveal } from "./reveal";

const SONSAJU_URL = "https://sonsaju.olaflab.com";

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="nav-logo">
          olaflab
        </a>
        <a href={SONSAJU_URL} className="nav-cta" target="_blank" rel="noopener">
          손사주 바로가기
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-blob hero-blob-a" aria-hidden />
          <div className="hero-blob hero-blob-b" aria-hidden />
          <p className="hero-eyebrow">OLAFLAB</p>
          <h1>
            어려운 것을,
            <br />
            쉽고 재미있게.
          </h1>
          <p className="hero-sub">
            올라프랩은 생활 속 궁금증을 기술로 풀어내는 작은 팀입니다.
          </p>
          <a className="btn-primary" href="#services">
            우리가 만든 서비스 보기
          </a>

          <Reveal className="hero-shot" delay={150}>
            <div className="phone">
              <img
                src="/screens/sonsaju-intro.jpg"
                alt="손사주 서비스 첫 화면"
                width={390}
                height={844}
                loading="eager"
              />
            </div>
          </Reveal>
        </section>

        <section className="section" id="services">
          <Reveal as="h2" className="section-title">
            서비스
          </Reveal>
          <Reveal as="p" className="section-desc">
            올라프랩이 만들고 있는 서비스를 소개합니다.
          </Reveal>

          <Reveal className="card">
            <div className="card-badge">운영 중</div>
            <h3>손사주</h3>
            <p className="card-tagline">손금 사진과 생년월일로 보는 무료 사주·손금 풀이</p>
            <p className="card-body">
              손바닥 사진 한 장과 생년월일만 있으면, 어려운 사주 용어 없이
              옛이야기처럼 부드러운 문장으로 나의 사주와 손금 풀이를 받아 볼 수
              있습니다. 완전 무료로 제공됩니다.
            </p>
            <ul className="card-points">
              <li>생년월일 입력만으로 사주 풀이</li>
              <li>손바닥 사진 한 장으로 손금 분석</li>
              <li>어려운 용어 없는 쉬운 한국어 풀이</li>
            </ul>
            <a className="btn-primary" href={SONSAJU_URL} target="_blank" rel="noopener">
              손사주에서 풀이 시작하기 →
            </a>
          </Reveal>
        </section>

        <section className="section-alt">
          <div className="features">
            <Reveal className="feature">
              <div className="feature-copy">
                <p className="feature-step">STEP 1</p>
                <h3>생년월일을 입력하면</h3>
                <p>
                  태어난 날과 시간만 알려주면 됩니다. 양력/음력 변환도 서비스가
                  알아서 처리해 주니, 따로 계산할 필요가 없습니다.
                </p>
              </div>
              <div className="phone phone-tilt-l">
                <img
                  src="/screens/sonsaju-start.jpg"
                  alt="손사주 생년월일 입력 화면"
                  width={390}
                  height={844}
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal className="feature feature-reverse">
              <div className="feature-copy">
                <p className="feature-step">STEP 2</p>
                <h3>손바닥 사진 한 장이면</h3>
                <p>
                  손금 전체가 나온 사진 한 장을 올리면, 손금과 사주를 함께 읽어
                  옛이야기처럼 부드러운 문장으로 풀이해 드립니다.
                </p>
              </div>
              <div className="phone phone-tilt-r">
                <img
                  src="/screens/sonsaju-intro.jpg"
                  alt="손사주 서비스 첫 화면"
                  width={390}
                  height={844}
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="team">
          <Reveal as="h2" className="section-title">
            팀
          </Reveal>
          <Reveal as="p" className="section-desc">
            작게 시작하지만, 매일 조금씩 실험합니다.
          </Reveal>
          <div className="values">
            <Reveal className="value" delay={0}>
              <h4>쉬움</h4>
              <p>전문 지식이 없어도 누구나 바로 쓸 수 있는 인터페이스를 지향합니다.</p>
            </Reveal>
            <Reveal className="value" delay={100}>
              <h4>정직함</h4>
              <p>과장 없는 문장으로, 서비스가 하는 일을 있는 그대로 말합니다.</p>
            </Reveal>
            <Reveal className="value" delay={200}>
              <h4>실험</h4>
              <p>작은 가설을 빠르게 만들어 보고, 반응을 보고, 다듬습니다.</p>
            </Reveal>
          </div>
        </section>

        <section className="section closing">
          <Reveal as="h2">
            오늘의 운세가
            <br />
            궁금하지 않으신가요?
          </Reveal>
          <Reveal delay={120}>
            <a className="btn-primary" href={SONSAJU_URL} target="_blank" rel="noopener">
              손사주 무료로 풀이 받기
            </a>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Olaflab</p>
        <a href={SONSAJU_URL} target="_blank" rel="noopener">
          손사주
        </a>
      </footer>
    </>
  );
}
