// 장면 이미지는 장식용이며 정보는 항상 텍스트로 제공한다(계획 §10).
import type { Setting } from "../domain/types";
import classroom from "./generated/context-classroom.svg";
import groupWork from "./generated/context-group-work.svg";
import home from "./generated/context-home.svg";
import neighborhood from "./generated/context-neighborhood.svg";
import playground from "./generated/context-playground.svg";
import broadcast from "./generated/context-school-broadcast.svg";

export const sceneBySetting: Readonly<Record<Setting, string>> = {
  classroom,
  playground,
  neighborhood,
  "school-broadcast": broadcast,
  home,
  "group-work": groupWork,
};
