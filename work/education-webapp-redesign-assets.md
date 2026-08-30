# 말높임 상황 조정실 — 리디자인 자산 기록

**검토일:** 2026-08-30
**검토 범위:** 입구 히어로와 여섯 학습 장면 SVG 7개

## 판정

현재 자산은 특정 인물·기관·실제 장소를 주장하지 않는 내부 제작 장식 SVG입니다. 관계·장소·목적의 학습 정보는 이미지가 아니라 텍스트 선택지로 제공되고, 모든 SVG에 문자·숫자·외부 참조가 없습니다. 화면 전체 리디자인에서도 이 자산을 작은 시각적 앵커로 재배치하는 것으로 충분하다고 판단해 원본을 유지했습니다.

`OPENAI_API_KEY`가 현재 환경에 없어 `$imagegen`으로 새 자산을 생성하지 않았습니다. 새 이미지를 억지로 추가하지 않고, 기존 자산을 보존하는 것이 이번 범위와 안전 규칙에 맞습니다.

| 원본 | 역할 | 판정 | 새 파일 | 접근성 | 상태 |
|---|---|---|---|---|---|
| `src/assets/generated/inclusive-conversation-switchboard.svg` | 입구 히어로 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |
| `src/assets/generated/context-classroom.svg` | 교실 장면 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |
| `src/assets/generated/context-playground.svg` | 운동장 장면 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |
| `src/assets/generated/context-neighborhood.svg` | 동네 길 장면 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |
| `src/assets/generated/context-school-broadcast.svg` | 학교 방송실 장면 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |
| `src/assets/generated/context-home.svg` | 집 장면 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |
| `src/assets/generated/context-group-work.svg` | 모둠 활동 장면 장식 | 유지 | 없음 | 순수 장식, `alt=""` | 확인 완료 |

## 롤백

이번 변경에는 이미지 import·파일 변경이 없습니다. 시각 배치를 되돌릴 때는 `EntranceScreen.tsx`와 `ContextStep.tsx`의 클래스 배치만 이전 diff로 되돌리면 원본 자산 참조가 그대로 복구됩니다. 권리 장부는 기존 `docs/image-rights-ledger.md`와 1:1로 유지됩니다.
