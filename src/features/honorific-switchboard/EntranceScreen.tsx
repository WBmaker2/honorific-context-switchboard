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
      <img src={heroImage} alt="" className="entrance__hero" />
      <p className="entrance__lead">
        말높임은 사람을 높고 낮게 세우는 일이 아니라, 누구에게·어디에서·왜
        말하는지 생각하고 어울리는 표현을 고르는 일이에요.
      </p>
      <h2 className="section-title">여섯 개의 상황을 살펴봐요</h2>
      <ol className="entrance__missions">
        {missions.map((mission, index) => (
          <li key={mission.id}>
            {index + 1}. {missionTitles[mission.id]}
          </li>
        ))}
      </ol>
      <p className="entrance__meta">예상 시간: 15~25분 · 미션 6개</p>
      <p className="entrance__notice">
        여기서 고른 응답은 저장하지 않아요. 새로고침하면 사라져요.
      </p>
      <ActionButton variant="primary" onClick={onStart}>
        활동 시작하기
      </ActionButton>
    </section>
  );
}
