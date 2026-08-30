import { ActionButton } from "../../components/ActionButton";
import { missionTitles } from "../../content/labels";
import { missions } from "../../content/missions";
import heroImage from "../../assets/generated/inclusive-conversation-switchboard.svg";

interface EntranceScreenProps {
  readonly onStart: () => void;
}

export function EntranceScreen({ onStart }: EntranceScreenProps) {
  return (
    <section className="entrance" aria-label="활동 소개">
      <div className="entrance__hero-grid">
        <div className="entrance__copy">
          <p className="eyebrow">상황에 맞는 표현 찾기</p>
          <h2 className="entrance__title">
            상황을 먼저 읽고,
            <br />
            맞는 표현을 골라요.
          </h2>
          <p className="entrance__lead">
            말높임은 사람을 높고 낮게 세우는 일이 아니라, 누구에게·어디에서·왜
            말하는지 생각하고 어울리는 표현을 고르는 일이에요.
          </p>
          <div className="entrance__start">
            <ActionButton variant="primary" onClick={onStart}>
              활동 시작하기
            </ActionButton>
            <p className="entrance__meta">예상 시간: 15~25분 · 미션 6개</p>
          </div>
        </div>
        <div className="entrance__visual">
          <img src={heroImage} alt="" className="entrance__hero" />
        </div>
      </div>
      <div className="entrance__details">
        <div>
          <p className="eyebrow">오늘의 학습 흐름</p>
          <h2 className="section-title">여섯 개의 상황을 살펴봐요</h2>
          <ol className="entrance__missions" aria-label="살펴볼 미션">
            {missions.map((mission, index) => (
              <li key={mission.id}>
                <span className="mission-number" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{missionTitles[mission.id]}</span>
              </li>
            ))}
          </ol>
        </div>
        <aside className="entrance__notice-card">
          <p className="entrance__notice-label">기록 안내</p>
          <p className="entrance__notice">
            여기서 고른 응답은 저장하지 않아요. 새로고침하면 사라져요.
          </p>
        </aside>
      </div>
    </section>
  );
}
